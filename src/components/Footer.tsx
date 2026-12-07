import Link from "next/link";
import { siteConfig, givingPledge } from "@/site.config";
import { collections } from "@/data/collections";
import { SubscribeForm } from "./SubscribeForm";

const about = [
  { href: "/story", label: "Our Story" },
  { href: "/craft", label: "Craft" },
  { href: "/journal", label: "Journal" },
  { href: "/lookbook", label: "Lookbook" },
];
const help = [
  { href: "/size-guide", label: "Size guide" },
  { href: "/shipping-returns", label: "Shipping and returns" },
  { href: "/early-access", label: "Early access" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="eyebrow font-sans text-greige">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="link-u text-sm text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="on-dark mt-24 bg-green-deep text-white">
      <div className="wrap py-16 md:py-20">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="font-display text-5xl uppercase tracking-[0.3em]">Zari</p>
            <p className="mt-4 max-w-sm font-display text-2xl italic text-greige">{siteConfig.tagline}</p>
            <div className="mt-8">
              <p className="eyebrow text-greige">Join the list</p>
              <div className="mt-4">
                <SubscribeForm source="footer" tone="dark" buttonLabel="Sign up" />
              </div>
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <Column
              title="Shop"
              links={[
                { href: "/collections", label: "All collections" },
                ...collections.map((c) => ({ href: `/collections/${c.slug}`, label: c.name })),
              ]}
            />
            <Column title="About" links={about} />
            <Column title="Help" links={help} />
          </nav>
        </div>

        <div className="mt-16 border-t border-white/25 pt-8">
          <p className="max-w-3xl font-display text-2xl leading-snug">
            {siteConfig.trustUrl ? (
              <a href={siteConfig.trustUrl} className="link-u" rel="noopener">
                {givingPledge}
              </a>
            ) : (
              // TODO_REAL_DATA: set NEXT_PUBLIC_TRUST_URL to the Aangan site so this line links out.
              <span>{givingPledge}</span>
            )}
          </p>
          <div className="mt-10 flex flex-col gap-4 text-sm text-greige md:flex-row md:items-center md:justify-between">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Social">
              {siteConfig.socials.map((s) => (
                <li key={s.name}>
                  {s.href ? (
                    <a href={s.href} rel="noopener" className="link-u text-white">
                      {s.name}
                    </a>
                  ) : (
                    <span>{s.name} (coming soon)</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
