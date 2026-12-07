import { notFound } from "next/navigation";
import { journalPosts } from "@/data/journal";
import { siteConfig } from "@/site.config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbLd, ogImage, pageMetadata } from "@/lib/seo";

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
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: p.title,
      description: p.excerpt,
      datePublished: p.date,
      dateModified: p.date,
      mainEntityOfPage: absoluteUrl(`/journal/${p.slug}`),
      image: absoluteUrl(ogImage(p.title)),
      author: { "@type": "Organization", name: siteConfig.name },
      publisher: { "@type": "Organization", name: siteConfig.name },
    },
    breadcrumbLd([
      { name: "Journal", path: "/journal" },
      { name: p.title, path: `/journal/${p.slug}` },
    ]),
  ];
  return (
    <>
      <JsonLd data={ld} />
      <Breadcrumbs trail={[{ name: "Journal", href: "/journal" }, { name: p.title }]} />
      <article className="mx-auto max-w-3xl px-5 py-10">
        <p className="text-sm">
          <time dateTime={p.date}>{new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time>
          {" · "}{p.readingMinutes} min read
        </p>
        <h1 className="mt-3 text-5xl text-bottle md:text-6xl">{p.title}</h1>
        <div className="prose-hansa mt-8 text-lg">
          {p.body.map((para, i) => (<p key={i}>{para}</p>))}
        </div>
      </article>
    </>
  );
}
