
import Link from "next/link";
import { site } from "@/lib/content";

const pages = [
  ["Home", "/"],
  ["Projects", "/projects"],
  ["About", "/about"],
  ["Resume", "/resume"],
  ["Contact", "/contact"],
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line px-6 py-9 md:px-12 md:py-7.5">
      <div className="grid gap-10 md:grid-cols-12 md:gap-4">

        {/* Name */}
        <div className="flex flex-col md:col-span-4 md:h-full">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight md:col-span-4 md:text-4.5xl">{site.name}</h2>
            
            <p className="mt-1 max-w-sm text-sm text-muted">
              {site.role}
            </p><p className="mt-1 text-xs text-muted md:mt-auto md:pt-8">
            © {new Date().getFullYear()} {site.name}
          </p>
          </div>
        </div>

        {/* Connect */}
        <div className="md:col-span-3">
          <p className="mb-4 text-2xl font-medium tracking-tight">
            Connect
          </p>

          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
            <li>
              <a href={site.links.email} className="hover:text-fg">
                Email
              </a>
            </li>
            <li>
              <a href={site.links.linkedin} className="hover:text-fg">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.links.github} className="hover:text-fg">
                GitHub
              </a>
            </li>
          </ul>
        </div>

        {/* Explore */}
        
        <div className="flex flex-col md:col-span-5 md:h-full">
          <div>
            <p className="mb-4 text-2xl font-medium tracking-tight">
              Explore
            </p>

            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
              {pages.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-fg">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <Link
        href="/#home"
        className="mt-8 inline-block text-xs text-muted hover:text-fg md:absolute md:right-12 md:top-12 md:mt-0"
      >
        Back to top ↑
      </Link>
    </footer>
  );
}
