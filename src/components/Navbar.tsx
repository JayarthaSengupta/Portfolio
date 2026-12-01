"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { nav } from "@/content/site";

function toggleTheme() {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  const light = root.classList.toggle("light");
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
  try { localStorage.setItem("theme", light ? "light" : "dark"); } catch {}
}

// Four links fit on a 360px screen, so there is no collapsed menu.
export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex justify-center px-2">
      <nav aria-label="Main" className="dock flex items-center rounded-full p-1.5">
        <ul className="flex">
          {nav.map(({ href, label }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`press block rounded-full px-2.5 py-2 text-sm font-bold sm:px-4 ${active ? "bg-accent text-on-accent" : "hover:text-accent"}`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
        <button type="button" onClick={toggleTheme} aria-label="Toggle light or dark theme" className="press rounded-full p-2 hover:text-accent">
          <Sun size={18} strokeWidth={2.75} className="hidden [html:not(.light)_&]:block" aria-hidden />
          <Moon size={18} strokeWidth={2.75} className="hidden [html.light_&]:block" aria-hidden />
        </button>
      </nav>
    </header>
  );
}
