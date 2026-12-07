import Link from "next/link";

export function Breadcrumbs({ trail }: { trail: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-5 pt-6 text-sm">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="underline underline-offset-4">Home</Link>
        </li>
        {trail.map((t, i) => (
          <li key={t.name} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {t.href && i < trail.length - 1 ? (
              <Link href={t.href} className="underline underline-offset-4">{t.name}</Link>
            ) : (
              <span aria-current="page">{t.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
