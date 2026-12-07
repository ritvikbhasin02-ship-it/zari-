"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/site.config";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-stone bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="font-display text-3xl tracking-wide text-bottle" aria-label="Zari, home">
          Zari
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-ink hover:text-bottle hover:underline underline-offset-4">
              {item.label}
            </Link>
          ))}
          <Link href="/early-access" className="btn btn-solid">
            Early access
          </Link>
        </nav>
        <button
          type="button"
          className="btn btn-line lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-stone bg-ivory px-5 pb-6 lg:hidden">
          <ul className="flex flex-col">
            {siteConfig.nav.map((item) => (
              <li key={item.href} className="border-b border-stone">
                <Link href={item.href} onClick={() => setOpen(false)} className="block py-3 text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/early-access" onClick={() => setOpen(false)} className="btn btn-solid mt-5 w-full">
            Early access
          </Link>
        </nav>
      )}
    </header>
  );
}
