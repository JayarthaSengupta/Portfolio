import type { Metadata } from "next";
import { ContactLinks } from "@/components/ContactLinks";
import { container, PageHeader } from "@/components/ui";
import { LOREM } from "@/content/site";

export const metadata: Metadata = { title: "Contact", description: LOREM, alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact" intro={LOREM} />
      <div className={`${container} pb-20`}><ContactLinks detailed /></div>
    </>
  );
}
