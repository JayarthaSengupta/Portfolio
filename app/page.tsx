import Link from "next/link";
import ProjectsShowcase from "@/components/projects-showcase";
import TechRibbons from "@/components/tech-ribbons";
import { contactIntro, lorem, site } from "@/lib/content";
import { projects } from "@/lib/projects";

const link = "underline underline-offset-4 decoration-white/30 hover:decoration-white";

export default function Home() {
  return (
    <>
      <section id="home" className="hero-stage flex min-h-svh flex-col justify-end px-6 pb-12 pt-32 md:px-12">
        <h1 className="hero-name">Jayartha<br />Sengupta</h1>
        <div className="mt-10 grid gap-8 md:grid-cols-12">
          <p className="text-lg text-muted md:col-span-6">{site.role}<br />{site.tagline}</p>
          <p className="flex gap-8 md:col-span-6 md:justify-end">
            <Link href="/projects" className={link}>Explore Projects</Link>
            <Link href="/resume" className={link}>View Resume</Link>
          </p>
        </div>
      </section>

      <section id="projects" className="border-t border-line"><ProjectsShowcase projects={projects} /></section>

      <section id="about" className="border-t border-line px-6 pt-24 pb-1.5 md:px-12">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 className="text-3xl font-semibold tracking-tight md:col-span-4 md:text-5xl">About</h2>
          <div className="max-w-2xl space-y-4 text-muted md:col-span-8">
            <p>
              I'm naturally curious, drawn to understanding how things work and 
              exploring ideas across different fields. I enjoy turning that curiosity 
              into something tangible through engineering, combining analytical 
              thinking with creativity to build systems that are both functional and 
              thoughtfully designed.
            </p>
            <p>
              <strong>Bachelor of Engineering in Information Technology</strong>, 
            <span className="line-gap" />
            International Institute of Information Technology, Pune.</p>
            <p><Link href="/about" className={link}>More about me</Link></p>
          </div>
        </div>
        <h2 className="mb-10 mt-32 text-3xl font-semibold tracking-tight md:text-5xl">Technical Landscape</h2>
        <TechRibbons />
      </section>

      <section id="Contact" className="border-t border-line px-6 py-24 md:px-12">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 className="text-3xl font-semibold tracking-tight md:col-span-4 md:text-5xl">Contact</h2>
          <div className="max-w-3xl space-y-4 text-muted md:col-span-8">
            <h3>{contactIntro}</h3>
            <p className="flex flex-wrap gap-x-8 gap-y-2">
              <a href={site.links.email} className={link}>Email</a>
              <a href={site.links.linkedin} className={link}>LinkedIn</a>
              <a href={site.links.github} className={link}>GitHub</a>
              <Link href="/contact" className={link}>Contact page</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
