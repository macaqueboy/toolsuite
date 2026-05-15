"use client";

import { useState, useEffect, useRef } from "react";
import { ToolPageLayout } from "@/components/tool-page-layout";
import { useUsage } from "@/lib/use-usage";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

const defaultMarkdown = `# Hello World

This is a **live Markdown editor**. Start typing to see the preview update in real time.

## Features

- Real-time preview
- GitHub-flavored Markdown
- Code blocks with syntax highlighting

\`\`\`javascript
const greeting = "Hello, ToolSuite!";
console.log(greeting);
\`\`\`

> Blockquotes work too!

| Column 1 | Column 2 |
|----------|----------|
| Cell 1   | Cell 2   |
| Cell 3   | Cell 4   |
`;

export default function MarkdownEditorPage() {
  const [input, setInput] = useState(defaultMarkdown);
  const [html, setHtml] = useState("");
  const previewRef = useRef<HTMLDivElement>(null);
  const { trackUse } = useUsage();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { marked } = await import("marked");
      const result = await marked(input);
      if (!cancelled) setHtml(result);
    })();
    return () => { cancelled = true; };
  }, [input]);

  const copyMarkdown = async () => {
    trackUse();
    await navigator.clipboard.writeText(input);
  };

  return (
    <ToolPageLayout
      slug="markdown-editor"
      title="Live Markdown Editor"
      description="Write Markdown with a live preview side by side. See your formatted output update in real time as you type."
      howItWorks={[
        "Type or paste Markdown in the editor on the left.",
        "The preview on the right updates instantly as you type.",
        "Copy your Markdown or the rendered HTML when done.",
      ]}
      faq={[
        {
          q: "What Markdown syntax is supported?",
          a: "Full GitHub-flavored Markdown including tables, task lists, strikethrough, fenced code blocks, and autolinks.",
        },
        {
          q: "Can I save my work?",
          a: "Use the copy button to copy your Markdown to the clipboard, or download it as a .md file. Content is not persisted between sessions.",
        },
        {
          q: "Is there a word limit?",
          a: "No hard limit. The editor handles large documents smoothly, though very long documents may have slight preview delay.",
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Editor</span>
            <Button variant="ghost" size="icon-xs" onClick={copyMarkdown} aria-label="Copy markdown">
              <Copy className="size-3.5" />
            </Button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-[400px] p-3 rounded-lg border border-input bg-background font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring/50"
            spellCheck={false}
          />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Preview</span>
          <div
            ref={previewRef}
            className="flex-1 h-[400px] overflow-auto p-4 rounded-lg border border-border prose max-w-none text-sm"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>
    </ToolPageLayout>
  );
}
