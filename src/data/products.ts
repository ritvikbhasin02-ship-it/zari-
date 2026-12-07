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

const care = "Gentle cold wash, dry flat.";

// TODO_REAL_DATA: all 12 products are SAMPLE pieces. Replace names, copy,
// prices, fabrics, fit notes and imagery with the real range.
export const products: Product[] = [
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
