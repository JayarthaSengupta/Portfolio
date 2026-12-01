import type { Metadata } from "next";
import Link from "next/link";
import { ContactLinks } from "@/components/ContactLinks";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import { row, primaryButton, secondaryButton, Section } from "@/components/ui";
import { experienceGroups, LOREM, projects, site, skillGroups } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="hero relative flex min-h-[calc(100dvh-1rem)] flex-col items-center justify-center overflow-hidden py-24">
        <ul aria-label="Details" className="contents text-xs text-muted">
          {site.specs.map((spec, i) => (
            <li key={spec} className={`absolute max-w-[45%] ${["top-5 left-5", "top-5 right-5 text-right", "bottom-24 left-5", "right-5 bottom-24 text-right"][i]}`}>{spec}</li>
          ))}
        </ul>
        <h1 className="relative w-full text-center text-[19.5vw] leading-[0.85] tracking-tighter uppercase">
          Jayartha <span className="block text-[17.5vw]">Sengupta</span>
          {/* Swap this block for a cut-out photo or object (transparent PNG). */}
          <span aria-hidden className="absolute inset-0 m-auto block h-[24vw] w-[14vw]">
            <span className="hero-float flex h-full items-center justify-center rounded-full border border-line bg-surface text-sm font-normal tracking-normal text-muted normal-case">Image</span>
          </span>
        </h1>
        <p className="mt-10 max-w-md px-4 text-center text-muted">{site.intro}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/projects" className={primaryButton}>Explore Projects</Link>
          <Link href="/resume" className={secondaryButton}>View Resume</Link>
        </div>
      </section>

      <Section title="About" href="/about" linkLabel="More about me">
        <p className="max-w-2xl text-muted">{LOREM} {LOREM}</p>
      </Section>

      <Section title="Technical Skills">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <li key={group.title} className={row}>
              <h3 className="">{group.title}</h3>
              <p className="mt-2 text-sm text-muted">{group.items.join(", ")}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Featured Projects" href="/projects" linkLabel="All projects">
        <ProjectCarousel projects={projects} />
      </Section>

      <Section title="Experience and Credentials" href="/experience" linkLabel="View experience">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {experienceGroups.map((group) => (
            <li key={group.title} className={row}>
              <h3 className="">{group.title}</h3>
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
