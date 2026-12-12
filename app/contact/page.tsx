 import type { Metadata } from "next";
import Row from "@/components/row";
import { lorem, contactIntro, site } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };

const link =
  "text-fg underline underline-offset-4 decoration-white/30 transition-colors hover:decoration-white";

export default function Contact() {
  return (
    <div className="px-6 pb-24 pt-32 md:px-12">

      <h1 className="mb-12 text-5xl font-semibold tracking-tight md:text-7xl">
        Contact
      </h1>

      <Row title="Get in touch" titleSpan={8}>
        <p className="max-w-[42rem]">{contactIntro}</p>
      </Row>

      {/* Contact links */}
      <div className="grid grid-cols-12 gap-4 border-t border-line py-10">

        <div className="col-span-12 grid grid-cols-1 gap-8 sm:grid-cols-3">

          <div className="space-y-3">
            <p className="text-sm text-muted">Email</p>
            <a href={site.links.email} className={link}>
              jayarthasen31@gmail.com ↗
            </a>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-muted">LinkedIn</p>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              Jayartha Sengupta ↗
            </a>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-muted">GitHub</p>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              JayarthaSengupta ↗
            </a>
          </div>

        </div>
      </div>

    </div>
  );
}
