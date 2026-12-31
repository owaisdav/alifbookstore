import type { MetadataRoute } from "next";
import { BOOKS } from "@/lib/books";
import { SITE_URL } from "@/lib/seo";
import { getActiveStorefrontCategories } from "@/lib/server/storefront-data";
import { getBookPath } from "@/lib/store-helpers";
import { getSupabaseAdmin, isSupabaseAdminConfigured } from "@/lib/supabase/admin";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/catalogue`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/refund-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/shipping-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/terms-of-service`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/report-bug`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];

  const categories = await getActiveStorefrontCategories();
  const categoryRoutes: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${SITE_URL}/catalogue?category=${encodeURIComponent(cat)}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  if (isSupabaseAdminConfigured()) {
    try {
      const supabase = getSupabaseAdmin();
      const { data: bookRows } = await supabase
        .from("books")
        .select("id, title, updated_at")
        .eq("active", true)
        .limit(5000);

      if (bookRows && bookRows.length > 0) {
        const bookRoutes: MetadataRoute.Sitemap = bookRows.map((b) => ({
          url: `${SITE_URL}${getBookPath({ id: b.id, title: b.title || b.id })}`,
          lastModified: b.updated_at ? new Date(b.updated_at) : now,
          changeFrequency: "daily",
          priority: 0.85,
        }));

        return [...staticRoutes, ...categoryRoutes, ...bookRoutes];
      }
    } catch {
      // Fallback to static catalog if database is unreachable during build
    }
  }

  const fallbackBooks: MetadataRoute.Sitemap = BOOKS.map((b) => ({
    url: `${SITE_URL}${getBookPath(b)}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...categoryRoutes, ...fallbackBooks];
}
