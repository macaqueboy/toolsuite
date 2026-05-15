# ToolSuite

Free, private, browser-based document and text conversion tools. All processing happens client-side — your files never leave your device.

## Tools

- **PDF to Markdown** — Convert PDF documents to Markdown
- **PDF to Text** — Extract plain text from PDFs
- **Markdown to PDF** — Generate PDFs from Markdown
- **Markdown to HTML** — Convert Markdown to semantic HTML
- **HTML to Markdown** — Convert HTML to Markdown with Turndown
- **Markdown Editor** — Live editor with split preview
- **Markdown Table Generator** — Visual table builder
- **JSON Formatter** — Format, validate, and minify JSON
- **YAML ↔ JSON** — Bidirectional YAML/JSON conversion
- **CSV ↔ JSON** — Convert between CSV and JSON
- **CSV to Markdown** — Generate Markdown tables from CSV
- **Base64 Encode/Decode** — Encode/decode text and files
- **URL Encode/Decode** — Encode/decode URL components
- **Word Counter** — Word, character, and reading time analysis

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Docker

```bash
docker build -t toolsuite .
docker run -p 3000:3000 toolsuite
```

## Stack

- Next.js 15 + TypeScript + Tailwind CSS + shadcn/ui
- Client-side processing (pdf.js, marked, turndown, PapaParse, js-yaml)
- No API keys or server-side processing required

## Environment Variables

See `.env.example`. No variables are required for basic operation.
