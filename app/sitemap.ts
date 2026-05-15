import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://tools.galeia.top";

  const tools = [
    "pdf-to-markdown",
    "pdf-to-text",
    "markdown-to-pdf",
    "markdown-to-html",
    "html-to-markdown",
    "markdown-editor",
    "markdown-table-generator",
    "json-formatter",
    "yaml-to-json",
    "csv-to-json",
    "csv-to-markdown",
    "base64-encode-decode",
    "url-encode-decode",
    "word-count",
  ];

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...tools.map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
