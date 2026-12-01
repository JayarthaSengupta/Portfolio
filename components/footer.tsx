import Link from "next/link";
import { site } from "@/lib/content";

const pages = [["Home", "/"], ["Projects", "/projects"], ["About", "/about"], ["Experience", "/experience"], ["Resume", "/resume"], ["Contact", "/contact"]];

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-16 md:px-12">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="text-xl font-semibold">{site.name}</p>
          <p className="mt-2 max-w-sm text-muted">{site.role}</p>
        </div>
        <ul className="grid grid-cols-2 gap-2 md:col-span-3">
          {pages.map(([l, h]) => <li key={h}><Link href={h} className="text-muted hover:text-fg">{l}</Link></li>)}
        </ul>
        <ul className="space-y-2 md:col-span-3">
          <li><a href={site.links.github} className="text-muted hover:text-fg">GitHub</a></li>
          <li><a href={site.links.linkedin} className="text-muted hover:text-fg">LinkedIn</a></li>
          <li><a href={site.links.email} className="text-muted hover:text-fg">Email</a></li>
        </ul>
      </div>
      <p className="mt-16 text-sm text-muted">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
