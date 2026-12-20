import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Suchmaschinen und KI-Suchdienste (ChatGPT, Perplexity, Copilot, Gemini) dürfen die Website lesen.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: [
          "Googlebot", "Bingbot", "DuckDuckBot", "Applebot", "Applebot-Extended",
          "OAI-SearchBot", "ChatGPT-User", "GPTBot",
          "PerplexityBot", "Perplexity-User",
          "Google-Extended", "GoogleOther",
          "ClaudeBot", "Claude-SearchBot", "Claude-User",
          "Amazonbot", "YouBot", "MistralAI-User", "CCBot",
        ], allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${siteConfig.website}/sitemap.xml`,
    host: siteConfig.website,
  };
}
