import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollection, getProduct, getProducts, getRelatedProducts } from "@/lib/commerce";
import { partOfSmallRun, productMetaDescription } from "@/data/products";
import { siteConfig } from "@/site.config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PriceToggle } from "@/components/PriceToggle";
import { ProductCard } from "@/components/ProductCard";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductBuy } from "@/components/ProductBuy";
import { Accordion } from "@/components/Accordion";
import { JsonLd } from "@/components/JsonLd";
import { imageExists } from "@/lib/images";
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
    title: p.seoTitle,
    description: productMetaDescription(p),
    path: `/products/${p.slug}`,
  });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();
  const collection = await getCollection(p.collection);
  const related = await getRelatedProducts(p.slug, 4);
  const url = absoluteUrl(`/products/${p.slug}`);

  const gallery = [p.image, ...p.extraImages].map((src, i) => ({
    src,
    exists: imageExists(src),
    alt: i === 0 ? p.name : i === 1 ? `${p.name}, detail of the ${p.fabric.toLowerCase()}` : `${p.name}, styled view`,
  }));
  const realImages = gallery.filter((g) => g.exists).map((g) => absoluteUrl(g.src));

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    material: p.fabric,
    category: collection?.name,
    sku: p.slug,
    brand: { "@type": "Brand", name: siteConfig.name },
    url,
    ...(realImages.length ? { image: realImages } : {}),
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

  const glance: [string, React.ReactNode][] = [
    ["Fabric", p.fabric],
    ["Technique", p.technique],
    ["Fit", p.fit],
    ["Care", p.care],
    ["Made", "In India, in a small run"],
  ];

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
      <div className="wrap grid gap-12 py-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:py-14">
        <ProductGallery images={gallery} sampleLabel={siteConfig.flags.showSampleLabels} />

        <div className="lg:sticky lg:top-28 lg:self-start">
          {collection && (
            <Link href={`/collections/${collection.slug}`} className="eyebrow link-u text-clay-deep">
              {collection.name}
            </Link>
          )}
          <h1 className="mt-4 text-5xl text-green md:text-6xl">{p.name}</h1>
          <div className="mt-6">
            <PriceToggle priceGBP={p.priceGBP} />
          </div>
          <p className="mt-6 text-lg leading-relaxed">
            <strong className="font-semibold text-green">{p.name}</strong>: {p.description}
          </p>
          <p className="mt-4 inline-block border border-clay px-3 py-1 text-sm text-clay-deep">{partOfSmallRun}</p>

          <div className="mt-8">
            <ProductBuy slug={p.slug} oneSize={p.oneSize} live={siteConfig.flags.isLive} />
          </div>

          <section aria-labelledby="glance-h" className="mt-10">
            <h2 id="glance-h" className="eyebrow text-clay-deep">At a glance</h2>
            <table className="mt-4 w-full border-t border-greige text-left text-sm">
              <caption className="sr-only">Product details for {p.name}</caption>
              <tbody className="divide-y divide-greige">
                {glance.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row" className="w-1/3 py-3 pr-4 align-top font-semibold">{k}</th>
                    <td className="py-3 text-ink-soft">
                      {v}
                      {k === "Fit" && !p.oneSize && (
                        <>
                          {" "}
                          <Link href="/size-guide" className="link-u text-ink">Size guide</Link>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <div className="mt-10">
            <Accordion
              items={[
                {
                  title: "Details and craft",
                  content: (
                    <p>
                      {p.description} Technique: {p.technique.toLowerCase()}. Read more about the{" "}
                      <Link href="/craft" className="link-u text-green">hands behind every piece</Link>.
                    </p>
                  ),
                },
                {
                  title: "Care",
                  content: (
                    <p>
                      {p.care} Natural cloth is forgiving when treated kindly. Avoid wringing, and air wool between wears.
                    </p>
                  ),
                },
                {
                  title: "Shipping and returns",
                  content: (
                    <p>
                      We will ship worldwide from India once we open. Rates, delivery times and returns terms are confirmed before opening. See{" "}
                      <Link href="/shipping-returns" className="link-u text-green">shipping and returns</Link>.
                    </p>
                  ),
                },
              ]}
              defaultOpen={0}
            />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-h" className="border-t border-greige bg-white py-20 md:py-28">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-h" className="text-4xl text-green md:text-5xl">You may also like</h2>
              {collection && (
                <Link href={`/collections/${collection.slug}`} className="link-u text-sm font-medium">
                  View all in {collection.name}
                </Link>
              )}
            </div>
            <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <ProductCard product={r} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
