"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/components/tool-page-layout";
import { OutputPanel } from "@/components/tool-ui";
import { useUsage } from "@/lib/use-usage";
import { Button } from "@/components/ui/button";
import { Plus, Minus } from "lucide-react";

export default function MarkdownTableGeneratorPage() {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const [data, setData] = useState<string[][]>(() =>
    Array.from({ length: 4 }, () => Array.from({ length: 3 }, () => ""))
  );
  const [output, setOutput] = useState("");
  const { trackUse } = useUsage();

  const updateCell = (row: number, col: number, value: string) => {
    const newData = data.map((r) => [...r]);
    newData[row][col] = value;
    setData(newData);
  };

  const addRow = () => {
    setRows(rows + 1);
    setData([...data, Array.from({ length: cols }, () => "")]);
  };

  const removeRow = () => {
    if (rows <= 1) return;
    setRows(rows - 1);
    setData(data.slice(0, -1));
  };

  const addCol = () => {
    setCols(cols + 1);
    setData(data.map((r) => [...r, ""]));
  };

  const removeCol = () => {
    if (cols <= 1) return;
    setCols(cols - 1);
    setData(data.map((r) => r.slice(0, -1)));
  };

  const generate = () => {
    if (!trackUse()) return;
    const headers = data[0].map((h) => h || "Column");
    const separator = headers.map(() => "---");
    let md = `| ${headers.join(" | ")} |\n`;
    md += `| ${separator.join(" | ")} |\n`;

    for (let i = 1; i < data.length; i++) {
      const cells = data[i].map((c) => c || "");
      md += `| ${cells.join(" | ")} |\n`;
    }
    setOutput(md);
  };

  return (
    <ToolPageLayout
      slug="markdown-table-generator"
      title="Markdown Table Generator"
      description="Build Markdown tables visually with a spreadsheet-like interface. Add rows, columns, and export as Markdown."
      howItWorks={[
        "Set the number of rows and columns using the controls.",
        "Fill in the cells — the first row becomes the header.",
        "Click Generate to produce the Markdown table syntax.",
      ]}
      faq={[
        {
          q: "Can I add more rows and columns later?",
          a: "Yes. Use the + and - buttons to add or remove rows and columns at any time. Existing data is preserved.",
        },
        {
          q: "How do I set column alignment?",
          a: "The generated table uses default left alignment. You can manually edit the separator row to add :---: (center) or ---: (right) alignment.",
        },
        {
          q: "Is there a size limit for the table?",
          a: "No hard limit, but very large tables (50+ columns) may be hard to read in Markdown format. Consider using CSV for large datasets.",
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-muted-foreground">Rows:</span>
              <Button variant="outline" size="icon-xs" onClick={removeRow}><Minus className="size-3" /></Button>
              <span className="text-sm font-mono w-6 text-center">{rows}</span>
              <Button variant="outline" size="icon-xs" onClick={addRow}><Plus className="size-3" /></Button>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-muted-foreground">Cols:</span>
              <Button variant="outline" size="icon-xs" onClick={removeCol}><Minus className="size-3" /></Button>
              <span className="text-sm font-mono w-6 text-center">{cols}</span>
              <Button variant="outline" size="icon-xs" onClick={addCol}><Plus className="size-3" /></Button>
            </div>
          </div>
          <div className="overflow-auto border border-border rounded-lg">
            <table className="w-full text-sm">
              <tbody>
                {data.map((row, ri) => (
                  <tr key={ri} className={ri === 0 ? "bg-secondary/50" : ""}>
                    {row.map((cell, ci) => (
                      <td key={ci} className="p-0 border border-border">
                        <input
                          type="text"
                          value={cell}
                          onChange={(e) => updateCell(ri, ci, e.target.value)}
                          placeholder={ri === 0 ? `Header ${ci + 1}` : ""}
                          className="w-full px-2 py-1.5 bg-transparent text-sm focus:outline-none focus:bg-accent/30"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Button onClick={generate} size="sm">Generate Markdown</Button>
        </div>
        <div className="border border-border rounded-lg min-h-[300px] flex flex-col">
          <OutputPanel value={output} filename="table.md" language="Markdown" />
        </div>
      </div>
    </ToolPageLayout>
  );
}
