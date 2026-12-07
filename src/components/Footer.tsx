import Link from "next/link";
import { siteConfig, givingPledge } from "@/site.config";

export function Footer() {
  const links = [
    ...siteConfig.nav,
    { href: "/size-guide", label: "Size guide" },
    { href: "/shipping-returns", label: "Shipping and returns" },
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
  ];
  return (
    <footer className="on-dark mt-24 bg-bottle text-ivory">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-4xl">Zari</p>
            <p className="mt-2 text-stone">{siteConfig.tagline}</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-2">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-ivory underline-offset-4 hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-12 border-t border-ivory/30 pt-6 text-sm text-stone">
          {siteConfig.trustUrl ? (
            <a href={siteConfig.trustUrl} className="text-ivory underline underline-offset-4" rel="noopener">
              {givingPledge}
            </a>
          ) : (
            // TODO_REAL_DATA: set NEXT_PUBLIC_TRUST_URL to the Aangan site so this line links out.
            <span>{givingPledge}</span>
          )}
        </p>
        <p className="mt-4 text-xs text-stone">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
