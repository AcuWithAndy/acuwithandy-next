import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  const baseUrl = "https://www.acuwithandy.com";

  const publicPages = [
    "",
    "/about-me",
    "/acne",
    "/blog",
    "/contact",
    "/eczema",
    "/faq/general",
    "/faq/herbal-medicine",
    "/first-visit",
    "/notice-of-privacy-practices",
    "/privacy",
    "/psoriasis",
    "/rosacea",
    "/services",
    "/skin-infections",
    "/tcm-dermatology",
    "/terms",
    "/urticaria",
    "/virtual-herbal-consultation",
  ];

  return [
    ...publicPages.map((path) => ({ url: `${baseUrl}${path}` })),
    ...posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.publishedAt,
    })),
  ];
}
