"use client";

import Link from "next/link";
import { useCallback, useRef } from "react";
import { useCart } from "./CartProvider";
import { useDialog } from "./useDialog";
import { products } from "@/data/products";
import { formatPrice } from "@/data/currency";
import { ImageFill } from "./ImageFill";

export function CartDrawer() {
  const { open } = useCart();
  return open ? <DrawerBody /> : null;
}

function DrawerBody() {
  const { lines, setOpen, setQty, remove } = useCart();
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), [setOpen]);
  useDialog(ref, close);

  const items = lines
    .map((l) => ({ line: l, product: products.find((p) => p.slug === l.slug) }))
    .filter((x): x is { line: typeof x.line; product: (typeof products)[number] } => !!x.product);
  const subtotal = items.reduce((n, x) => n + x.product.priceGBP * x.line.qty, 0);

  return (
    <div className="fixed inset-0 z-[60]">
      <button
        type="button"
        aria-label="Close bag"
        tabIndex={-1}
        onClick={close}
        className="fade-in absolute inset-0 cursor-default bg-ink/50"
      />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        className="drawer-in absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-greige px-6 py-5">
          <h2 className="text-3xl text-green">Your bag</h2>
          <button type="button" onClick={close} className="eyebrow link-u text-ink">
            Close
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-display text-3xl text-green">Your bag is empty</p>
            <p className="mt-3 text-ink-soft">
              Ordering is not open yet. Explore the collections, or join early access and we will write
              to you first.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <Link href="/collections" onClick={close} className="btn btn-solid">
                Explore collections
              </Link>
              <Link href="/early-access" onClick={close} className="btn btn-line">
                Early access
              </Link>
            </div>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-greige overflow-y-auto px-6">
              {items.map(({ line, product }) => (
                <li key={`${line.slug}-${line.size}`} className="flex gap-4 py-5">
                  <div className="relative h-28 w-22 shrink-0 overflow-hidden bg-greige">
                    <ImageFill src={product.image} alt={product.name} exists={false} showLabel={false} />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <Link href={`/products/${product.slug}`} onClick={close} className="font-display text-xl text-green">
                      {product.name}
                    </Link>
                    <p className="text-sm text-ink-soft">
                      {product.oneSize ? "One size" : `Size ${line.size}`} &middot; {formatPrice(product.priceGBP, "GBP")}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-ink">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${product.name}`}
                          onClick={() => setQty(line.slug, line.size, line.qty - 1)}
                          className="h-9 w-9 hover:bg-mist"
                        >
                          &minus;
                        </button>
                        <span className="w-8 text-center text-sm" aria-live="polite">{line.qty}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${product.name}`}
                          onClick={() => setQty(line.slug, line.size, line.qty + 1)}
                          className="h-9 w-9 hover:bg-mist"
                        >
                          +
                        </button>
                      </div>
                      <button type="button" onClick={() => remove(line.slug, line.size)} className="link-u text-sm">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-greige px-6 py-5">
              <div className="flex items-center justify-between">
                <span className="eyebrow">Subtotal</span>
                <span className="font-display text-2xl text-green">{formatPrice(subtotal, "GBP")}</span>
              </div>
              <p className="mt-2 text-sm text-ink-soft">
                Shipping and duties are confirmed before we open. Checkout is not open yet.
              </p>
              <button type="button" disabled className="btn btn-solid mt-4 w-full">
                Checkout opens soon
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
