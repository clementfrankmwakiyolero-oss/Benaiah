import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";
import { assertSameOrigin, clientIp } from "@/lib/request";
import { LIMITS, rateLimit } from "@/lib/rate-limit";
import { BUSINESS } from "@/lib/site";
import { formatPrice } from "@/lib/utils";

export const runtime = "nodejs";

const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1).max(1200),
});

const requestSchema = z.object({
  messages: z.array(messageSchema).min(1).max(10),
});

type CatalogueProduct = {
  slug: string;
  name: string;
  summary: string;
  priceCents: number;
  currency: string;
  category: string;
  gemstone: string | null;
  images: string[];
};

type Recommendation = {
  slug: string;
  name: string;
  priceCents: number;
  currency: string;
  image: string | null;
};

const OCCASIONS: { test: RegExp; category?: string; gemstone?: string; note: string }[] = [
  { test: /engagement|proposal|wedding|bride/, category: "RINGS", gemstone: "Diamond", note: "an engagement or wedding piece" },
  { test: /anniversary/, category: "RINGS", note: "an anniversary" },
  { test: /birthday/, category: "NECKLACES", note: "a birthday gift" },
  { test: /everyday|daily|wear every day/, category: "BRACELETS", note: "everyday wear" },
  { test: /gift|present|surprise/, category: "EARRINGS", note: "a gift" },
  { test: /pearl/, gemstone: "Pearl", note: "pearl lovers" },
  { test: /emerald/, gemstone: "Emerald", note: "emerald lovers" },
  { test: /diamond/, gemstone: "Diamond", note: "diamond lovers" },
  { test: /sapphire/, gemstone: "Sapphire", note: "sapphire lovers" },
  { test: /garnet/, gemstone: "Garnet", note: "garnet lovers" },
];

const STOP_WORDS = new Set([
  "the", "and", "for", "with", "from", "that", "this", "you", "your", "have", "want",
  "need", "some", "something", "under", "over", "about", "around", "budget", "please",
  "looking", "look", "give", "make", "made", "can", "could", "would", "what", "which",
  "who", "how", "are", "was", "were", "its", "it's", "of", "to", "in", "on", "at",
  "is", "be", "i", "we", "me", "my", "our",
]);

function recommend(text: string, products: CatalogueProduct[]): Recommendation[] {
  const lower = text.toLowerCase();
  const tokens = lower
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token));
  const budgetMatch = lower.match(/(?:under|below|up to|around|about|max)\s*\$?\s*([\d,]+)/);
  const budgetCents = budgetMatch?.[1] ? Number(budgetMatch[1].replace(/,/g, "")) * 100 : null;
  const occasion = OCCASIONS.find((entry) => entry.test.test(lower));

  const scored = products.map((product) => {
    // Never suggest a piece above a stated budget, even if it matches well.
    if (budgetCents !== null && product.priceCents > budgetCents) {
      return { product, score: -1 };
    }
    const haystack = `${product.name} ${product.summary} ${product.gemstone ?? ""} ${product.category}`.toLowerCase();
    const words = new Set(haystack.split(/[^a-z0-9]+/).filter(Boolean));
    let score = 0;

    for (const token of tokens) {
      const singular = token.endsWith("s") ? token.slice(0, -1) : token;
      if (words.has(token) || words.has(`${token}s`) || words.has(singular)) score += 2;
    }
    if (product.gemstone && lower.includes(product.gemstone.toLowerCase())) score += 5;
    if (lower.includes(product.category.toLowerCase())) score += 3;
    if (occasion?.category === product.category) score += 3;
    if (occasion?.gemstone && product.gemstone?.toLowerCase() === occasion.gemstone.toLowerCase()) score += 6;
    return { product, score };
  });

  return scored
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ product }) => ({
      slug: product.slug,
      name: product.name,
      priceCents: product.priceCents,
      currency: product.currency,
      image: product.images[0] ?? null,
    }));
}

