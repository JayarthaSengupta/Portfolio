"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/content/site";
import { ProjectCard } from "./ProjectCard";
import { EmptyState } from "./ui";

const SLOTS = 12;
const ANGLE = 360 / SLOTS;
const SWIPE = 50; // px of horizontal movement that counts as a swipe
const mod = (n: number, m: number) => ((n % m) + m) % m;

// Tracks a horizontal swipe and swallows the click that would follow a drag.
function useSwipe(onSwipe: (direction: 1 | -1) => void) {
  const startX = useRef<number | null>(null);
  const dragged = useRef(false);
  return {
    onPointerDown: (e: React.PointerEvent) => {
      startX.current = e.clientX;
      dragged.current = false;
    },
    onPointerUp: (e: React.PointerEvent) => {
      if (startX.current === null) return;
      const dx = e.clientX - startX.current;
      startX.current = null;
      if (Math.abs(dx) > 8) dragged.current = true;
      if (Math.abs(dx) >= SWIPE) onSwipe(dx < 0 ? 1 : -1);
    },
    onPointerCancel: () => { startX.current = null; },
    onPointerLeave: () => { startX.current = null; },
    onClickCapture: (e: React.MouseEvent) => {
      if (!dragged.current) return;
      e.preventDefault();
      e.stopPropagation();
      dragged.current = false;
    },
  };
}

function Controls({ label, move }: { label: string; move: (d: 1 | -1) => void }) {
  const style = "press rounded-full border border-line bg-surface p-2.5 hover:border-accent";
  return (
    <div className="mt-4 flex items-center justify-center gap-4">
      <button type="button" className={style} onClick={() => move(-1)} aria-label="Previous project">
        <ChevronLeft size={18} strokeWidth={2.75} aria-hidden />
      </button>
      <p aria-live="polite" className="sr-only">{label}</p>
      <button type="button" className={style} onClick={() => move(1)} aria-label="Next project">
        <ChevronRight size={18} strokeWidth={2.75} aria-hidden />
      </button>
    </div>
  );
}

