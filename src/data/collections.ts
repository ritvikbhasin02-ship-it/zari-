export type PatternKind =
  | "weave"
  | "stripe"
  | "ikat"
  | "blockprint"
  | "quilt"
  | "bandhani"
  | "plain";

export type Faq = { q: string; a: string };

export type Collection = {
  slug: string;
  name: string;
  blurb: string;
  intro: string;
  pattern: PatternKind;
  /** /images/... path for the collection banner and cards */
  image: string;
  /** Primary keyword, used in the H1, the bold opening phrase and metadata */
  keyword: string;
  seoTitle: string; // without the "| Zari" suffix
  metaDescription: string; // <= 160 chars
  h1: string;
  /** Opening paragraph. The first occurrence of `keyword` is wrapped in <strong>. */
  lead: string;
  faqs: Faq[];
};

export const collections: Collection[] = [
  {
    slug: "the-everyday-edit",
    name: "The Everyday Edit",
    blurb: "Quiet staples in cotton, linen and silk.",
    intro:
      "The pieces you reach for without thinking. Cut simply, made in natural fabrics, and meant to be worn often and kept for years.",
    pattern: "stripe",
    image: "/images/collection-everyday.jpg",
    keyword: "everyday natural fibre clothing",
    seoTitle: "Everyday Natural Fibre Clothing UK",
    metaDescription:
      "Everyday clothing in cotton, linen and block-printed cloth: easy cuts, natural fabrics and gentle-wash care, made in India to be worn for years.",
    h1: "Everyday natural fibre clothing",
    lead: "Our everyday natural fibre clothing is built for the days that make up most of life. Handspun khadi, stone-washed linen and hand block-printed cotton are cut in easy, honest shapes, so each piece moves from morning to evening without fuss and softens with every wash.",
    faqs: [
      {
        q: "What fabrics are in The Everyday Edit?",
        a: "Khadi cotton, stone-washed linen and block-printed cotton. Every piece is cut from natural-fibre cloth, and each product page names the fabric and the technique behind it.",
      },
      {
        q: "How do I wash natural-fibre everyday clothing?",
        a: "Wash cold and gently, and dry flat out of direct sun. Linen and khadi soften and improve with each wash when they are treated kindly.",
      },
      {
        q: "How do these pieces fit?",
        a: "Each product page carries its own fit note. The overshirt is relaxed, the linen trouser sits at the natural waist and the block-print dress is an easy A-line. Our size guide explains how we measure.",
      },
      {
        q: "Where are the pieces made?",
        a: "In India, with handloom weavers, natural dyers and small ateliers. We make small runs so that each piece can be finished with care.",
      },
      {
        q: "Can I order now?",
        a: "Ordering is not open yet. Join the early-access list and we will write to you before we open, and before anyone else.",
      },
    ],
  },
  {
    slug: "heritage-weaves",
    name: "Heritage Weaves",
    blurb: "Handloom textiles, cut into modern silhouettes.",
    intro:
      "Cloth woven on the loom by hand, with the small irregularities that machines cannot copy, shaped into clothes for a modern wardrobe.",
    pattern: "ikat",
    image: "/images/collection-heritage.jpg",
    keyword: "handloom clothing",
    seoTitle: "Handloom Clothing UK: Heritage Weaves",
    metaDescription:
      "Handloom shirts, kurta shirts and ikat scarves woven by hand in India. Modern cuts, honest cloth and small runs, made to last.",
    h1: "Handloom clothing, heritage weaves",
    lead: "Our handloom clothing starts at the loom. Each length of cotton, silk-cotton or ikat is woven by hand, so the surface carries the slight variations that mark the weaver's work, then cut into shirts, kurta shirts and scarves that sit easily in a modern wardrobe.",
    faqs: [
      {
        q: "What does handloom mean?",
        a: "Handloom cloth is woven by hand on a loom rather than by machine. The surface is slightly uneven and alive, and that variation is the signature of the weaver, not a flaw.",
      },
      {
        q: "What is ikat?",
        a: "Ikat is a resist-dyeing technique in which the threads are dyed in pattern before they are woven. Our ikat weave scarf is hand-dyed and handwoven, which is why the pattern has a soft, blurred edge.",
      },
      {
        q: "Will handloom cloth feel different from machine-made cloth?",
        a: "Yes. It is breathable, slightly textured and softens with wear. Expect small, natural variations from piece to piece.",
      },
      {
        q: "How do I care for handloom pieces?",
        a: "Gentle cold wash and dry flat. Avoid wringing and direct sun, and the cloth will keep its character for years.",
      },
      {
        q: "When can I buy from Heritage Weaves?",
        a: "Ordering is not open yet. Early-access members hear first, so join the list and we will write to you before we open.",
      },
    ],
  },
  {
    slug: "occasion",
    name: "Occasion",
    blurb: "Understated pieces for the days that matter.",
    intro:
      "Fine fabrics and careful finishing for dinners, celebrations and quiet milestones. Elegant without being loud.",
    pattern: "bandhani",
    image: "/images/collection-occasion.jpg",
    keyword: "silk occasion wear",
    seoTitle: "Silk Occasion Wear UK: Understated Pieces",
    metaDescription:
      "Tussar silk dresses, chanderi dupattas and bandhani scarves for weddings and celebrations. Fine handloom fabrics, finished by hand.",
    h1: "Silk occasion wear",
    lead: "Our silk occasion wear is made for the days that deserve a little ceremony. Matte tussar silk, luminous chanderi and hand tie-dyed bandhani are finished by hand into pieces that look composed and quietly distinctive, from a dinner to a wedding guest outfit.",
    faqs: [
      {
        q: "What is tussar silk?",
        a: "Tussar is a matte, textured silk with a quieter sheen than the glossy kinds. It is lighter than it looks and warmer than you expect.",
      },
      {
        q: "What is a chanderi dupatta?",
        a: "A dupatta is a long scarf worn draped over the shoulders or head. Chanderi is a sheer, lightweight handloom cloth with a soft luminosity, and our dupatta is roughly two metres in length.",
      },
      {
        q: "Can I wear these pieces beyond one occasion?",
        a: "That is how we design them. The cuts are understated so a silk dress or scarf works for dinners, celebrations and everyday evenings alike.",
      },
      {
        q: "How should I care for silk pieces?",
        a: "Gentle cold wash and dry flat, away from direct sun. Keep delicate silk away from rough surfaces and store it folded or hung.",
      },
      {
        q: "Are these available to order?",
        a: "Not yet. Join early access and we will tell you before we open the first collection.",
      },
    ],
  },
  {
    slug: "the-winter-capsule",
    name: "The Winter Capsule",
    blurb: "Wool, layers and warmth, made to repeat each year.",
    intro:
      "A short list of warm, honest layers designed to come out of the wardrobe every winter and look better for it.",
    pattern: "quilt",
    image: "/images/collection-winter.jpg",
    keyword: "winter capsule wardrobe",
    seoTitle: "Winter Capsule Wardrobe: Merino and Pashmina",
    metaDescription:
      "A short, warm winter wardrobe: a merino wrap coat, pashmina stole and hand-quilted cotton jacket, made to come out of the wardrobe every year.",
    h1: "A winter capsule wardrobe",
    lead: "Our winter capsule wardrobe is three considered layers rather than a crowded rail. A merino wrap coat, a fine pashmina stole and a hand-quilted cotton jacket give warmth without bulk, and are designed to be worn together or apart, every winter.",
    faqs: [
      {
        q: "What is in The Winter Capsule?",
        a: "A merino wrap coat, a pashmina stole and a quilted cotton jacket. Together they cover cold commutes, evenings out and everything between.",
      },
      {
        q: "Is merino wool warm without being heavy?",
        a: "Fine merino fibres hold warmth without bulk and fold small. Our wrap coat has room for knitwear underneath.",
      },
      {
        q: "How do I look after wool and pashmina?",
        a: "Air wool between wears and rest it. Wash gently in cold water and dry flat. Good wool rewards patience and can last a lifetime.",
      },
      {
        q: "How does the quilted jacket fit?",
        a: "It has a boxy, lightly padded fit, so take your usual size. The quilting is done by hand.",
      },
      {
        q: "Can I order the capsule yet?",
        a: "Ordering is not open yet. Join early access and you will hear about the winter pieces before we open.",
      },
    ],
  },
];
