import { storyBody } from "@/data/pages";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { ImageSlot } from "@/components/ImageSlot";
import { GivingStrip } from "@/components/GivingStrip";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Story",
  description: "Why Zari exists: everyday clothing with the quality of the old and the cut of the new.",
  path: "/story",
});

export default function Story() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Our Story", path: "/story" }])} />
      <Breadcrumbs trail={[{ name: "Our Story" }]} />
      <PageHeader eyebrow="Our Story" title="Fewer things, made well" />
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 pb-16 md:grid-cols-2">
        <p className="font-display text-3xl leading-snug text-bottle">{storyBody}</p>
        {/* TODO_REAL_DATA: founder / atelier photograph (real, consented, rights-cleared) */}
        <ImageSlot label="Founder / atelier image 4:5" id="story" pattern="weave" ratio="aspect-[4/5]" />
      </div>
      <GivingStrip />
    </>
  );
}
