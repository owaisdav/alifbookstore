import { NextResponse } from "next/server";
import { SITE_URL, STORE_IDENTITY } from "@/lib/seo";
import { getActiveStorefrontBooks } from "@/lib/server/storefront-data";
import { getBookPath } from "@/lib/store-helpers";

export const revalidate = 300;

export async function GET() {
  const books = await getActiveStorefrontBooks();

  const lines: string[] = [
    `# ${STORE_IDENTITY.name}`,
    "",
    `> Authentic Islamic bookstore based in ${STORE_IDENTITY.streetAddress}, ${STORE_IDENTITY.locality}, ${STORE_IDENTITY.region}, India. Selling Islamic books in Roman, Urdu, and English with All India Delivery.`,
    "",
    "## Store Details",
    `- Website: ${SITE_URL}`,
    `- Location: ${STORE_IDENTITY.streetAddress}, ${STORE_IDENTITY.locality}, ${STORE_IDENTITY.region} ${STORE_IDENTITY.postalCode}, India`,
    `- Contact Phone / WhatsApp: ${STORE_IDENTITY.phone}`,
    `- Email: ${STORE_IDENTITY.email}`,
    `- Payment Methods: UPI, Google Pay, PhonePe, Bank Account Transfer`,
    "",
    "## Key Pages",
    `- [Home](${SITE_URL}/): Featured Islamic books and bestsellers`,
    `- [Book Catalogue](${SITE_URL}/catalogue): Browse and search all Islamic books`,
    `- [About Alif Bookstore](${SITE_URL}/about): Story, authenticity guarantee, and packaging details`,
    `- [Contact & Orders](${SITE_URL}/contact): WhatsApp support and store address`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml): Full index of book pages`,
    "",
    `## Active Book Catalogue (${books.length} titles)`,
  ];

  for (const book of books) {
    const url = `${SITE_URL}${getBookPath(book)}`;
    lines.push(
      `- [${book.title}](${url}): By ${book.author} | ${book.category} | ${book.language} | ${book.binding} | ₹${book.price}${book.stock > 0 ? " (In Stock)" : " (Out of Stock)"}`
    );
  }

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
