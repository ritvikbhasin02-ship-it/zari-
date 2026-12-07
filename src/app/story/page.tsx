import Link from "next/link";
import { storyBody, storyValues } from "@/data/pages";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SmartImage } from "@/components/SmartImage";
import { PullQuote } from "@/components/PullQuote";
import { GivingStrip } from "@/components/GivingStrip";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Story: Heritage Clothing Made to Last",
  description:
    "Why Zari exists: everyday clothing with the quality of the old and the cut of the new, made in small runs in India.",
  path: "/story",
});

export default function Story() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Our Story", path: "/story" }])} />
      <Breadcrumbs trail={[{ name: "Our Story" }]} />
      <section className="wrap grid items-center gap-12 py-12 md:grid-cols-2 md:gap-20 md:py-20">
        <div>
          <p className="eyebrow text-clay-deep">Our Story</p>
          <h1 className="mt-4 text-6xl text-green md:text-8xl">Fewer things, made well</h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink-soft">{storyBody}</p>
        </div>
        <SmartImage
          src="/images/story.jpg"
          alt="The Zari atelier: cloth, thread and a work table in soft daylight"
          ratio="aspect-[4/5]"
          sizes="(min-width: 768px) 45vw, 100vw"
          priority
        />
      </section>

      <section className="bg-green py-20 text-white md:py-28">
        <div className="wrap-narrow">
          <PullQuote dark cite="Our promise">
            Made to last. Worn for life.
          </PullQuote>
        </div>
      </section>

      <section aria-labelledby="why-h" className="wrap grid gap-12 py-20 md:grid-cols-[1fr_1.3fr] md:gap-20 md:py-28">
        <div>
          <p className="eyebrow text-clay-deep">Why Zari</p>
          <h2 id="why-h" className="mt-3 text-5xl text-green">A third thing</h2>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-ink-soft">
          <p>Most clothes are made quickly, cut for a trend and finished to a price. They do not wear in; they wear out. At the other end, heritage textiles are too often kept for weddings and special days.</p>
          <p>Zari is the third thing: everyday clothing with the quality of the old and the cut of the new. We choose the fibre, the weave and the finish for how long a piece should last, and work backwards from there.</p>
          <p>That takes time, which a large range cannot spare. So we make fewer things, in small runs, with enough attention that we can name the hands behind them.</p>
        </div>
      </section>

      <section aria-labelledby="values-h" className="bg-white py-20 md:py-28">
        <div className="wrap">
          <h2 id="values-h" className="text-4xl text-green md:text-5xl">What we hold to</h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {storyValues.map((v, i) => (
              <li key={v.title} className="border-t border-clay pt-6">
                <p className="eyebrow text-clay-deep">0{i + 1}</p>
                <h3 className="mt-3 text-3xl text-green">{v.title}</h3>
                <p className="mt-3 text-ink-soft">{v.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 flex flex-wrap gap-4">
            <Link href="/craft" className="btn btn-solid">See the craft</Link>
            <Link href="/collections" className="btn btn-line">Shop the collections</Link>
          </div>
        </div>
      </section>
      <GivingStrip />
    </>
  );
}
