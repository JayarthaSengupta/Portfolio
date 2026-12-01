"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const W = 1600, H = 1000;                      // lid artwork frame (both layers share it)
const R = 170;                                 // reveal radius, CSS px
const K = [16, 11, 8, 5.5, 3.8, 2.7, 1.9];     // follow speed (1/s) per circle, head first; lower = more drag
const GAP = 0.5;                               // max neighbour distance in radii = how far the tail can stretch

function dismiss() {
  const html = document.documentElement;
  if (html.dataset.intro !== "active") return;
  html.dataset.intro = "done";
  document.getElementById("site")?.removeAttribute("inert");
  scrollTo(0, 0);
}

export default function Intro() {
  const home = usePathname() === "/";
  const root = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const filt = useRef<SVGFilterElement>(null);
  const blur = useRef<SVGFEGaussianBlurElement>(null);
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const [touch, setTouch] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (!home || html.dataset.intro !== "active") return;
    document.getElementById("site")?.setAttribute("inert", "");

    // Scroll-like input leaves the intro only while it is active; the page scrolls normally afterwards.
    let y0 = 0;
    const live = () => html.dataset.intro === "active";
    const wheel = (e: WheelEvent) => { if (e.deltaY > 8) dismiss(); };
    const key = (e: KeyboardEvent) => {
      if (!live() || (e.target as HTMLElement).closest("button, a")) return;
      if ([" ", "PageDown", "ArrowDown", "End"].includes(e.key)) { e.preventDefault(); dismiss(); }
    };
    const ts = (e: TouchEvent) => { y0 = e.touches[0].clientY; };
    const tm = (e: TouchEvent) => { if (y0 - e.touches[0].clientY > 24) dismiss(); };
    addEventListener("wheel", wheel, { passive: true });
    addEventListener("keydown", key);
    addEventListener("touchstart", ts, { passive: true });
    addEventListener("touchmove", tm, { passive: true });

    let cleanup = () => {};
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      cleanup = liquid();
    } else {
      setTouch(true); // no cursor effects on touch: stickers just fade in
      const id = setTimeout(() => setShown(true), 1800);
      cleanup = () => clearTimeout(id);
    }

    return () => {
      cleanup();
      removeEventListener("wheel", wheel);
      removeEventListener("keydown", key);
      removeEventListener("touchstart", ts);
      removeEventListener("touchmove", tm);
      document.getElementById("site")?.removeAttribute("inert");
    };

    // Chain of circles, each chasing the previous one; blur + threshold in the SVG mask fuses them into one liquid blob.
    function liquid() {
      const el = root.current!, art = svg.current!;
      const pos = K.map(() => ({ x: W / 2, y: H / 2 }));
      let tx = W / 2, ty = H / 2, s = 0, goal = 0, raf = 0, last = 0, unit = 1;

      const measure = () => {
        const m = art.getScreenCTM();
        unit = m ? 1 / m.a : 1; // svg units per CSS px
        blur.current?.setAttribute("stdDeviation", String(R * unit * 0.1));
      };
      const frame = (now: number) => {
        const dt = Math.min((now - last) / 1000 || 0.016, 0.05);
        last = now;
        s += (goal - s) * (1 - Math.exp(-dt * 10));
        const gone = goal === 0 && s < 0.002;
        let settled = gone || Math.abs(goal - s) < 0.002;
        const r0 = gone ? 0 : R * unit * s;
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        for (let i = 0; i < K.length; i++) {
          const p = pos[i], ref = i ? pos[i - 1] : { x: tx, y: ty };
          const k = 1 - Math.exp(-dt * K[i]);
          p.x += (ref.x - p.x) * k; p.y += (ref.y - p.y) * k;
          if (i) {
            const dx = p.x - ref.x, dy = p.y - ref.y, d = Math.hypot(dx, dy), max = r0 * GAP;
            if (d > max) { p.x = ref.x + (dx / d) * max; p.y = ref.y + (dy / d) * max; }
          }
          if (!gone && Math.hypot(p.x - tx, p.y - ty) > 0.5 * unit) settled = false;
          const r = r0 * (1 - 0.1 * i), c = dots.current[i]!;
          c.setAttribute("cx", p.x.toFixed(1)); c.setAttribute("cy", p.y.toFixed(1)); c.setAttribute("r", r.toFixed(1));
          x0 = Math.min(x0, p.x - r); y0 = Math.min(y0, p.y - r); x1 = Math.max(x1, p.x + r); y1 = Math.max(y1, p.y + r);
        }
        // Keep the filter region tight around the blob: far cheaper than filtering the whole frame.
        const m = r0 * 0.5 + 4, f = filt.current!;
        f.setAttribute("x", String(x0 - m)); f.setAttribute("y", String(y0 - m));
        f.setAttribute("width", String(Math.max(0, x1 - x0 + 2 * m))); f.setAttribute("height", String(Math.max(0, y1 - y0 + 2 * m)));
        raf = settled ? 0 : requestAnimationFrame(frame);
      };
      const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
      const move = (e: PointerEvent) => {
        const m = art.getScreenCTM();
        if (!m) return;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
        tx = p.x; ty = p.y;
        if (s < 0.05) pos.forEach((q) => { q.x = tx; q.y = ty; }); // enter at the cursor, no fly-in
        goal = 1; kick();
      };
      const leave = () => { goal = 0; kick(); };

      measure();
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        cancelAnimationFrame(raf); ro.disconnect();
        el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave);
      };
    }
  }, [home]);

  if (!home) return null;

  return (
    <section ref={root} className="intro" aria-label="Introduction">
      <svg ref={svg} className="intro-art" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <filter ref={filt} id="goo" filterUnits="userSpaceOnUse" x="0" y="0" width={W} height={H} colorInterpolationFilters="sRGB">
            <feGaussianBlur ref={blur} stdDeviation="17" />
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 12 -5" />
          </filter>
          <mask id="reveal" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <g filter="url(#goo)" fill="#fff">
              {K.map((_, i) => <circle key={i} ref={(n) => { dots.current[i] = n; }} cx={W / 2} cy={H / 2} r="0" />)}
            </g>
          </mask>
        </defs>
        <image href="/intro/lid-base.svg" width={W} height={H} />
        <image
          href="/intro/lid-stickers.svg" width={W} height={H}
          mask={touch ? undefined : "url(#reveal)"}
          style={touch ? { opacity: shown ? 1 : 0, transition: "opacity 900ms var(--ease-out)" } : undefined}
        />
      </svg>
      <button type="button" className="intro-skip" onClick={dismiss}>SKIP INTRO</button>
      <div className="intro-cue" aria-hidden="true"><span className="wheel" /><span>SCROLL TO EXPLORE</span></div>
    </section>
  );
}
