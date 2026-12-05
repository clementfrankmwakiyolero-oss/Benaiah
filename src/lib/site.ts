/**
 * Business identity and public contact details.
 *
 * Contact and social details come from NEXT_PUBLIC_* environment variables so
 * they can be changed without a code edit. A detail that is missing or
 * malformed resolves to `null`, and every consumer omits that link entirely —
 * the site never invents a phone number, e-mail address or handle.
 */

const DEFAULT_WHATSAPP_MESSAGE = "Hello Benaiah, I would like to ask about a piece.";

function text(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

/** Accepts only absolute http(s) URLs; anything else is treated as unset. */
function webUrl(value: string | undefined): string | null {
  const raw = text(value);
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function emailAddress(value: string | undefined): string | null {
  const raw = text(value);
  return raw && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw) ? raw : null;
}

function telephone(value: string | undefined): { display: string; href: string } | null {
  const display = text(value);
  if (!display) return null;
  const digits = display.replace(/\D/g, "");
  if (digits.length < 7) return null;
  return { display, href: display.startsWith("+") ? `+${digits}` : digits };
}

function whatsappNumber(value: string | undefined): string | null {
  const digits = text(value)?.replace(/\D/g, "") ?? "";
  return digits.length >= 7 ? digits : null;
}

const email = emailAddress(process.env.NEXT_PUBLIC_CONTACT_EMAIL);
const phone = telephone(process.env.NEXT_PUBLIC_CONTACT_PHONE);
const whatsapp = whatsappNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);

export const BUSINESS = {
  name: "Benaiah Jewelry Architects",
  shortName: "Benaiah",
  suffix: "Jewelry Architects",
  legalName: "Benaiah Jewelry Architects",
  tagline: "Fine jewellery, designed and made in Malawi",
  description:
    "Benaiah Jewelry Architects designs, creates and consults on fine jewellery in Lilongwe, Malawi — and runs jewellery training and literacy programmes for the next generation of makers.",
  registration: "Registered under the Malawi Business Registrar",
  founders: [
    {
      name: "Alexander Disman",
      role: "Jewelry Designer, Maker & Gemstone Cutter",
      bio: "Draws every piece before it is made, cuts and sets the stones, and leads the bench at Gateway Mall. Alexander also teaches the practical design and making modules of our training programme.",
    },
    {
      name: "James Mwambananji",
      role: "Geologist & Mining Entrepreneur",
      bio: "Reads the stone before the setting is chosen. James looks after gemstone sourcing and traceability, and leads the geology and gemstone literacy sessions that accompany every commission.",
    },
  ],
  email,
  privacyEmail: emailAddress(process.env.NEXT_PUBLIC_PRIVACY_EMAIL) ?? email,
  phone,
  whatsapp: whatsapp
    ? {
        number: whatsapp,
        message: text(process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE) ?? DEFAULT_WHATSAPP_MESSAGE,
      }
    : null,
  address: {
    line1: "Area 47, Gateway Mall",
    city: "Lilongwe",
    country: "Malawi",
    countryCode: "MW",
    full: "Area 47, Gateway Mall, Lilongwe, Malawi",
  },
  hours: ["Monday–Saturday, 9am–6pm (CAT)", "Sundays by appointment"],
  social: {
    instagram: webUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    facebook: webUrl(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    tiktok: webUrl(process.env.NEXT_PUBLIC_TIKTOK_URL),
  },
} as const;

/** `null` when no WhatsApp number is configured, so no dead link is rendered. */
export const WHATSAPP_URL = BUSINESS.whatsapp
  ? `https://wa.me/${BUSINESS.whatsapp.number}?text=${encodeURIComponent(
      BUSINESS.whatsapp.message,
    )}`
  : null;

type SocialLink = { label: string; href: string };

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Instagram", href: BUSINESS.social.instagram },
  { label: "Facebook", href: BUSINESS.social.facebook },
  { label: "TikTok", href: BUSINESS.social.tiktok },
  { label: "WhatsApp", href: WHATSAPP_URL },
].filter((link): link is SocialLink => Boolean(link.href));
