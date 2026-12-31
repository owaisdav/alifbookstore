import { permanentRedirect } from "next/navigation";
import { getBookPath } from "@/lib/store-helpers";
import { resolveBookBySlugOrId } from "@/lib/server/storefront-data";

export default async function LegacyBookQueryRedirect({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  if (!id) {
    permanentRedirect("/catalogue");
  }
  const book = await resolveBookBySlugOrId(id);
  if (!book) {
    permanentRedirect("/catalogue");
  }
  permanentRedirect(getBookPath(book));
}
