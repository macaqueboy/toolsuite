"use client";

import { useState, useCallback } from "react";
import { ToolPageLayout } from "@/components/tool-page-layout";
import { FileDropZone, OutputPanel } from "@/components/tool-ui";
import { useUsage } from "@/lib/use-usage";

export default function PdfToMarkdownPage() {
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
        let markdown = "";

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          let lastY: number | null = null;
          let line = "";

          for (const item of content.items) {
            if (!("str" in item)) continue;
            const textItem = item as { str: string; transform: number[]; height: number };
            const y = textItem.transform[5];

            if (lastY !== null && Math.abs(y - lastY) > textItem.height * 0.5) {
              if (line.trim()) {
                const trimmed = line.trim();
                if (textItem.height > 16) {
                  markdown += `## ${trimmed}\n\n`;
                } else if (textItem.height > 13) {
                  markdown += `### ${trimmed}\n\n`;
                } else {
                  markdown += trimmed + "\n\n";
                }
              }
              line = "";
            }
            line += textItem.str + " ";
            lastY = y;
          }
          if (line.trim()) {
            markdown += line.trim() + "\n\n";
          }
          if (i < pdf.numPages) {
            markdown += "---\n\n";
          }
        }
        setOutput(markdown.trim());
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
      slug="pdf-to-markdown"
      title="PDF to Markdown Converter"
      description="Convert PDF documents to clean Markdown format. All processing happens in your browser — your files never leave your device."
      howItWorks={[
        "Upload or drag & drop a PDF file into the converter.",
        "The tool extracts text content using pdf.js, detecting headings by font size.",
        "Formatted Markdown output is generated with proper heading levels and paragraphs.",
      ]}
      faq={[
        {
          q: "Is my PDF uploaded to a server?",
          a: "No. All processing happens entirely in your browser using pdf.js. Your file never leaves your device.",
        },
        {
          q: "Does this preserve images from the PDF?",
          a: "This tool extracts text content only. Images, charts, and embedded graphics are not included in the Markdown output.",
        },
        {
          q: "What's the maximum file size?",
          a: "The tool supports files up to 10MB. For larger files, consider splitting the PDF first.",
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
          <OutputPanel value={output} filename="output.md" language="Markdown" />
        </div>
      </div>
    </ToolPageLayout>
  );
}
