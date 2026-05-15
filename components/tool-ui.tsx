"use client";

import { useCallback, useState } from "react";
import { Copy, Download, Upload, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FileDropZoneProps {
  accept?: string;
  maxSizeMB?: number;
  onFile: (file: File) => void;
  label?: string;
  processing?: boolean;
}

export function FileDropZone({
  accept,
  maxSizeMB = 10,
  onFile,
  label = "Drop file here or click to browse",
  processing = false,
}: FileDropZoneProps) {
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    (file: File) => {
      setError(null);
      if (file.size > maxSizeMB * 1024 * 1024) {
        setError(`File exceeds ${maxSizeMB}MB limit`);
        return;
      }
      setFileName(file.name);
      setFileSize(file.size);
      onFile(file);
    },
    [maxSizeMB, onFile]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const clear = () => {
    setFileName(null);
    setFileSize(0);
    setError(null);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      className={cn(
        "relative border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer",
        dragOver
          ? "border-primary bg-primary/5"
          : "border-border hover:border-muted-foreground/50"
      )}
    >
      <input
        type="file"
        accept={accept}
        onChange={handleInput}
        className="absolute inset-0 opacity-0 cursor-pointer"
      />
      {processing ? (
        <div className="flex flex-col items-center gap-2 py-2">
          <Loader2 className="size-6 animate-spin text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Processing...</span>
        </div>
      ) : fileName ? (
        <div className="flex items-center justify-center gap-2 py-2">
          <Upload className="size-4 text-muted-foreground" />
          <span className="text-sm font-medium truncate max-w-[200px]">
            {fileName}
          </span>
          <span className="text-xs text-muted-foreground">
            ({(fileSize / 1024).toFixed(1)} KB)
          </span>
          <button
            onClick={(e) => {
              e.preventDefault();
              clear();
            }}
            className="p-0.5 rounded hover:bg-accent"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2 py-2">
          <Upload className="size-6 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">{label}</span>
          <span className="text-xs text-muted-foreground">
            Max {maxSizeMB}MB
          </span>
        </div>
      )}
      {error && (
        <p className="text-xs text-destructive mt-2">{error}</p>
      )}
    </div>
  );
}

interface OutputPanelProps {
  value: string;
  filename?: string;
  language?: string;
}

export function OutputPanel({ value, filename = "output.txt", language }: OutputPanelProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const download = () => {
    const blob = new Blob([value], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-3 py-2 border-b border-border">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Output {language && `(${language})`}
        </span>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={copy}
            disabled={!value}
            aria-label="Copy to clipboard"
          >
            <Copy className="size-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={download}
            disabled={!value}
            aria-label="Download file"
          >
            <Download className="size-3.5" />
          </Button>
        </div>
      </div>
      {copied && (
        <div className="px-3 py-1 text-xs text-primary bg-primary/5">
          Copied!
        </div>
      )}
      <pre className="flex-1 overflow-auto p-3 text-sm font-mono whitespace-pre-wrap break-words text-foreground">
        {value || <span className="text-muted-foreground italic">Output will appear here...</span>}
      </pre>
    </div>
  );
}

interface AdSlotProps {
  position: "top" | "bottom";
}

export function AdSlot({ position }: AdSlotProps) {
  return (
    <div
      className={cn(
        "ad-slot border border-dashed border-border rounded-md flex items-center justify-center text-xs text-muted-foreground/50",
        position === "top" ? "h-16 mb-4" : "h-20 mt-8"
      )}
    >
      Ad Space
    </div>
  );
}
