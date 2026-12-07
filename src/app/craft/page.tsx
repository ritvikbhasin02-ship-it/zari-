import { craftBody, craftCards } from "@/data/pages";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { ImageSlot } from "@/components/ImageSlot";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Craft",
  description: "Handloom weavers, natural dyers and small ateliers. The hand that made it is the point.",
  path: "/craft",
});

export default function Craft() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Craft", path: "/craft" }])} />
      <Breadcrumbs trail={[{ name: "Craft" }]} />
      <PageHeader eyebrow="Craft" title="The hand that made it" intro={craftBody} />
      <ul className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-3">
        {craftCards.map((c) => (
          <li key={c.title}>
            {/* TODO_REAL_DATA: real craft photography (handloom, natural dye, hand finishing) */}
            <ImageSlot label={`${c.title} image 4:5`} id={`craft-${c.title}`} pattern={c.pattern} ratio="aspect-[4/5]" />
            <h2 className="mt-4 text-3xl text-bottle">{c.title}</h2>
            <p className="mt-1">{c.body}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
