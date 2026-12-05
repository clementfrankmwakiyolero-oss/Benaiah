import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/utils";

export const SITE = {
  name: "Benaiah",
  tagline: "Fine jewellery, quietly made",
  description:
    "Benaiah is a small atelier making fine gold jewellery by hand in London — signet rings, pearls, diamond bands and bespoke commissions, made to last generations.",
  locale: "en_GB",
  twitter: "@benaiah",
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
      site: SITE.twitter,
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
    name: SITE.name,
    description: SITE.description,
    url: absoluteUrl("/"),
    image: absoluteUrl("/images/hero.jpg"),
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "14 Linen Lane",
      addressLocality: "London",
      postalCode: "EC2A 4RH",
      addressCountry: "GB",
    },
    sameAs: ["https://www.instagram.com/", "https://www.pinterest.com/"],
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
