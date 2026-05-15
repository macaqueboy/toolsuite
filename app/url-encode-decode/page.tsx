"use client";

import { useState } from "react";
import { ToolPageLayout } from "@/components/tool-page-layout";
import { OutputPanel } from "@/components/tool-ui";
import { useUsage } from "@/lib/use-usage";
import { Button } from "@/components/ui/button";

export default function UrlEncodePage() {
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
        setOutput(encodeURIComponent(input));
      } else {
        setOutput(decodeURIComponent(input.trim()));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Conversion failed");
      setOutput("");
    }
  };

  return (
    <ToolPageLayout
      slug="url-encode-decode"
      title="URL Encoder & Decoder"
      description="Encode and decode URL components. Handles special characters, query parameters, and full URLs."
      howItWorks={[
        "Select Encode or Decode mode.",
        "Paste your text or URL-encoded string in the input area.",
        "Click Convert to encode special characters or decode percent-encoded strings.",
      ]}
      faq={[
        {
          q: "What characters get encoded?",
          a: "All characters except A-Z, a-z, 0-9, and - _ . ~ are percent-encoded. This includes spaces (→ %20), ampersands (→ %26), and non-ASCII characters.",
        },
        {
          q: "Should I encode the full URL or just parameters?",
          a: "Usually just the parameter values. Encoding a full URL would also encode the :// and / characters, making it invalid.",
        },
        {
          q: "Does this handle Unicode characters?",
          a: "Yes. Unicode characters are properly encoded as UTF-8 byte sequences in percent-encoding format.",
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
            placeholder={mode === "encode" ? "Enter text to URL-encode..." : "Paste URL-encoded string..."}
            className="w-full h-[250px] p-3 rounded-lg border border-input bg-background font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring/50"
          />
          {error && <p className="text-xs text-destructive">{error}</p>}
          <Button onClick={convert} size="sm">Convert</Button>
        </div>
        <div className="border border-border rounded-lg min-h-[300px] flex flex-col">
          <OutputPanel value={output} filename="output.txt" />
        </div>
      </div>
    </ToolPageLayout>
  );
}
