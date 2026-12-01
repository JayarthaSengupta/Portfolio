"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import type { Project } from "@/lib/content";
import ProjectCard, { ProjectGrid } from "./project-card";

const STEP_VH = 65;  // scroll distance per card
const SPREAD = 1.5;  // >1 pushes cards further apart, i.e. a bigger cylinder
const TURN_RATE = 7; // follow speed (1/s) of the smoothed rotation; lower = floatier

type Mode = "grid" | "stack" | "cylinder";

function Header({ index, total }: { index?: number; total: number }) {
  return (
    <div className="flex items-baseline justify-between px-6 md:px-12">
      <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">Selected Projects</h2>
      {index !== undefined && <p className="text-sm tabular-nums text-muted">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</p>}
    </div>
  );
}

// Grid is also the server-rendered / reduced-motion fallback.
export default function ProjectsShowcase({ projects }: { projects: Project[] }) {
  const [mode, setMode] = useState<Mode>("grid");
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)"), wide = matchMedia("(min-width: 768px)");
    const sync = () => setMode(reduce.matches ? "grid" : wide.matches ? "cylinder" : "stack");
    sync();
    reduce.addEventListener("change", sync); wide.addEventListener("change", sync);
    return () => { reduce.removeEventListener("change", sync); wide.removeEventListener("change", sync); };
  }, []);

  if (mode === "cylinder") return <Cylinder projects={projects} />;
  if (mode === "stack") return <Stack projects={projects} />;
  return (
    <div className="py-24">
      <Header total={projects.length} />
      <div className="mt-10 px-6 md:px-12"><ProjectGrid projects={projects} /></div>
    </div>
  );
}

function Cylinder({ projects }: { projects: Project[] }) {
  const n = projects.length, step = 360 / n;
  const wrap = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const [r, setR] = useState(0);
  const [front, setFront] = useState(0);

  useLayoutEffect(() => {
    const size = () => {
      const w = cards.current[0]!.offsetWidth;
      setR(Math.round((w / 2 / Math.tan(Math.PI / n)) * SPREAD));
    };
    size();
    addEventListener("resize", size);
    return () => removeEventListener("resize", size);
  }, [n]);

  useEffect(() => {
    if (!r) return;
    let cur = 0, goal = 0, raf = 0, last = 0, shown = -1;

    const apply = () => {
      ring.current!.style.transform = `translateZ(${-r}px) rotateY(${-cur}deg)`;
      cards.current.forEach((el, i) => {
        if (!el) return;
        const f = Math.cos(((i * step - cur) * Math.PI) / 180); // 1 = facing us
        el.style.opacity = String(0.2 + 0.8 * Math.max(f, 0) ** 2);
        el.inert = f < 0.7; // only the front card is clickable / focusable
      });
      const idx = (((Math.round(cur / step) % n) + n) % n);
      if (idx !== shown) { shown = idx; setFront(idx); }
    };
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000 || 0.016, 0.05);
      last = now;
      cur += (goal - cur) * (1 - Math.exp(-dt * TURN_RATE));
      if (Math.abs(goal - cur) < 0.01) cur = goal;
      apply();
      raf = cur === goal ? 0 : requestAnimationFrame(frame);
    };
    const read = (snap = false) => {
      const el = wrap.current!;
      const total = el.offsetHeight - innerHeight;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total));
      goal = p * (n - 1) * step;
      if (snap) { cur = goal; apply(); }
      else if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    };
    const onScroll = () => read();
    read(true); // land on the right card if the page loads mid-section
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, [r, n, step]);

  return (
    <div ref={wrap} style={{ height: `${100 + (n - 1) * STEP_VH}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-8 overflow-hidden pt-20">
        <Header index={front} total={n} />
        <div className="cyl-stage" role="region" aria-label="Projects, scroll to rotate" style={{ perspective: Math.max(1200, r * 3) }}>
          <div ref={ring} className="cyl-ring" style={{ transformStyle: "preserve-3d" }}>
            <ul className="contents">
              {projects.map((p, i) => (
                <li
                  key={p.slug} ref={(el) => { cards.current[i] = el; }} className="cyl-card"
                  style={{ transform: `translate(-50%,-50%) rotateY(${i * step}deg) translateZ(${r}px)` }}
                >
                  <ProjectCard p={p} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="px-6 text-sm md:px-12"><Link href="/projects" className="text-muted underline underline-offset-4 hover:text-fg">View all projects</Link></p>
      </div>
    </div>
  );
}

function Stack({ projects }: { projects: Project[] }) {
  const n = projects.length;
  const [i, setI] = useState(0);
  const x0 = useRef(0);
  const go = (d: number) => setI((v) => (v + d + n) % n);
  return (
    <div className="py-20">
      <Header index={i} total={n} />
      <div
        className="relative mx-6 mt-8 h-[28rem]"
        onTouchStart={(e) => { x0.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - x0.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); }}
      >
        <ul>
          {projects.map((p, k) => {
            const d = (k - i + n) % n;
            return (
              <li key={p.slug} className="stack-item" inert={d !== 0} style={{ "--d": Math.min(d, 3) } as CSSProperties}>
                <ProjectCard p={p} />
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mt-14 flex items-center justify-between px-6 text-sm">
        <button onClick={() => go(-1)} className="py-2 pr-4 text-muted active:text-fg">← Previous</button>
        <Link href="/projects" className="text-muted underline underline-offset-4">All projects</Link>
        <button onClick={() => go(1)} className="py-2 pl-4 text-muted active:text-fg">Next →</button>
      </div>
    </div>
  );
}
