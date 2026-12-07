import { lookbookSlots } from "@/data/pages";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { ImageSlot } from "@/components/ImageSlot";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import type { PatternKind } from "@/data/collections";

export const metadata = pageMetadata({
  title: "Lookbook",
  description: "A first look at Zari pieces, styled for a modern wardrobe. Photography coming soon.",
  path: "/lookbook",
});

const patterns: PatternKind[] = ["weave", "stripe", "ikat", "blockprint", "quilt", "bandhani"];

export default function Lookbook() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Lookbook", path: "/lookbook" }])} />
      <Breadcrumbs trail={[{ name: "Lookbook" }]} />
      <PageHeader eyebrow="Lookbook" title="The first collection, in the light" intro="Photography is on its way. These frames mark where the images will sit." />
      <ul className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* TODO_REAL_DATA: lookbook photography (6 frames, 3:4), rights-cleared, with real alt text */}
        {lookbookSlots.map((label, i) => (
          <li key={i}><ImageSlot label={`${label} (${i + 1})`} id={`look-${i}`} pattern={patterns[i % patterns.length]} /></li>
        ))}
      </ul>
    </>
  );
}
