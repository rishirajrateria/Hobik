"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const SCRIPT = "https://cdn.featurable.com/widget/v2/embed.js";

/**
 * Live Google reviews from Featurable (free plan). `children` (the reviews stored on this site)
 * stay on screen until the widget has drawn, and remain if it never loads.
 */
export function GoogleReviewsWidget({ widgetId, children }: { widgetId: string; children?: ReactNode }) {
  const holder = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    // The embed script owns everything inside `holder`; React never renders into it.
    const target = document.createElement("div");
    target.id = `featurable-${widgetId}`;
    target.setAttribute("data-featurable-async", "");
    el.appendChild(target);

    // `holder` is clipped to zero height until ready, so watch the widget's own element, not the holder.
    const check = () => {
      const node = el.firstElementChild as HTMLElement | null;
      if (node && node.offsetHeight > 150) setReady(true);
    };
    const resize = new ResizeObserver(check);
    resize.observe(target);
    const mutation = new MutationObserver(() => {
      if (el.firstElementChild) resize.observe(el.firstElementChild);
      check();
    });
    mutation.observe(el, { childList: true, subtree: true });

    // A fresh script tag on every mount, so the widget also draws after in-site navigation.
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.defer = true;
    script.charset = "UTF-8";
    document.body.appendChild(script);

    return () => {
      resize.disconnect();
      mutation.disconnect();
      script.remove();
      el.replaceChildren();
    };
  }, [widgetId]);

  return (
    <>
      <div ref={holder} className={ready ? "" : "h-0 overflow-hidden"} />
      {!ready && children}
    </>
  );
}
