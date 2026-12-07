import { Rule } from "./Art";

export function PageHeader({
  eyebrow,
  title,
  intro,
  tone = "paper",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: "paper" | "greige";
}) {
  return (
    <header className={tone === "greige" ? "bg-greige/60" : ""}>
      <div className="wrap py-14 md:py-20">
        {eyebrow && <p className="eyebrow text-clay-deep">{eyebrow}</p>}
        <h1 className="mt-4 max-w-4xl text-5xl text-green md:text-7xl">{title}</h1>
        <Rule className="mt-7" />
        {intro && <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
      </div>
    </header>
  );
}
