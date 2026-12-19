import type { Metadata } from "next";
import { company } from "@/config/company";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    ...(company.siteUrl
      ? { alternates: { canonical: company.siteUrl + path } }
      : {}),
    openGraph: {
      title: `${title} | ${company.name}`,
      description,
      siteName: company.name,
      locale: "pt_BR",
      type: "website",
      ...(company.siteUrl ? { url: company.siteUrl + path } : {}),
      images: [
        {
          url: company.siteUrl
            ? company.siteUrl + "/images/social-card.jpg"
            : "/images/social-card.jpg",
          width: 1200,
          height: 630,
          alt: company.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${company.name}`,
      description,
      images: [(company.siteUrl ?? "") + "/images/social-card.jpg"],
    },
  };
}
