import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms",
  description: "Terms of use for the Zari website.",
  path: "/terms",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Terms", path: "/terms" }])} />
      <Breadcrumbs trail={[{ name: "Terms" }]} />
      <PageHeader eyebrow="Legal" title="Terms" />
      <div className="prose-legal wrap-narrow pb-8 text-ink-soft">
        {/* TODO_REAL_DATA: full legal text needs legal review before launch (UK GDPR / PECR, consumer terms). */}
        <p>This website is a preview of a clothing house that is not yet open for orders. Pieces shown are samples and prices are indicative only. No order can be placed and nothing on this site is an offer for sale. Terms of sale will be published before we open.</p>
        <p>This is interim wording and has not yet had legal review.</p>
      </div>
    </>
  );
}
