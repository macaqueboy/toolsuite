"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/components/tool-page-layout";
import { OutputPanel } from "@/components/tool-ui";
import { useUsage } from "@/lib/use-usage";
import { Button } from "@/components/ui/button";

export default function CsvToJsonPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"csv-to-json" | "json-to-csv">("csv-to-json");
  const [error, setError] = useState("");
  const { trackUse } = useUsage();

  const convert = async () => {
    if (!input.trim()) return;
    if (!trackUse()) return;
    setError("");
    try {
      const Papa = (await import("papaparse")).default;
      if (mode === "csv-to-json") {
        const result = Papa.parse(input, { header: true, skipEmptyLines: true });
        if (result.errors.length > 0) {
          setError(result.errors[0].message);
        }
        setOutput(JSON.stringify(result.data, null, 2));
      } else {
        const data = JSON.parse(input);
        if (!Array.isArray(data)) {
          setError("JSON must be an array of objects");
          return;
        }
        const csv = Papa.unparse(data);
        setOutput(csv);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Conversion failed");
      setOutput("");
    }
  };

  return (
    <ToolPageLayout
      slug="csv-to-json"
      title="CSV to JSON Converter"
      description="Convert CSV data to JSON arrays and back. Uses PapaParse for robust parsing of complex CSV files."
      howItWorks={[
        "Select the conversion direction: CSV → JSON or JSON → CSV.",
        "Paste your data in the input area.",
        "Click Convert to transform between formats. Headers become JSON keys.",
      ]}
      faq={[
        {
          q: "How are CSV headers handled?",
          a: "The first row is treated as column headers. Each subsequent row becomes a JSON object with header names as keys.",
        },
        {
          q: "Does this handle quoted fields and commas in values?",
          a: "Yes. PapaParse correctly handles quoted fields, escaped quotes, commas within values, and multi-line fields.",
        },
        {
          q: "What JSON structure is needed for JSON → CSV?",
          a: "The JSON must be an array of objects with consistent keys. The keys become CSV column headers.",
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="flex flex-col gap-3">
          <div className="flex gap-2">
            <button
              onClick={() => setMode("csv-to-json")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                mode === "csv-to-json"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              CSV → JSON
            </button>
            <button
              onClick={() => setMode("json-to-csv")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                mode === "json-to-csv"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              JSON → CSV
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "csv-to-json" ? "name,email,age\nJohn,john@example.com,30" : '[{"name":"John","email":"john@example.com"}]'}
            className="w-full h-[300px] p-3 rounded-lg border border-input bg-background font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring/50"
          />
          {error && <p className="text-xs text-destructive">{error}</p>}
          <Button onClick={convert} size="sm">Convert</Button>
        </div>
        <div className="border border-border rounded-lg min-h-[300px] flex flex-col">
          <OutputPanel
            value={output}
            filename={mode === "csv-to-json" ? "output.json" : "output.csv"}
            language={mode === "csv-to-json" ? "JSON" : "CSV"}
          />
        </div>
      </div>
    </ToolPageLayout>
  );
}
