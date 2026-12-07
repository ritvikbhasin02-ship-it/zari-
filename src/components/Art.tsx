import type { PatternKind } from "@/data/collections";

/** Decorative pattern fills drawn with inline SVG, palette colours only. */
export function PatternDefs({ id, kind }: { id: string; kind: PatternKind }) {
  const g = "#1E3A32";
  const b = "#9A7F45";
  const s = "#D9D2C3";
  switch (kind) {
    case "weave":
      return (
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill={s} />
          <path d="M0 4H16M0 12H16" stroke={g} strokeWidth="1.2" opacity="0.55" />
          <path d="M4 0V16M12 0V16" stroke={b} strokeWidth="1.2" opacity="0.7" />
        </pattern>
      );
    case "stripe":
      return (
        <pattern id={id} width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill={s} />
          <rect x="0" width="2" height="20" fill={g} opacity="0.6" />
          <rect x="10" width="1" height="20" fill={b} />
        </pattern>
      );
    case "ikat":
      return (
        <pattern id={id} width="28" height="28" patternUnits="userSpaceOnUse">
          <rect width="28" height="28" fill={s} />
          <path d="M14 2L26 14L14 26L2 14Z" fill="none" stroke={g} strokeWidth="2" />
          <path d="M14 8L20 14L14 20L8 14Z" fill={b} opacity="0.85" />
        </pattern>
      );
    case "blockprint":
      return (
        <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill={s} />
          <circle cx="12" cy="12" r="4" fill={g} opacity="0.75" />
          <circle cx="0" cy="0" r="2" fill={b} />
          <circle cx="24" cy="24" r="2" fill={b} />
          <circle cx="24" cy="0" r="2" fill={b} />
          <circle cx="0" cy="24" r="2" fill={b} />
        </pattern>
      );
    case "quilt":
      return (
        <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill={s} />
          <path d="M0 0L24 24M24 0L0 24" stroke={g} strokeWidth="1" opacity="0.5" />
          <circle cx="12" cy="12" r="1.5" fill={b} />
        </pattern>
      );
    case "bandhani":
      return (
        <pattern id={id} width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill={s} />
          <circle cx="5" cy="5" r="2" fill={g} />
          <circle cx="14" cy="14" r="2" fill={g} />
          <circle cx="14" cy="5" r="1.2" fill={b} />
          <circle cx="5" cy="14" r="1.2" fill={b} />
        </pattern>
      );
    default:
      return (
        <pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill={s} />
          <path d="M0 8L8 0" stroke={b} strokeWidth="0.6" opacity="0.5" />
        </pattern>
      );
  }
}

/** A cloth swatch panel. Decorative; the parent supplies the accessible name. */
export function Swatch({
  kind,
  id,
  className = "",
}: {
  kind: PatternKind;
  id: string;
  className?: string;
}) {
  const pid = `pat-${id}`;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <PatternDefs id={pid} kind={kind} />
      </defs>
      <rect width="100%" height="100%" fill={`url(#${pid})`} />
    </svg>
  );
}

/** TODO_REAL_DATA: optional final hero artwork or photograph (this SVG is a stand-in). */
/** Hero artwork: warp threads and a single brass line. Decorative. */
export function HeroArt() {
  const lines = Array.from({ length: 24 }, (_, i) => 20 + i * 16);
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 400 500"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="500" fill="#1E3A32" />
      {lines.map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="500" stroke="#D9D2C3" strokeOpacity="0.18" />
      ))}
      <path
        d="M80 470C80 330 190 330 190 220C190 140 140 110 190 80C230 56 290 80 270 130"
        fill="none"
        stroke="#9A7F45"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="274" cy="116" r="5" fill="#F6F1E7" />
      <path
        d="M70 480C150 420 250 420 340 480"
        fill="none"
        stroke="#F6F1E7"
        strokeWidth="1.5"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

/** Small brass divider mark. */
export function Rule({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" width="56" height="8" viewBox="0 0 56 8" className={className}>
      <path d="M0 4H56" stroke="#9A7F45" strokeWidth="1.5" />
      <path d="M28 0L32 4L28 8L24 4Z" fill="#9A7F45" />
    </svg>
  );
}
