import type { Metadata } from "next";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Resume" };

export default function Resume() {
  return (
    <div className="px-6 pb-24 pt-32 md:px-12">
      <h1 className="mb-12 text-5xl font-semibold tracking-tight md:text-7xl">Resume</h1>
      <ul className="max-w-xl divide-y divide-line border-y border-line">
        {site.resumes.map((r) => (
          <li key={r.href}>
            <a href={r.href} download className="flex items-center justify-between py-6 text-xl hover:text-muted">
              {r.label}<span aria-hidden="true">↓</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
