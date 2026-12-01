import type { CSSProperties } from "react";
import { landscape } from "@/lib/content";

// CSS-only marquee: each half is >= ~10 items wide so the loop never shows a gap.
export default function TechRibbons() {
  return (
    <div className="space-y-8">
      {landscape.map((c, row) => {
        const half = Array.from({ length: Math.ceil(10 / c.items.length) }).flatMap((_, k) => c.items.map((t) => ({ t, rep: k > 0 })));
        return (
          <div key={c.label} className="border-t border-line pt-3">
            <h3 className="mb-3 text-sm text-muted">{c.label}</h3>
            <p className="sr-only">{c.items.join(", ")}</p>
            <div className="ribbon" aria-hidden="true">
              <div className="track" style={{ "--dur": `${44 + row * 6}s`, animationDirection: row % 2 ? "reverse" : "normal" } as CSSProperties}>
                {[0, 1].map((k) => (
                  <ul key={k} className="half">
                    {half.map((h, i) => <li key={i} className={h.rep ? "rep" : undefined}>{h.t}</li>)}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
