import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { journalPosts } from "@/content/journal";
import { formatDate } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "The Journal",
  description:
    "Notes from the Benaiah bench: recycled gold, how a signet is made, pearls and the reality of the bespoke process.",
  path: "/journal",
});

export default function JournalPage() {
  const [lead, ...rest] = journalPosts;

  return (
    <div className="container-page py-10 lg:py-14">
      <header className="max-w-2xl">
        <p className="eyebrow">The Journal</p>
        <h1 className="mt-4 text-[2.4rem] leading-[1.06] sm:text-[2.9rem]">Notes from the bench</h1>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
          Occasional writing on materials, making and the small decisions that separate jewellery
          that lasts from jewellery that merely looks good in a photograph.
        </p>
      </header>

      {lead ? (
        <article className="mt-10 grid gap-8 border-b border-line pb-12 lg:grid-cols-2 lg:items-center">
          <Link href={`/journal/${lead.slug}`} className="group relative block aspect-[16/10] overflow-hidden rounded-xl border border-line">
            <Image
              src={lead.image}
              alt={lead.title}
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
            />
          </Link>
          <div>
            <p className="text-2xs uppercase tracking-label text-gold">
              Latest · {lead.category}
            </p>
            <h2 className="mt-3 text-[1.7rem] leading-[1.2] sm:text-[2.1rem]">
              <Link href={`/journal/${lead.slug}`} className="transition-opacity hover:opacity-75">
                {lead.title}
              </Link>
            </h2>
            <p className="mt-4 text-[0.95rem] leading-[1.8] text-muted">{lead.excerpt}</p>
            <p className="mt-5 text-xs text-muted">
              {lead.author} · {formatDate(lead.publishedAt)} · {lead.readingMinutes} min read
            </p>
            <Link
              href={`/journal/${lead.slug}`}
              className="link-underline mt-5 inline-flex text-sm"
            >
              Read the entry
            </Link>
          </div>
        </article>
      ) : null}

      <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <article key={post.slug} className="group">
            <Link href={`/journal/${post.slug}`}>
              <div className="relative aspect-[16/11] overflow-hidden rounded-lg border border-line">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-4 text-2xs uppercase tracking-label text-muted">
                {post.category} · {formatDate(post.publishedAt)}
              </p>
              <h2 className="mt-2 text-lg leading-snug">{post.title}</h2>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>
              <p className="mt-3 text-xs text-muted">{post.readingMinutes} min read</p>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
