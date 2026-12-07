import Link from "next/link";
import { notFound } from "next/navigation";
import { journalPosts } from "@/data/journal";
import { products } from "@/data/products";
import { siteConfig } from "@/site.config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SmartImage } from "@/components/SmartImage";
import { ProductCard } from "@/components/ProductCard";
import { PullQuote } from "@/components/PullQuote";
import { JsonLd } from "@/components/JsonLd";
import { imageExists } from "@/lib/images";
import { absoluteUrl, breadcrumbLd, formatDate, ogImage, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return journalPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = journalPosts.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: p.excerpt, path: `/journal/${p.slug}`, type: "article" });
}

export default async function JournalPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = journalPosts.find((x) => x.slug === slug);
  if (!p) notFound();
  const next = journalPosts.find((x) => x.slug !== p.slug);
  const related = p.related.map((s) => products.find((x) => x.slug === s)).filter((x) => !!x);
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: p.title,
      description: p.excerpt,
      datePublished: p.date,
      dateModified: p.date,
      mainEntityOfPage: absoluteUrl(`/journal/${p.slug}`),
      image: imageExists(p.cover) ? absoluteUrl(p.cover) : absoluteUrl(ogImage(p.title)),
      author: { "@type": "Organization", name: siteConfig.name },
      publisher: { "@type": "Organization", name: siteConfig.name },
    },
    breadcrumbLd([
      { name: "Journal", path: "/journal" },
      { name: p.title, path: `/journal/${p.slug}` },
    ]),
  ];
  const quoteAt = Math.min(2, p.body.length - 1);
  return (
    <>
      <JsonLd data={ld} />
      <Breadcrumbs trail={[{ name: "Journal", href: "/journal" }, { name: p.title }]} />
      <article>
        <header className="wrap-narrow pb-10 pt-10 text-center">
          <p className="eyebrow text-clay-deep">
            <time dateTime={p.date}>{formatDate(p.date)}</time> &middot; {p.readingMinutes} min read
          </p>
          <h1 className="mt-5 text-5xl text-green md:text-7xl">{p.title}</h1>
          <p className="mx-auto mt-6 max-w-xl text-xl italic text-ink-soft">{p.excerpt}</p>
        </header>
        <div className="wrap">
          <SmartImage src={p.cover} alt={p.coverAlt} ratio="aspect-[16/9]" sizes="100vw" priority />
        </div>
        <div className="wrap-narrow prose-zari mt-14 max-w-[42rem]">
          {p.body.map((para, i) => (
            <div key={i}>
              <p>{para}</p>
              {i === quoteAt - 1 && (
                <PullQuote className="my-12 md:-mx-16">{p.pullQuote}</PullQuote>
              )}
            </div>
          ))}
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="pieces-h" className="wrap pt-20">
          <h2 id="pieces-h" className="text-4xl text-green">Pieces from this story</h2>
          <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <ProductCard product={r} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {next && (
        <section aria-label="Next article" className="wrap mt-20 border-t border-greige pt-12 text-center">
          <p className="eyebrow text-clay-deep">Keep reading</p>
          <Link href={`/journal/${next.slug}`} className="mt-4 block font-display text-4xl text-green link-u md:text-5xl">
            {next.title}
          </Link>
        </section>
      )}
    </>
  );
}
