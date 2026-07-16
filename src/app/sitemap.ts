import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { healthPlans } from "@/data/healthPlans";
import { carPlans } from "@/data/carPlans";
import { termPlans } from "@/data/termPlans";
import { investmentPlans } from "@/data/investmentPlans";

const base = siteConfig.url;
const now = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const statics: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/health-insurance`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/car-insurance`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/term-insurance`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/investment`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
  ];

  const healthDetails = healthPlans.map((p) => ({
    url: `${base}/health-insurance/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const carDetails = carPlans.map((p) => ({
    url: `${base}/car-insurance/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const termDetails = termPlans.map((p) => ({
    url: `${base}/term-insurance/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const investmentDetails = investmentPlans.map((p) => ({
    url: `${base}/investment/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...statics, ...healthDetails, ...carDetails, ...termDetails, ...investmentDetails];
}
