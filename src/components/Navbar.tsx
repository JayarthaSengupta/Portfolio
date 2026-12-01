"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { nav, site } from "@/content/site";

function toggleTheme() {
  const light = document.documentElement.classList.toggle("light");
  try { localStorage.setItem("theme", light ? "light" : "dark"); } catch {}
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const links = nav.map(({ href, label }) => {
    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return (
      <li key={href}>
        <Link
          href={href}
          onClick={() => setOpen(false)}
          aria-current={active ? "page" : undefined}
          className={`block rounded-full px-4 py-2 text-sm ${active ? "bg-surface text-accent" : "text-muted hover:text-text"}`}
        >
          {label}
        </Link>
      </li>
    );
  });

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link href="/" onClick={() => setOpen(false)} className="font-semibold tracking-tight">
          {site.name}
        </Link>
        <div className="flex items-center gap-1">
          <ul className="hidden gap-1 md:flex">{links}</ul>
          <button type="button" onClick={toggleTheme} aria-label="Toggle light or dark theme" className="rounded-full p-2 hover:text-accent">
            <Sun size={18} className="hidden [html:not(.light)_&]:block" aria-hidden />
            <Moon size={18} className="hidden [html.light_&]:block" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-full p-2 md:hidden"
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="space-y-1 border-t border-line p-3 md:hidden">{links}</ul>
      )}
    </header>
  );
}
