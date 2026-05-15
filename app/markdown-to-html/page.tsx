"use client";

import { useState, useCallback } from "react";
import { ToolPageLayout } from "@/components/tool-page-layout";
import { OutputPanel } from "@/components/tool-ui";
import { useUsage } from "@/lib/use-usage";

export default function MarkdownToHtmlPage() {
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
        const { marked } = await import("marked");
        const html = await marked(text);
        setOutput(html);
      } catch (e) {
        setOutput(`Error: ${e instanceof Error ? e.message : "Conversion failed"}`);
      }
    },
    [trackUse]
  );

  return (
    <ToolPageLayout
      slug="markdown-to-html"
      title="Markdown to HTML Converter"
      description="Transform Markdown into clean, semantic HTML. Uses the marked.js library for accurate parsing and rendering."
      howItWorks={[
        "Paste or type Markdown in the input area on the left.",
        "The tool parses your Markdown using marked.js and generates semantic HTML.",
        "Copy the HTML output or download it as a file.",
      ]}
      faq={[
        {
          q: "Does this produce valid HTML5?",
          a: "Yes. The output is clean, semantic HTML5 that can be used directly in web pages or email templates.",
        },
        {
          q: "Are GitHub-flavored Markdown extensions supported?",
          a: "Yes. Tables, task lists, strikethrough, and fenced code blocks are all supported via marked.js GFM mode.",
        },
        {
          q: "Can I use this for email HTML?",
          a: "The output is valid HTML but doesn't include inline styles. You may need to add CSS for email client compatibility.",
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
            placeholder="Paste your Markdown here..."
            className="w-full h-[350px] p-3 rounded-lg border border-input bg-background font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring/50"
          />
        </div>
        <div className="border border-border rounded-lg min-h-[350px] flex flex-col">
          <OutputPanel value={output} filename="output.html" language="HTML" />
        </div>
      </div>
    </ToolPageLayout>
  );
}
