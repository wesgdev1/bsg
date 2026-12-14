import Link from "next/link";
import { getAllBlogPosts } from "@/data/blogPosts";
export default function Blog() {
  return (
    <main className="wrap narrow block">
      <span className="eyebrow">Blog BSG</span>
      <h1>Guías de PayPal en Venezuela</h1>
      {getAllBlogPosts().map((post) => (
        <article className="reading panel" key={post.id}>
          <h3>
            <Link href={"/blog/" + post.id}>{post.title}</Link>
          </h3>
          <p>{post.excerpt}</p>
          <Link className="btn" href={"/blog/" + post.id}>
            Leer guía
          </Link>
        </article>
      ))}
    </main>
  );
}
