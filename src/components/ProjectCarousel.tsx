"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/content/site";
import { ProjectCard } from "./ProjectCard";
import { EmptyState } from "./ui";

const SLOTS = 8;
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
  const style = "rounded-full border border-line bg-surface p-2.5 hover:border-accent";
  return (
    <div className="mt-4 flex items-center justify-center gap-4">
      <button type="button" className={style} onClick={() => move(-1)} aria-label="Previous project">
        <ChevronLeft size={18} aria-hidden />
      </button>
      <p aria-live="polite" className="min-w-40 text-center text-sm">{label}</p>
      <button type="button" className={style} onClick={() => move(1)} aria-label="Next project">
        <ChevronRight size={18} aria-hidden />
      </button>
    </div>
  );
}

// Desktop and tablet: an 8-sided ring. `step` only ever counts up or down,
// so going past the last card continues round to the first without rewinding.
function Ring({ projects }: { projects: Project[] }) {
  const [step, setStep] = useState(0);
  const refs = useRef<(HTMLAnchorElement | null)[]>([]);
  const front = mod(step, SLOTS);
  const move = (d: 1 | -1) => setStep((s) => s + d);
  const swipe = useSwipe(move);
  // Projects repeat to fill all eight faces.
  const slots = Array.from({ length: SLOTS }, (_, i) => projects[i % projects.length]);

  // Signed shortest distance from the front face, in faces (-4..3).
  const offset = (i: number) => mod(i - front + SLOTS / 2, SLOTS) - SLOTS / 2;

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        const d = e.key === "ArrowRight" ? 1 : -1;
        move(d);
        // keep keyboard focus on whichever card is now in front
        if (e.target instanceof HTMLAnchorElement) refs.current[mod(front + d, SLOTS)]?.focus({ preventScroll: true });
      }}
    >
      <div
        className="ring-viewport"
        {...swipe}
        // browsers scroll overflow:hidden boxes to reveal focused children; undo that
        onScroll={(e) => { e.currentTarget.scrollLeft = 0; }}
      >
        <div className="ring" style={{ transform: `translateZ(calc(var(--radius) * -1)) rotateY(${-step * ANGLE}deg)` }}>
          {slots.map((project, i) => {
            const distance = Math.abs(offset(i));
            return (
              <div
                key={i}
                className="ring-card"
                style={{
                  transform: `rotateY(${i * ANGLE}deg) translateZ(var(--radius))`,
                  opacity: distance === 0 ? 1 : distance === 1 ? 0.75 : 0.4,
                }}
              >
                <ProjectCard
                  project={project}
                  ref={(el) => { refs.current[i] = el; }}
                  tabIndex={i === front ? 0 : -1}
                  aria-hidden={i === front ? undefined : true}
                  onClick={(e) => {
                    // a side card rotates to the front; the front card opens
                    if (i === front) return;
                    e.preventDefault();
                    setStep((s) => s + offset(i));
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
      <Controls label={slots[front].name} move={move} />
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
      <ul className="hidden gap-4 motion-reduce:grid sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((p) => <li key={p.slug}><ProjectCard project={p} /></li>)}
      </ul>
    </>
  );
}
