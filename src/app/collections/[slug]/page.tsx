import { notFound } from "next/navigation";
import { getCollection, getCollections, getProductsByCollection } from "@/lib/commerce";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getCollections()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = await getCollection(slug);
  if (!c) return {};
  return pageMetadata({ title: c.name, description: `${c.blurb} ${c.intro}`, path: `/collections/${c.slug}` });
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = await getCollection(slug);
  if (!c) notFound();
  const items = await getProductsByCollection(c.slug);
  const ld = [
    breadcrumbLd([
      { name: "Collections", path: "/collections" },
      { name: c.name, path: `/collections/${c.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: c.name,
      description: c.blurb,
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
  ];
  return (
    <>
      <JsonLd data={ld} />
      <Breadcrumbs trail={[{ name: "Collections", href: "/collections" }, { name: c.name }]} />
      <PageHeader eyebrow="Collection" title={c.name} intro={`${c.blurb} ${c.intro}`} />
      <ul className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <li key={p.slug}><ProductCard product={p} /></li>
        ))}
      </ul>
    </>
  );
}
