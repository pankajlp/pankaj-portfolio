import { MetadataRoute } from "next";
import { solutions } from "./lib/solutions";
import { articles } from "./lib/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://nordneuron.com";

  // Base routes
  const routes = ["", "/solutions", "/products/rfq-intelligence", "/demo", "/rfq", "/work", "/about", "/contact", "/insights"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Project subpages
  const projects = ["/projects/freight-intelligence", "/projects/gate-operations", "/projects/rfq-intelligence"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Insights articles
  const insights = articles.map((a) => ({
    url: `${baseUrl}${a.href}`,
    lastModified: new Date(a.sortDate),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const solutionPages = solutions.map((s) => ({
    url: `${baseUrl}/solutions/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...routes, ...solutionPages, ...projects, ...insights];
}
