export type JournalBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "list"; items: string[] };

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readingMinutes: number;
  image: string;
  author: string;
  blocks: JournalBlock[];
};

export const journalPosts: JournalPost[] = [
  {
    slug: "why-we-use-recycled-gold",
    title: "Why we work only in recycled gold",
    excerpt:
      "Gold has been mined once and will be used forever. Our bench runs on 18k gold refined from existing metal — same colour, same weight, no new extraction.",
    category: "Materials",
    publishedAt: "2026-10-14",
    readingMinutes: 4,
    image: "/images/products/aurelia-signet-ring.jpg",
    author: "Mara Ellison",
    blocks: [
      {
        type: "paragraph",
        text: "A gold ring is one of the few objects a person might wear every day for forty years. That longevity is the point — and it is also why the origin of the metal matters so much. Recycled gold is not a lesser gold. Chemically and visually it is identical; it has simply been through a refinery instead of a mine.",
      },
      { type: "heading", text: "The same metal, a shorter journey" },
      {
        type: "paragraph",
        text: "We buy 18k gold from a single refiner in Hatton Garden who sources from jewellers' bench sweeps, old stock and buy-back pieces. Each batch arrives with a chain-of-custody document. Because the alloy is already 750 parts gold, we add only what we need to reach the working colour — never a fresh pour from primary metal.",
      },
      {
        type: "quote",
        text: "The most sustainable piece of jewellery is the one already in the world, worn again.",
        attribution: "Mara Ellison, founder",
      },
      { type: "heading", text: "What this means for a commission" },
      {
        type: "list",
        items: [
          "Your piece can incorporate inherited gold — we test, refine and re-alloy it in-house.",
          "Colour is matched to your existing jewellery, not to a swatch.",
          "Every commission ships with a materials card listing the metal's origin.",
        ],
      },
      {
        type: "paragraph",
        text: "It costs us slightly more and takes a little longer. It also means the ring on your hand has no new mine behind it — and that feels like the right trade.",
      },
    ],
  },
  {
    slug: "how-a-signet-is-made",
    title: "Nine days at the bench: how a signet is made",
    excerpt:
      "From wax carving to the final rouge polish, a Benaiah signet passes through nine pairs of hands. Here is what actually happens between order and delivery.",
    category: "Craft",
    publishedAt: "2026-09-02",
    readingMinutes: 6,
    image: "/images/atelier.jpg",
    author: "Thomas Reyes",
    blocks: [
      {
        type: "paragraph",
        text: "People are often surprised that a signet takes nine working days. Most of that time is not spent making the ring; it is spent checking it. A stone set a fraction too high, a bezel a half-millimetre off centre — at arm's length these are invisible, and under a loupe they are the whole story.",
      },
      { type: "heading", text: "Day one to three: the form" },
      {
        type: "paragraph",
        text: "We begin with a carved wax, milled from a digital model only when the shape is genuinely new. For classic signets we work from hardened steel dies made in the 1950s and still in daily use. The blank is swaged, then annealed and re-formed by hand.",
      },
      { type: "heading", text: "Day four to six: the stone" },
      {
        type: "paragraph",
        text: "Bezels are cut with a graver, not a CNC. The stone is set dry first to check the seat, then the metal is pushed over the girdle in stages, cleaning between each pass so no grit is trapped under the stone.",
      },
      { type: "heading", text: "Day seven to nine: finish" },
      {
        type: "paragraph",
        text: "Three grades of abrasive, then rouge on a calico mop. We photograph every piece under magnification and file the images with your order so that a resize or repair years later starts from the same record.",
      },
      {
        type: "quote",
        text: "A good finish is not shiny. It is even — light should move across the surface without a single hesitation.",
        attribution: "Thomas Reyes, head jeweller",
      },
    ],
  },
  {
    slug: "a-short-guide-to-pearls",
    title: "A short guide to wearing pearls without the costume",
    excerpt:
      "Pearls carry a reputation for formality that they do not deserve. A few notes on scale, lustre and how to wear a single strand every day.",
    category: "Style",
    publishedAt: "2026-07-21",
    readingMinutes: 3,
    image: "/images/products/nocturne-pearl-pendant.jpg",
    author: "Ines Okafor",
    blocks: [
      {
        type: "paragraph",
        text: "The trick with pearls is scale. A single large pearl on a fine chain reads as modern; a full strand at the same diameter reads as inherited. Neither is wrong — they simply belong to different wardrobes.",
      },
      { type: "heading", text: "Lustre over size" },
      {
        type: "paragraph",
        text: "Lustre is the sharpness of the reflection on the surface. Hold a pearl at arm's length: if you can see the shape of a window rather than a smear of light, it is a good one. We choose freshwater pearls for their depth of glow rather than their millimetre count.",
      },
      { type: "list", items: [
        "Wear pearls against skin or silk — wool dulls them over time.",
        "Put perfume on first, then jewellery; alcohol is the enemy of nacre.",
        "Wipe with a soft dry cloth after wearing. Never store in a sealed plastic bag.",
      ] },
    ],
  },
  {
    slug: "inside-the-bespoke-process",
    title: "Inside a bespoke commission, from sketch to setting",
    excerpt:
      "What actually happens when you bring an idea — a stone, a drawing, a piece you no longer wear — to the atelier.",
    category: "Bespoke",
    publishedAt: "2026-05-30",
    readingMinutes: 5,
    image: "/images/editorial.jpg",
    author: "Mara Ellison",
    blocks: [
      {
        type: "paragraph",
        text: "Most commissions begin with something already owned: a grandmother's diamond, a ring that no longer fits, a stone bought on a trip. We start by looking at it properly — measuring, testing the metal, and photographing it before anything is touched.",
      },
      { type: "heading", text: "The first conversation" },
      {
        type: "paragraph",
        text: "Forty-five minutes, in person or by video. We talk about how you dress, what you already wear, and what the piece needs to do. Then we agree a budget band before any drawing is made, so the design is never a negotiation.",
      },
      { type: "heading", text: "Drawing and wax" },
      {
        type: "paragraph",
        text: "Two or three sketches follow, then a wax model you can wear for a week. It is deliberately unfinished — the point is to feel the proportion on your hand, not to admire a rendering.",
      },
      {
        type: "paragraph",
        text: "From approval to delivery is typically four to six weeks. You receive photographs at each stage, and the finished piece comes with a written record of its materials and making.",
      },
    ],
  },
];

export function getJournalPost(slug: string) {
  return journalPosts.find((post) => post.slug === slug);
}

export function getAdjacentPosts(slug: string) {
  const index = journalPosts.findIndex((post) => post.slug === slug);
  return {
    previous: index > 0 ? journalPosts[index - 1] : undefined,
    next: index >= 0 && index < journalPosts.length - 1 ? journalPosts[index + 1] : undefined,
  };
}
