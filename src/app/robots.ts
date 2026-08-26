import { seo } from "@/content/site";

export default function robots() {
  return {
    rules: { userAgent: "*", disallow: "/" },
    sitemap: `${seo.siteUrl}/sitemap.xml`,
  };
}
