import { siteConfig } from "@/site.config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Zari.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Contact", path: "/contact" }])} />
      <Breadcrumbs trail={[{ name: "Contact" }]} />
      <PageHeader eyebrow="Contact" title="Write to us" intro="Questions about fit, fabric or the first collection are welcome." />
      <div className="mx-auto max-w-6xl px-5">
        {/* TODO_REAL_DATA: real contact email, studio address and response times */}
        <p>
          Email:{" "}
          <a href={`mailto:${siteConfig.contactEmail}`} className="underline underline-offset-4">{siteConfig.contactEmail}</a>
        </p>
      </div>
    </>
  );
}
