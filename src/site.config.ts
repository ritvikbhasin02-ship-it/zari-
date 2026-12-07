/**
 * Single source of truth for brand, palette, flags and site mode.
 * Content (products, collections, journal) lives in src/data/*.ts.
 */

export type SiteMode = "preview" | "prelaunch" | "live";

function resolveMode(value: string | undefined): SiteMode {
  return value === "prelaunch" || value === "live" ? value : "preview";
}

const mode = resolveMode(process.env.NEXT_PUBLIC_SITE_MODE);

export const siteConfig = {
  name: "Zari",
  tagline: "Made to last. Worn for life.",
  description:
    "Zari is a heritage clothing house for a modern wardrobe: a small number of well-made pieces in natural fabrics, made in India by people who know the craft.",
  // Canonical base URL. Set NEXT_PUBLIC_SITE_URL in production.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  mode,
  palette: {
    ivory: "#F6F1E7",
    bottleGreen: "#1E3A32",
    ink: "#17201C",
    brass: "#9A7F45",
    stone: "#D9D2C3",
  },
  flags: {
    isPreview: mode === "preview",
    isPrelaunch: mode === "prelaunch",
    isLive: mode === "live",
    // Search engines may index only when not in preview.
    indexable: mode !== "preview",
    // Checkout is never active in this build. See src/lib/checkout.ts.
    checkoutEnabled: false,
    showSampleLabels: mode === "preview",
    showPreviewRibbon: mode === "preview",
  },
  // TODO_REAL_DATA: real contact email address (set NEXT_PUBLIC_CONTACT_EMAIL).
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@example.com",
  trustUrl: process.env.NEXT_PUBLIC_TRUST_URL || "",
  trustName: "Aangan",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  // TODO_REAL_DATA: registered company name, address and social profile URLs.
  legalName: "Zari (legal entity to be confirmed)",
  sameAs: [] as string[],
  nav: [
    { href: "/collections", label: "Collections" },
    { href: "/lookbook", label: "Lookbook" },
    { href: "/story", label: "Our Story" },
    { href: "/craft", label: "Craft" },
    { href: "/journal", label: "Journal" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export const givingPledge =
  "A share of every Zari order helps fund children's welfare through Aangan.";
