import Link from "next/link";
import { sizeChart } from "@/data/pages";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Size guide",
  description: "How Zari pieces fit. Measurements will be published before we open.",
  path: "/size-guide",
});

export default function SizeGuide() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Size guide", path: "/size-guide" }])} />
      <Breadcrumbs trail={[{ name: "Size guide" }]} />
      <PageHeader eyebrow="Help" title="Size guide" intro="Final measurements will be published before we open. The table below shows the structure only." />
      <div className="mx-auto max-w-4xl overflow-x-auto px-5">
        <table className="w-full border-collapse text-left">
          <caption className="mb-3 text-left text-sm">Body measurements (TBC). Each product page carries its own fit note.</caption>
          <thead>
            <tr>{sizeChart.columns.map((c) => (<th key={c} scope="col" className="border border-ink bg-bottle px-4 py-2 text-ivory">{c}</th>))}</tr>
          </thead>
          <tbody>
            {/* TODO_REAL_DATA: real size chart measurements */}
            {sizeChart.rows.map((r) => (
              <tr key={r[0]}>
                {r.map((cell, i) => (i === 0 ? <th key={i} scope="row" className="border border-ink px-4 py-2">{cell}</th> : <td key={i} className="border border-ink px-4 py-2">{cell}</td>))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6">Between sizes or unsure? <Link href="/contact" className="underline underline-offset-4">Ask us</Link>.</p>
      </div>
    </>
  );
}
