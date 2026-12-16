
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import Row from "@/components/row";
import TechStack from "@/components/tech-stack";
import { projects } from "@/lib/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export const generateStaticParams = () =>
  projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  return {
    title: project?.name,
    description: project?.summary,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((project) => project.slug === slug);

  if (!p) notFound();

  const screenshots = p.media?.screenshots ?? [];
  const diagrams = p.media?.diagrams ?? [];

  const architectureDiagram = diagrams.find(
    (diagram) => diagram.title === "System Architecture"
  );

  const mlDiagram = diagrams.find(
    (diagram) => diagram.title === "Machine Learning Pipeline"
  );

  const remainingDiagrams = diagrams.filter(
    (diagram) =>
      diagram.title !== "System Architecture" &&
      diagram.title !== "Machine Learning Pipeline"
  );

  const dashboard = screenshots[0];
  const supportingScreenshots = screenshots.slice(1);

  return (
    <article className="px-6 pb-24 pt-32 md:px-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/projects"
          className="text-sm text-muted transition-colors hover:text-fg"
        >
          ← All projects
        </Link>

        {/* Introduction */}
        <header className="mt-10">
          <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">
            {p.name}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">
            {p.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <span>{p.category}</span>
            <span>{p.status}</span>

            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg underline underline-offset-4"
            >
              GitHub repository ↗
            </a>
          </div>
        </header>

        {/* Application screenshots */}
        {screenshots.length > 0 && (
          <section className="mt-16">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">
                Application Preview
              </p>
            </div>

            {dashboard && (
              <figure>
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-white/[0.025]">
                  <Image
                    src={dashboard.src}
                    alt={dashboard.alt}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 90vw"
                    className="object-contain"
                  />
                </div>

                <figcaption className="mt-3">
                  <p className="text-sm font-medium">{dashboard.title}</p>
                  {dashboard.caption && (
                    <p className="mt-1 text-sm text-muted">
                      {dashboard.caption}
                    </p>
                  )}
                </figcaption>
              </figure>
            )}

            {supportingScreenshots.length > 0 && (
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {supportingScreenshots.map((image) => (
                  <figure key={image.src} className="min-w-0">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-white/[0.025]">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 30vw"
                        className="object-contain"
                      />
                    </div>

                    <figcaption className="mt-3">
                      <p className="text-sm font-medium">{image.title}</p>
                      {image.caption && (
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {image.caption}
                        </p>
                      )}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Project content */}
        <div className="mt-20 space-y-16">
          {p.details?.map((section) => (
            <Fragment key={section.title}>
              <section
                className="grid gap-5 border-t border-line pt-7 md:grid-cols-[220px_1fr] md:gap-12"
              >
                <h2 className="text-lg font-medium tracking-tight">
                  {section.title}
                </h2>

                <div className="min-w-0 max-w-3xl">
                  {section.paragraphs?.map((paragraph, index) => (
                    <p
                      key={index}
                      className={`text-sm leading-7 text-muted ${
                        index > 0 ? "mt-3" : ""
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="mt-4 space-y-2">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-3 text-sm leading-6 text-muted"
                        >
                          <span className="text-fg">•</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Architecture diagram */}
                  {section.title === "Architecture & Engineering" &&
                    architectureDiagram && (
                      <figure className="mt-8">
                        <div className="relative flex h-[min(65vw,520px)] min-h-[260px] max-h-[520px] items-center justify-center overflow-hidden rounded-xl border border-line bg-white/[0.025] p-4">
                          <Image
                            src={architectureDiagram.src}
                            alt={architectureDiagram.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 70vw"
                            unoptimized={architectureDiagram.src.endsWith(".svg")}
                            className="object-contain p-4"
                          />
                        </div>
                        <figcaption className="mt-3 text-xs text-muted">
                          {architectureDiagram.caption}
                        </figcaption>
                      </figure>
                    )}

                  {/* Machine learning diagram */}
                  {section.title === "Machine Learning" && mlDiagram && (
                    <figure className="mt-8">
                      <div className="relative flex h-[min(65vw,520px)] min-h-[260px] max-h-[520px] items-center justify-center overflow-hidden rounded-xl border border-line bg-white/[0.025] p-4">
                        <Image
                          src={mlDiagram.src}
                          alt={mlDiagram.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 70vw"
                          unoptimized={mlDiagram.src.endsWith(".svg")}
                          className="object-contain p-4"
                        />
                      </div>
                      <figcaption className="mt-3 text-xs text-muted">
                        {mlDiagram.caption}
                      </figcaption>
                    </figure>
                  )}

                  {/* Any additional diagrams */}
                  {section.title === "Machine Learning" &&
                    remainingDiagrams.map((diagram) => (
                      <figure key={diagram.src} className="mt-8">
                        <div className="relative flex h-[min(65vw,520px)] min-h-[260px] max-h-[520px] items-center justify-center overflow-hidden rounded-xl border border-line bg-white/[0.025] p-4">
                          <Image
                            src={diagram.src}
                            alt={diagram.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 70vw"
                            unoptimized={diagram.src.endsWith(".svg")}
                            className="object-contain p-4"
                          />
                        </div>
                        <figcaption className="mt-3 text-xs text-muted">
                          {diagram.caption}
                        </figcaption>
                      </figure>
                    ))}
                </div>
              </section>

              {/* Technology Stack — original components and presentation */}
              {section.title === "Overview" && (
                <Row title="Technology Stack">
                  <TechStack items={p.stack} />
                </Row>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </article>
  );
}
