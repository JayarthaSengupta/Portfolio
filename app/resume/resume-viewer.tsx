
"use client";

import { Document, Page, pdfjs } from "react-pdf";
import { useEffect, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function ResumeViewer() {
  const [numPages, setNumPages] = useState(0);
  const [pageWidth, setPageWidth] = useState(600);

  useEffect(() => {
    function updateWidth() {
      setPageWidth(Math.min(600, window.innerWidth - 64));
    }

    updateWidth();
    window.addEventListener("resize", updateWidth);

    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  function onLoadSuccess(pdf: PDFDocumentProxy) {
    setNumPages(pdf.numPages);
  }

  return (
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
              width={pageWidth}
              renderTextLayer
              renderAnnotationLayer
            />
          </div>
        ))}
      </div>
    </Document>
  );
}
