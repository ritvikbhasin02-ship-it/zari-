export type Collection = {
  slug: string;
  name: string;
  blurb: string;
  intro: string;
  pattern: PatternKind;
};

export type PatternKind =
  | "weave"
  | "stripe"
  | "ikat"
  | "blockprint"
  | "quilt"
  | "bandhani"
  | "plain";

export const collections: Collection[] = [
  {
    slug: "the-everyday-edit",
    name: "The Everyday Edit",
    blurb: "Quiet staples in cotton, linen and silk.",
    intro:
      "The pieces you reach for without thinking. Cut simply, made in natural fabrics, and meant to be worn often and kept for years.",
    pattern: "stripe",
  },
  {
    slug: "heritage-weaves",
    name: "Heritage Weaves",
    blurb: "Handloom textiles, cut into modern silhouettes.",
    intro:
      "Cloth woven on the loom by hand, with the small irregularities that machines cannot copy, shaped into clothes for a modern wardrobe.",
    pattern: "ikat",
  },
  {
    slug: "occasion",
    name: "Occasion",
    blurb: "Understated pieces for the days that matter.",
    intro:
      "Fine fabrics and careful finishing for dinners, celebrations and quiet milestones. Elegant without being loud.",
    pattern: "bandhani",
  },
  {
    slug: "the-winter-capsule",
    name: "The Winter Capsule",
    blurb: "Wool, layers and warmth, made to repeat each year.",
    intro:
      "A short list of warm, honest layers designed to come out of the wardrobe every winter and look better for it.",
    pattern: "quilt",
  },
];
