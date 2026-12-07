import Link from "next/link";
import { journalPosts } from "@/data/journal";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Journal",
  description: "Notes on making fewer things, natural fabrics and the craft behind Zari.",
  path: "/journal",
});

export default function Journal() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Journal", path: "/journal" }])} />
      <Breadcrumbs trail={[{ name: "Journal" }]} />
      <PageHeader eyebrow="Journal" title="Notes from the atelier" />
      <ul className="mx-auto grid max-w-4xl gap-8 px-5">
        {journalPosts.map((p) => (
          <li key={p.slug} className="border-t border-stone pt-6">
            <p className="text-sm">
              <time dateTime={p.date}>{new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time>
              {" · "}{p.readingMinutes} min read
            </p>
            <h2 className="mt-2 text-4xl text-bottle">
              <Link href={`/journal/${p.slug}`} className="hover:underline underline-offset-4">{p.title}</Link>
            </h2>
            <p className="mt-2">{p.excerpt}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
