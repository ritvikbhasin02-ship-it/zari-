"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/site.config";
import { useCart } from "./CartProvider";
import { SearchDialog } from "./SearchDialog";

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function Header() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const { count, setOpen } = useCart();
  return (
    <>
    <header className="sticky top-0 z-40 border-b border-greige bg-white/95 backdrop-blur">
      <div className="wrap grid grid-cols-[1fr_auto_1fr] items-center py-4">
        <div className="flex items-center">
          <button
            type="button"
            className="eyebrow -ml-1 p-2 lg:hidden"
            aria-expanded={menu}
            aria-controls="mobile-nav"
            onClick={() => setMenu((v) => !v)}
          >
            {menu ? "Close" : "Menu"}
          </button>
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {siteConfig.nav.slice(0, 3).map((item) => (
              <Link key={item.href} href={item.href} className="link-u text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <Link href="/" aria-label="Zari, home" className="font-display text-4xl font-medium uppercase tracking-[0.32em] text-green md:text-[2.5rem]">
          Zari
        </Link>

        <div className="flex items-center justify-end gap-1 sm:gap-2">
          <nav aria-label="Secondary" className="mr-4 hidden items-center gap-8 lg:flex">
            {siteConfig.nav.slice(3).map((item) => (
              <Link key={item.href} href={item.href} className="link-u text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink">
                {item.label}
              </Link>
            ))}
          </nav>
          <button type="button" aria-label="Search" onClick={() => setSearch(true)} className="p-2 text-ink hover:text-green">
            <svg {...iconProps}>
              <circle cx="11" cy="11" r="6.5" />
              <path d="M20 20l-4.2-4.2" />
            </svg>
          </button>
          <button type="button" aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`} onClick={() => setOpen(true)} className="relative p-2 text-ink hover:text-green">
            <svg {...iconProps}>
              <path d="M5 8h14l-1 12H6L5 8z" />
              <path d="M9 8V6.5a3 3 0 016 0V8" />
            </svg>
            {count > 0 && (
              <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-clay-deep px-1 text-[10px] font-semibold text-white">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {menu && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-greige bg-white pb-6 lg:hidden">
          <ul className="wrap flex flex-col">
            {[...siteConfig.nav, { href: "/contact", label: "Contact" }].map((item) => (
              <li key={item.href} className="border-b border-greige">
                <Link href={item.href} onClick={() => setMenu(false)} className="block py-4 font-display text-3xl text-green">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="wrap mt-6">
            <Link href="/early-access" onClick={() => setMenu(false)} className="btn btn-solid w-full">
              Early access
            </Link>
          </div>
        </nav>
      )}
    </header>
    {search && <SearchDialog onClose={() => setSearch(false)} />}
    </>
  );
}
