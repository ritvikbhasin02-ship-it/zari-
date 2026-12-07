import Link from "next/link";

export function Breadcrumbs({
  trail,
  className = "",
}: {
  trail: { name: string; href?: string }[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={`wrap pt-6 text-sm text-ink-soft ${className}`}>
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="link-u">Home</Link>
        </li>
        {trail.map((t, i) => (
          <li key={t.name} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {t.href && i < trail.length - 1 ? (
              <Link href={t.href} className="link-u">{t.name}</Link>
            ) : (
              <span aria-current="page" className="text-ink">{t.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
