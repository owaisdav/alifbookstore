import HomeClient from "@/components/HomeClient";
import { buildBookListJsonLd } from "@/lib/seo";
import { getActiveStorefrontBooks } from "@/lib/server/storefront-data";

export const revalidate = 60;

export default async function HomePage() {
  const books = await getActiveStorefrontBooks();
  const listJsonLd = buildBookListJsonLd(books, "Alif Bookstore Featured Islamic Books");
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }}
      />
      <HomeClient initialBooks={books} />
    </>
  );
}
