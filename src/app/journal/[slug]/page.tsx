import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAdjacentPosts, getJournalPost, journalPosts } from "@/content/journal";
import { formatDate, absoluteUrl } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) return buildMetadata({ title: "Entry not found", path: "/journal", noIndex: true });
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/journal/${post.slug}`,
    image: post.image,
  });
}

export default async function JournalPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();

  const { previous, next } = getAdjacentPosts(slug);

  return (
    <article className="container-page py-10 lg:py-14">
      <Link href="/journal" className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-ink">
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
        All entries
      </Link>

      <header className="mx-auto mt-8 max-w-2xl text-center">
        <p className="eyebrow">{post.category}</p>
        <h1 className="mt-4 text-[2.1rem] leading-[1.12] sm:text-[2.8rem]">{post.title}</h1>
        <p className="mt-4 text-xs text-muted">
          {post.author} · {formatDate(post.publishedAt)} · {post.readingMinutes} min read
        </p>
      </header>

      <div className="mx-auto mt-8 max-w-3xl">
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-line">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(min-width: 768px) 48rem, 100vw"
            className="object-cover"
          />
        </div>

        <div className="prose-editorial mt-10">
          <p className="text-[1.05rem] leading-[1.75] text-ink">{post.excerpt}</p>
          {post.blocks.map((block, index) => {
            if (block.type === "heading") return <h2 key={index}>{block.text}</h2>;
            if (block.type === "paragraph") return <p key={index}>{block.text}</p>;
            if (block.type === "quote")
              return (
                <blockquote key={index} className="my-8 border-l-2 border-gold pl-5">
                  <p className="font-display text-xl leading-relaxed text-ink">“{block.text}”</p>
                  {block.attribution ? (
                    <cite className="mt-2 block text-xs not-italic uppercase tracking-label text-muted">
                      {block.attribution}
                    </cite>
                  ) : null}
                </blockquote>
              );
            return (
              <ul key={index}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          {previous ? (
            <Link href={`/journal/${previous.slug}`} className="group flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
              <ArrowLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              <span>
                <span className="block text-2xs uppercase tracking-label">Previous</span>
                {previous.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/journal/${next.slug}`} className="group flex items-center gap-2 text-right text-sm text-muted transition-colors hover:text-ink sm:ml-auto">
              <span>
                <span className="block text-2xs uppercase tracking-label">Next</span>
                {next.title}
              </span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            image: absoluteUrl(post.image),
            datePublished: post.publishedAt,
            author: { "@type": "Person", name: post.author },
            publisher: { "@type": "Organization", name: "Benaiah" },
          }),
        }}
      />
    </article>
  );
}
