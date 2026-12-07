import Link from "next/link";
import { getCollections, getProductsByCollection } from "@/lib/commerce";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { Swatch } from "@/components/Art";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Collections",
  description: "Four small collections: everyday staples, heritage weaves, occasion pieces and a winter capsule.",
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
      <PageHeader eyebrow="Shop" title="Collections" intro="A small range, in four parts. Every piece shown is a sample while we prepare to open." />
      <ul className="mx-auto grid max-w-6xl gap-8 px-5 sm:grid-cols-2">
        {collections.map((c, i) => (
          <li key={c.slug}>
            <Link href={`/collections/${c.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden border border-stone">
                <Swatch kind={c.pattern} id={`col-${c.slug}`} className="absolute inset-0" />
              </div>
              <h2 className="mt-4 text-3xl text-bottle group-hover:underline underline-offset-4">{c.name}</h2>
              <p>{c.blurb}</p>
              <p className="text-sm">{counts[i].length} sample pieces</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
