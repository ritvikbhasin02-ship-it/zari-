"use client";

import { useState } from "react";
import { currencies, formatPrice, type Currency } from "@/data/currency";

export function PriceToggle({ priceGBP }: { priceGBP: number }) {
  const [currency, setCurrency] = useState<Currency>("GBP");
  return (
    <div>
      <p className="font-display text-4xl text-green" aria-live="polite">
        {formatPrice(priceGBP, currency)}
      </p>
      <div role="group" aria-label="Display currency" className="mt-3 inline-flex border border-greige">
        {currencies.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={currency === c}
            onClick={() => setCurrency(c)}
            className={`px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] transition-colors ${
              currency === c ? "bg-green text-white" : "bg-white text-green hover:bg-mist"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-ink-soft">Display only. Converted at a fixed sample rate; nothing is charged.</p>
    </div>
  );
}