// Desktop and tablet: a 12-sided ring with four faces in front.
// `pos` is a continuous card index driven by a spring; it never rewinds, so the loop is seamless.
function Ring({ projects }: { projects: Project[] }) {
  const [step, setStep] = useState(0); // where the ring is heading, in whole cards
  const dragged = useRef(false);
  const viewport = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const motion = useRef({ pos: 0, vel: 0, target: 0, frame: 0, last: 0 });
  const drag = useRef<{ x: number; pos: number; lastX: number; time: number; speed: number; moved: boolean } | null>(null);
  const slots = Array.from({ length: SLOTS }, (_, i) => projects[i % projects.length]);
  // Faces -1, 0, 1, 2 relative to `step` are the four in front.
  const inFront = (i: number, at = step) => mod(i - at + 1, SLOTS) < 4;

  const paint = useCallback(() => {
    cards.current.forEach((el, i) => {
      if (!el) return;
      const turn = mod(i - motion.current.pos + SLOTS / 2, SLOTS) - SLOTS / 2;
      const angle = turn * ANGLE - ANGLE / 2;
      const away = Math.max(0, Math.abs(angle) - 45) / 45; // 0 for the front four
      el.style.transform = `rotateY(${angle}deg) translateZ(var(--radius))`;
      el.style.opacity = String(Math.max(0, 1 - away * 1.2));
      el.style.visibility = away < 0.8 ? "visible" : "hidden";
      el.style.filter = away ? `blur(${Math.min(away * 4, 4)}px)` : "";
    });
  }, []);

  const run = useCallback(() => {
    const m = motion.current;
    if (m.frame) return;
    m.last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - m.last) / 1000, 1 / 30);
      m.last = now;
      m.vel += (90 * (m.target - m.pos) - 18 * m.vel) * dt; // slightly under critical damping
      m.pos += m.vel * dt;
      const done = Math.abs(m.target - m.pos) < 0.001 && Math.abs(m.vel) < 0.01;
      if (done) m.pos = m.target;
      paint();
      m.frame = done ? 0 : requestAnimationFrame(tick);
    };
    m.frame = requestAnimationFrame(tick);
  }, [paint]);

  const goTo = useCallback((target: number) => {
    motion.current.target = target;
    setStep(Math.round(target));
    run();
  }, [run]);
  const move = (d: 1 | -1) => goTo(Math.round(motion.current.target) + d);

  useEffect(() => {
    paint();
    const el = viewport.current!;
    const m = motion.current;
    let snap = 0;
    // React's onWheel is passive, so it cannot stop the page scrolling.
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // leave pinch-zoom alone
      e.preventDefault();
      const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      goTo(m.target + (e.deltaMode === 1 ? raw * 16 : raw) / 220);
      clearTimeout(snap);
      snap = window.setTimeout(() => goTo(Math.round(m.target)), 160);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      clearTimeout(snap);
      cancelAnimationFrame(m.frame);
      m.frame = 0;
    };
  }, [goTo, paint]);

  const release = () => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    const fling = performance.now() - d.time < 80 ? d.speed : 0;
    goTo(Math.round(motion.current.pos + fling * 0.15));
  };
  const pitch = () => (cards.current[0]?.offsetWidth ?? 240) * 1.1; // px of drag per card

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        const d = e.key === "ArrowRight" ? 1 : -1;
        const from = cards.current.findIndex((c) => c?.contains(e.target as Node));
        move(d);
        // keep keyboard focus in the same position among the front four
        if (from >= 0) requestAnimationFrame(() => cards.current[mod(from + d, SLOTS)]?.querySelector("a")?.focus({ preventScroll: true }));
      }}
    >
      <div
        ref={viewport}
        className="ring-viewport"
        // browsers scroll overflow:hidden boxes to reveal focused children; undo that
        onScroll={(e) => { e.currentTarget.scrollLeft = 0; }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          dragged.current = false;
          const m = motion.current;
          m.target = m.pos; // catch the ring mid-spin
          m.vel = 0;
          drag.current = { x: e.clientX, pos: m.pos, lastX: e.clientX, time: performance.now(), speed: 0, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          if (!d.moved && Math.abs(e.clientX - d.x) < 6) return;
          if (!d.moved) e.currentTarget.setPointerCapture(e.pointerId);
          d.moved = true;
          const now = performance.now();
          d.speed = (d.lastX - e.clientX) / pitch() / Math.max((now - d.time) / 1000, 0.008);
          d.lastX = e.clientX;
          d.time = now;
          const m = motion.current;
          m.pos = m.target = d.pos + (d.x - e.clientX) / pitch();
          setStep(Math.round(m.pos));
          paint();
        }}
        onPointerUp={() => {
          const moved = drag.current?.moved;
          release();
          if (!moved) goTo(Math.round(motion.current.target));
          dragged.current = !!moved;
        }}
        onPointerCancel={release}
        // swallow the click that follows a drag
        onClickCapture={(e) => {
          if (!dragged.current) return;
          e.preventDefault();
          e.stopPropagation();
          dragged.current = false;
        }}
      >
        <div className="ring-track">
          {slots.map((project, i) => (
            <div key={i} ref={(el) => { cards.current[i] = el; }} className="ring-card" inert={!inFront(i)}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
      <Controls label={[0, 1, 2, 3].map((k) => slots[mod(step - 1 + k, SLOTS)].name).join(", ")} move={move} />
    </div>
  );
}

// Phones: a swipeable stack.
function Stack({ projects }: { projects: Project[] }) {
  const [step, setStep] = useState(0);
  const move = (d: 1 | -1) => setStep((s) => s + d);
  const swipe = useSwipe(move);
  const top = mod(step, projects.length);

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Featured projects">
      <div className="relative mx-auto h-[420px] max-w-sm touch-pan-y select-none" {...swipe}>
        {projects.map((project, i) => {
          const depth = mod(i - top, projects.length);
          return (
            <div
              key={project.slug}
              className="absolute inset-x-0 top-0 h-[390px] origin-bottom transition-[transform,opacity] duration-300"
              style={{
                transform: `translateY(${Math.min(depth, 2) * 14}px) scale(${1 - Math.min(depth, 2) * 0.05})`,
                opacity: depth > 2 ? 0 : 1,
                zIndex: projects.length - depth,
              }}
              inert={depth !== 0}
            >
              <ProjectCard project={project} />
            </div>
          );
        })}
      </div>
      <Controls label={projects[top].name} move={move} />
    </div>
  );
}

// CSS picks the layout, so there is no flash while JavaScript loads:
// reduced motion -> grid; otherwise stack below 768px, ring above.
export function ProjectCarousel({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return <EmptyState title="No projects yet" />;
  return (
    <>
      <div className="hidden motion-safe:md:block"><Ring projects={projects} /></div>
      <div className="hidden motion-safe:max-md:block"><Stack projects={projects} /></div>
      <ul className="hidden gap-4 motion-reduce:grid sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => <li key={p.slug}><ProjectCard project={p} /></li>)}
      </ul>
    </>
  );
}
