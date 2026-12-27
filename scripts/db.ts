/**
 * Migrate the database and seed defaults (idempotent). Runs before every build.
 *   npx tsx scripts/db.ts           migrate + seed
 *   npx tsx scripts/db.ts --demo    also insert ~60 days of SAMPLE analytics + leads (preview databases only)
 */
import { readdirSync, readFileSync } from "node:fs";
import { randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";
import { count, eq, ilike, like, sql, and, inArray, lt } from "drizzle-orm";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import * as schema from "../src/db/schema";
import { forms, posts, events, leads, testimonials, users } from "../src/db/schema";
import { defaultBookingForm, defaultQuoteForm } from "../src/lib/defaultForms";
import { legacyServiceRedirects } from "../src/lib/services";
import { parseBlogFile } from "../src/lib/blogfile";
import { clientReviews } from "../src/lib/clientReviews";

// Migrations use a direct (unpooled) connection when the host provides one (Neon does).
const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
let db: NodePgDatabase<typeof schema>;

const heldPosts = [
  "condo-appraisal-toronto",
  "buying-out-spouse-share-house-ontario",
  "low-home-appraisal-what-to-do",
  "mpac-assessment-appeal-guide-ontario",
  "estate-appraisal-ontario-date-of-death",
  "capital-gains-inherited-property-canada",
  "refinance-heloc-appraisal-ontario",
  "what-do-home-appraisers-look-for",
  "legal-basement-apartment-appraisal-ontario",
  "garden-suite-laneway-suite-home-value-toronto",
  "renovations-that-add-value-toronto",
];

async function main() {
  if (!/^postgres(ql)?:\/\//.test(url)) {
    console.warn("[db] No database configured (set DATABASE_URL) — skipping migrate. Connect Postgres/Neon and redeploy so the dashboard works.");
    return;
  }
  const pool = new Pool({ connectionString: url, max: 2 });
  db = drizzle(pool, { schema });
  try {
    await run();
  } finally {
    await pool.end();
  }
}

async function run() {
  await migrate(db, { migrationsFolder: "./drizzle" });
  console.log(`[db] migrated (${url.replace(/\/\/.*@/, "//***@")})`);

  const [{ n: formCount }] = await db.select({ n: count() }).from(forms);
  if (formCount === 0) {
    for (const f of [defaultQuoteForm, defaultBookingForm]) {
      const { id: _ignored, ...rest } = f;
      await db.insert(forms).values({ ...rest, isPrimary: f.slug === "quote" });
    }
    console.log("[db] seeded default forms");
  }

  await seedOwner();
  await seedBlog();
  await rebrand();

  if (process.argv.includes("--demo") || process.env.SEED_DEMO === "true") await demo();
}

/**
 * One-off move from the Home Value template to Value Trust (idempotent; safe to run on every build).
 * Only touches content that still matches the old defaults, so dashboard edits are kept.
 */
async function rebrand() {
  // Forms still on the old defaults (old service names in the options) get the new defaults.
  for (const f of [defaultQuoteForm, defaultBookingForm]) {
    const [row] = await db.select().from(forms).where(eq(forms.slug, f.slug));
    if (!row || !JSON.stringify(row.fields).includes("Mortgage & Refinance Appraisal")) continue;
    const { id: _id, slug: _slug, name: _name, ...rest } = f;
    await db.update(forms).set(rest).where(eq(forms.id, row.id));
    console.log(`[db] rebrand: updated form "${f.slug}"`);
  }
  // The quote form moves to "phone OR email" (client feedback). Only forms still on the old fields are replaced.
  const [quote] = await db.select().from(forms).where(eq(forms.slug, "quote"));
  if (quote && !JSON.stringify(quote.fields).includes("requireOneOf")) {
    const { id: _i, slug: _s, name: _n, ...rest } = defaultQuoteForm;
    await db.update(forms).set(rest).where(eq(forms.id, quote.id));
    console.log('[db] rebrand: quote form now asks for phone or email');
  }
  // Service renamed: "Marital Separation" is now "Matrimonial & Separation" in stored form options.
  const renamed = await db.execute(sql`update forms set fields = replace(fields::text, 'Marital Separation', 'Matrimonial & Separation')::jsonb where fields::text like '%Marital Separation%'`);
  if (renamed.rowCount) console.log(`[db] rebrand: renamed a service option in ${renamed.rowCount} form(s)`);
  // Sample testimonials are removed; real (Google) reviews are added in the dashboard.
  const removed = await db.delete(testimonials).where(ilike(testimonials.body, "demo testimonial%")).returning({ id: testimonials.id });
  if (removed.length) console.log(`[db] rebrand: removed ${removed.length} sample testimonials`);
  // Blog posts already in the database: renamed service links, phone number and quote wording.
  const pairs: [string, string][] = [
    ...Object.entries(legacyServiceRedirects).map(([a, b]) => [`/services/${a})`, `/services/${b})`] as [string, string]),
    ["(416) 871-9224", "(647) 783-8979"],
    ["Get a free, no-obligation quote", "Request a no-obligation quote"],
    ["request a free quote", "request a quote"],
    ["Get a free appraisal quote", "Request an appraisal quote"],
    ["Get a free quote", "Request a quote"],
    ["See [our pricing page](/pricing) for what's included in every report, or [request a quote](/get-a-quote).", "[Request a quote](/get-a-quote) and we will confirm the scope and fee before booking."],
    ["(/pricing)", "(/get-a-quote)"],
    ["(/book-appraisal)", "(/get-a-quote)"],
  ];
  let changed = 0;
  for (const [from, to] of pairs) {
    const r = await db.update(posts).set({ content: sql`replace(${posts.content}, ${from}, ${to})` }).where(like(posts.content, `%${from.replace(/[%_]/g, "\\$&")}%`)).returning({ id: posts.id });
    changed += r.length;
  }
  if (changed) console.log(`[db] rebrand: updated ${changed} blog post links/phrases`);
  // The client's Google reviews (with reviewer type), added once per reviewer and editable in the dashboard.
  const existing = new Set((await db.select({ n: testimonials.name }).from(testimonials)).map((t) => t.n));
  let addedReviews = 0;
  for (const [i, r] of clientReviews.entries()) {
    if (existing.has(r.name)) continue;
    await db.insert(testimonials).values({ name: r.name, role: r.role, rating: 5, body: r.body, source: "Google", status: "published", sortOrder: i });
    addedReviews++;
  }
  if (addedReviews) console.log(`[db] rebrand: added ${addedReviews} Google reviews`);
  // Corrected examples (client feedback): refresh these two articles once, while they still hold the old text.
  const fixes: [string, string][] = [
    ["how-appraisers-choose-comparable-sales", "### Simple example"],
    ["pre-purchase-appraisal-bidding-war-toronto", "## Timing and access"],
    ["home-appraisal-cost-toronto", "a few hundred dollars"],
    ["retrospective-appraisal-explained", "MLS printouts"],
    ["how-long-does-home-appraisal-take", "Does a condo appraisal take less time?"],
    ["buying-out-spouse-share-house-ontario", "## Common pitfalls"],
    // Dec 2026 article rewrites (each refreshes once, while the old text is still there).
    ["desktop-drive-by-full-appraisal-difference", "Retrospective appraisals** where"],
    ["aaci-vs-cra-appraiser-designations", "| Typical clients |"],
    ["estate-administration-tax-real-estate-ontario", "### Example 1"],
    ["toronto-multiplex-fourplex-appraisal", "## What's changed"],
    ["pre-purchase-appraisal-bidding-war-toronto", "$80,000 below your price"],
    ["low-home-appraisal-what-to-do", "## Seven options"],
    // Client edits, 23 Dec 2026.
    ["change-in-use-rental-property-appraisal-cra", "## Common scenarios"],
    ["how-to-prepare-for-home-appraisal", "10-step checklist"],
    ["fsbo-appraisal-toronto", "## Other things private sellers need"],
    ["divorce-home-appraisal-ontario", "## Why the home is treated differently"],
    ["appraisal-vs-mpac-assessment-vs-cma", "A **CMA** is a free"],
  ];
  for (const [slug, marker] of fixes) {
    const [row] = await db.select().from(posts).where(eq(posts.slug, slug));
    if (!row || !row.content.includes(marker)) continue;
    const b = parseBlogFile(readFileSync(`content/blog/${slug}.md`, "utf8"), slug);
    await db.update(posts).set({ title: b.title, content: b.content, excerpt: b.excerpt, seoTitle: b.seoTitle ?? null, seoDescription: b.seoDescription ?? null }).where(eq(posts.id, row.id));
    console.log(`[db] rebrand: refreshed article ${slug}`);
  }
  // Client request, 23 Dec 2026: hold these as drafts to publish later from Dashboard → Blog. The date check
  // makes this a one-off, so a post published again from the dashboard stays published.
  const held = await db
    .update(posts)
    .set({ status: "draft", updatedAt: new Date() })
    .where(and(inArray(posts.slug, heldPosts), eq(posts.status, "published"), lt(posts.updatedAt, new Date("2026-12-23T06:00:00Z"))))
    .returning({ slug: posts.slug });
  if (held.length) console.log(`[db] unpublished ${held.length} posts`);
}

/**
 * Optional: create the first owner account at build time from SEED_OWNER_EMAIL / SEED_OWNER_PASSWORD
 * (only when no users exist yet). Meant for preview/testing logins; change the password afterwards in
 * Dashboard → My account, and remove these variables.
 */
async function seedOwner() {
  const email = process.env.SEED_OWNER_EMAIL?.trim().toLowerCase();
  const password = process.env.SEED_OWNER_PASSWORD;
  if (!email || !password) return;
  const [{ n }] = await db.select({ n: count() }).from(users);
  // RESET_OWNER=true: set (or create) this owner login even when accounts already exist. Remove it after signing in.
  const reset = process.env.RESET_OWNER === "true";
  if (n > 0 && !reset) return;
  const salt = randomBytes(16);
  const key = (await promisify(scrypt)(password, salt, 64)) as Buffer; // same format as src/lib/auth.ts
  const passwordHash = ["scrypt", salt.toString("hex"), key.toString("hex")].join("$");
  const [existing] = await db.select({ id: users.id }).from(users).where(eq(users.email, email));
  if (existing) {
    await db.update(users).set({ passwordHash, role: "owner" }).where(eq(users.id, existing.id));
    console.log(`[db] reset owner password for ${email}`);
    return;
  }
  await db.insert(users).values({ email, name: "Owner", passwordHash, role: "owner" });
  console.log(`[db] created owner account for ${email}`);
}

/**
 * Loads content/blog/*.md and inserts any post whose slug isn't in the DB yet.
 * Never overwrites — once a post exists, it's edited in the dashboard.
 * `day:` in front matter schedules it N days after BLOG_LAUNCH_DATE (default: today),
 * so the library drips out a few posts a week instead of appearing all at once.
 */
async function seedBlog() {
  const dir = "content/blog";
  let files: string[] = [];
  try {
    files = readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
  } catch {
    return;
  }
  const launch = process.env.BLOG_LAUNCH_DATE ? new Date(`${process.env.BLOG_LAUNCH_DATE}T08:00:00-05:00`) : new Date();
  const existing = new Set((await db.select({ slug: posts.slug }).from(posts)).map((p) => p.slug));
  let added = 0;
  for (const f of files) {
    const b = parseBlogFile(readFileSync(`${dir}/${f}`, "utf8"), f.replace(/\.md$/, ""));
    if (existing.has(b.slug)) continue;
    await db.insert(posts).values({
      slug: b.slug,
      title: b.title,
      excerpt: b.excerpt,
      content: b.content,
      tags: b.tags,
      accent: b.accent,
      seoTitle: b.seoTitle ?? null,
      seoDescription: b.seoDescription ?? null,
      status: heldPosts.includes(b.slug) ? "draft" : "published",
      publishedAt: new Date(launch.getTime() + b.day * 86400000),
    });
    added++;
  }
  if (added) console.log(`[db] added ${added} blog posts from content/blog`);
}

/** SAMPLE data for local previews only — never run against production. */
async function demo() {
  const [{ n }] = await db.select({ n: count() }).from(events);
  if (n > 0) return console.log("[db] events exist, skipping demo data");
  const pick = <T,>(a: T[], w?: number[]) => {
    if (!w) return a[Math.floor(Math.random() * a.length)];
    let r = Math.random() * w.reduce((s, x) => s + x, 0);
    for (let i = 0; i < a.length; i++) if ((r -= w[i]) < 0) return a[i];
    return a[0];
  };
  const pages = ["/", "/services/estate-probate-appraisal", "/services/mortgage-refinance-appraisal", "/areas/toronto", "/areas/mississauga", "/pricing", "/get-a-quote", "/lp/home-appraisal", "/blog/home-appraisal-cost-toronto", "/services/divorce-separation-appraisal", "/areas/vaughan", "/contact"];
  const pw = [30, 10, 9, 8, 6, 8, 6, 14, 6, 5, 4, 4];
  const geo: [string, string, string][] = [["CA", "ON", "Toronto"], ["CA", "ON", "Mississauga"], ["CA", "ON", "Vaughan"], ["CA", "ON", "Markham"], ["CA", "ON", "Brampton"], ["CA", "ON", "Hamilton"], ["CA", "BC", "Vancouver"], ["CA", "QC", "Montreal"], ["CA", "AB", "Calgary"], ["US", "NY", "New York"], ["US", "CA", "San Francisco"], ["IN", "MH", "Mumbai"], ["GB", "ENG", "London"]];
  const gw = [40, 14, 8, 7, 7, 5, 4, 3, 2, 3, 2, 3, 2];
  const sources = ["google", "google-ads", "direct", "chatgpt.com", "bing", "facebook", "perplexity.ai"];
  const sw = [40, 25, 18, 6, 5, 4, 2];
  const clicks = [["Request a quote", "hero"], ["(647) 783-8979", "hero"], ["Request a quote", "header"], ["Call", "mobile_bar"], ["Request a quote", "mobile_bar"], ["Request My Quote", "form"], ["Learn more", "services"]];
  const rows: (typeof events.$inferInsert)[] = [];
  const DAY = 86400000;
  for (let d = 60; d >= 0; d--) {
    const sessions = Math.round(40 + Math.random() * 30 + (60 - d) * 0.8 + (new Date(Date.now() - d * DAY).getDay() % 6 === 0 ? -15 : 0));
    for (let s = 0; s < sessions; s++) {
      const [country, region, city] = pick(geo, gw);
      const visitorId = crypto.randomUUID();
      const sessionId = crypto.randomUUID();
      const source = pick(sources, sw);
      const device = pick(["mobile", "desktop", "tablet"], [62, 33, 5]);
      const browser = pick(["Chrome", "Safari", "Edge", "Firefox"], [55, 32, 9, 4]);
      const base = Math.round(Date.now() - d * DAY - Math.random() * DAY);
      const views = 1 + Math.floor(Math.random() * 3);
      for (let v = 0; v < views; v++) {
        const path = pick(pages, pw);
        const t = base + v * 45000;
        rows.push({ type: "pageview", path, visitorId, sessionId, source, country, region, city, device, browser, createdAt: t });
        if (Math.random() < 0.35) {
          const [label, location] = pick(clicks, [30, 20, 15, 14, 10, 8, 12]);
          rows.push({ type: "click", path, label, location, visitorId, sessionId, source, country, region, city, device, browser, createdAt: t + 9000 });
        }
      }
      if (Math.random() < 0.035) {
        await db.insert(leads).values({
          name: pick(["Sample Lead A", "Sample Lead B", "Sample Lead C"]),
          phone: "6475550100",
          service: pick(["Estate Settlement", "Mortgage financing", "Marital Separation", "Assessment Appeals"]),
          formName: "Quote request (site-wide)",
          status: pick(["new", "contacted", "quoted", "booked", "completed", "lost"], [30, 20, 15, 15, 12, 8]),
          answers: [{ key: "note", label: "Note", value: "DEMO DATA — generated for preview" }],
          page: pick(pages, pw),
          utmSource: source,
          country, region, city, sessionId, visitorId,
          createdAt: new Date(base),
          updatedAt: new Date(base),
        });
      }
    }
  }
  for (let i = 0; i < rows.length; i += 500) await db.insert(events).values(rows.slice(i, i + 500));
  // No sample testimonials: the reviews section stays hidden until real (Google) reviews are added.
  console.log(`[db] inserted ${rows.length} DEMO events`);
}

main().then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
