import Link from "next/link";
import { sizeChart } from "@/data/pages";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Size Guide and Fit Notes",
  description: "How Zari pieces fit, how to measure yourself, and where to find the fit note on every product. Final measurements arrive before we open.",
  path: "/size-guide",
});

const howTo = [
  { title: "Bust", body: "Measure around the fullest part of your chest, keeping the tape level." },
  { title: "Waist", body: "Measure around your natural waist, the narrowest part of your torso." },
  { title: "Hip", body: "Measure around the fullest part of your hips, standing with feet together." },
];

export default function SizeGuide() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Size guide", path: "/size-guide" }])} />
      <Breadcrumbs trail={[{ name: "Size guide" }]} />
      <PageHeader eyebrow="Help" title="Size guide" intro="Final measurements will be published before we open. The table below shows the structure only, and every product page carries its own fit note." />
      <div className="wrap-narrow overflow-x-auto" style={{ width: "min(100% - 2.5rem, 56rem)" }}>
        <table className="w-full border-collapse bg-white text-left">
          <caption className="mb-3 text-left text-sm text-ink-soft">Body measurements (to be confirmed).</caption>
          <thead>
            <tr>
              {sizeChart.columns.map((c) => (
                <th key={c} scope="col" className="bg-green px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* TODO_REAL_DATA: real size chart measurements */}
            {sizeChart.rows.map((r) => (
              <tr key={r[0]} className="border-b border-greige">
                {r.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="px-4 py-3 font-display text-xl text-green">{cell}</th>
                  ) : (
                    <td key={i} className="px-4 py-3 text-ink-soft">{cell}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section aria-labelledby="measure-h" className="wrap py-20 md:py-28">
        <h2 id="measure-h" className="text-4xl text-green md:text-5xl">How to measure</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {howTo.map((h, i) => (
            <li key={h.title} className="border-t border-clay pt-5">
              <p className="eyebrow text-clay-deep">0{i + 1}</p>
              <h3 className="mt-2 text-3xl text-green">{h.title}</h3>
              <p className="mt-2 text-ink-soft">{h.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-lg">
          Between sizes or unsure? <Link href="/contact" className="link-u text-green">Ask us</Link>, or read the{" "}
          <Link href="/collections" className="link-u text-green">fit note on any piece</Link>.
        </p>
      </section>
    </>
  );
}
