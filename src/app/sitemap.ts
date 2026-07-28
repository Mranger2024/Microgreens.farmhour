import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://microgreens.farmhour.in";
  const currentDate = new Date();

  const routes = [
    { url: "", priority: 1.0, changeFreq: "daily" },
    { url: "/shop", priority: 0.9, changeFreq: "daily" },
    { url: "/subscriptions", priority: 0.9, changeFreq: "daily" },
    { url: "/what-are-microgreens", priority: 0.8, changeFreq: "weekly" },
    { url: "/about", priority: 0.8, changeFreq: "monthly" },
    { url: "/blogs", priority: 0.8, changeFreq: "daily" },
    { url: "/faq", priority: 0.7, changeFreq: "weekly" },
    { url: "/contact", priority: 0.7, changeFreq: "monthly" },
    { url: "/privacy-policy", priority: 0.3, changeFreq: "yearly" },
    { url: "/terms", priority: 0.3, changeFreq: "yearly" },
    { url: "/delivery-policy", priority: 0.5, changeFreq: "monthly" }
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.url}`,
    lastModified: currentDate,
    changeFrequency: route.changeFreq as "daily" | "weekly" | "monthly" | "yearly",
    priority: route.priority,
  }));
}
