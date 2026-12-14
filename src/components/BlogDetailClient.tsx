import Link from "next/link";
import { origin, contact } from "@/data/site";
import type { BlogPost } from "@/data/blogPosts";

export default function BlogDetail({ post }: { post: BlogPost }) {
  const url = encodeURIComponent(origin + "/blog/" + post.id);
  return (
    <main className="wrap narrow block reading">
      <Link className="eyebrow" href="/blog">
        ← Blog BSG
      </Link>
      <h1>{post.title}</h1>
      {post.sections.map(([title, text]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      <p>
        Fuente oficial de{" "}
        <a href="https://www.paypal.com/ve/cshelp/article/¿cómo-confirmo-mi-tarjeta-de-crédito-o-débito-para-usarla-en-paypal-help159">
          PayPal Venezuela sobre la confirmación de tarjetas
        </a>
        .
      </p>
      <a className="btn primary" href={contact()}>
        Solicitar tarjeta virtual
      </a>
      <div className="share">
        Compartir en
        <a href={"https://wa.me/?text=" + url}>WhatsApp</a>
        <a href={"https://www.facebook.com/sharer/sharer.php?u=" + url}>
          Facebook
        </a>
        <a href={"https://twitter.com/intent/tweet?url=" + url}>X</a>
      </div>
    </main>
  );
}
