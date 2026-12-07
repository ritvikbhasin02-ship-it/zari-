import { imageExists } from "@/lib/images";
import { ImageFill } from "./ImageFill";

/**
 * Renders a real <img> from a /images/... path when the file exists in
 * /public, and an on-brand gradient placeholder (deep green to greige)
 * labelled with the alt text otherwise. Server component.
 *
 * `ratio` is a Tailwind aspect class (e.g. "aspect-[3/4]"). Omit it and give
 * the container a height through `className` instead. Children render on top.
 */
export function SmartImage({
  src,
  alt,
  ratio = "",
  className = "",
  sizes,
  priority,
  showLabel,
  imgClassName,
  children,
}: {
  src: string;
  alt: string;
  ratio?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  showLabel?: boolean;
  imgClassName?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} overflow-hidden bg-greige ${ratio} ${className}`}>
      <ImageFill
        src={src}
        alt={alt}
        exists={imageExists(src)}
        sizes={sizes}
        priority={priority}
        showLabel={showLabel}
        imgClassName={imgClassName}
      />
      {children}
    </div>
  );
}
