"use client";

import { useState, useCallback } from "react";
import { ToolPageLayout } from "@/components/tool-page-layout";
import { OutputPanel } from "@/components/tool-ui";
import { useUsage } from "@/lib/use-usage";

export default function HtmlToMarkdownPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const { trackUse } = useUsage();

  const convert = useCallback(
    async (text: string) => {
      if (!text.trim()) {
        setOutput("");
        return;
      }
      if (!trackUse()) return;
      try {
        const TurndownService = (await import("turndown")).default;
        const turndown = new TurndownService({
          headingStyle: "atx",
          codeBlockStyle: "fenced",
        });
        const markdown = turndown.turndown(text);
        setOutput(markdown);
      } catch (e) {
        setOutput(`Error: ${e instanceof Error ? e.message : "Conversion failed"}`);
      }
    },
    [trackUse]
  );

  return (
    <ToolPageLayout
      slug="html-to-markdown"
      title="HTML to Markdown Converter"
      description="Convert HTML markup to clean Markdown using Turndown. Preserves headings, links, images, and formatting."
      howItWorks={[
        "Paste HTML markup in the input area on the left.",
        "The tool converts it to Markdown using the Turndown library.",
        "Copy the Markdown output or download it as a .md file.",
      ]}
      faq={[
        {
          q: "Does this handle complex HTML like tables?",
          a: "Basic tables are converted. Very complex nested HTML may produce simplified Markdown since not all HTML has a direct Markdown equivalent.",
        },
        {
          q: "Are inline styles preserved?",
          a: "No. Markdown doesn't support inline styles. Only semantic formatting (bold, italic, headings, links) is preserved.",
        },
        {
          q: "Can I paste from a web page?",
          a: "Yes. You can copy HTML source from any web page and paste it here for conversion to Markdown.",
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <textarea
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              convert(e.target.value);
            }}
            placeholder="Paste your HTML here..."
            className="w-full h-[350px] p-3 rounded-lg border border-input bg-background font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring/50"
          />
        </div>
        <div className="border border-border rounded-lg min-h-[350px] flex flex-col">
          <OutputPanel value={output} filename="output.md" language="Markdown" />
        </div>
      </div>
    </ToolPageLayout>
  );
}
