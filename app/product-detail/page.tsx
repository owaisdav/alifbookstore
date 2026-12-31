import { permanentRedirect } from "next/navigation";
import { resolveBookBySlugOrId } from "@/lib/server/storefront-data";
import { getBookPath } from "@/lib/store-helpers";

export default async function ProductDetailRedirectPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  if (!id) {
    permanentRedirect("/catalogue");
  }
  const book = await resolveBookBySlugOrId(id);
  permanentRedirect(book ? getBookPath(book) : "/catalogue");
}
