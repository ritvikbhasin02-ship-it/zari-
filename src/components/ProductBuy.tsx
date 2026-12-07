"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { SubscribeForm } from "./SubscribeForm";
import { sizeOptions } from "@/data/products";

/** Add-to-bag (stub) when the site is live, early-access request otherwise. */
export function ProductBuy({
  slug,
  oneSize,
  live,
}: {
  slug: string;
  oneSize: boolean;
  live: boolean;
}) {
  const { add } = useCart();
  const [size, setSize] = useState<string>(oneSize ? "One size" : "");
  const [error, setError] = useState("");

  if (!live) {
    return (
      <div className="border border-green bg-white p-6">
        <h2 className="text-3xl text-green">Request early access</h2>
        <p className="mt-2 text-sm text-ink-soft">
          Ordering is not open yet. Leave your email and we will tell you first, before we open. No order is placed.
        </p>
        <div className="mt-5">
          <SubscribeForm source="product" product={slug} />
        </div>
      </div>
    );
  }

  return (
    <div>
      {!oneSize && (
        <fieldset>
          <legend className="eyebrow">Size</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizeOptions.map((s) => (
              <label key={s} className="cursor-pointer">
                <input
                  type="radio"
                  name="size"
                  value={s}
                  checked={size === s}
                  onChange={() => {
                    setSize(s);
                    setError("");
                  }}
                  className="peer sr-only"
                />
                <span className="flex h-11 min-w-11 items-center justify-center border border-ink px-3 text-sm peer-checked:border-green peer-checked:bg-green peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-green">
                  {s}
                </span>
              </label>
            ))}
          </div>
          <p className="mt-2 text-sm">
            <Link href="/size-guide" className="link-u">Size guide</Link>
          </p>
        </fieldset>
      )}
      <button
        type="button"
        className="btn btn-solid mt-6 w-full"
        onClick={() => {
          if (!size) {
            setError("Please choose a size.");
            return;
          }
          add(slug, size);
        }}
      >
        Add to bag
      </button>
      <p role="status" className="mt-2 min-h-6 text-sm font-semibold text-clay-deep">{error}</p>
      <p className="text-sm text-ink-soft">Checkout is not open yet. Your bag is saved on this device only.</p>
    </div>
  );
}
