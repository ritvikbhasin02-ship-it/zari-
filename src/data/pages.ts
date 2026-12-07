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
    body: "Cloth woven by hand on the loom. The slight variations in the surface are the signature of the weaver, not a flaw.",
    pattern: "weave" as const,
  },
  {
    title: "Natural dye",
    body: "Colour drawn from plants, roots and minerals, applied by dyers who understand how it will age.",
    pattern: "blockprint" as const,
  },
  {
    title: "Hand finishing",
    body: "Edges bound, seams turned and buttons set by hand, so a piece is finished the way it was begun.",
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

export const lookbookSlots = [
  "Lookbook image 3:4",
  "Lookbook image 3:4",
  "Lookbook image 3:4",
  "Lookbook image 3:4",
  "Lookbook image 3:4",
  "Lookbook image 3:4",
];

export const subscribeConsent =
  // TODO_REAL_DATA: consent wording needs legal review (UK GDPR / PECR).
  "I agree to Zari emailing me about early access and the first collection. I can unsubscribe at any time.";
