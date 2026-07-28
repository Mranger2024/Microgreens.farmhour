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
    sitemap: "https://microgreens.farmhour.in/sitemap.xml",
    host: "https://microgreens.farmhour.in",
  };
}
