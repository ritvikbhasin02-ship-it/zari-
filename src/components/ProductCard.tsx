import Link from "next/link";
import type { FullProduct } from "@/data/products";
import { formatPrice } from "@/data/currency";
import { siteConfig } from "@/site.config";
import { SmartImage } from "./SmartImage";

export function ProductCard({
  product,
  sizes = "(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 80vw",
}: {
  product: FullProduct;
  sizes?: string;
}) {
  return (
    <article className="group">
      <Link href={`/products/${product.slug}`} className="block" aria-label={`${product.name}, view`}>
        <SmartImage
          src={product.image}
          alt={product.name}
          ratio="aspect-[3/4]"
          sizes={sizes}
          showLabel={false}
          imgClassName="transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.05]"
        >
          {siteConfig.flags.showSampleLabels && (
            <span className="absolute left-3 top-3 bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-green">
              Sample piece
            </span>
          )}
          <span
            aria-hidden="true"
            className="absolute inset-x-3 bottom-3 translate-y-2 bg-white px-4 py-3 text-center text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-green opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
          >
            Quick view
          </span>
        </SmartImage>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-2xl text-green">{product.name}</h3>
          <p className="shrink-0 text-sm font-medium">{formatPrice(product.priceGBP, "GBP")}</p>
        </div>
        <p className="mt-0.5 text-sm text-ink-soft">{product.fabric}</p>
      </Link>
    </article>
  );
}
