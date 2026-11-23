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
      ? { alternates: { canonical: new URL(path, company.siteUrl).href } }
      : {}),
    openGraph: {
      title: `${title} | ${company.name}`,
      description,
      siteName: company.name,
      locale: "pt_BR",
      type: "website",
      ...(company.siteUrl ? { url: new URL(path, company.siteUrl).href } : {}),
      images: [
        {
          url: company.siteUrl
            ? new URL("/images/social-card.jpg", company.siteUrl).href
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
      images: ["/images/social-card.jpg"],
    },
  };
}
