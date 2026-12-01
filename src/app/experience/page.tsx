import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { card, container, EmptyState, PageHeader, primaryButton } from "@/components/ui";
import { experienceGroups, LOREM } from "@/content/site";

export const metadata: Metadata = { title: "Experience", description: LOREM, alternates: { canonical: "/experience" } };

export default function Experience() {
  return (
    <>
      <PageHeader title="Experience" intro={LOREM} />
      <div className={`${container} pb-20`}>
        {experienceGroups.map((group) => (
          <Reveal key={group.title} className="grid gap-4 border-t border-line py-10 md:grid-cols-[14rem_1fr]">
            <h2 className="text-xl font-semibold">{group.title}</h2>
            {group.entries.length === 0 ? (
              <EmptyState title="No entries yet" />
            ) : (
              <ul className="space-y-4">
                {group.entries.map((e, i) => (
                  <li key={i} className={card}>
                    <h3 className="font-medium">{e.title}</h3>
                    <p className="font-mono text-xs text-muted">{e.meta}</p>
                    <p className="mt-2 text-sm text-muted">{e.body}</p>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
        <Link href="/resume" className={primaryButton}>View Resume</Link>
      </div>
    </>
  );
}
