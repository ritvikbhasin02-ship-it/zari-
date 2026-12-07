export function Accordion({
  items,
  defaultOpen = 0,
}: {
  items: { title: string; content: React.ReactNode }[];
  defaultOpen?: number;
}) {
  return (
    <div className="divide-y divide-greige border-y border-greige">
      {items.map((it, i) => (
        <details key={it.title} open={i === defaultOpen} className="group">
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-display text-2xl text-green">
            {it.title}
            <span aria-hidden="true" className="relative block h-4 w-4 shrink-0">
              <span className="absolute left-0 top-1/2 h-px w-4 bg-green" />
              <span className="plus-v absolute left-1/2 top-0 h-4 w-px bg-green transition-opacity" />
            </span>
          </summary>
          <div className="pb-6 pr-8 text-ink-soft leading-relaxed">{it.content}</div>
        </details>
      ))}
    </div>
  );
}
