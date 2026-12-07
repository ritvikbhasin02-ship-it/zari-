import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { SubscribeForm } from "@/components/SubscribeForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Early access",
  description: "Join the early-access list and hear about the first Zari collection before anyone else.",
  path: "/early-access",
});

export default function EarlyAccess() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Early access", path: "/early-access" }])} />
      <Breadcrumbs trail={[{ name: "Early access" }]} />
      <PageHeader eyebrow="Early access" title="Be first through the door" intro="We are preparing our first collection. Leave your email and we will write to you before we open. We will not place any order on your behalf." />
      <div className="mx-auto max-w-6xl px-5"><SubscribeForm source="early-access" /></div>
    </>
  );
}
