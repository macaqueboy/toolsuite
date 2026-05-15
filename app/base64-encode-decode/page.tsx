"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/components/tool-page-layout";
import { OutputPanel } from "@/components/tool-ui";
import { useUsage } from "@/lib/use-usage";
import { Button } from "@/components/ui/button";
import { FileDropZone } from "@/components/tool-ui";

export default function Base64Page() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [error, setError] = useState("");
  const { trackUse } = useUsage();

  const convert = () => {
    if (!input.trim()) return;
    if (!trackUse()) return;
    setError("");
    try {
      if (mode === "encode") {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input.trim()))));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Conversion failed");
      setOutput("");
    }
  };

  const handleFile = async (file: File) => {
    if (!trackUse()) return;
    setError("");
    try {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        const base64 = result.split(",")[1] || result;
        setOutput(base64);
      };
      reader.readAsDataURL(file);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to read file");
    }
  };

  return (
    <ToolPageLayout
      slug="base64-encode-decode"
      title="Base64 Encoder & Decoder"
      description="Encode text or files to Base64 and decode Base64 strings back. Supports binary files and UTF-8 text."
      howItWorks={[
        "Select Encode or Decode mode.",
        "Paste text in the input area, or drop a file to encode it.",
        "Click Convert to get the Base64 encoded/decoded result.",
      ]}
      faq={[
        {
          q: "Can I encode binary files like images?",
          a: "Yes. Use the file drop zone to upload any file. The tool will produce a Base64 string representation of the binary data.",
        },
        {
          q: "Does this handle UTF-8 text correctly?",
          a: "Yes. The encoder properly handles multi-byte UTF-8 characters including emoji and non-Latin scripts.",
        },
        {
          q: "Why is the Base64 output larger than the input?",
          a: "Base64 encoding increases size by approximately 33% because it represents binary data using only 64 ASCII characters.",
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="flex flex-col gap-3">
          <div className="flex gap-2">
            <button
              onClick={() => setMode("encode")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                mode === "encode"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              Encode
            </button>
            <button
              onClick={() => setMode("decode")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                mode === "decode"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              Decode
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "encode" ? "Enter text to encode..." : "Paste Base64 string to decode..."}
            className="w-full h-[200px] p-3 rounded-lg border border-input bg-background font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring/50"
          />
          {mode === "encode" && (
            <FileDropZone
              onFile={handleFile}
              label="Or drop a file to encode"
            />
          )}
          {error && <p className="text-xs text-destructive">{error}</p>}
          <Button onClick={convert} size="sm">Convert</Button>
        </div>
        <div className="border border-border rounded-lg min-h-[300px] flex flex-col">
          <OutputPanel value={output} filename="output.txt" language="Base64" />
        </div>
      </div>
    </ToolPageLayout>
  );
}
