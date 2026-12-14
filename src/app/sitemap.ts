import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "@/data/blogPosts";
import { origin } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/calculadora",
    "/blog",
    ...getAllBlogPosts().map((post) => "/blog/" + post.id),
  ].map((path) => ({ url: origin + path }));
}
