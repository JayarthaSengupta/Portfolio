"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import type { Tech } from "@/lib/content";

// Technology names with a short "role + why" popover. Hover/focus open it, click/tap pins it, Esc or outside click closes.
export default function TechStack({ items }: { items: Tech[] }) {
  const [hover, setHover] = useState(-1);
  const [pin, setPin] = useState(-1);
  const [hint, setHint] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const pops = useRef<(HTMLDivElement | null)[]>([]);
  const active = hover >= 0 ? hover : pin;

  useEffect(() => {
    const down = (e: PointerEvent) => { if (!list.current?.contains(e.target as Node)) { setHover(-1); setPin(-1); } };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setHover(-1); setPin(-1); } };
    addEventListener("pointerdown", down); addEventListener("keydown", esc);
    return () => { removeEventListener("pointerdown", down); removeEventListener("keydown", esc); };
  }, []);

  // One-time nudge the first time the stack scrolls into view, so people know the names are interactive.
  useEffect(() => {
    const el = list.current!;
    let id: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setHint(true); id = setTimeout(() => setHint(false), 500); io.disconnect();
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(id); };
  }, []);

  // Keep the popover inside the viewport; the notch stays on the name.
  useLayoutEffect(() => {
    const pop = pops.current[active];
    if (!pop) return;
    pop.style.setProperty("--dx", "0px");
    const b = pop.getBoundingClientRect();
    const dx = b.left < 12 ? 12 - b.left : b.right > innerWidth - 12 ? innerWidth - 12 - b.right : 0;
    pop.style.setProperty("--dx", `${dx}px`);
  }, [active]);

  return (
    <ul ref={list} className="flex flex-wrap gap-x-8 gap-y-4">
      {items.map((t, i) => (
        <li key={t.name} className="relative">
          <button
            type="button" className="tech" data-hint={hint && i === 0}
            aria-expanded={active === i} aria-controls={`pop-${i}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setHover(-1)}
            onFocus={() => setHover(i)}
            onBlur={() => { setHover(-1); setPin((p) => (p === i ? -1 : p)); }}
            onClick={() => setPin((p) => (p === i ? -1 : i))}
          >
            {t.name}
          </button>
          <div id={`pop-${i}`} ref={(n) => { pops.current[i] = n; }} className="pop" data-open={active === i} role="region" aria-label={`${t.name} in this project`}>
            <p className="font-medium text-fg">Role</p>
            <p className="mb-2 text-muted">{t.role}</p>
            <p className="font-medium text-fg">Why</p>
            <p className="text-muted">{t.why}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
