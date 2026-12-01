import type { Metadata } from "next";
import { Download } from "lucide-react";
import { container, PageHeader, primaryButton, secondaryButton } from "@/components/ui";
import { LOREM, site } from "@/content/site";

export const metadata: Metadata = { title: "Resume", description: LOREM, alternates: { canonical: "/resume" } };

export default function Resume() {
  return (
    <>
      <PageHeader title="Resume" intro={LOREM} />
      <div className={`${container} pb-20`}>
        <div className="mb-6 flex flex-wrap gap-3">
          <a href={site.resume} download className={primaryButton}><Download size={16} strokeWidth={2.5} aria-hidden /> Download PDF</a>
          <a href={site.resume} target="_blank" className={secondaryButton}>Open in new tab</a>
        </div>
        {/* Some mobile browsers cannot preview PDFs inline; the buttons above still work. */}
        <object data={site.resume} type="application/pdf" aria-label="Resume preview" className="h-[75dvh] w-full rounded-2xl border border-line bg-surface">
          <p className="p-6 text-muted">Preview unavailable in this browser. Use the buttons above.</p>
        </object>
      </div>
    </>
  );
}
