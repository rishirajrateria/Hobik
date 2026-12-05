import Link from "next/link";
import { serviceAreaRegions } from "@/lib/serviceAreas";
import { Icon } from "./Icon";

/**
 * "Appraisal service areas": one card per region (eight), every place linked to its own page.
 * Shared by the Coverage page and the service pages so the two lists can't drift apart.
 */
export function ServiceAreaCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {serviceAreaRegions.map((r, i) => (
        <div key={r.id} className="lg flex flex-col overflow-hidden !p-0" data-reveal style={{ "--d": i % 4 } as React.CSSProperties}>
          <h3 className="border-b border-ink-950/[0.07] bg-accent-500/[0.12] px-6 py-4 text-[20px] font-semibold text-ink-950">{r.name}</h3>
          <ul className="flex-1 px-6 py-3">
            {r.places.map((p) => (
              <li key={p.name} className="border-b border-ink-950/[0.06] last:border-b-0">
                {p.page ? (
                  <Link href={`/areas/${p.page}`} className="group flex items-center gap-2.5 py-2 text-[15px] text-ink-950 hover:text-accent-600">
                    <Icon name="pin" className="h-4 w-4 shrink-0 text-accent-600" /> <span className="underline-offset-4 group-hover:underline">{p.name}</span>
                  </Link>
                ) : (
                  <span className="flex items-center gap-2.5 py-2 text-[15px] text-ink-950"><Icon name="pin" className="h-4 w-4 shrink-0 text-accent-600" /> {p.name}</span>
                )}
              </li>
            ))}
          </ul>
          {r.note && <p className="border-t border-ink-950/[0.07] px-6 py-3 text-center text-[13px] font-medium text-accent-600">{r.note}</p>}
        </div>
      ))}
    </div>
  );
}
