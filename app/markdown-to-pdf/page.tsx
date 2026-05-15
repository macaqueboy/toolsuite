"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/components/tool-page-layout";
import { OutputPanel } from "@/components/tool-ui";
import { useUsage } from "@/lib/use-usage";
import { Button } from "@/components/ui/button";

export default function MarkdownToPdfPage() {
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("");
  const { trackUse } = useUsage();

  const convert = async () => {
    if (!input.trim()) return;
    if (!trackUse()) return;
    setStatus("Generating PDF...");
    try {
      const { marked } = await import("marked");
      const html = await marked(input);
      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; padding: 40px; line-height: 1.6; max-width: 800px; margin: 0 auto; }
            h1 { font-size: 24px; margin-top: 24px; }
            h2 { font-size: 20px; margin-top: 20px; }
            h3 { font-size: 16px; margin-top: 16px; }
            code { background: #f4f4f4; padding: 2px 6px; border-radius: 3px; font-size: 14px; }
            pre { background: #f4f4f4; padding: 16px; border-radius: 6px; overflow-x: auto; }
            pre code { background: none; padding: 0; }
            blockquote { border-left: 3px solid #ddd; margin-left: 0; padding-left: 16px; color: #666; }
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background: #f4f4f4; }
          </style>
        </head>
        <body>${html}</body>
        </html>
      `;

      const { default: html2pdf } = await import("html2pdf.js");
      const container = document.createElement("div");
      container.innerHTML = htmlContent;
      document.body.appendChild(container);

      await html2pdf()
        .set({
          margin: 10,
          filename: "output.pdf",
          html2canvas: { scale: 2 },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        })
        .from(container.querySelector("body") || container)
        .save();

      document.body.removeChild(container);
      setStatus("PDF downloaded!");
      setTimeout(() => setStatus(""), 3000);
    } catch (e) {
      setStatus(`Error: ${e instanceof Error ? e.message : "Failed to generate PDF"}`);
    }
  };

  return (
    <ToolPageLayout
      slug="markdown-to-pdf"
      title="Markdown to PDF Converter"
      description="Convert Markdown text to downloadable PDF documents. Supports headings, lists, code blocks, and basic formatting."
      howItWorks={[
        "Paste or type your Markdown content in the input area.",
        "Click Convert to generate a styled PDF from your Markdown.",
        "The PDF is generated in your browser and downloaded automatically.",
      ]}
      faq={[
        {
          q: "What Markdown features are supported?",
          a: "Headings, bold, italic, links, code blocks, blockquotes, lists, tables, and horizontal rules are all supported.",
        },
        {
          q: "Can I customize the PDF styling?",
          a: "The PDF uses a clean, readable default style. Custom styling is not currently supported but may be added in a future update.",
        },
        {
          q: "Is there a size limit?",
          a: "There's no hard limit on input size, but very large documents may take longer to render. The tool works best with documents under 50 pages.",
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="flex flex-col gap-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your Markdown here..."
            className="w-full h-[300px] p-3 rounded-lg border border-input bg-background font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring/50"
          />
          <Button onClick={convert} disabled={!input.trim()}>
            Convert to PDF
          </Button>
        </div>
        <div className="border border-border rounded-lg min-h-[300px] flex flex-col">
          <OutputPanel
            value={status || "PDF will be downloaded when you click Convert."}
            filename="output.pdf"
            language="PDF"
          />
        </div>
      </div>
    </ToolPageLayout>
  );
}
