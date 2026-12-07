import type { PatternKind } from "./collections";

export type Product = {
  slug: string;
  name: string;
  blurb: string;
  // TODO_REAL_DATA: sample GBP prices are placeholders, replace with final pricing.
  priceGBP: number;
  fabric: string;
  collection: string; // collection slug
  pattern: PatternKind;
  technique: string;
  // TODO_REAL_DATA: fit notes are placeholders, replace after fit sessions.
  fit: string;
  care: string;
};

export type FullProduct = Product & {
  image: string; // /images/product-<slug>.jpg
  extraImages: string[]; // optional detail views
  seoTitle: string; // without the "| Zari" suffix
  description: string;
  oneSize: boolean;
};

const care = "Gentle cold wash, dry flat, out of direct sun.";

// TODO_REAL_DATA: all 12 products are SAMPLE pieces. Replace names, copy,
// prices, fabrics, fit notes and imagery with the real range.
const base: Product[] = [
  {
    slug: "khadi-cotton-overshirt",
    name: "Khadi Cotton Overshirt",
    blurb: "A soft, structured layer in handspun cotton.",
    priceGBP: 135,
    fabric: "Khadi cotton",
    collection: "the-everyday-edit",
    pattern: "weave",
    technique: "Handspun, handwoven khadi",
    fit: "Relaxed fit. Take your usual size for a layered look, or size down for a closer cut.",
    care,
  },
  {
    slug: "tussar-silk-shift-dress",
    name: "Tussar Silk Shift Dress",
    blurb: "Fluid, matte-sheen silk for easy evenings.",
    priceGBP: 220,
    fabric: "Tussar silk",
    collection: "occasion",
    pattern: "plain",
    technique: "Handloom tussar silk",
    fit: "Straight, easy cut that skims the body. Falls just below the knee.",
    care,
  },
  {
    slug: "linen-wide-leg-trouser",
    name: "Linen Wide-Leg Trouser",
    blurb: "Breathable, drapey, holds a crease.",
    priceGBP: 120,
    fabric: "Linen",
    collection: "the-everyday-edit",
    pattern: "stripe",
    technique: "Stone-washed natural linen",
    fit: "High waist, wide leg. Designed to sit at the natural waist.",
    care,
  },
  {
    slug: "merino-wrap-coat",
    name: "Merino Wrap Coat",
    blurb: "A timeless winter anchor.",
    priceGBP: 345,
    fabric: "Merino wool",
    collection: "the-winter-capsule",
    pattern: "weave",
    technique: "Hand-finished seams and bound edges",
    fit: "Generous wrap shape with room for knitwear. Mid-calf length.",
    care,
  },
  {
    slug: "handloom-cotton-shirt",
    name: "Handloom Cotton Shirt",
    blurb: "Everyday shirt with a hand-woven texture.",
    priceGBP: 95,
    fabric: "Handloom cotton",
    collection: "heritage-weaves",
    pattern: "stripe",
    technique: "Handloom weaving",
    fit: "Regular fit with a soft collar. True to size.",
    care,
  },
  {
    slug: "silk-cotton-kurta-shirt",
    name: "Silk-Cotton Kurta Shirt",
    blurb: "Heritage cut, modern collar.",
    priceGBP: 140,
    fabric: "Silk-cotton",
    collection: "heritage-weaves",
    pattern: "weave",
    technique: "Handloom silk-cotton blend",
    fit: "Slightly longer line with side vents. Regular fit, true to size.",
    care,
  },
  {
    slug: "ikat-weave-scarf",
    name: "Ikat Weave Scarf",
    blurb: "Hand-dyed, double-sided.",
    priceGBP: 60,
    fabric: "Cotton-silk ikat",
    collection: "heritage-weaves",
    pattern: "ikat",
    technique: "Resist-dyed ikat, handwoven",
    fit: "One size. Long enough to wrap twice or drape loose.",
    care,
  },
  {
    slug: "pashmina-stole",
    name: "Pashmina Stole",
    blurb: "Fine, warm, folds to nothing.",
    priceGBP: 185,
    fabric: "Pashmina",
    collection: "the-winter-capsule",
    pattern: "plain",
    technique: "Handwoven fine pashmina",
    fit: "One size. Generous enough to wear as a shawl.",
    care,
  },
  {
    slug: "block-print-cotton-dress",
    name: "Block-Print Cotton Dress",
    blurb: "Hand-blocked, naturally dyed.",
    priceGBP: 165,
    fabric: "Cotton",
    collection: "the-everyday-edit",
    pattern: "blockprint",
    technique: "Hand block-printing with natural dyes",
    fit: "Easy A-line cut with a relaxed waist. True to size.",
    care,
  },
  {
    slug: "chanderi-dupatta",
    name: "Chanderi Dupatta",
    blurb: "Sheer, lightweight, luminous.",
    priceGBP: 75,
    fabric: "Chanderi",
    collection: "occasion",
    pattern: "plain",
    technique: "Handloom chanderi weaving",
    fit: "One size. Roughly two metres in length.",
    care,
  },
  {
    slug: "quilted-cotton-jacket",
    name: "Quilted Cotton Jacket",
    blurb: "Lightly padded, hand-quilted.",
    priceGBP: 210,
    fabric: "Cotton",
    collection: "the-winter-capsule",
    pattern: "quilt",
    technique: "Hand quilting",
    fit: "Boxy, lightly padded fit. Take your usual size.",
    care,
  },
  {
    slug: "bandhani-silk-scarf",
    name: "Bandhani Silk Scarf",
    blurb: "Tie-dyed by hand, no two alike.",
    priceGBP: 70,
    fabric: "Silk",
    collection: "occasion",
    pattern: "bandhani",
    technique: "Hand tie-dyed bandhani",
    fit: "One size. Light enough to wear year round.",
    care,
  },
];

