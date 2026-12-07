import Link from "next/link";
import { journalPosts } from "@/data/journal";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { SmartImage } from "@/components/SmartImage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, formatDate, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Journal: Natural Fabrics and Slow Clothing",
  description: "Notes on making fewer things, choosing natural fabrics and caring for clothes so they last, from the Zari atelier.",
  path: "/journal",
});

export default function Journal() {
  const [lead, ...rest] = journalPosts;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Journal", path: "/journal" }])} />
      <Breadcrumbs trail={[{ name: "Journal" }]} />
      <PageHeader eyebrow="Journal" title="Notes from the atelier" intro="On making fewer things, choosing natural fabrics and looking after what you own." />
      <section className="wrap" aria-label="Latest article">
        <Link href={`/journal/${lead.slug}`} className="group grid items-center gap-8 md:grid-cols-[1.4fr_1fr] md:gap-14">
          <SmartImage src={lead.cover} alt={lead.coverAlt} ratio="aspect-[4/3]" sizes="(min-width: 768px) 55vw, 100vw" priority showLabel={false} imgClassName="transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.04]" />
          <div>
            <p className="eyebrow text-clay-deep">Latest</p>
            <h2 className="mt-4 text-4xl text-green md:text-6xl group-hover:underline underline-offset-4">{lead.title}</h2>
            <p className="mt-5 text-lg text-ink-soft">{lead.excerpt}</p>
            <p className="mt-5 text-sm text-ink-soft">
              <time dateTime={lead.date}>{formatDate(lead.date)}</time> &middot; {lead.readingMinutes} min read
            </p>
          </div>
        </Link>
      </section>
      <section className="wrap mt-20 border-t border-greige pt-14" aria-label="More articles">
        <ul className="grid gap-12 md:grid-cols-2">
          {rest.map((p) => (
            <li key={p.slug}>
              <Link href={`/journal/${p.slug}`} className="group block">
                <SmartImage src={p.cover} alt={p.coverAlt} ratio="aspect-[16/10]" sizes="(min-width: 768px) 45vw, 100vw" showLabel={false} imgClassName="transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.04]" />
                <p className="mt-5 text-sm text-ink-soft">
                  <time dateTime={p.date}>{formatDate(p.date)}</time> &middot; {p.readingMinutes} min read
                </p>
                <h2 className="mt-2 text-4xl text-green group-hover:underline underline-offset-4">{p.title}</h2>
                <p className="mt-2 text-ink-soft">{p.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
