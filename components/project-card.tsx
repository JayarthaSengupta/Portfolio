import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ p }: { p: Project }) {
  const cover = p.media?.cardImage;

  return (
    <Link href={`/projects/${p.slug}`} className="card">
      <div className="card-media relative overflow-hidden">
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_20%_0%,rgb(160_175_255_/_0.12),transparent_60%)]" />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 px-3 pb-3 pt-4">
        <p className="text-xs text-muted">{p.category}</p>

        <h3 className="text-2xl font-semibold tracking-tight">{p.name}</h3>

        <p className="line-clamp-2 text-sm leading-relaxed text-muted">
          {p.cardSummary ?? p.summary}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          {p.stack.slice(0, 4).map((tech) => (
            <span
              key={tech.name}
              className="rounded-full border border-line px-2.5 py-1 text-xs text-muted"
            >
              {tech.name}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <li key={p.slug}>
          <ProjectCard p={p} />
        </li>
      ))}
    </ul>
  );
}