import type { Metadata } from "next";
import Row from "@/components/row";
import { lorem } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <div className="px-6 pb-24 pt-32 md:px-12">
      <h1 className="mb-12 text-5xl font-semibold tracking-tight md:text-7xl">About</h1>
      <Row title="Who I Am"><p>{lorem}</p></Row>
      <Row title="Education"><p>B.E. Information Technology, I²IT Pune, 2026.</p></Row>
      <Row title="Technical Interests"><p>{lorem}</p></Row>
      <Row title="Development Philosophy"><p>{lorem}</p></Row>
    </div>
  );
}
