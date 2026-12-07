import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SmartImage } from "@/components/SmartImage";
import { SubscribeForm } from "@/components/SubscribeForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Early Access to the First Collection",
  description: "Join the Zari early-access list and hear about the first handloom collection before it opens. One email, no order placed.",
  path: "/early-access",
});

const perks = [
  "Hear about the first collection before anyone else",
  "See final sizing and shipping terms first",
  "No order is placed and nothing is charged",
];

export default function EarlyAccess() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Early access", path: "/early-access" }])} />
      <Breadcrumbs trail={[{ name: "Early access" }]} />
      <section className="wrap grid items-center gap-12 py-12 md:grid-cols-2 md:gap-20 md:py-20">
        <div>
          <p className="eyebrow text-clay-deep">Early access</p>
          <h1 className="mt-4 text-6xl text-green md:text-7xl">Be first through the door</h1>
          <p className="mt-6 max-w-lg text-lg text-ink-soft">We are preparing our first collection. Leave your email and we will write to you before we open.</p>
          <ul className="mt-8 space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-10 bg-white p-6 md:p-8">
            <SubscribeForm source="early-access" />
          </div>
        </div>
        <SmartImage src="/images/hero.jpg" alt="Zari: a model in a handloom overshirt in soft natural light" ratio="aspect-[4/5]" sizes="(min-width: 768px) 45vw, 100vw" />
      </section>
    </>
  );
}
