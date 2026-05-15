"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/components/tool-page-layout";
import { OutputPanel } from "@/components/tool-ui";
import { useUsage } from "@/lib/use-usage";
import { Button } from "@/components/ui/button";

export default function JsonFormatterPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const { trackUse } = useUsage();

  const format = () => {
    if (!input.trim()) return;
    if (!trackUse()) return;
    setError("");
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
      setOutput("");
    }
  };

  const minify = () => {
    if (!input.trim()) return;
    if (!trackUse()) return;
    setError("");
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
      setOutput("");
    }
  };

  const validate = () => {
    if (!input.trim()) return;
    setError("");
    try {
      JSON.parse(input);
      setOutput("Valid JSON");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
      setOutput("");
    }
  };

  return (
    <ToolPageLayout
      slug="json-formatter"
      title="JSON Formatter & Validator"
      description="Format, validate, minify, and beautify JSON data. Instant syntax error detection with line numbers."
      howItWorks={[
        "Paste your JSON data in the input area.",
        "Click Format to beautify, Minify to compress, or Validate to check syntax.",
        "Copy the result or download it as a .json file.",
      ]}
      faq={[
        {
          q: "What counts as valid JSON?",
          a: "Valid JSON must have properly quoted keys, no trailing commas, and use double quotes for strings. This tool follows the RFC 8259 specification.",
        },
        {
          q: "Can this handle large JSON files?",
          a: "Yes. The tool processes JSON entirely in your browser and can handle files up to several megabytes without issues.",
        },
        {
          q: "Does formatting change the data?",
          a: "No. Formatting only adds whitespace and indentation for readability. The data structure and values remain identical.",
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="flex flex-col gap-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='{"key": "value"}'
            className="w-full h-[300px] p-3 rounded-lg border border-input bg-background font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring/50"
          />
          {error && <p className="text-xs text-destructive">{error}</p>}
          <div className="flex gap-2">
            <Button onClick={format} size="sm">Format</Button>
            <Button onClick={minify} size="sm" variant="secondary">Minify</Button>
            <Button onClick={validate} size="sm" variant="secondary">Validate</Button>
          </div>
        </div>
        <div className="border border-border rounded-lg min-h-[300px] flex flex-col">
          <OutputPanel value={output} filename="output.json" language="JSON" />
        </div>
      </div>
    </ToolPageLayout>
  );
}
