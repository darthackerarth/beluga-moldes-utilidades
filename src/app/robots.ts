import type { MetadataRoute } from "next";
import { company } from "@/config/company";

export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      ...(company.siteUrl ? { allow: "/" } : { disallow: "/" }),
    },
    sitemap: `${company.siteUrl ?? "https://beluga.example"}/sitemap.xml`,
  };
}
