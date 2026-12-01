import Link from "next/link";
import type { Project } from "@/content/site";
import { Placeholder } from "./ui";

type Props = Omit<React.ComponentProps<typeof Link>, "href"> & { project: Project; demo?: boolean };

// The whole card is one link.
export function ProjectCard({ project, demo = false, className = "", ...rest }: Props) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`flex h-full flex-col gap-3 rounded-2xl border border-line bg-surface p-5 hover:border-accent ${className}`}
      draggable={false}
      {...rest}
    >
      <Placeholder label="Preview image" className="h-32 shrink-0" />
      <p className="font-mono text-xs text-muted">{project.category}</p>
      <h3 className="text-xl font-semibold">{project.name}</h3>
      <p className="line-clamp-2 text-sm text-muted">{project.summary}</p>
      <ul className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag} className="rounded-full border border-line px-2.5 py-0.5 text-xs">{tag}</li>
        ))}
      </ul>
      {demo && <Placeholder label="Live demo placeholder" className="h-24" />}
      <p className="mt-auto flex justify-between gap-2 text-xs">
        <span className="text-muted">{project.status}</span>
        <span className="font-medium text-accent">View project</span>
      </p>
    </Link>
  );
}
