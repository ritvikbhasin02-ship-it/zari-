export function PullQuote({
  children,
  cite,
  dark = false,
  className = "",
}: {
  children: React.ReactNode;
  cite?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <figure className={`${dark ? "on-dark" : ""} ${className}`}>
      <span aria-hidden="true" className={`block h-px w-14 ${dark ? "bg-white" : "bg-clay"}`} />
      <blockquote className={`pullquote mt-6 text-3xl md:text-5xl ${dark ? "!text-white" : ""}`}>
        &ldquo;{children}&rdquo;
      </blockquote>
      {cite && (
        <figcaption className={`eyebrow mt-5 ${dark ? "text-greige" : "text-clay-deep"}`}>{cite}</figcaption>
      )}
    </figure>
  );
}
