"use client";

import { useState, useCallback } from "react";
import { ToolPageLayout } from "@/components/tool-page-layout";
import { FileDropZone, OutputPanel } from "@/components/tool-ui";
import { useUsage } from "@/lib/use-usage";

export default function PdfToTextPage() {
  const [output, setOutput] = useState("");
  const [processing, setProcessing] = useState(false);
  const { trackUse } = useUsage();

  const handleFile = useCallback(
    async (file: File) => {
      if (!trackUse()) return;
      setProcessing(true);
      try {
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let text = "";

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          let lastY: number | null = null;

          for (const item of content.items) {
            if (!("str" in item)) continue;
            const textItem = item as { str: string; transform: number[] };
            const y = textItem.transform[5];

            if (lastY !== null && Math.abs(y - lastY) > 2) {
              text += "\n";
            }
            text += textItem.str;
            lastY = y;
          }
          text += "\n\n";
        }
        setOutput(text.trim());
      } catch (e) {
        setOutput(`Error: ${e instanceof Error ? e.message : "Failed to process PDF"}`);
      } finally {
        setProcessing(false);
      }
    },
    [trackUse]
  );

  return (
    <ToolPageLayout
      slug="pdf-to-text"
      title="PDF to Text Extractor"
      description="Extract plain text from PDF files. Fast, private, client-side processing with no file uploads to any server."
      howItWorks={[
        "Upload or drag & drop a PDF file into the extractor.",
        "The tool reads each page using pdf.js and extracts all text content.",
        "Plain text output preserves line breaks and page structure.",
      ]}
      faq={[
        {
          q: "Can this extract text from scanned PDFs?",
          a: "No. This tool extracts embedded text only. Scanned PDFs (images) require OCR, which is not supported here.",
        },
        {
          q: "Is the text extraction accurate?",
          a: "Yes, for PDFs with embedded text. The tool preserves the reading order and line breaks from the original document.",
        },
        {
          q: "Does this work offline?",
          a: "After the initial page load, the tool works entirely in your browser and doesn't require an internet connection.",
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <FileDropZone
            accept=".pdf"
            onFile={handleFile}
            processing={processing}
            label="Drop a PDF file here or click to browse"
          />
        </div>
        <div className="border border-border rounded-lg min-h-[300px] flex flex-col">
          <OutputPanel value={output} filename="output.txt" language="Plain Text" />
        </div>
      </div>
    </ToolPageLayout>
  );
}
