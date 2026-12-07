import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollection, getProduct, getProducts, getRelatedProducts } from "@/lib/commerce";
import { partOfSmallRun } from "@/data/products";
import { siteConfig } from "@/site.config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Swatch } from "@/components/Art";
import { ImageSlot } from "@/components/ImageSlot";
import { PriceToggle } from "@/components/PriceToggle";
import { SubscribeForm } from "@/components/SubscribeForm";
import { ProductCard } from "@/components/ProductCard";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, breadcrumbLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return {};
  return pageMetadata({
    title: p.name,
    description: `${p.blurb} ${p.fabric}. ${partOfSmallRun}`,
    path: `/products/${p.slug}`,
  });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();
  const collection = await getCollection(p.collection);
  const related = await getRelatedProducts(p.slug);
  const url = absoluteUrl(`/products/${p.slug}`);

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.blurb,
    material: p.fabric,
    brand: { "@type": "Brand", name: siteConfig.name },
    url,
    // Offer is only published when the site is live; sample prices are not real offers.
    ...(siteConfig.flags.isLive
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "GBP",
            price: p.priceGBP,
            availability: "https://schema.org/PreOrder",
            url,
          },
        }
      : {}),
  };

  return (
    <>
      <JsonLd
        data={[
          productLd,
          breadcrumbLd([
            { name: "Collections", path: "/collections" },
            ...(collection ? [{ name: collection.name, path: `/collections/${collection.slug}` }] : []),
            { name: p.name, path: `/products/${p.slug}` },
          ]),
        ]}
      />
      <Breadcrumbs
        trail={[
          { name: "Collections", href: "/collections" },
          ...(collection ? [{ name: collection.name, href: `/collections/${collection.slug}` }] : []),
          { name: p.name },
        ]}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 md:grid-cols-2">
        <div className="grid gap-4">
          <div className="relative aspect-[3/4] overflow-hidden border border-stone">
            <Swatch kind={p.pattern} id={`pdp-${p.slug}`} className="absolute inset-0" />
            <span className="absolute bottom-3 left-3 bg-ivory px-3 py-1 text-xs font-semibold uppercase tracking-widest">
              {/* TODO_REAL_DATA: replace with real product photography */}
              Product image 3:4
            </span>
            {siteConfig.flags.showSampleLabels && (
              <span className="absolute right-3 top-3 bg-bottle px-3 py-1 text-xs font-semibold uppercase tracking-widest text-ivory">
                Sample piece
              </span>
            )}
          </div>
          <ImageSlot label="Detail image 4:3" id={`pdp-detail-${p.slug}`} pattern={p.pattern} ratio="aspect-[4/3]" />
        </div>
        <div>
          {collection && <p className="eyebrow text-bottle">{collection.name}</p>}
          <h1 className="mt-3 text-5xl text-bottle">{p.name}</h1>
          <p className="mt-3 text-lg">{p.blurb}</p>
          <div className="mt-6"><PriceToggle priceGBP={p.priceGBP} /></div>
          <p className="mt-4 inline-block border border-brass px-3 py-1 text-sm">{partOfSmallRun}</p>

          <dl className="mt-8 divide-y divide-stone border-y border-stone">
            <div className="grid grid-cols-3 gap-4 py-4"><dt className="font-semibold">Fabric</dt><dd className="col-span-2">{p.fabric}</dd></div>
            <div className="grid grid-cols-3 gap-4 py-4"><dt className="font-semibold">Technique</dt><dd className="col-span-2">{p.technique}</dd></div>
            <div className="grid grid-cols-3 gap-4 py-4"><dt className="font-semibold">Care</dt><dd className="col-span-2">{p.care}</dd></div>
            <div className="grid grid-cols-3 gap-4 py-4"><dt className="font-semibold">Fit note</dt><dd className="col-span-2">{p.fit} <Link href="/size-guide" className="underline underline-offset-4">Size guide</Link></dd></div>
          </dl>

          <div className="mt-8 border border-bottle p-5">
            <h2 className="text-2xl text-bottle">Not on sale yet</h2>
            <p className="mt-2 text-sm">
              Ordering is not open. Request early access and we will tell you first.
            </p>
            <div className="mt-4"><SubscribeForm source="product" product={p.slug} /></div>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section aria-labelledby="related-h" className="mx-auto max-w-6xl px-5 pb-10">
          <h2 id="related-h" className="text-3xl text-bottle">From the same collection</h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-3">
            {related.map((r) => (<li key={r.slug}><ProductCard product={r} /></li>))}
          </ul>
        </section>
      )}
    </>
  );
}
