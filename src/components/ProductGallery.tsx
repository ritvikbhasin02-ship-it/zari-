"use client";

import { useState } from "react";
import { ImageFill } from "./ImageFill";

export type GalleryImage = { src: string; alt: string; exists: boolean };

export function ProductGallery({ images, sampleLabel }: { images: GalleryImage[]; sampleLabel?: boolean }) {
  const [active, setActive] = useState(0);
  const current = images[active];
  return (
    <div className="grid gap-4 md:grid-cols-[5.5rem_1fr]">
      <ul className="order-2 flex gap-3 md:order-1 md:flex-col" aria-label="Product images">
        {images.map((img, i) => (
          <li key={img.src} className="w-20 md:w-full">
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              aria-pressed={i === active}
              className={`relative block aspect-[3/4] w-full overflow-hidden bg-greige transition-opacity ${
                i === active ? "outline outline-1 outline-offset-2 outline-green" : "opacity-70 hover:opacity-100"
              }`}
            >
              <ImageFill src={img.src} alt={img.alt} exists={img.exists} sizes="96px" showLabel={false} />
            </button>
          </li>
        ))}
      </ul>
      <div className="relative order-1 aspect-[3/4] overflow-hidden bg-greige md:order-2">
        <ImageFill key={current.src} src={current.src} alt={current.alt} exists={current.exists} sizes="(min-width: 768px) 50vw, 100vw" priority={active === 0} />
        {sampleLabel && (
          <span className="absolute right-3 top-3 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-green">
            Sample piece
          </span>
        )}
      </div>
    </div>
  );
}
