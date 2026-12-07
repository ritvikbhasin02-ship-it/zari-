import Link from "next/link";
import { siteConfig } from "@/site.config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Zari",
  description: "Questions about fit, fabric or the first collection? Write to the Zari team and we will reply by email.",
  path: "/contact",
});

const topics = [
  { title: "Fit and sizing", body: "Between sizes, or unsure how a piece will sit? Tell us what you are looking at." },
  { title: "Fabric and care", body: "Ask about a fibre, a technique, or how to look after a piece." },
  { title: "Early access", body: "Questions about the first collection or how the list works." },
];

export default function Contact() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Contact", path: "/contact" }])} />
      <Breadcrumbs trail={[{ name: "Contact" }]} />
      <PageHeader eyebrow="Contact" title="Write to us" intro="Questions about fit, fabric or the first collection are welcome." />
      <div className="wrap grid gap-12 pb-8 md:grid-cols-[1fr_1.3fr]">
        <div className="self-start bg-green p-8 text-white md:p-10">
          <p className="eyebrow text-greige">Email</p>
          {/* TODO_REAL_DATA: real contact email, studio address and response times */}
          <a href={`mailto:${siteConfig.contactEmail}`} className="link-u mt-4 block break-all font-display text-3xl md:text-4xl">
            {siteConfig.contactEmail}
          </a>
          <p className="mt-6 text-greige">Response times will be confirmed before we open.</p>
        </div>
        <ul className="divide-y divide-greige border-y border-greige">
          {topics.map((t) => (
            <li key={t.title} className="py-6">
              <h2 className="text-3xl text-green">{t.title}</h2>
              <p className="mt-1 text-ink-soft">{t.body}</p>
            </li>
          ))}
          <li className="py-6 text-ink-soft">
            Looking for sizing? See the <Link href="/size-guide" className="link-u text-green">size guide</Link> and{" "}
            <Link href="/shipping-returns" className="link-u text-green">shipping and returns</Link>.
          </li>
        </ul>
      </div>
    </>
  );
}
