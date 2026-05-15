import {
  FileText,
  FileDown,
  Code,
  ArrowRightLeft,
  Edit3,
  Braces,
  FileJson,
  Table,
  TableProperties,
  FileType,
  Lock,
  Link,
  LetterText,
  type LucideIcon,
} from "lucide-react";

export type ToolCategory = "pdf" | "markdown" | "data" | "text";

export interface Tool {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  category: ToolCategory;
  icon: LucideIcon;
}

export const categories: Record<ToolCategory, { label: string; emoji: string }> = {
  pdf: { label: "PDF Tools", emoji: "📄" },
  markdown: { label: "Markdown Tools", emoji: "✍️" },
  data: { label: "Data Tools", emoji: "🔧" },
  text: { label: "Text Tools", emoji: "🔤" },
};

export const tools: Tool[] = [
  {
    slug: "pdf-to-markdown",
    name: "PDF to Markdown Converter",
    shortName: "PDF to Markdown",
    description: "Convert PDF documents to clean Markdown format. Extracts text, headings, and structure from PDF files entirely in your browser.",
    category: "pdf",
    icon: FileText,
  },
  {
    slug: "pdf-to-text",
    name: "PDF to Text Extractor",
    shortName: "PDF to Text",
    description: "Extract plain text from PDF files. Fast, private, client-side processing with no file uploads to any server.",
    category: "pdf",
    icon: FileType,
  },
  {
    slug: "markdown-to-pdf",
    name: "Markdown to PDF Converter",
    shortName: "Markdown to PDF",
    description: "Convert Markdown text to downloadable PDF documents. Supports headings, lists, code blocks, and basic formatting.",
    category: "markdown",
    icon: FileDown,
  },
  {
    slug: "markdown-to-html",
    name: "Markdown to HTML Converter",
    shortName: "Markdown to HTML",
    description: "Transform Markdown into clean, semantic HTML. Uses the marked.js library for accurate parsing and rendering.",
    category: "markdown",
    icon: Code,
  },
  {
    slug: "html-to-markdown",
    name: "HTML to Markdown Converter",
    shortName: "HTML to Markdown",
    description: "Convert HTML markup to clean Markdown using Turndown. Preserves headings, links, images, and formatting.",
    category: "markdown",
    icon: ArrowRightLeft,
  },
  {
    slug: "markdown-editor",
    name: "Live Markdown Editor",
    shortName: "Markdown Editor",
    description: "Write Markdown with a live preview side by side. See your formatted output update in real time as you type.",
    category: "markdown",
    icon: Edit3,
  },
  {
    slug: "markdown-table-generator",
    name: "Markdown Table Generator",
    shortName: "Table Generator",
    description: "Build Markdown tables visually with a spreadsheet-like interface. Add rows, columns, and export as Markdown.",
    category: "markdown",
    icon: TableProperties,
  },
  {
    slug: "json-formatter",
    name: "JSON Formatter & Validator",
    shortName: "JSON Formatter",
    description: "Format, validate, minify, and beautify JSON data. Instant syntax error detection with line numbers.",
    category: "data",
    icon: Braces,
  },
  {
    slug: "yaml-to-json",
    name: "YAML to JSON Converter",
    shortName: "YAML ↔ JSON",
    description: "Convert between YAML and JSON formats bidirectionally. Handles nested structures, arrays, and complex types.",
    category: "data",
    icon: FileJson,
  },
  {
    slug: "csv-to-json",
    name: "CSV to JSON Converter",
    shortName: "CSV ↔ JSON",
    description: "Convert CSV data to JSON arrays and back. Uses PapaParse for robust parsing of complex CSV files.",
    category: "data",
    icon: FileJson,
  },
  {
    slug: "csv-to-markdown",
    name: "CSV to Markdown Table",
    shortName: "CSV to Markdown",
    description: "Transform CSV data into formatted Markdown tables. Paste or upload your CSV and get a ready-to-use table.",
    category: "data",
    icon: Table,
  },
  {
    slug: "base64-encode-decode",
    name: "Base64 Encoder & Decoder",
    shortName: "Base64",
    description: "Encode text or files to Base64 and decode Base64 strings back. Supports binary files and UTF-8 text.",
    category: "text",
    icon: Lock,
  },
  {
    slug: "url-encode-decode",
    name: "URL Encoder & Decoder",
    shortName: "URL Encode/Decode",
    description: "Encode and decode URL components. Handles special characters, query parameters, and full URLs.",
    category: "text",
    icon: Link,
  },
  {
    slug: "word-count",
    name: "Word Counter & Text Analyzer",
    shortName: "Word Count",
    description: "Count words, characters, sentences, paragraphs, and estimate reading time. Paste any text to analyze.",
    category: "text",
    icon: LetterText,
  },
];

export function getToolsByCategory(category: ToolCategory): Tool[] {
  return tools.filter((t) => t.category === category);
}

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}
