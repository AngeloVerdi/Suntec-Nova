import { landingPages } from "@/config/landingpages";
import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

type Freq = MetadataRoute.Sitemap[number]["changeFrequency"];

const pages: { path: string; priority: number; freq: Freq }[] = [
  { path: "", priority: 1, freq: "weekly" },
  { path: "/photovoltaik", priority: 0.9, freq: "monthly" },
  { path: "/waermepumpe", priority: 0.9, freq: "monthly" },
  { path: "/wartung", priority: 0.8, freq: "monthly" },
  { path: "/energieberatung", priority: 0.8, freq: "monthly" },
  { path: "/foerderung", priority: 0.8, freq: "monthly" },
  { path: "/referenzen", priority: 0.7, freq: "monthly" },
  { path: "/ueber-uns", priority: 0.6, freq: "yearly" },
  { path: "/kontakt", priority: 0.7, freq: "yearly" },
  { path: "/fragen", priority: 0.8, freq: "monthly" },
  ...landingPages.map((l) => ({ path: `/${l.slug}`, priority: 0.8, freq: "monthly" as Freq })),
  { path: "/greentech", priority: 0.5, freq: "monthly" },
  { path: "/greentech/leistungen", priority: 0.4, freq: "monthly" },
  { path: "/greentech/entruempelung", priority: 0.4, freq: "monthly" },
  { path: "/greentech/referenzen", priority: 0.3, freq: "monthly" },
  { path: "/greentech/ueber-uns", priority: 0.3, freq: "yearly" },
  { path: "/greentech/zertifikate", priority: 0.3, freq: "yearly" },
  { path: "/greentech/kontakt", priority: 0.3, freq: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return pages.map((p) => ({
    url: `${siteConfig.website}${p.path}`,
    lastModified: now,
    changeFrequency: p.freq,
    priority: p.priority,
  }));
}
