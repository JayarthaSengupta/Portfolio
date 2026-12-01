import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { container, EmptyState, PageHeader } from "@/components/ui";
import { LOREM, projects } from "@/content/site";

export const metadata: Metadata = { title: "Projects", description: LOREM, alternates: { canonical: "/projects" } };

export default function Projects() {
  return (
    <>
      <PageHeader title="Projects" intro={LOREM} />
      <div className={`${container} pb-20`}>
        {projects.length === 0 ? (
          <EmptyState title="No projects yet" />
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2">
            {projects.map((p) => <li key={p.slug}><ProjectCard project={p} demo /></li>)}
          </ul>
        )}
      </div>
    </>
  );
}
