import Link from "next/link";
import { homeCopy } from "@/data/pages";
import { journalPosts } from "@/data/journal";
import { siteConfig } from "@/site.config";
import { getCollections, getProducts } from "@/lib/commerce";
import { SmartImage } from "@/components/SmartImage";
import { GivingStrip } from "@/components/GivingStrip";
import { SubscribeForm } from "@/components/SubscribeForm";
import { ProductCard } from "@/components/ProductCard";
import { PullQuote } from "@/components/PullQuote";
import { pageMetadata, formatDate } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: siteConfig.name,
    description:
      "Heritage clothing in natural fabrics, made in India by skilled weavers and dyers. Small runs, timeless cuts, built to be worn for years.",
    path: "/",
  }),
  title: { absolute: `${siteConfig.name} | ${siteConfig.tagline}` },
};

const values = ["Handloom cloth", "Natural dyes", "Small runs", "Made in India", "Worn for life"];

export default async function Home() {
  const [collections, products] = await Promise.all([getCollections(), getProducts()]);
  return (
    <>
      {/* 1. Editorial hero */}
      <section aria-label="Introduction" className="on-dark relative isolate overflow-hidden bg-green-deep text-white">
        <SmartImage
          src="/images/hero.jpg"
          alt="Zari hero: a model in a handloom overshirt in soft natural light"
          className="absolute inset-0 -z-10 h-full"
          sizes="100vw"
          priority
          showLabel={false}
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/75 via-ink/35 to-ink/10" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/45 to-transparent" />
        <div className="wrap flex min-h-[78vh] flex-col justify-end pb-16 pt-32 md:min-h-[86vh] md:pb-24">
          <p className="eyebrow hero-in text-greige">{siteConfig.tagline}</p>
          <h1 className="hero-in-2 mt-6 max-w-3xl text-6xl leading-[0.95] md:text-8xl">{homeCopy.heroTitle}</h1>
          <p className="hero-in-3 mt-7 max-w-xl text-lg leading-relaxed text-white/90">{homeCopy.heroSub}</p>
          <div className="hero-in-3 mt-10 flex flex-wrap gap-4">
            <Link href="/collections" className="btn btn-solid">Shop the collections</Link>
            <Link href="/early-access" className="btn btn-line">Join early access</Link>
          </div>
        </div>
      </section>

      {/* 2. Values band */}
      <section aria-label="What we stand for" className="border-b border-greige bg-white">
        <ul className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-green">
          {values.map((v, i) => (
            <li key={v} className="flex items-center gap-8">
              {v}
              {i < values.length - 1 && <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-clay md:block" />}
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Featured collections */}
      <section aria-labelledby="collections-h" className="wrap pt-24 md:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-clay-deep">Shop by collection</p>
            <h2 id="collections-h" className="mt-3 text-5xl text-green md:text-6xl">Four small collections</h2>
          </div>
          <Link href="/collections" className="link-u text-sm font-medium">View all collections</Link>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {collections.map((c, i) => (
            <li key={c.slug} className={i % 2 === 1 ? "lg:mt-14" : ""}>
              <Link href={`/collections/${c.slug}`} className="group block">
                <SmartImage
                  src={c.image}
                  alt={`${c.name} collection`}
                  ratio="aspect-[4/5]"
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                  showLabel={false}
                  imgClassName="transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.05]"
                >
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <h3 className="text-3xl">{c.name}</h3>
                    <p className="mt-1 text-sm text-white/90">{c.blurb}</p>
                    <span className="eyebrow link-u mt-4 inline-block">Explore</span>
                  </div>
                </SmartImage>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. New in rail */}
      <section aria-labelledby="new-h" className="pt-24 md:pt-32">
        <div className="wrap flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-clay-deep">New in</p>
            <h2 id="new-h" className="mt-3 text-5xl text-green md:text-6xl">The first pieces</h2>
          </div>
          <Link href="/collections" className="link-u text-sm font-medium">Shop everything</Link>
        </div>
        <ul className="scrollbar-thin mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 pl-[max(1.25rem,calc((100vw-84rem)/2))] pr-5 md:pl-[max(2.5rem,calc((100vw-84rem)/2))]">
          {products.slice(0, 8).map((p) => (
            <li key={p.slug} className="w-[68vw] shrink-0 snap-start sm:w-[36vw] lg:w-[22rem]">
              <ProductCard product={p} sizes="(min-width: 1024px) 22rem, 70vw" />
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Editorial craft split */}
      <section aria-labelledby="craft-h" className="mt-24 bg-greige/60 md:mt-32">
        <div className="grid md:grid-cols-2">
          <SmartImage
            src="/images/craft.jpg"
            alt="A weaver's hands at a handloom, threads pulled taut"
            ratio="aspect-[4/5] md:aspect-auto"
            className="md:min-h-[44rem]"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <div className="flex flex-col justify-center px-6 py-16 md:px-16 lg:px-24">
            <p className="eyebrow text-clay-deep">The craft</p>
            <h2 id="craft-h" className="mt-4 text-5xl text-green md:text-6xl">{homeCopy.craftTeaser}</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
              We work with handloom weavers, natural dyers and small ateliers. Each piece names the technique behind it, because the hand that made it is the point.
            </p>
            <PullQuote className="mt-10 max-w-lg">Fewer things, kept longer.</PullQuote>
            <div className="mt-10">
              <Link href="/craft" className="btn btn-line">Discover our craft</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Journal teaser */}
      <section aria-labelledby="journal-h" className="wrap pt-24 md:pt-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow text-clay-deep">Journal</p>
            <h2 id="journal-h" className="mt-3 text-5xl text-green md:text-6xl">Notes from the atelier</h2>
            <p className="mt-5 max-w-sm text-ink-soft">On making fewer things, choosing natural fabrics and looking after what you own.</p>
            <Link href="/journal" className="btn btn-line mt-8">Read the journal</Link>
          </div>
          <ul className="grid gap-8 sm:grid-cols-2">
            {journalPosts.map((p) => (
              <li key={p.slug}>
                <Link href={`/journal/${p.slug}`} className="group block">
                  <SmartImage
                    src={p.cover}
                    alt={p.coverAlt}
                    ratio="aspect-[4/3]"
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                    showLabel={false}
                    imgClassName="transition-transform duration-[900ms] ease-out motion-safe:group-hover:scale-[1.04]"
                  />
                  <p className="mt-5 text-sm text-ink-soft">
                    <time dateTime={p.date}>{formatDate(p.date)}</time> &middot; {p.readingMinutes} min read
                  </p>
                  <h3 className="mt-2 text-3xl text-green group-hover:underline underline-offset-4">{p.title}</h3>
                  <p className="mt-2 text-ink-soft">{p.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Giving strip */}
      <div className="mt-24 md:mt-32">
        <GivingStrip />
      </div>

      {/* 8. Email capture */}
      <section aria-labelledby="capture-h" className="bg-white">
        <div className="wrap grid items-center gap-10 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="eyebrow text-clay-deep">Early access</p>
            <h2 id="capture-h" className="mt-3 text-5xl text-green md:text-6xl">{homeCopy.captureTitle}</h2>
            <p className="mt-5 max-w-md text-lg text-ink-soft">{homeCopy.captureBody}</p>
          </div>
          <SubscribeForm source="home" />
        </div>
      </section>
    </>
  );
}
