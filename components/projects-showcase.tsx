
"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import ProjectCard, { ProjectGrid } from "./project-card";

const STEP_VH = 65;  // Scroll distance per card
const SPREAD = 1.5;  // >1 pushes cards further apart
const TURN_RATE = 7; // Follow speed of smoothed rotation

type Mode = "grid" | "carousel" | "cylinder";

function Header({ index, total }: { index?: number; total: number }) {
  return (
    <div className="flex items-baseline justify-between px-6 md:px-12">
      <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
        Selected Projects
      </h2>

      {index !== undefined && (
        <p className="text-sm tabular-nums text-muted">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </p>
      )}
    </div>
  );
}

// Grid is the server-rendered and reduced-motion fallback.
export default function ProjectsShowcase({
  projects,
}: {
  projects: Project[];
}) {
  const [mode, setMode] = useState<Mode>("grid");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 768px)");

    const sync = () => {
      setMode(
        reduce.matches
          ? "grid"
          : wide.matches
            ? "cylinder"
            : "carousel"
      );
    };

    sync();

    reduce.addEventListener("change", sync);
    wide.addEventListener("change", sync);

    return () => {
      reduce.removeEventListener("change", sync);
      wide.removeEventListener("change", sync);
    };
  }, []);

  if (projects.length < 2) {
    return (
      <div className="py-24">
        <Header total={projects.length} />
        <div className="mt-10 px-6 md:px-12">
          <ProjectGrid projects={projects} />
        </div>
      </div>
    );
  }

  if (mode === "cylinder") {
    return <Cylinder projects={projects} />;
  }

  if (mode === "carousel") {
    return <Carousel projects={projects} />;
  }

  return (
    <div className="py-24">
      <Header total={projects.length} />
      <div className="mt-10 px-6 md:px-12">
        <ProjectGrid projects={projects} />
      </div>
    </div>
  );
}

// Desktop: Scroll-controlled 3D cylinder.
function Cylinder({ projects }: { projects: Project[] }) {
  const n = projects.length;
  const step = 360 / n;

  const wrap = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);

  const [r, setR] = useState(0);
  const [front, setFront] = useState(0);

  // Calculate cylinder radius from card width.
  useLayoutEffect(() => {
    const size = () => {
      const card = cards.current[0];
      if (!card || n < 2) return;

      const w = card.offsetWidth;
      if (!w) return;

      setR(
        Math.round((w / 2 / Math.tan(Math.PI / n)) * SPREAD)
      );
    };

    size();

    window.addEventListener("resize", size);

    return () => {
      window.removeEventListener("resize", size);
    };
  }, [n]);

  // Smoothly rotate the cylinder according to page scroll.
  useEffect(() => {
    if (!r || n < 2) return;

    let cur = 0;
    let goal = 0;
    let raf = 0;
    let last = 0;
    let shown = -1;

    const apply = () => {
      const ringEl = ring.current;
      if (!ringEl) return;

      ringEl.style.transform = `translateZ(${-r}px) rotateY(${-cur}deg)`;

      cards.current.forEach((el, i) => {
        if (!el) return;

        const f = Math.cos(((i * step - cur) * Math.PI) / 180);

        el.style.opacity = String(
          0.2 + 0.8 * Math.max(f, 0) ** 2
        );

        el.inert = f < 0.7;
      });

      const idx = ((Math.round(cur / step) % n) + n) % n;

      if (idx !== shown) {
        shown = idx;
        setFront(idx);
      }
    };

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000 || 0.016, 0.05);
      last = now;

      cur += (goal - cur) * (1 - Math.exp(-dt * TURN_RATE));

      if (Math.abs(goal - cur) < 0.01) {
        cur = goal;
      }

      apply();

      raf = cur === goal ? 0 : requestAnimationFrame(frame);
    };

    const read = (snap = false) => {
      const el = wrap.current;
      if (!el) return;

      const total = el.offsetHeight - window.innerHeight;

      if (total <= 0) {
        goal = 0;

        if (snap) {
          cur = 0;
          apply();
        }

        return;
      }

      const p = Math.min(
        1,
        Math.max(
          0,
          -el.getBoundingClientRect().top / total
        )
      );

      goal = p * (n - 1) * step;

      if (snap) {
        cur = goal;
        apply();
      } else if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const onScroll = () => read();

    // Handle pages loaded midway through the showcase.
    read(true);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(raf);

      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [r, n, step]);

  return (
    <div
      ref={wrap}
      style={{
        height: `${100 + (n - 1) * STEP_VH}vh`,
      }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-8 overflow-hidden pt-20">
        <Header index={front} total={n} />

        <div
          className="cyl-stage"
          role="region"
          aria-label="Projects, scroll to rotate"
          style={{
            perspective: Math.max(1200, r * 3),
          }}
        >
          <div
            ref={ring}
            className="cyl-ring"
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            <ul className="contents">
              {projects.map((p, i) => (
                <li
                  key={p.slug}
                  ref={(el) => {
                    cards.current[i] = el;
                  }}
                  className="cyl-card"
                  style={{
                    transform: `translate(-50%,-50%) rotateY(${i * step}deg) translateZ(${r}px)`,
                  }}
                >
                  <ProjectCard p={p} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="px-6 text-sm md:px-12">
          <Link
            href="/projects"
            className="text-muted underline underline-offset-4 hover:text-fg"
          >
            View all projects
          </Link>
        </p>
      </div>
    </div>
  );
}

// Mobile: Native horizontal carousel with swipe navigation.
function Carousel({ projects }: { projects: Project[] }) {
  const n = projects.length;

  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const go = (direction: number) => {
    const el = track.current;
    if (!el) return;

    const next = Math.max(0, Math.min(n - 1, index + direction));

    el.scrollTo({
      left: next * el.clientWidth,
      behavior: "smooth",
    });
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;

    const next = Math.round(el.scrollLeft / el.clientWidth);

    setIndex(Math.max(0, Math.min(n - 1, next)));
  };

  return (
    <div className="py-20">
      <Header index={index} total={n} />

      <div className="mt-8">
        <ul
          ref={track}
          onScroll={onScroll}
          className="flex w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Project carousel"
        >
          {projects.map((p) => (
            <li
              key={p.slug}
              className="w-full shrink-0 snap-center px-6"
              inert={projects[index]?.slug !== p.slug}
            >
              <ProjectCard p={p} />
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex items-center justify-between px-6 text-sm">
        <button
          onClick={() => go(-1)}
          disabled={index === 0}
          aria-label="Previous project"
          className="py-2 pr-4 text-muted transition-colors hover:text-fg disabled:opacity-30"
        >
          ← Previous
        </button>

        <Link
          href="/projects"
          className="text-muted underline underline-offset-4 hover:text-fg"
        >
          View all projects
        </Link>

        <button
          onClick={() => go(1)}
          disabled={index === n - 1}
          aria-label="Next project"
          className="py-2 pl-4 text-muted transition-colors hover:text-fg disabled:opacity-30"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
