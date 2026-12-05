import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/utils";
import { BUSINESS, SOCIAL_LINKS } from "@/lib/site";

export const SITE = {
  name: BUSINESS.name,
  tagline: "Fine jewellery, designed and made in Malawi",
  description: BUSINESS.description,
  locale: "en_MW",
};

export function buildMetadata(input: {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
}): Metadata {
  const description = input.description ?? SITE.description;
  const url = absoluteUrl(input.path ?? "/");
  const image = absoluteUrl(input.image ?? "/images/hero.jpg");

  return {
    title: input.title,
    description,
    keywords: input.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: SITE.locale,
      title: input.title,
      description,
      url,
      images: [{ url: image, width: 1200, height: 630, alt: input.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description,
      images: [image],
    },
    ...(input.noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: BUSINESS.name,
    description: BUSINESS.description,
    url: absoluteUrl("/"),
    image: absoluteUrl("/images/hero.jpg"),
    logo: absoluteUrl("/logo.svg"),
    priceRange: "$$$",
    ...(BUSINESS.email ? { email: BUSINESS.email } : {}),
    ...(BUSINESS.phone ? { telephone: BUSINESS.phone.href } : {}),
    founder: BUSINESS.founders.map((founder) => ({
      "@type": "Person",
      name: founder.name,
      jobTitle: founder.role,
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.line1,
      addressLocality: BUSINESS.address.city,
      addressCountry: BUSINESS.address.countryCode,
    },
    ...(SOCIAL_LINKS.length > 0 ? { sameAs: SOCIAL_LINKS.map((link) => link.href) } : {}),
  };
}

export function productJsonLd(product: {
  name: string;
  description: string;
  slug: string;
  images: string[];
  priceCents: number;
  currency: string;
  stock: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((image) => absoluteUrl(image)),
    brand: { "@type": "Brand", name: SITE.name },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/shop/${product.slug}`),
      priceCurrency: product.currency,
      price: (product.priceCents / 100).toFixed(2),
      availability:
        product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
