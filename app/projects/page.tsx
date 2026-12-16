import type { Metadata } from "next";
import { ProjectGrid } from "@/components/project-card";
import { projects } from "@/lib/projects";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <div className="px-6 pb-24 pt-32 md:px-12">
      <h1 className="mb-12 text-5xl font-semibold tracking-tight md:text-7xl">Projects</h1>
      <ProjectGrid projects={projects} />
    </div>
  );
}
