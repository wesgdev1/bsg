import { notFound } from "next/navigation";
import { getBlogPostBySlug, getAllBlogPosts } from "@/data/blogPosts";
import { seo } from "@/data/site";
import BlogDetail from "@/components/BlogDetailClient";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const post = getBlogPostBySlug((await params).slug);
  if (!post) notFound();
  return seo("/blog/" + post.id, post.title + " | BSG", post.excerpt);
}
export function generateStaticParams() {
  return getAllBlogPosts().map(({ id }) => ({ slug: id }));
}
export default async function Page({ params }: Props) {
  const post = getBlogPostBySlug((await params).slug);
  if (!post) notFound();
  return <BlogDetail post={post} />;
}
