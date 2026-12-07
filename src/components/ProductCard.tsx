import Link from "next/link";
import type { Product } from "@/data/products";
import { formatPrice } from "@/data/currency";
import { siteConfig } from "@/site.config";
import { Swatch } from "./Art";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden border border-stone">
          {/* TODO_REAL_DATA: real product photography replaces this swatch */}
          <Swatch kind={product.pattern} id={`card-${product.slug}`} className="absolute inset-0" />
          <span className="absolute bottom-2 left-2 bg-ivory px-2 py-0.5 text-[11px] font-semibold uppercase tracking-widest text-ink">
            Product image 3:4
          </span>
          {siteConfig.flags.showSampleLabels && (
            <span className="absolute right-2 top-2 bg-bottle px-2 py-0.5 text-[11px] font-semibold uppercase tracking-widest text-ivory">
              Sample piece
            </span>
          )}
        </div>
        <h3 className="mt-4 text-2xl text-bottle group-hover:underline underline-offset-4">{product.name}</h3>
        <p className="text-sm">{product.fabric}</p>
        <p className="mt-1 text-sm font-semibold">{formatPrice(product.priceGBP, "GBP")}</p>
      </Link>
    </article>
  );
}
