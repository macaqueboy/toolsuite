"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/components/tool-page-layout";
import { OutputPanel } from "@/components/tool-ui";
import { useUsage } from "@/lib/use-usage";
import { Button } from "@/components/ui/button";

export default function YamlToJsonPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"yaml-to-json" | "json-to-yaml">("yaml-to-json");
  const [error, setError] = useState("");
  const { trackUse } = useUsage();

  const convert = async () => {
    if (!input.trim()) return;
    if (!trackUse()) return;
    setError("");
    try {
      const yaml = await import("js-yaml");
      if (mode === "yaml-to-json") {
        const parsed = yaml.load(input);
        setOutput(JSON.stringify(parsed, null, 2));
      } else {
        const parsed = JSON.parse(input);
        setOutput(yaml.dump(parsed, { indent: 2 }));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Conversion failed");
      setOutput("");
    }
  };

  return (
    <ToolPageLayout
      slug="yaml-to-json"
      title="YAML to JSON Converter"
      description="Convert between YAML and JSON formats bidirectionally. Handles nested structures, arrays, and complex types."
      howItWorks={[
        "Select the conversion direction: YAML → JSON or JSON → YAML.",
        "Paste your input data in the text area.",
        "Click Convert to transform between formats instantly.",
      ]}
      faq={[
        {
          q: "Does this support all YAML features?",
          a: "Most standard YAML features are supported including anchors, multi-line strings, and complex nested structures. Custom tags are not supported.",
        },
        {
          q: "Are comments preserved when converting YAML to JSON?",
          a: "No. JSON doesn't support comments, so YAML comments are stripped during conversion. Converting back won't restore them.",
        },
        {
          q: "Can I convert YAML with multiple documents?",
          a: "Currently only single-document YAML is supported. Multi-document YAML (separated by ---) will only convert the first document.",
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="flex flex-col gap-3">
          <div className="flex gap-2">
            <button
              onClick={() => setMode("yaml-to-json")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                mode === "yaml-to-json"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              YAML → JSON
            </button>
            <button
              onClick={() => setMode("json-to-yaml")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                mode === "json-to-yaml"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              JSON → YAML
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "yaml-to-json" ? "Paste YAML here..." : "Paste JSON here..."}
            className="w-full h-[300px] p-3 rounded-lg border border-input bg-background font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring/50"
          />
          {error && <p className="text-xs text-destructive">{error}</p>}
          <Button onClick={convert} size="sm">Convert</Button>
        </div>
        <div className="border border-border rounded-lg min-h-[300px] flex flex-col">
          <OutputPanel
            value={output}
            filename={mode === "yaml-to-json" ? "output.json" : "output.yaml"}
            language={mode === "yaml-to-json" ? "JSON" : "YAML"}
          />
        </div>
      </div>
    </ToolPageLayout>
  );
}
