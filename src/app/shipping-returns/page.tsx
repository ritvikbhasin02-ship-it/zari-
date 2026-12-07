import { shippingBody, shippingPlaceholders } from "@/data/pages";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Shipping and returns",
  description: "We'll ship worldwide from India once we open. Early-access members hear first.",
  path: "/shipping-returns",
});

export default function Shipping() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Shipping and returns", path: "/shipping-returns" }])} />
      <Breadcrumbs trail={[{ name: "Shipping and returns" }]} />
      <PageHeader eyebrow="Help" title="Shipping and returns" intro={shippingBody} />
      <div className="mx-auto max-w-3xl px-5">
        {/* TODO_REAL_DATA: shipping and returns policy details */}
        <dl className="divide-y divide-stone border-y border-stone">
          {shippingPlaceholders.map((s) => (
            <div key={s.title} className="grid gap-2 py-4 sm:grid-cols-3"><dt className="font-semibold">{s.title}</dt><dd className="sm:col-span-2">{s.body}</dd></div>
          ))}
        </dl>
      </div>
    </>
  );
}
