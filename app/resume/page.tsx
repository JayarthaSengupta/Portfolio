
"use client";

import { Document, Page, pdfjs } from "react-pdf";
import { useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function Resume() {
  const [numPages, setNumPages] = useState(0);

  function onLoadSuccess(pdf: PDFDocumentProxy) {
    setNumPages(pdf.numPages);
  }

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

      <Document
        file="/JayarthaSengupta_CV.pdf"
        onLoadSuccess={onLoadSuccess}
        className="w-full"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {Array.from(new Array(numPages), (_, index) => (
            <div
              key={`page_${index + 1}`}
              className="flex justify-center border border-line"
            >
              <Page
                pageNumber={index + 1}
                width={600}
                renderTextLayer
                renderAnnotationLayer
              />
            </div>
          ))}
        </div>
      </Document>
    </main>
  );
}
