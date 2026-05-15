"use client";

import { useState, useEffect } from "react";
import { ToolPageLayout } from "@/components/tool-page-layout";

interface Stats {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  readingTime: string;
}

function analyze(text: string): Stats {
  if (!text.trim()) {
    return { words: 0, characters: 0, charactersNoSpaces: 0, sentences: 0, paragraphs: 0, lines: 0, readingTime: "0 sec" };
  }

  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, "").length;
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim()).length;
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim()).length;
  const lines = text.split("\n").length;

  const minutes = Math.floor(words / 200);
  const seconds = Math.round((words % 200) / (200 / 60));
  const readingTime = minutes > 0 ? `${minutes} min ${seconds} sec` : `${seconds} sec`;

  return { words, characters, charactersNoSpaces, sentences, paragraphs, lines, readingTime };
}

export default function WordCountPage() {
  const [input, setInput] = useState("");
  const [stats, setStats] = useState<Stats>(analyze(""));

  useEffect(() => {
    setStats(analyze(input));
  }, [input]);

  return (
    <ToolPageLayout
      slug="word-count"
      title="Word Counter & Text Analyzer"
      description="Count words, characters, sentences, paragraphs, and estimate reading time. Paste any text to analyze."
      howItWorks={[
        "Paste or type text in the input area.",
        "Statistics update in real time as you type.",
        "Reading time is estimated at 200 words per minute (average adult reading speed).",
      ]}
      faq={[
        {
          q: "How is reading time calculated?",
          a: "Reading time is based on an average reading speed of 200 words per minute, which is typical for adult readers of English text.",
        },
        {
          q: "Does this count hyphenated words as one or two?",
          a: "Hyphenated words (like 'well-known') are counted as a single word since they're not separated by whitespace.",
        },
        {
          q: "Are HTML tags or Markdown syntax counted?",
          a: "Yes. This tool counts all characters including markup. For plain text analysis, remove formatting before pasting.",
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste or type your text here..."
            className="w-full h-[350px] p-3 rounded-lg border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring/50"
          />
        </div>
        <div className="border border-border rounded-lg p-4">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Statistics</h3>
          <div className="grid grid-cols-2 gap-4">
            <StatCard label="Words" value={stats.words} />
            <StatCard label="Characters" value={stats.characters} />
            <StatCard label="Characters (no spaces)" value={stats.charactersNoSpaces} />
            <StatCard label="Sentences" value={stats.sentences} />
            <StatCard label="Paragraphs" value={stats.paragraphs} />
            <StatCard label="Lines" value={stats.lines} />
          </div>
          <div className="mt-6 p-3 rounded-md bg-secondary">
            <div className="text-xs text-muted-foreground">Estimated Reading Time</div>
            <div className="text-lg font-semibold font-mono mt-0.5">{stats.readingTime}</div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="p-3 rounded-md bg-secondary/50">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-xl font-semibold font-mono mt-0.5">{value.toLocaleString()}</div>
    </div>
  );
}
