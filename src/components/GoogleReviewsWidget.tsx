"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const SCRIPT = "https://cdn.featurable.com/widget/v2/embed.js";

/**
 * Live Google reviews from Featurable (free plan). The widget's script only starts once per document,
 * so it runs in its own same-origin frame, which draws afresh after every in-site navigation.
 * `children` (the reviews stored on this site) stay on screen until it has drawn, or if it never loads.
 */
export function GoogleReviewsWidget({ widgetId, children }: { widgetId: string; children?: ReactNode }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(0);
  const [src, setSrc] = useState<string>();

  useEffect(() => {
    // Set after mount so the script is only requested by a live page with this component listening.
    setSrc(
      `<!doctype html><html><head><meta charset="utf-8"><base target="_blank"><style>html,body{margin:0;background:transparent}</style></head>` +
        `<body><div id="featurable-${widgetId}" data-featurable-async></div><script src="${SCRIPT}" defer charset="UTF-8"></script></body></html>`,
    );
  }, [widgetId]);

  useEffect(() => {
    if (!src) return;
    // Polling copes with the frame reloading and the widget resizing ("Read more", screen rotation).
    const timer = setInterval(() => {
      const widget = frame.current?.contentDocument?.getElementById(`featurable-${widgetId}`);
      const h = widget?.offsetHeight ?? 0;
      if (h > 150) setHeight(h);
    }, 500);
    return () => clearInterval(timer);
  }, [src, widgetId]);

  return (
    <>
      {src && (
        <iframe
          ref={frame}
          srcDoc={src}
          title="Google reviews"
          className="block w-full border-0"
          style={height ? { height } : { height: 600, position: "absolute", visibility: "hidden", left: 0, maxWidth: "72rem" }}
        />
      )}
      {!height && children}
    </>
  );
}
