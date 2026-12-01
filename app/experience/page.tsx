import type { Metadata } from "next";
import Link from "next/link";
import Row from "@/components/row";
import { lorem } from "@/lib/content";

export const metadata: Metadata = { title: "Experience" };

export default function Experience() {
  return (
    <div className="px-6 pb-24 pt-32 md:px-12">
      <h1 className="mb-12 text-5xl font-semibold tracking-tight md:text-7xl">Experience</h1>
      <Row title="Education"><p>B.E. Information Technology, I²IT Pune, 2026.</p></Row>
      <Row title="Professional Experience"><p>To be added.</p></Row>
      <Row title="Certifications"><p>{lorem}</p></Row>
      <Row title="Achievements"><p>{lorem}</p></Row>
      <Row title="Resume"><Link href="/resume" className="text-fg underline underline-offset-4">Download resume</Link></Row>
    </div>
  );
}
