import Link from "next/link";
import { shippingBody, shippingPlaceholders } from "@/data/pages";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Shipping and Returns",
  description: "We will ship worldwide from India once we open. See what is confirmed and what we will publish before the first order.",
  path: "/shipping-returns",
});

export default function Shipping() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Shipping and returns", path: "/shipping-returns" }])} />
      <Breadcrumbs trail={[{ name: "Shipping and returns" }]} />
      <PageHeader eyebrow="Help" title="Shipping and returns" intro={shippingBody} />
      <div className="wrap-narrow pb-8">
        {/* TODO_REAL_DATA: shipping and returns policy details */}
        <dl className="divide-y divide-greige border-y border-greige bg-white px-6">
          {shippingPlaceholders.map((s) => (
            <div key={s.title} className="grid gap-2 py-6 sm:grid-cols-3">
              <dt className="font-display text-2xl text-green">{s.title}</dt>
              <dd className="text-ink-soft sm:col-span-2">{s.body}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-lg">
          Questions before then? <Link href="/contact" className="link-u text-green">Write to us</Link>, or{" "}
          <Link href="/early-access" className="link-u text-green">join early access</Link> and we will share the final terms first.
        </p>
      </div>
    </>
  );
}
