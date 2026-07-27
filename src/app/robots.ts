import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/profile/"],
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
          "anthropic-ai",
          "CCBot"
        ],
        allow: "/",
        disallow: ["/api/", "/admin/", "/profile/"],
      }
    ],
    sitemap: "https://farmhour.in/sitemap.xml",
    host: "https://farmhour.in",
  };
}
