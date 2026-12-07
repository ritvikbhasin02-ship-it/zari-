export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readingMinutes: number;
  body: string[];
  cover: string; // /images/... path
  coverAlt: string;
  pullQuote: string;
  /** Product slugs to feature at the end of the article */
  related: string[];
};

// TODO_REAL_DATA: journal posts are draft copy. Confirm publish dates, author
// and editorial sign-off before launch.
export const journalPosts: JournalPost[] = [
  {
    slug: "why-we-make-fewer-things",
    cover: "/images/journal-1.jpg",
    coverAlt: "A rail of handloom garments in a small atelier",
    pullQuote: "Clothes get better when you are allowed to live in them.",
    related: ["khadi-cotton-overshirt", "handloom-cotton-shirt", "linen-wide-leg-trouser"],
    title: "Why we make fewer things",
    excerpt: "A small range is not a limit. It is the only way we know to do this properly.",
    date: "2026-11-20",
    readingMinutes: 2,
    body: [
      "Most wardrobes are full of clothes that were worn twice. Not because they were bad ideas, but because they were made quickly, cut for a trend, and finished to a price. They do not wear in. They simply wear out.",
      "Zari starts from the opposite end. We decide how long a piece should last, and then work backwards: the fibre, the weave, the seam, the finish. Each of those decisions takes time, and time is the one thing a large range cannot spare.",
      "So we make fewer things. A small number of pieces, each produced in a small run, with enough attention that we can name the hands behind them. When a piece sells out, it sells out. We would rather say so than fill the gap with something lesser.",
      "Fewer things also means you can know them. You learn how the overshirt falls after a month, how the linen softens, how the wool wears at the elbow and starts to look like yours. Clothes get better when you are allowed to live in them.",
      "That is the idea behind Made to last. Worn for life. It is not a slogan about durability alone. It is a promise about how much care goes in before a piece ever reaches you, and how little we need to ask of you in return: wear it, wash it gently, keep it.",
    ],
  },
  {
    slug: "a-short-guide-to-natural-fabrics",
    cover: "/images/journal-2.jpg",
    coverAlt: "Swatches of cotton, linen, silk and wool laid side by side",
    pullQuote: "Natural cloth is forgiving when treated kindly, and a little attention goes a long way.",
    related: ["tussar-silk-shift-dress", "merino-wrap-coat", "pashmina-stole"],
    title: "A short guide to natural fabrics",
    excerpt: "Cotton, linen, silk and wool: what each does best, and how to look after it.",
    date: "2026-11-27",
    readingMinutes: 2,
    body: [
      "Natural fibres are not all alike, and knowing what each one is good at makes it easier to dress well for years rather than seasons.",
      "Cotton is the everyday workhorse. Handspun and handwoven khadi is textured and breathable, and softens with every wash. Handloom cotton has a slightly uneven, living surface that machine cloth never quite achieves.",
      "Linen is made from flax and is among the oldest cloths in the world. It is cool in warm weather, drapes well, and creases easily and honestly. Wash it gently and it will only improve.",
      "Silk, in its matte forms such as tussar and chanderi, has a quieter sheen than the glossy kinds. It is lighter than it looks and warmer than you expect, and it suits the evenings when you want to look composed without effort.",
      "Wool, from merino to pashmina, is the fabric of winter layering. Fine fibres hold warmth without bulk, and they fold small. Good wool rewards patience: air it between wears, rest it, and it will last a lifetime.",
      "As a general rule, wash cold and gently, and dry flat and out of direct sun. Natural cloth is forgiving when treated kindly, and a little attention goes a long way.",
    ],
  },
];
