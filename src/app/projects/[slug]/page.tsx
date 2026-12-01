import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { container, PageHeader, Placeholder, secondaryButton } from "@/components/ui";
import { caseStudySections, LOREM, projects } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

// Only the slugs listed in content/site.ts exist; anything else is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.name, description: project.summary, alternates: { canonical: `/projects/${slug}` } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const others = projects.filter((p) => p.slug !== slug);

  return (
    <article>
      <PageHeader title={project.name} intro={project.summary} />
      <div className={`${container} pb-20`}>
        <p className="font-mono text-xs text-muted">{project.category} · {project.status} · {project.tags.join(", ")}</p>
        <div className="mt-5 mb-10 flex flex-wrap gap-3">
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className={secondaryButton}>GitHub repository</a>
          <Link href="/projects" className={secondaryButton}>Back to Projects</Link>
        </div>
        {caseStudySections.map((title) => (
          <Reveal key={title} className="border-t border-line py-10">
            <h2 className="mb-4 text-xl font-semibold">{title}</h2>
            {title === "Interactive Demo" ? (
              <Placeholder label="Live demo placeholder: not yet available" className="h-72 px-4 text-center" />
            ) : (
              <>
                <p className="max-w-2xl text-muted">{LOREM}</p>
                {title === "Architecture" && <Placeholder label="Architecture diagram" className="mt-5 h-56" />}
              </>
            )}
          </Reveal>
        ))}
        <nav aria-label="Other projects" className="flex flex-wrap gap-3 border-t border-line pt-8">
          {others.map((p) => <Link key={p.slug} href={`/projects/${p.slug}`} className={secondaryButton}>{p.name}</Link>)}
        </nav>
      </div>
    </article>
  );
}
