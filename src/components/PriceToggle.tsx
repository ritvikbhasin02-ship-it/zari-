"use client";

import { useState } from "react";
import { currencies, formatPrice, type Currency } from "@/data/currency";

export function PriceToggle({ priceGBP }: { priceGBP: number }) {
  const [currency, setCurrency] = useState<Currency>("GBP");
  return (
    <div>
      <p className="text-3xl text-bottle font-display" aria-live="polite">
        {formatPrice(priceGBP, currency)}
      </p>
      <div role="group" aria-label="Display currency" className="mt-3 flex gap-2">
        {currencies.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={currency === c}
            onClick={() => setCurrency(c)}
            className={`border border-bottle px-3 py-1 text-xs font-semibold tracking-widest ${
              currency === c ? "bg-bottle text-ivory" : "bg-ivory text-bottle hover:bg-stone"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs">Display only. Converted at a fixed sample rate; nothing is charged.</p>
    </div>
  );
}
