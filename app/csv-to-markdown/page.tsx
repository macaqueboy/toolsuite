"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/components/tool-page-layout";
import { OutputPanel } from "@/components/tool-ui";
import { useUsage } from "@/lib/use-usage";
import { Button } from "@/components/ui/button";

export default function CsvToMarkdownPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const { trackUse } = useUsage();

  const convert = async () => {
    if (!input.trim()) return;
    if (!trackUse()) return;
    setError("");
    try {
      const Papa = (await import("papaparse")).default;
      const result = Papa.parse(input, { skipEmptyLines: true });
      if (result.errors.length > 0) {
        setError(result.errors[0].message);
      }
      const rows = result.data as string[][];
      if (rows.length < 1) {
        setError("No data found");
        return;
      }

      const headers = rows[0];
      const separator = headers.map(() => "---");
      let md = `| ${headers.join(" | ")} |\n`;
      md += `| ${separator.join(" | ")} |\n`;

      for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        const cells = headers.map((_, j) => row[j] || "");
        md += `| ${cells.join(" | ")} |\n`;
      }

      setOutput(md);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Conversion failed");
      setOutput("");
    }
  };

  return (
    <ToolPageLayout
      slug="csv-to-markdown"
      title="CSV to Markdown Table"
      description="Transform CSV data into formatted Markdown tables. Paste or upload your CSV and get a ready-to-use table."
      howItWorks={[
        "Paste your CSV data in the input area.",
        "Click Convert to generate a Markdown table.",
        "The first row becomes the table header, with proper alignment separators.",
      ]}
      faq={[
        {
          q: "Does the first row need to be headers?",
          a: "Yes. The first row of your CSV is used as the Markdown table header row. All subsequent rows become data rows.",
        },
        {
          q: "Can I control column alignment?",
          a: "Currently all columns are left-aligned. You can manually edit the separator row (---) to add alignment markers (:--- or :---:).",
        },
        {
          q: "What if my CSV has inconsistent columns?",
          a: "Missing values are filled with empty cells. Extra values beyond the header count are ignored.",
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="flex flex-col gap-3">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="name,email,role&#10;John,john@example.com,Admin&#10;Jane,jane@example.com,User"
            className="w-full h-[300px] p-3 rounded-lg border border-input bg-background font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring/50"
          />
          {error && <p className="text-xs text-destructive">{error}</p>}
          <Button onClick={convert} size="sm">Convert to Markdown Table</Button>
        </div>
        <div className="border border-border rounded-lg min-h-[300px] flex flex-col">
          <OutputPanel value={output} filename="table.md" language="Markdown" />
        </div>
      </div>
    </ToolPageLayout>
  );
}