function localReply(text: string, recommendations: Recommendation[]) {
  const lower = text.toLowerCase();
  const occasion = OCCASIONS.find((entry) => entry.test.test(lower));

  if (recommendations.length === 0) {
    return `I can help you narrow the collection. Tell me whether this is for ${occasion?.note ?? "yourself or a gift"}, a rough budget, and the kind of stone or metal you have in mind — then I can suggest two or three pieces from the atelier. If you would rather speak to a person, the team in ${BUSINESS.address.city} is a WhatsApp message away.`;
  }

  const names = recommendations.map((item) => item.name);
  const first = names[0];
  const rest = names.slice(1);
  const list =
    rest.length === 0
      ? first
      : rest.length === 1
        ? `${first} or ${rest[0]}`
        : `${first}, ${rest[0]} or ${rest[1]}`;

  return `For ${occasion?.note ?? "what you have described"}, I would start with ${list}. ${
    first ? `${first} is the strongest match` : "These are the closest matches"
  } from the current collection, and every piece can be sized or adjusted at the bench. Tell me your budget and whether you prefer warm gold or cooler tones, and I can narrow it further — or send a photograph of the piece you have in mind to the atelier on WhatsApp.`;
}

async function askModel(messages: { role: "user" | "assistant"; content: string }[], products: CatalogueProduct[]) {
  if (!env.aiEnabled) return null;

  const catalogue = products
    .map(
      (product) =>
        `- ${product.name} — ${product.category}, ${product.gemstone ?? "mixed stones"}, ${formatPrice(
          product.priceCents,
          product.currency,
        )} — /shop/${product.slug}. ${product.summary}`,
    )
    .join("\n");

  const system = `You are the jewellery stylist for ${BUSINESS.name}, a fine jewellery house at ${BUSINESS.address.full}, founded by ${BUSINESS.founders
    .map((founder) => `${founder.name} (${founder.role})`)
    .join(" and ")}. You help customers choose from the current catalogue and explain stones, occasions and care. Only recommend pieces that appear in the catalogue below, and quote their listed prices exactly. Never invent a product, price, certification or availability. Keep replies under 120 words, warm and plain-spoken, with no markdown headings. If the catalogue has no good match, say so and suggest a bespoke commission or a WhatsApp conversation with the atelier.\n\nCatalogue:\n${catalogue}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    const response = await fetch(`${env.openaiBaseUrl}/chat/completions`, {
      method: "POST",
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: env.openaiModel,
        temperature: 0.6,
        max_tokens: 300,
        messages: [{ role: "system", content: system }, ...messages.slice(-8)],
      }),
    });

    if (!response.ok) {
      console.error(`[ai-stylist] model request failed (${response.status})`);
      return null;
    }

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    return data.choices?.[0]?.message?.content?.trim() || null;
  } catch (error) {
    console.error("[ai-stylist] model request failed", error);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(request: Request) {
  await assertSameOrigin();

  const ip = await clientIp();
  const limit = rateLimit(`ai:${ip}`, LIMITS.ai);
  if (!limit.success) {
    return NextResponse.json(
      { error: "You have reached the stylist limit for now. Please try again later." },
      { status: 429 },
    );
  }

  const payload = await request.json().catch(() => null);
  const parsed = requestSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Tell me a little about what you are looking for." }, { status: 400 });
  }

  let products: CatalogueProduct[] = [];
  try {
    products = await prisma.product.findMany({
      where: { status: "PUBLISHED" },
      select: {
        slug: true,
        name: true,
        summary: true,
        priceCents: true,
        currency: true,
        category: true,
        gemstone: true,
        images: true,
      },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      take: 40,
    });
  } catch (error) {
    console.error("[ai-stylist] catalogue unavailable", error);
  }

  const conversation = parsed.data.messages;
  const latest = [...conversation].reverse().find((message) => message.role === "user")?.content ?? "";
  const recommendations = recommend(latest, products);
  const modelReply = await askModel(conversation, products);
  const reply = modelReply ?? localReply(latest, recommendations);

  return NextResponse.json({ reply, recommendations });
}