export const partOfSmallRun = "Part of a small run.";

const extras: Record<string, { seoTitle: string; description: string }> = {
  "khadi-cotton-overshirt": {
    seoTitle: "Khadi Cotton Overshirt, Handspun and Handwoven",
    description:
      "A soft, structured overshirt in handspun, handwoven khadi. It layers over a tee in spring, under a coat in winter, and softens with every wash until it feels like yours.",
  },
  "tussar-silk-shift-dress": {
    seoTitle: "Tussar Silk Shift Dress, Handloom Silk",
    description:
      "A straight, easy shift dress in handloom tussar silk with a quiet, matte sheen. It skims the body, falls just below the knee and takes you from a dinner to a celebration without effort.",
  },
  "linen-wide-leg-trouser": {
    seoTitle: "Linen Wide-Leg Trousers, Stone-Washed",
    description:
      "High-waisted, wide-legged trousers in stone-washed natural linen. Cool in warm weather, drapey, and happy to hold a crease or wear a few honest ones.",
  },
  "merino-wrap-coat": {
    seoTitle: "Merino Wrap Coat, Hand-Finished Winter Coat",
    description:
      "A generous wrap coat in merino wool with hand-finished seams and bound edges. Mid-calf, with room for knitwear, and designed to anchor your winter wardrobe for years.",
  },
  "handloom-cotton-shirt": {
    seoTitle: "Handloom Cotton Shirt, Hand-Woven Texture",
    description:
      "A regular-fit everyday shirt in handloom cotton, with a soft collar and the slightly uneven, living surface that machine cloth never quite achieves.",
  },
  "silk-cotton-kurta-shirt": {
    seoTitle: "Silk-Cotton Kurta Shirt, Handloom Blend",
    description:
      "A heritage kurta cut with a modern collar, in a handloom silk-cotton blend. Slightly longer, with side vents, and easy to wear over trousers or alone.",
  },
  "ikat-weave-scarf": {
    seoTitle: "Ikat Weave Scarf, Hand-Dyed and Handwoven",
    description:
      "A double-sided scarf in cotton-silk ikat, resist-dyed and handwoven. Long enough to wrap twice or drape loose, with the soft-edged pattern only ikat produces.",
  },
  "pashmina-stole": {
    seoTitle: "Pashmina Stole, Fine Handwoven Winter Wrap",
    description:
      "A fine handwoven pashmina stole, generous enough to wear as a shawl. It is warm without weight, and folds down to almost nothing in a bag.",
  },
  "block-print-cotton-dress": {
    seoTitle: "Block-Print Cotton Dress, Natural Dyes",
    description:
      "An easy A-line cotton dress, hand block-printed with natural dyes. The relaxed waist and soft cloth make it an effortless everyday dress.",
  },
  "chanderi-dupatta": {
    seoTitle: "Chanderi Dupatta, Sheer Handloom Weave",
    description:
      "A sheer, lightweight dupatta in handloom chanderi, about two metres long. Drape it over a dress, a kurta or a plain shirt to add a soft, luminous finish.",
  },
  "quilted-cotton-jacket": {
    seoTitle: "Quilted Cotton Jacket, Hand-Quilted",
    description:
      "A lightly padded, hand-quilted cotton jacket with a boxy cut. A warm in-between layer for cold mornings that sits well over knitwear or alone.",
  },
  "bandhani-silk-scarf": {
    seoTitle: "Bandhani Silk Scarf, Hand Tie-Dyed",
    description:
      "A light silk scarf in hand tie-dyed bandhani. Every dot is tied by hand, so no two scarves are alike, and it is light enough to wear all year.",
  },
};

export const products: FullProduct[] = base.map((p) => ({
  ...p,
  ...extras[p.slug],
  image: `/images/product-${p.slug}.jpg`,
  extraImages: [`/images/product-${p.slug}-2.jpg`, `/images/product-${p.slug}-3.jpg`],
  oneSize: p.fit.startsWith("One size"),
}));

export const sizeOptions = ["XS", "S", "M", "L", "XL"];

/** Meta description for a product page, clamped to 160 characters. */
export function productMetaDescription(p: FullProduct): string {
  const text = `${p.name}: ${p.blurb} ${p.fabric}, ${p.technique.toLowerCase()}. Made in India in a small run.`;
  return text.length <= 160 ? text : `${text.slice(0, 157).replace(/\s+\S*$/, "")}...`;
}
