import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { BLOG_POSTS } from "@/data/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://heloxpower.com";
  const staticRoutes = [
    "",
    "/about",
    "/leadership",
    "/expertise",
    "/single-phase",
    "/three-phase",
    "/projects",
    "/warranty",
    "/register-complaint",
    "/contact",
    "/careers",
    "/events",
    "/blog",
    "/financial-information",
  ];

  const lastModified = new Date("2026-12-01");
  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  for (const product of PRODUCTS) {
    entries.push({
      url: `${baseUrl}/products/${product.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    });
  }

  for (const post of BLOG_POSTS) {
    entries.push({
      url: `${baseUrl}/blog/${post.id}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  return entries;
}
