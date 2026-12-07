export const homeCopy = {
  heroTitle: "Heritage, quietly worn.",
  heroSub:
    "A clothing house built on craft that lasts — not fashion that fades. Made in India, cut for a modern wardrobe.",
  ideaTitle: "The idea",
  ideaBody:
    "We make a small number of well-made pieces, in natural fabrics, by people who know the craft. Fewer things, kept longer.",
  craftTeaser: "Every piece carries a hand — a weave, a dye, a finish with a name.",
  captureTitle: "Be first through the door",
  captureBody: "Early-access members hear about the first collection before anyone else.",
};

export const storyBody =
  "Zari began with a simple frustration: clothes that fall apart in a season, and heritage pieces kept only for weddings. We wanted a third thing — everyday clothing with the quality of the old and the cut of the new, made in India by people who know the craft, for a life lived anywhere. We make less, so we can make it well.";

export const craftBody =
  "We work with handloom weavers, natural dyers and small ateliers. Each piece lists the technique behind it, because the hand that made it is the point.";

export const craftCards = [
  {
    title: "Handloom",
    body: "Cloth woven by hand on the loom. The slight variations in the surface are the signature of the weaver, not a flaw. Handloom cotton, silk-cotton and chanderi are breathable, textured and improve with wear.",
    pattern: "weave" as const,
  },
  {
    title: "Natural dye",
    body: "Colour drawn from plants, roots and minerals, applied by dyers who understand how it will age. Hand block-printing and resist-dyeing such as ikat and bandhani sit in the same tradition.",
    pattern: "blockprint" as const,
  },
  {
    title: "Hand finishing",
    body: "Edges bound, seams turned and buttons set by hand, so a piece is finished the way it was begun. It is slow work, and it is why a Zari piece holds its shape.",
    pattern: "stripe" as const,
  },
];

export const shippingBody =
  "We'll ship worldwide from India once we open. Early-access members hear first.";

// TODO_REAL_DATA: shipping rates, delivery times, duties/VAT handling and
// returns window are not decided. Fill in before opening orders.
export const shippingPlaceholders = [
  { title: "Delivery times", body: "To be confirmed before we open." },
  { title: "Shipping rates and duties", body: "To be confirmed before we open." },
  { title: "Returns and exchanges", body: "To be confirmed before we open." },
];

// TODO_REAL_DATA: measurements are placeholders. Replace with the real size chart.
export const sizeChart = {
  columns: ["Size", "UK", "Bust (cm)", "Waist (cm)", "Hip (cm)"],
  rows: [
    ["XS", "6-8", "TBC", "TBC", "TBC"],
    ["S", "10", "TBC", "TBC", "TBC"],
    ["M", "12", "TBC", "TBC", "TBC"],
    ["L", "14", "TBC", "TBC", "TBC"],
    ["XL", "16", "TBC", "TBC", "TBC"],
  ],
};

export type LookbookItem = {
  src: string;
  alt: string;
  caption: string;
  ratio: string; // tailwind aspect class
  product?: string; // product slug
};

export const lookbookItems: LookbookItem[] = [
  { src: "/images/lookbook-1.jpg", alt: "Khadi cotton overshirt worn open over a white tee", caption: "The overshirt, worn open", ratio: "aspect-[3/4]", product: "khadi-cotton-overshirt" },
  { src: "/images/lookbook-2.jpg", alt: "Tussar silk shift dress in soft evening light", caption: "Tussar silk at dusk", ratio: "aspect-[4/5]", product: "tussar-silk-shift-dress" },
  { src: "/images/lookbook-3.jpg", alt: "Linen wide-leg trousers in motion", caption: "Linen, in motion", ratio: "aspect-square", product: "linen-wide-leg-trouser" },
  { src: "/images/lookbook-4.jpg", alt: "Merino wrap coat with a pashmina stole", caption: "Merino and pashmina", ratio: "aspect-[2/3]", product: "merino-wrap-coat" },
  { src: "/images/lookbook-5.jpg", alt: "Detail of ikat weave on a hand-dyed scarf", caption: "Ikat, up close", ratio: "aspect-[4/5]", product: "ikat-weave-scarf" },
  { src: "/images/lookbook-6.jpg", alt: "Block-print cotton dress in a sunlit room", caption: "Block-print, hand-dyed", ratio: "aspect-[3/4]", product: "block-print-cotton-dress" },
];

export const storyValues = [
  { title: "Fewer things", body: "A small range, made in small runs. When a piece sells out, it sells out." },
  { title: "Natural fibres", body: "Cotton, linen, silk and wool that breathe, age well and can be repaired." },
  { title: "Named hands", body: "Weavers, dyers and finishers whose technique is listed on every product page." },
];

export const craftSteps = [
  { n: "01", title: "Fibre", body: "We begin with the fibre: cotton, linen, silk or wool chosen for how it will wear, not only how it looks." },
  { n: "02", title: "Cloth", body: "Handloom weavers turn thread into cloth over hours and days. The surface carries their rhythm." },
  { n: "03", title: "Colour", body: "Natural dyes, resist-dyeing and hand block-printing add colour that deepens gracefully with age." },
  { n: "04", title: "Finish", body: "Seams are turned, edges are bound and details are set by hand, so a piece is finished the way it was begun." },
];

export const subscribeConsent =
  // TODO_REAL_DATA: consent wording needs legal review (UK GDPR / PECR).
  "I agree to Zari emailing me about early access and the first collection. I can unsubscribe at any time.";
