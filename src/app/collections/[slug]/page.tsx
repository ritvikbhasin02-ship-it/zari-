import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollection, getCollections, getProductsByCollection } from "@/lib/commerce";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SmartImage } from "@/components/SmartImage";
import { ProductCard } from "@/components/ProductCard";
import { Accordion } from "@/components/Accordion";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getCollections()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = await getCollection(slug);
  if (!c) return {};
  return pageMetadata({ title: c.seoTitle, description: c.metaDescription, path: `/collections/${c.slug}` });
}

function Lead({ text, keyword }: { text: string; keyword: string }) {
  const i = text.toLowerCase().indexOf(keyword.toLowerCase());
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <strong className="font-semibold text-green">{text.slice(i, i + keyword.length)}</strong>
      {text.slice(i + keyword.length)}
    </>
  );
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = await getCollection(slug);
  if (!c) notFound();
  const items = await getProductsByCollection(c.slug);
  const others = (await getCollections()).filter((o) => o.slug !== c.slug);
  const ld = [
    breadcrumbLd([
      { name: "Collections", path: "/collections" },
      { name: c.name, path: `/collections/${c.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: c.name,
      description: c.metaDescription,
      url: absoluteUrl(`/collections/${c.slug}`),
      mainEntity: {
        "@type": "ItemList",
        itemListElement: items.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: absoluteUrl(`/products/${p.slug}`),
          name: p.name,
        })),
      },
    },
    faqLd(c.faqs),
  ];
  return (
    <>
      <JsonLd data={ld} />
      <section aria-label={c.name} className="on-dark relative isolate overflow-hidden bg-green-deep text-white">
        <SmartImage
          src={c.image}
          alt={`${c.name} collection banner`}
          className="absolute inset-0 -z-10 h-full"
          sizes="100vw"
          priority
          showLabel={false}
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/80 via-ink/40 to-ink/20" />
        <div className="wrap flex min-h-[52vh] flex-col justify-end pb-14 pt-24 md:min-h-[60vh]">
          <p className="eyebrow hero-in text-greige">{c.name}</p>
          <h1 className="hero-in-2 mt-4 max-w-4xl text-5xl md:text-8xl">{c.h1}</h1>
        </div>
      </section>
      <Breadcrumbs trail={[{ name: "Collections", href: "/collections" }, { name: c.name }]} />

      <section className="wrap-narrow py-14 text-center md:py-20">
        <p className="font-display text-2xl leading-snug text-ink md:text-4xl">
          <Lead text={c.lead} keyword={c.keyword} />
        </p>
        <p className="mx-auto mt-6 max-w-xl text-ink-soft">{c.intro}</p>
      </section>

      <section aria-labelledby="pieces-h" className="wrap">
        <div className="flex items-end justify-between border-b border-greige pb-5">
          <h2 id="pieces-h" className="text-4xl text-green">The pieces</h2>
          <p className="text-sm text-ink-soft">{items.length} pieces</p>
        </div>
        <ul className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="faq-h" className="wrap-narrow pt-24 md:pt-32">
        <p className="eyebrow text-clay-deep">Good to know</p>
        <h2 id="faq-h" className="mt-3 text-4xl text-green md:text-5xl">Questions about {c.name}</h2>
        <div className="mt-8">
          <Accordion items={c.faqs.map((f) => ({ title: f.q, content: <p>{f.a}</p> }))} defaultOpen={-1} />
        </div>
      </section>

      <section aria-labelledby="more-h" className="wrap pt-24 md:pt-32">
        <h2 id="more-h" className="text-4xl text-green md:text-5xl">Explore more</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/collections/${o.slug}`} className="group block">
                <SmartImage src={o.image} alt={`${o.name} collection`} ratio="aspect-[4/3]" sizes="(min-width: 640px) 30vw, 100vw" showLabel={false} imgClassName="transition-transform duration-700 motion-safe:group-hover:scale-[1.05]" />
                <h3 className="mt-4 text-2xl text-green group-hover:underline underline-offset-4">{o.name}</h3>
                <p className="text-sm text-ink-soft">{o.blurb}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
