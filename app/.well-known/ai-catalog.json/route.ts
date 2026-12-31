import { NextResponse } from "next/server";
import { SITE_URL, STORE_IDENTITY } from "@/lib/seo";

export const revalidate = 3600;

export async function GET() {
  const payload = {
    name: STORE_IDENTITY.name,
    description:
      "Authentic Islamic books in Roman, Urdu, and English delivered across India from Achabal, Anantnag, Jammu and Kashmir.",
    url: SITE_URL,
    llms_txt: `${SITE_URL}/llms.txt`,
    sitemap: `${SITE_URL}/sitemap.xml`,
    search_url_template: `${SITE_URL}/catalogue?q={query}`,
    categories_url: `${SITE_URL}/catalogue`,
    contact: {
      email: STORE_IDENTITY.email,
      telephone: STORE_IDENTITY.phone,
    },
  };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
