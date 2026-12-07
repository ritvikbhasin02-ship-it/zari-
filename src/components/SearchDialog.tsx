"use client";

import Link from "next/link";
import { useCallback, useId, useMemo, useRef, useState } from "react";
import { products } from "@/data/products";
import { collections } from "@/data/collections";
import { formatPrice } from "@/data/currency";
import { useDialog } from "./useDialog";

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const [q, setQ] = useState("");
  const close = useCallback(() => onClose(), [onClose]);
  useDialog(ref, close);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (term.length < 2) return [];
    return products.filter((p) =>
      [p.name, p.fabric, p.technique, p.blurb].some((f) => f.toLowerCase().includes(term)),
    );
  }, [q]);

  return (
    <div className="fixed inset-0 z-[60]">
      <button type="button" aria-label="Close search" tabIndex={-1} onClick={close} className="fade-in absolute inset-0 cursor-default bg-ink/50" />
      <div ref={ref} role="dialog" aria-modal="true" aria-label="Search" className="fade-in absolute inset-x-0 top-0 bg-white shadow-2xl">
        <div className="wrap py-8">
          <div className="flex items-center justify-between">
            <label htmlFor={`${id}-q`} className="eyebrow text-clay-deep">Search Zari</label>
            <button type="button" onClick={close} className="eyebrow link-u">Close</button>
          </div>
          <input
            id={`${id}-q`}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Linen, silk, ikat, coat..."
            autoComplete="off"
            className="mt-4 w-full border-0 border-b border-ink bg-transparent py-3 font-display text-4xl text-green placeholder:text-ink/40 md:text-5xl"
          />
          <div className="mt-6 min-h-24" aria-live="polite">
            {q.trim().length >= 2 && results.length === 0 && (
              <p className="text-ink-soft">No pieces match &ldquo;{q}&rdquo;. Try a fabric such as cotton, silk or wool.</p>
            )}
            {results.length > 0 && (
              <ul className="grid gap-x-8 gap-y-2 md:grid-cols-2">
                {results.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/products/${p.slug}`} onClick={close} className="flex items-baseline justify-between border-b border-greige py-3 hover:text-green">
                      <span className="font-display text-2xl">{p.name}</span>
                      <span className="text-sm text-ink-soft">{p.fabric} &middot; {formatPrice(p.priceGBP, "GBP")}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {q.trim().length < 2 && (
              <div>
                <p className="eyebrow text-ink-soft">Browse collections</p>
                <ul className="mt-3 flex flex-wrap gap-3">
                  {collections.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/collections/${c.slug}`} onClick={close} className="btn btn-line">{c.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
