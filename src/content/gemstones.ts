export type GemstoneEntry = {
  label: string;
  stone: string;
  meaning: string;
  accent: string;
};

/** Traditional wedding-anniversary stones. */
export const ANNIVERSARY_STONES: GemstoneEntry[] = [
  { label: "1st anniversary", stone: "Gold", meaning: "Enduring value, the foundation of a marriage", accent: "#c9a227" },
  { label: "2nd anniversary", stone: "Garnet", meaning: "Protection, deepening commitment", accent: "#7b1e2b" },
  { label: "3rd anniversary", stone: "Pearl", meaning: "Beauty formed through patience", accent: "#ddd3c4" },
  { label: "4th anniversary", stone: "Blue Topaz", meaning: "Clarity, communication, trust", accent: "#4fa3d1" },
  { label: "5th anniversary", stone: "Sapphire", meaning: "Loyalty, wisdom, faithfulness", accent: "#1f4fd8" },
  { label: "6th anniversary", stone: "Amethyst", meaning: "Peace, balance, sincerity", accent: "#8e44ad" },
  { label: "7th anniversary", stone: "Onyx", meaning: "Strength, stability", accent: "#24211f" },
  { label: "8th anniversary", stone: "Tourmaline", meaning: "Healing, creativity", accent: "#2e9e6b" },
  { label: "9th anniversary", stone: "Lapis Lazuli", meaning: "Truth, harmony", accent: "#1a3d7c" },
  { label: "10th anniversary", stone: "Diamond", meaning: "Strength, permanence", accent: "#b9c6cc" },
  { label: "15th anniversary", stone: "Ruby", meaning: "Deep love, devotion", accent: "#b11226" },
  { label: "20th anniversary", stone: "Emerald", meaning: "Renewal, lasting love", accent: "#2e8b57" },
  { label: "25th anniversary", stone: "Silver", meaning: "Reflection, elegance", accent: "#a8adb2" },
  { label: "30th anniversary", stone: "Pearl", meaning: "Rare beauty, maturity", accent: "#ddd3c4" },
  { label: "40th anniversary", stone: "Ruby", meaning: "Enduring passion", accent: "#b11226" },
  { label: "50th anniversary", stone: "Gold", meaning: "A lifetime of commitment", accent: "#c9a227" },
  { label: "60th anniversary", stone: "Diamond", meaning: "Eternal love", accent: "#b9c6cc" },
];

/** Traditional birthstones by month. */
export const BIRTHSTONES: GemstoneEntry[] = [
  { label: "January", stone: "Garnet", meaning: "Protection, strength", accent: "#7b1e2b" },
  { label: "February", stone: "Amethyst", meaning: "Peace, clarity", accent: "#8e44ad" },
  { label: "March", stone: "Aquamarine", meaning: "Calm, courage", accent: "#7fd3d0" },
  { label: "April", stone: "Diamond", meaning: "Purity, strength", accent: "#b9c6cc" },
  { label: "May", stone: "Emerald", meaning: "Love, renewal", accent: "#2e8b57" },
  { label: "June", stone: "Pearl", meaning: "Elegance, wisdom", accent: "#ddd3c4" },
  { label: "July", stone: "Ruby", meaning: "Passion, vitality", accent: "#b11226" },
  { label: "August", stone: "Peridot", meaning: "Prosperity", accent: "#9acd32" },
  { label: "September", stone: "Sapphire", meaning: "Truth, loyalty", accent: "#1f4fd8" },
  { label: "October", stone: "Opal", meaning: "Hope, creativity", accent: "#e6a6b3" },
  { label: "November", stone: "Citrine", meaning: "Joy, abundance", accent: "#e0a92b" },
  { label: "December", stone: "Turquoise", meaning: "Protection, luck", accent: "#2fbfb2" },
];

/** The shop's gemstone filter, for "in the collection now" links. */
export function gemstoneShopHref(stone: string) {
  return `/shop?gemstone=${encodeURIComponent(stone)}`;
}

export type GemstoneProfile = {
  stone: string;
  slug: string;
  meaning: string;
  accent: string;
  /** The anniversary and birthday occasions this stone is traditional for. */
  occasions: string[];
  /** Spellings the stone appears under in the catalogue. */
  catalogNames: string[];
};

/** Stones the catalogue files under a different name than the guide uses. */
const CATALOG_ALIASES: Record<string, string[]> = {
  Pearl: ["Pearl", "Freshwater pearl"],
};

export function gemstoneSlug(stone: string) {
  return stone
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** The stone's own page. */
export function gemstonePageHref(stone: string) {
  return `/gemstones/${gemstoneSlug(stone)}`;
}

function buildProfiles(): GemstoneProfile[] {
  const byStone = new Map<string, GemstoneProfile>();

  const add = (stone: string, meaning: string, accent: string, occasion: string) => {
    const existing = byStone.get(stone);
    if (existing) {
      existing.occasions.push(occasion);
      return;
    }
    byStone.set(stone, {
      stone,
      slug: gemstoneSlug(stone),
      meaning,
      accent,
      occasions: [occasion],
      catalogNames: CATALOG_ALIASES[stone] ?? [stone],
    });
  };

  for (const entry of ANNIVERSARY_STONES) add(entry.stone, entry.meaning, entry.accent, entry.label);
  for (const entry of BIRTHSTONES) {
    add(entry.stone, entry.meaning, entry.accent, `${entry.label} birthstone`);
  }

  return [...byStone.values()].sort((a, b) => a.stone.localeCompare(b.stone));
}

/** One profile per stone, with every anniversary and birth month that names it. */
export const GEMSTONE_PROFILES: GemstoneProfile[] = buildProfiles();

export function findGemstone(slug: string) {
  return GEMSTONE_PROFILES.find((profile) => profile.slug === slug);
}
