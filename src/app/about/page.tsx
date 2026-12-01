import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { container, PageHeader } from "@/components/ui";
import { aboutSections, LOREM } from "@/content/site";

export const metadata: Metadata = { title: "About", description: LOREM, alternates: { canonical: "/about" } };

export default function About() {
  return (
    <>
      <PageHeader title="About" intro={LOREM} />
      <div className={`${container} pb-20`}>
        {aboutSections.map((title) => (
          <Reveal key={title} className="grid gap-3 border-t border-line py-10 md:grid-cols-[14rem_1fr]">
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="max-w-2xl text-muted">{LOREM} {LOREM}</p>
          </Reveal>
        ))}
      </div>
    </>
  );
}
