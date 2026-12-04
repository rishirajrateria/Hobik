import { pageMeta } from "@/lib/seo";
import { getPublishedPosts } from "@/lib/content";
import { BlogCard } from "@/components/BlogCard";
import credits from "@/lib/photo-credits.json";
import { ContentTabs, CtaBand, PageHero } from "@/components/Sections";

export const revalidate = 3600;
export const metadata = pageMeta({
  title: "Articles: Real Estate Appraisal in Ontario",
  description: "Plain-English articles on real estate appraisal in Ontario: preparing for an appraisal, estates, separation, tax, assessment appeals and more, from Value Trust Appraisals Inc.",
  path: "/blog",
});

export default async function BlogIndex() {
  const posts = await getPublishedPosts();
  return (
    <>
      <PageHero crumbs={[{ name: "FAQ", path: "/faq" }, { name: "Articles", path: "/blog" }]} eyebrow="FAQ & articles" title={<>Appraisals, explained</>} answer="Short, practical reads for owners, executors, lawyers, lenders and investors in Ontario.">
        <ContentTabs active="articles" />
      </PageHero>
      <section className="container-x py-20">
        {posts.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{posts.map((p) => <BlogCard key={p.id} p={p} />)}</div>
        ) : (
          <p className="text-center text-ink-700">New articles are coming soon.</p>
        )}
      </section>
      <section className="container-x pb-16">
        <details className="text-[13px] text-ink-700">
          <summary className="cursor-pointer font-semibold">Photo credits</summary>
          <ul className="mt-3 grid gap-x-8 gap-y-1 sm:grid-cols-2">
            {Object.entries(credits as Record<string, { author: string; license: string; page: string }>)
              .filter(([k]) => k.startsWith("/articles/"))
              .map(([k, c]) => (
                <li key={k}>{c.author}, <a href={c.page} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{c.license}</a>, via Wikimedia Commons</li>
              ))}
          </ul>
        </details>
      </section>
      <CtaBand location="blog_bottom" />
    </>
  );
}
