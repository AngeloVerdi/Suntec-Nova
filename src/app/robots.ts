import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// Suchmaschinen und KI-Suchdienste (ChatGPT, Perplexity, Copilot, Gemini) dürfen die Website lesen.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "Google-Extended", "ClaudeBot", "Applebot"], allow: "/" },
    ],
    sitemap: `${siteConfig.website}/sitemap.xml`,
    host: siteConfig.website,
  };
}
