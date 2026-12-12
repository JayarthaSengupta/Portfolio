
"use client";

import dynamic from "next/dynamic";

const ResumeViewer = dynamic(
  () => import("./resume-viewer"),
  {
    ssr: false,
    loading: () => (
      <p className="text-sm text-muted">Loading resume...</p>
    ),
  }
);

export default function Resume() {
  return (
    <main className="px-6 pb-24 pt-32 md:px-12">
      <div className="mb-12 flex items-center justify-between">
        <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">
          Resume
        </h1>

        <a
          href="/JayarthaSengupta_CV.pdf"
          download
          className="text-sm text-muted underline underline-offset-4 hover:text-white"
        >
          Download ↓
        </a>
      </div>

      <ResumeViewer />
    </main>
  );
}
