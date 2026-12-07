import type { PatternKind } from "@/data/collections";
import { Swatch } from "./Art";

/**
 * Clearly labelled placeholder for real photography.
 * TODO_REAL_DATA: replace each ImageSlot with a real, rights-cleared image.
 */
export function ImageSlot({
  label,
  id,
  pattern = "plain",
  ratio = "aspect-[3/4]",
  className = "",
}: {
  label: string;
  id: string;
  pattern?: PatternKind;
  ratio?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={`relative w-full overflow-hidden border-2 border-dashed border-bottle ${ratio} ${className}`}
    >
      <Swatch kind={pattern} id={id} className="absolute inset-0 opacity-60" />
      <span className="absolute bottom-3 left-3 bg-ivory px-3 py-1 text-xs font-semibold uppercase tracking-widest text-ink">
        {label}
      </span>
    </div>
  );
}
