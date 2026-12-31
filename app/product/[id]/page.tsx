import { permanentRedirect } from "next/navigation";
import { resolveBookBySlugOrId } from "@/lib/server/storefront-data";
import { getBookPath } from "@/lib/store-helpers";

export default async function ProductSlugRedirect({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = await resolveBookBySlugOrId(id);
  permanentRedirect(book ? getBookPath(book) : "/catalogue");
}
