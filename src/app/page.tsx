import Link from "next/link";
import { homeCopy } from "@/data/pages";
import { siteConfig } from "@/site.config";
import { getCollections, getProducts } from "@/lib/commerce";
import { HeroArt, Rule, Swatch } from "@/components/Art";
import { ImageSlot } from "@/components/ImageSlot";
import { GivingStrip } from "@/components/GivingStrip";
import { SubscribeForm } from "@/components/SubscribeForm";
import { ProductCard } from "@/components/ProductCard";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: siteConfig.name,
    description: siteConfig.description,
    path: "/",
  }),
  title: { absolute: `${siteConfig.name} | ${siteConfig.tagline}` },
};

export default async function Home() {
  const [collections, products] = await Promise.all([getCollections(), getProducts()]);
  const featured = products.slice(0, 4);
  return (
    <>
      <section className="on-dark bg-bottle text-ivory">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="eyebrow text-stone">{siteConfig.tagline}</p>
            <h1 className="mt-5 text-6xl md:text-7xl">{homeCopy.heroTitle}</h1>
            <p className="mt-6 max-w-lg text-lg text-stone">{homeCopy.heroSub}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/collections" className="btn btn-solid">Explore the first collection</Link>
              <Link href="/early-access" className="btn btn-line">Join for early access</Link>
            </div>
          </div>
          <div className="aspect-[4/5] w-full overflow-hidden border border-brass">
            <HeroArt />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 text-center">
        <p className="eyebrow text-bottle">{homeCopy.ideaTitle}</p>
        <p className="mt-6 font-display text-3xl leading-snug text-bottle md:text-4xl">{homeCopy.ideaBody}</p>
        <Rule className="mx-auto mt-8" />
      </section>

      <section aria-labelledby="collections-h" className="mx-auto max-w-6xl px-5 pb-20">
        <div className="flex items-end justify-between">
          <h2 id="collections-h" className="text-4xl text-bottle md:text-5xl">Collections</h2>
          <Link href="/collections" className="text-sm underline underline-offset-4">View all</Link>
        </div>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((c) => (
            <li key={c.slug}>
              <Link href={`/collections/${c.slug}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden border border-stone">
                  <Swatch kind={c.pattern} id={`home-${c.slug}`} className="absolute inset-0" />
                </div>
                <h3 className="mt-4 text-2xl text-bottle group-hover:underline underline-offset-4">{c.name}</h3>
                <p className="text-sm">{c.blurb}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="first-pieces" className="mx-auto max-w-6xl px-5 pb-20">
        <h2 id="first-pieces" className="text-4xl text-bottle md:text-5xl">A first look</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <li key={p.slug}><ProductCard product={p} /></li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="craft-h" className="border-y border-stone bg-stone/40">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
          {/* TODO_REAL_DATA: real craft photograph for the home teaser */}
          <ImageSlot label="Craft image 4:3" id="home-craft" pattern="weave" ratio="aspect-[4/3]" />
          <div>
            <p className="eyebrow text-bottle">Craft</p>
            <h2 id="craft-h" className="mt-3 text-4xl text-bottle md:text-5xl">{homeCopy.craftTeaser}</h2>
            <Link href="/craft" className="btn btn-line mt-8">Discover our craft</Link>
          </div>
        </div>
      </section>

      <div className="mt-20"><GivingStrip /></div>

      <section aria-labelledby="capture-h" className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h2 id="capture-h" className="text-4xl text-bottle md:text-5xl">{homeCopy.captureTitle}</h2>
        <p className="mt-4">{homeCopy.captureBody}</p>
        <div className="mt-8 flex justify-center text-left">
          <SubscribeForm source="home" />
        </div>
      </section>
    </>
  );
}
