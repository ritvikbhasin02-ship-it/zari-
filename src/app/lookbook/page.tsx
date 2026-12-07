import Link from "next/link";
import { lookbookItems } from "@/data/pages";
import { products } from "@/data/products";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { SmartImage } from "@/components/SmartImage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Heritage Clothing Lookbook",
  description:
    "See how Zari's handloom shirts, silk dresses and winter layers are styled for a modern wardrobe, in six editorial frames.",
  path: "/lookbook",
});

export default function Lookbook() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Lookbook", path: "/lookbook" }])} />
      <Breadcrumbs trail={[{ name: "Lookbook" }]} />
      <PageHeader eyebrow="Lookbook" title="The first collection, in the light" intro="Six frames from the first collection, styled simply. Choose a frame to meet the piece." />
      <ul className="wrap columns-1 gap-6 sm:columns-2 lg:columns-3 [&>li]:mb-6">
        {lookbookItems.map((item) => {
          const product = products.find((p) => p.slug === item.product);
          return (
            <li key={item.src} className="break-inside-avoid">
              <figure className="group relative">
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  ratio={item.ratio}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  showLabel={false}
                  imgClassName="transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.04]"
                />
                <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="font-display text-2xl text-green">{item.caption}</span>
                  {product && (
                    <Link href={`/products/${product.slug}`} className="link-u shrink-0 text-sm font-medium">
                      Shop {product.name}
                    </Link>
                  )}
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
      <div className="wrap mt-16 text-center">
        <Link href="/collections" className="btn btn-solid">Shop the collections</Link>
      </div>
    </>
  );
}
