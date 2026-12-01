import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Row from "@/components/row";
import TechStack from "@/components/tech-stack";
import { lorem, projects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p?.name, description: p?.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const text = (titles: string[]) => titles.map((t) => <Row key={t} title={t}><p>{lorem}</p></Row>);

  return (
    <article className="px-6 pb-24 pt-32 md:px-12">
      <Link href="/projects" className="text-sm text-muted hover:text-fg">← All projects</Link>
      <h1 className="mb-6 mt-8 text-5xl font-semibold tracking-tight md:text-8xl">{p.name}</h1>
      <p className="max-w-2xl text-lg text-muted">{p.summary}</p>
      <p className="mt-6 flex flex-wrap gap-x-8 gap-y-1 text-sm text-muted">
        <span>{p.category}</span><span>{p.status}</span>
        <a href={p.github} className="text-fg underline underline-offset-4">GitHub repository</a>
      </p>

      <div className="mt-16">
        {text(["Overview", "Problem Statement", "Proposed Solution", "Architecture"])}
        <Row title="Technology Stack"><TechStack items={p.stack} /></Row>
        {text(["Features"])}
        <Row title="Interactive Demonstration"><p>No live demo yet. Documentation and source code are linked above.</p></Row>
        {text(["Engineering Challenges", "Results and Learnings"])}
      </div>
    </article>
  );
}
