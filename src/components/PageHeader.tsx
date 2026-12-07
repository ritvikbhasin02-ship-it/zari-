import { Rule } from "./Art";

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-10 pt-10">
      {eyebrow && <p className="eyebrow text-bottle">{eyebrow}</p>}
      <h1 className="mt-3 text-5xl text-bottle md:text-6xl">{title}</h1>
      <Rule className="mt-6" />
      {intro && <p className="mt-6 max-w-2xl text-lg">{intro}</p>}
    </div>
  );
}
