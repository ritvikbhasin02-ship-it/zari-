import Link from "next/link";
import { getCollections, getProductsByCollection } from "@/lib/commerce";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { SmartImage } from "@/components/SmartImage";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Heritage Clothing Collections",
  description:
    "Shop four small collections of handloom and natural-fibre clothing: everyday staples, heritage weaves, occasion pieces and a winter capsule.",
  path: "/collections",
});

export default async function CollectionsPage() {
  const collections = await getCollections();
  const counts = await Promise.all(collections.map((c) => getProductsByCollection(c.slug)));
  const ld = [
    breadcrumbLd([{ name: "Collections", path: "/collections" }]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Collections",
      url: absoluteUrl("/collections"),
      hasPart: collections.map((c) => ({ "@type": "CollectionPage", name: c.name, url: absoluteUrl(`/collections/${c.slug}`) })),
    },
  ];
  return (
    <>
      <JsonLd data={ld} />
      <Breadcrumbs trail={[{ name: "Collections" }]} />
      <PageHeader eyebrow="Shop" title="Heritage clothing, in four collections" intro="A small range in natural fabrics, made in India. Every piece shown is a sample while we prepare to open." />
      <ul className="wrap grid gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-16">
        {collections.map((c, i) => (
          <li key={c.slug} className={i % 2 === 1 ? "md:mt-20" : ""}>
            <Link href={`/collections/${c.slug}`} className="group block">
              <SmartImage
                src={c.image}
                alt={`${c.name} collection`}
                ratio="aspect-[4/5]"
                sizes="(min-width: 768px) 45vw, 100vw"
                showLabel={false}
                imgClassName="transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.04]"
              />
              <div className="mt-6 flex items-start justify-between gap-6">
                <div>
                  <h2 className="text-4xl text-green">{c.name}</h2>
                  <p className="mt-2 max-w-md text-ink-soft">{c.blurb}</p>
                </div>
                <span className="eyebrow link-u mt-3 shrink-0">{counts[i].length} pieces</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
