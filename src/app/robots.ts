import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

const publicAccess = {
  allow: "/",
  disallow: ["/api/"],
};

const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", ...publicAccess },
      { userAgent: aiCrawlers, ...publicAccess },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
