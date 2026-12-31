import { BOOKS, CATEGORIES, Book } from "@/lib/books";
import { bookDocumentToBook, extractBookIdFromSlug, slugifyBookTitle } from "@/lib/store-helpers";
import { mapBookRow, mapCategoryRow } from "@/lib/services/supabase-mappers";
import { getSupabaseAdmin, isSupabaseAdminConfigured } from "@/lib/supabase/admin";

export async function getActiveStorefrontBooks(): Promise<Book[]> {
  if (isSupabaseAdminConfigured()) {
    try {
      const supabase = getSupabaseAdmin();
      const { data, error } = await supabase
        .from("books")
        .select("*")
        .eq("active", true)
        .order("featured", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(1000);

      if (!error && data) {
        return data.map(mapBookRow).map(bookDocumentToBook);
      }
    } catch {
      // Fallback to static catalog if database is unreachable
    }
  }

  return BOOKS;
}

export async function resolveBookBySlugOrId(slugOrId: string): Promise<Book | null> {
  const candidateId = extractBookIdFromSlug(slugOrId);

  if (isSupabaseAdminConfigured()) {
    try {
      const supabase = getSupabaseAdmin();
      const { data: byId } = await supabase
        .from("books")
        .select("*")
        .eq("id", candidateId)
        .eq("active", true)
        .maybeSingle();

      if (byId) {
        return bookDocumentToBook(mapBookRow(byId));
      }

      const targetSlug = slugifyBookTitle(slugOrId);
      const { data: allActive } = await supabase
        .from("books")
        .select("*")
        .eq("active", true)
        .limit(1000);

      const matched = (allActive || []).find(
        (row) => slugifyBookTitle(row.title || "") === targetSlug
      );
      if (matched) {
        return bookDocumentToBook(mapBookRow(matched));
      }
    } catch {
      // Fallback to static catalog
    }
  }

  const targetSlug = slugifyBookTitle(slugOrId);
  return (
    BOOKS.find((b) => b.id === candidateId) ||
    BOOKS.find((b) => slugifyBookTitle(b.title) === targetSlug) ||
    null
  );
}

export async function getActiveStorefrontCategories(): Promise<string[]> {
  const defaultNames = CATEGORIES.map((c) => c.name);
  if (isSupabaseAdminConfigured()) {
    try {
      const supabase = getSupabaseAdmin();
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("active", true)
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) {
        const dbNames = data.map(mapCategoryRow).map((c) => c.name);
        const seen = new Set(dbNames.map((n) => n.toLowerCase()));
        return [...dbNames, ...defaultNames.filter((n) => !seen.has(n.toLowerCase()))];
      }
    } catch {
      // Fallback to static categories
    }
  }

  return defaultNames;
}
