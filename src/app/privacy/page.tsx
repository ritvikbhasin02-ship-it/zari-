import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "How Zari handles your information.",
  path: "/privacy",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Privacy policy", path: "/privacy" }])} />
      <Breadcrumbs trail={[{ name: "Privacy policy" }]} />
      <PageHeader eyebrow="Legal" title="Privacy policy" />
      <div className="prose-legal wrap-narrow pb-8 text-ink-soft">
        {/* TODO_REAL_DATA: full legal text needs legal review before launch (UK GDPR / PECR, consumer terms). */}
        <p>We collect only the email address you give us when you join the early-access list, and the page you signed up from. We use it to write to you about early access and the first collection. You can ask us to delete it at any time by writing to the contact address on our Contact page. We do not run analytics or tracking scripts unless this notice is updated to say so.</p>
        <p>This is interim wording and has not yet had legal review.</p>
      </div>
    </>
  );
}
