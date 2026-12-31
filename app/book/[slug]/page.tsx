import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildBookJsonLd, buildBookMetadata } from "@/lib/seo";
import {
  getActiveStorefrontBooks,
  resolveBookBySlugOrId,
} from "@/lib/server/storefront-data";
import BookDetailClient from "@/components/BookDetailClient";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = await resolveBookBySlugOrId(slug);
  if (!book) {
    return {
      title: "Book Not Found",
      robots: { index: false, follow: true },
    };
  }
  return buildBookMetadata(book);
}

export default async function BookSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [book, allBooks] = await Promise.all([
    resolveBookBySlugOrId(slug),
    getActiveStorefrontBooks(),
  ]);

  if (!book) {
    notFound();
  }

  const jsonLd = buildBookJsonLd(book);
  const candidatePool = allBooks.filter((b) => b.id !== book.id);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BookDetailClient
        initialId={book.id}
        initialBook={book}
        candidatePool={candidatePool}
      />
    </>
  );
}
