import Image from "next/image";

/** On-brand gradient fallbacks: deep green to greige. */
const tones = [
  "linear-gradient(160deg, #154734 0%, #2f6551 48%, #d9d6ce 100%)",
  "linear-gradient(200deg, #0d2f23 0%, #154734 40%, #8aa397 100%)",
  "linear-gradient(135deg, #154734 0%, #5d7f70 55%, #d9d6ce 100%)",
  "linear-gradient(180deg, #1d5a43 0%, #154734 35%, #c4c9c2 100%)",
  "linear-gradient(145deg, #0d2f23 0%, #3c6a58 50%, #d9d6ce 100%)",
  "linear-gradient(210deg, #154734 0%, #6f8d80 60%, #ecebe7 100%)",
];

function toneFor(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h % tones.length;
}

/**
 * Fills its (relatively positioned) parent. Shows the real image when
 * `exists`, otherwise a gradient placeholder carrying the alt label.
 * Safe to use from server and client components (no fs access here).
 */
export function ImageFill({
  src,
  alt,
  exists,
  sizes = "100vw",
  priority = false,
  showLabel = true,
  imgClassName = "",
}: {
  src: string;
  alt: string;
  exists: boolean;
  sizes?: string;
  priority?: boolean;
  showLabel?: boolean;
  imgClassName?: string;
}) {
  if (exists) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${imgClassName}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`absolute inset-0 overflow-hidden ${imgClassName}`}
      style={{ backgroundImage: tones[toneFor(src)] }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 14px), repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 14px)",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[min(40vw,14rem)] leading-none text-white/10"
      >
        Z
      </span>
      {showLabel && (
        <span className="absolute bottom-3 left-3 max-w-[85%] bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase leading-snug tracking-[0.14em] text-ink">
          {alt}
        </span>
      )}
    </div>
  );
}
