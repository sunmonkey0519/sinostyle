import type { Metadata } from "next";

export function constructMetadata(options?: {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const fullTitle = options?.title || "SINOSTYLE - Luxury Latin & Ballroom Dancewear";
  const fullDescription = options?.description ||
    "Custom Latin dance dresses, ballroom gowns, and professional dancewear. Handcrafted with precision, delivered worldwide.";
  const defaultKeywords = [
    "custom latin dance dresses",
    "ballroom dancewear",
    "competition dance dresses",
    "latin dance costumes",
    "ballroom gowns",
    "定制拉丁舞服",
    "摩登舞服",
  ];
  const keywords = options?.keywords?.length ? options.keywords : defaultKeywords;
  const defaultImage = "/og-image.jpg";
  const image = options?.image || defaultImage;

  return {
    title: fullTitle,
    description: fullDescription,
    keywords: keywords.join(", "),
    authors: [{ name: "SINOSTYLE" }],
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      type: "website",
      locale: "en_US",
      siteName: "SINOSTYLE",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: "SINOSTYLE Dancewear",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: fullDescription,
      images: [image],
    },
    robots: options?.noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}