export const CATEGORIES = [
  {
    value: "RINGS",
    label: "Rings",
    slug: "rings",
    blurb: "Signets, bands and stones set by hand.",
  },
  {
    value: "NECKLACES",
    label: "Necklaces",
    slug: "necklaces",
    blurb: "Fine chains and pendants made to be lived in.",
  },
  {
    value: "EARRINGS",
    label: "Earrings",
    slug: "earrings",
    blurb: "Sculptural hoops and drops in solid gold.",
  },
  {
    value: "BRACELETS",
    label: "Bracelets",
    slug: "bracelets",
    blurb: "Cuffs and chains with a quiet weight.",
  },
] as const;

export type CategoryValue = (typeof CATEGORIES)[number]["value"];

export const CATEGORY_LABELS: Record<string, string> = Object.fromEntries(
  CATEGORIES.map((category) => [category.value, category.label]),
);

export const PRODUCT_STATUSES = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;
export const PRODUCT_STATUS_LABELS: Record<string, string> = {
  DRAFT: "Draft",
  PUBLISHED: "Published",
  ARCHIVED: "Archived",
};

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name-asc", label: "Alphabetical" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

export const ORDER_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "IN_ATELIER",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
] as const;

export type OrderStatusValue = (typeof ORDER_STATUSES)[number];

export const ORDER_STATUS_META: Record<
  string,
  { label: string; description: string; tone: "neutral" | "gold" | "success" | "danger" }
> = {
  PENDING: {
    label: "Pending",
    description: "Received and awaiting confirmation from the atelier.",
    tone: "gold",
  },
  CONFIRMED: {
    label: "Confirmed",
    description: "Confirmed and scheduled for finishing.",
    tone: "gold",
  },
  IN_ATELIER: {
    label: "In the atelier",
    description: "Being finished, sized or engraved by our jewellers.",
    tone: "gold",
  },
  SHIPPED: {
    label: "Shipped",
    description: "On its way, fully insured and tracked.",
    tone: "success",
  },
  DELIVERED: {
    label: "Delivered",
    description: "Delivered. We hope it is loved.",
    tone: "success",
  },
  CANCELLED: {
    label: "Cancelled",
    description: "This order was cancelled.",
    tone: "danger",
  },
};

export const COMMISSION_STATUSES = ["NEW", "IN_REVIEW", "QUOTED", "CLOSED"] as const;

export const COMMISSION_STATUS_META: Record<string, { label: string; tone: "neutral" | "gold" | "success" | "danger" }> = {
  NEW: { label: "New", tone: "gold" },
  IN_REVIEW: { label: "In review", tone: "gold" },
  QUOTED: { label: "Quoted", tone: "success" },
  CLOSED: { label: "Closed", tone: "neutral" },
};

export const BUDGET_RANGES = [
  "Under $1,000",
  "$1,000 – $2,500",
  "$2,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
] as const;

export const PAGE_SIZE = 9;
export const ADMIN_PAGE_SIZE = 12;

export const SESSION_COOKIE = "bn_session";
export const CART_COOKIE = "bn_cart";
export const THEME_COOKIE = "bn_theme";
export const SESSION_TTL_DAYS = 30;

export const SHIPPING_CENTS = 0;
export const FREE_SHIPPING_THRESHOLD_CENTS = 0;
