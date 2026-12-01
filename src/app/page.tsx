import type { Metadata } from "next";
import Link from "next/link";
import { ContactLinks } from "@/components/ContactLinks";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import { card, container, primaryButton, secondaryButton, Section } from "@/components/ui";
import { experienceGroups, LOREM, projects, site, skillGroups } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className={`${container} py-20 sm:py-28`}>
        <p className="font-mono text-sm text-accent">{site.headline}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">{site.name}</h1>
        <p className="mt-5 max-w-xl text-lg text-muted">{site.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/projects" className={primaryButton}>Explore Projects</Link>
          <Link href="/resume" className={secondaryButton}>View Resume</Link>
        </div>
      </section>

      <Section title="About" href="/about" linkLabel="More about me">
        <p className="max-w-2xl text-muted">{LOREM} {LOREM}</p>
      </Section>

      <Section title="Technical Skills">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <li key={group.title} className={card}>
              <h3 className="font-medium">{group.title}</h3>
              <p className="mt-2 text-sm text-muted">{group.items.join(" · ")}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Featured Projects" href="/projects" linkLabel="All projects">
        <ProjectCarousel projects={projects} />
      </Section>

      <Section title="Experience and Credentials" href="/experience" linkLabel="View experience">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {experienceGroups.map((group) => (
            <li key={group.title} className={card}>
              <h3 className="font-medium">{group.title}</h3>
              <p className="mt-2 text-sm text-muted">{group.entries[0]?.title ?? "No entries yet"}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Contact" href="/contact" linkLabel="Contact page">
        <p className="mb-6 max-w-xl text-muted">{LOREM}</p>
        <ContactLinks />
      </Section>
    </>
  );
}
