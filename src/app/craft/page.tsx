import Link from "next/link";
import { craftBody, craftCards, craftSteps } from "@/data/pages";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SmartImage } from "@/components/SmartImage";
import { Swatch } from "@/components/Art";
import { PullQuote } from "@/components/PullQuote";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Handloom, Natural Dye and Hand Finishing",
  description:
    "Meet the craft behind Zari: handloom weavers, natural dyers and small ateliers, and the techniques named on every piece.",
  path: "/craft",
});

export default function Craft() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Craft", path: "/craft" }])} />
      <Breadcrumbs trail={[{ name: "Craft" }]} />
      <section className="wrap py-12 md:py-20">
        <p className="eyebrow text-clay-deep">Craft</p>
        <h1 className="mt-4 max-w-4xl text-6xl text-green md:text-8xl">The hand that made it</h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft">{craftBody}</p>
      </section>
      <div className="wrap">
        <SmartImage src="/images/craft.jpg" alt="A weaver's hands at a handloom, threads pulled taut" ratio="aspect-[16/9]" sizes="100vw" priority />
      </div>

      <section aria-labelledby="techniques-h" className="wrap pt-24 md:pt-32">
        <h2 id="techniques-h" className="text-4xl text-green md:text-5xl">Three techniques</h2>
        <ul className="mt-12 space-y-16">
          {craftCards.map((c, i) => (
            <li key={c.title} className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
              <div className="relative aspect-[4/3] overflow-hidden border border-greige">
                <Swatch kind={c.pattern} id={`craft-${c.title}`} className="absolute inset-0" />
              </div>
              <div>
                <p className="eyebrow text-clay-deep">0{i + 1}</p>
                <h3 className="mt-3 text-5xl text-green">{c.title}</h3>
                <p className="mt-5 max-w-md text-lg text-ink-soft">{c.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-24 bg-green py-20 text-white md:mt-32 md:py-28">
        <div className="wrap-narrow">
          <PullQuote dark cite="On every product page">The hand that made it is the point.</PullQuote>
        </div>
      </section>

      <section aria-labelledby="steps-h" className="wrap py-20 md:py-28">
        <p className="eyebrow text-clay-deep">From loom to wardrobe</p>
        <h2 id="steps-h" className="mt-3 text-4xl text-green md:text-5xl">Four steps, none rushed</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {craftSteps.map((s) => (
            <li key={s.n} className="border-t border-green pt-5">
              <p className="font-display text-5xl text-clay-deep">{s.n}</p>
              <h3 className="mt-2 text-3xl text-green">{s.title}</h3>
              <p className="mt-3 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 flex flex-wrap gap-4">
          <Link href="/collections/heritage-weaves" className="btn btn-solid">Shop Heritage Weaves</Link>
          <Link href="/journal/a-short-guide-to-natural-fabrics" className="btn btn-line">Guide to natural fabrics</Link>
        </div>
      </section>
    </>
  );
}
