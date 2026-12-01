import type { Metadata } from "next";
import Row from "@/components/row";
import { lorem, site } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };
const link = "text-fg underline underline-offset-4";

export default function Contact() {
  return (
    <div className="px-6 pb-24 pt-32 md:px-12">
      <h1 className="mb-12 text-5xl font-semibold tracking-tight md:text-7xl">Contact</h1>
      <Row title="Get in touch"><p>{lorem}</p></Row>
      <Row title="Email"><a href={site.links.email} className={link}>Email me</a></Row>
      <Row title="LinkedIn"><a href={site.links.linkedin} className={link}>LinkedIn profile</a></Row>
      <Row title="GitHub"><a href={site.links.github} className={link}>GitHub profile</a></Row>
    </div>
  );
}
