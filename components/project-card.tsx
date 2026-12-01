import Link from "next/link";
import type { Project } from "@/lib/content";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <Link href={`/projects/${p.slug}`} className="card">
      <div className="card-media" aria-hidden="true" />
      <div className="flex flex-1 flex-col gap-2 px-3 pb-3 pt-4">
        <p className="text-sm text-muted">{p.category}</p>
        <h3 className="text-2xl font-semibold tracking-tight">{p.name}</h3>
        <p className="text-sm text-muted">{p.summary}</p>
        <p className="mt-auto flex flex-wrap gap-x-4 pt-3 text-sm">
          {p.stack.map((t) => <span key={t.name}>{t.name}</span>)}
        </p>
        <p className="text-xs text-muted">{p.status}</p>
      </div>
    </Link>
  );
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => <li key={p.slug}><ProjectCard p={p} /></li>)}
    </ul>
  );
}
