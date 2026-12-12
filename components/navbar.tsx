"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const items = [
  { href: "/", label: "Home", id: "home" },
  { href: "/projects", label: "Projects", id: "projects" },
  { href: "/about", label: "About", id: "about" },
  { href: "/resume", label: "Resume", id: "resume" },
  { href: "/contact", label: "Contact", id: "contact" }
];

// Which dock item a route belongs to (-1 = none, e.g. /contact).
const byRoute = (p: string) =>
  p === "/" ? 0 : p.startsWith("/projects") ? 1 : p.startsWith("/about") ? 2 : p.startsWith("/resume") || p.startsWith("/experience") ? 3 : -1;

export default function Navbar() {
  const path = usePathname();
  const [active, setActive] = useState(0);
  const [box, setBox] = useState({ x: 0, w: 0 });
  const [ready, setReady] = useState(false);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);

  // On the homepage the highlight follows scroll; elsewhere it follows the route.
  useEffect(() => {
    if (path !== "/") { setActive(byRoute(path)); return; }
    let raf = 0;
    const spy = () => {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    const line = innerHeight * 0.4;
    let a = 0;

    items.forEach((it, i) => {
      const section = document.getElementById(it.id);

      if (section && section.getBoundingClientRect().top <= line) {
        a = i;
      }
    });

    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
      a = items.length - 1;
    }

    setActive(a);
  });
};
    spy();
    addEventListener("scroll", spy, { passive: true });
    addEventListener("resize", spy);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", spy); removeEventListener("resize", spy); };
  }, [path]);

  useLayoutEffect(() => {
    const place = () => {
      const el = links.current[active];
      if (el) setBox({ x: el.offsetLeft, w: el.offsetWidth });
    };
    place();
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [active]);

  useEffect(() => { const id = requestAnimationFrame(() => setReady(true)); return () => cancelAnimationFrame(id); }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav aria-label="Primary" className="relative flex rounded-2xl border border-line bg-white/5 p-1 backdrop-blur-xl">
        <span
          className="dock-box" data-ready={ready} aria-hidden="true"
          style={{ width: box.w, transform: `translate3d(${box.x}px,0,0)`, opacity: active < 0 ? 0 : 1 }}
        />
        {items.map((it, i) => (
          <Link
            key={it.href} href={it.href} ref={(n) => { links.current[i] = n; }}
            aria-current={byRoute(path) === i && path !== "/" ? "page" : undefined}
            className={`relative px-4 py-2 text-sm transition-colors duration-200 ${i === active ? "text-fg" : "text-muted hover:text-fg"}`}
          >
            {it.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
