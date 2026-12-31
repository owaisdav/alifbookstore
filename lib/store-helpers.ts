import { Book, WHATSAPP_NUMBER, formatINR } from "./books";
import { BookDocument, StoreSettingsDocument } from "./types";

export const DEFAULT_STORE_SETTINGS: StoreSettingsDocument = {
  id: "store",
  businessName: "Alif Bookstore",
  tagline: "Authentic Islamic Books in Roman, Urdu, and English",
  whatsappNumber: WHATSAPP_NUMBER,
  contactEmail: "contact@alifbookstore.in",
  contactPhone: "+91 70064 94194",
  address: "Achabal, Anantnag, Jammu & Kashmir",
  upiId: "alifbookstore@upi",
  upiPayeeName: "Seerat Hamid",
  upiQrImageUrl: "/upi-qr.png",
  shippingFee: 49,
  freeShippingThreshold: 500,
  lowStockThreshold: 5,
  shippingPolicy:
    "Location-based India Post Registered Parcel / Speed Post charges apply, with free shipping on orders of ₹500 or more.",
  returnPolicy:
    "Damaged or incorrect books reported within 48 hours of delivery with an unboxing video are eligible for replacement or refund.",
  paymentInstructions:
    "Scan the UPI QR code using any UPI app (GPay, PhonePe, Paytm, BHIM). Send the payment screenshot along with your Order Number to our WhatsApp number for manual verification.",
};

export function bookToBookDocument(b: Book): BookDocument {
  const now = new Date().toISOString();
  return {
    id: b.id,
    title: b.title,
    subtitle: b.subtitle || "",
    arabicTitle: b.arabicTitle || "",
    author: b.author,
    translator: b.translator || "",
    publisher: b.publisher || "",
    category: b.category,
    price: b.price,
    originalPrice: b.mrp,
    mrp: b.mrp,
    discount: b.discount,
    rating: b.rating,
    reviewCount: b.reviewCount,
    language: b.language,
    pages: b.pages,
    binding: b.binding,
    isbn: b.isbn || "",
    sku: b.id.toUpperCase(),
    dimensions: b.dimensions || "",
    edition: b.edition || "",
    stockQuantity: b.stock,
    reservedQuantity: 0,
    availableStock: b.stock,
    featured: b.featured,
    bestseller: b.bestseller,
    newArrival: b.newArrival,
    dealOfTheDay: b.dealOfTheDay,
    active: true,
    coverImage: b.coverImage,
    gallery: b.gallery || [],
    description: b.description,
    highlights: b.highlights || [],
    createdAt: now,
    updatedAt: now,
  };
}

export function bookDocumentToBook(doc: BookDocument): Book {
  const mrp = doc.mrp || doc.originalPrice || doc.price;
  const discount =
    doc.discount ?? (mrp > doc.price ? Math.round(((mrp - doc.price) / mrp) * 100) : 0);
  const available =
    typeof doc.availableStock === "number"
      ? doc.availableStock
      : Math.max(0, (doc.stockQuantity || 0) - (doc.reservedQuantity || 0));

  return {
    id: doc.id,
    title: doc.title,
    subtitle: doc.subtitle || "",
    arabicTitle: doc.arabicTitle || "",
    author: doc.author,
    translator: doc.translator || "",
    publisher: doc.publisher || "",
    category: doc.category,
    price: doc.price,
    mrp,
    discount,
    rating: doc.rating || 4.8,
    reviewCount: doc.reviewCount || 0,
    language: doc.language || "English",
    pages: doc.pages || 0,
    binding: doc.binding || "Hardcover",
    isbn: doc.isbn || "",
    dimensions: doc.dimensions || "",
    edition: doc.edition || "",
    stock: available,
    featured: Boolean(doc.featured),
    bestseller: Boolean(doc.bestseller),
    newArrival: Boolean(doc.newArrival),
    dealOfTheDay: Boolean(doc.dealOfTheDay),
    coverImage: doc.coverImage,
    gallery: doc.gallery,
    description: doc.description || "",
    highlights: doc.highlights || [],
  };
}

export function generateOrderNumber(): string {
  const now = new Date();
  const y = now.getFullYear().toString();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ALM-${y}${m}${d}-${rand}`;
}

export function normalizeWhatsAppPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function buildPaymentWhatsAppMessage(params: {
  orderNumber: string;
  grandTotal: number;
  customerName: string;
  businessName?: string;
}): string {
  return [
    `Assalamu Alaikum!`,
    `I have placed an order at *${params.businessName || "Alif Bookstore"}*.`,
    ``,
    `*Order Number:* ${params.orderNumber}`,
    `*Amount Payable:* ${formatINR(params.grandTotal)}`,
    `*Customer Name:* ${params.customerName}`,
    ``,
    `I am attaching my UPI payment screenshot below for verification.`,
  ].join("\n");
}

export function buildCustomerPaymentRequestMessage(params: {
  customerName: string;
  orderNumber: string;
  grandTotal: number;
  upiId?: string;
}): string {
  return [
    `Assalamu Alaikum ${params.customerName},`,
    `Thank you for your order with *Alif Bookstore*!`,
    ``,
    `*Order Number:* ${params.orderNumber}`,
    `*Amount Payable:* ${formatINR(params.grandTotal)}`,
    params.upiId ? `*UPI ID:* ${params.upiId}` : "",
    ``,
    `Please complete your UPI payment and reply here with the payment screenshot so we can verify and process your order.`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildTrackingWhatsAppMessage(params: {
  customerName: string;
  orderNumber: string;
  trackingNumber: string;
}): string {
  return [
    `Assalamu Alaikum ${params.customerName},`,
    `Your order *${params.orderNumber}* from *Alif Bookstore* has been dispatched via India Post!`,
    ``,
    `*India Post Consignment Number:* ${params.trackingNumber}`,
    `*Track your parcel here:* https://www.indiapost.gov.in/`,
    ``,
    `JazakAllahu Khayran for shopping with us!`,
  ].join("\n");
}

export interface SearchableBookFields {
  title: string;
  subtitle?: string;
  arabicTitle?: string;
  author: string;
  translator?: string;
  publisher?: string;
  category: string;
  language?: string;
  binding?: string;
  isbn?: string;
  sku?: string;
  description?: string;
}

const SEARCH_STOPWORDS = new Set([
  "a",
  "an",
  "and",
  "the",
  "of",
  "in",
  "on",
  "for",
  "to",
  "by",
  "with",
  "book",
  "books",
  "kitab",
  "online",
  "buy",
  "price",
]);

const SEARCH_SYNONYM_GROUPS: string[][] = [
  ["quran", "quraan", "koran", "kuran", "mushaf", "furqan"],
  ["tafsir", "tafseer", "tafser", "exegesis", "commentary"],
  ["hadith", "hadees", "hadeeth", "ahadith", "hadis", "sunnah", "sunnat"],
  ["seerah", "seerat", "sirah", "sira", "seera", "biography", "nabi", "rasool", "prophet", "muhammad", "mohammad", "mohammed", "mohamed"],
  ["aqeedah", "aqida", "aqidah", "akida", "akeedah", "creed", "tawheed", "tauheed", "tawhid", "iman", "faith", "aqaid"],
  ["fiqh", "fikh", "feqh", "jurisprudence", "masail", "halal", "haram"],
  ["salah", "salat", "namaz", "namaaz", "prayer", "prayers", "wudu", "wuzu", "ablution"],
  ["dua", "duaa", "duas", "supplication", "supplications", "adhkar", "azkar", "zikr", "dhikr", "masnoon", "masnun"],
  ["tawbah", "taubah", "tawba", "tauba", "repentance", "repentence", "istighfar", "forgiveness"],
  ["sahih", "saheeh", "authentic"],
  ["bukhari", "bokhari", "bukari", "bukhaari"],
  ["muslim", "moslem"],
  ["kathir", "katheer", "kaseer", "kasir"],
  ["tirmidhi", "tirmizi", "tirmidhee"],
  ["jannah", "jannat", "paradise", "heaven", "akhirah", "akhirat", "hereafter"],
  ["kids", "kid", "children", "child", "childhood", "stories", "story", "youth", "teen"],
  ["women", "woman", "sisters", "sister", "wife", "marriage", "nikah", "family", "parenting"],
  ["ramadan", "ramazan", "ramadhan", "fasting", "roza", "sawm"],
  ["zakah", "zakat", "zakaat", "charity", "sadaqah", "sadqah"],
  ["hajj", "haj", "umrah", "umra", "pilgrimage", "makkah", "mecca", "madinah", "medina"],
  ["psychology", "psychotherapy", "counselling", "counseling", "mental", "anxiety", "depression", "healing", "medicine", "heart", "soul"],
  ["roman", "hinglish", "transliteration"],
  ["urdu", "urdoo"],
  ["english", "eng"],
  ["hardcover", "hardbound", "hb"],
  ["paperback", "softcover", "pb"],
];

const SYNONYM_LOOKUP = new Map<string, string[]>();
for (const group of SEARCH_SYNONYM_GROUPS) {
  for (const term of group) {
    SYNONYM_LOOKUP.set(term, group);
  }
}

function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizePhonetic(token: string): string {
  return token
    .replace(/ph/g, "f")
    .replace(/kh/g, "k")
    .replace(/gh/g, "g")
    .replace(/dh/g, "d")
    .replace(/th/g, "t")
    .replace(/sh/g, "s")
    .replace(/q/g, "k")
    .replace(/ee/g, "i")
    .replace(/oo/g, "u")
    .replace(/aa/g, "a")
    .replace(/ae/g, "e")
    .replace(/(.)\1+/g, "$1");
}

function damerauLevenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  if (Math.abs(m - n) > 2) return 3;

  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, dp[i - 2][j - 2] + cost);
      }
      dp[i][j] = val;
    }
  }
  return dp[m][n];
}

function maxEditsForLength(len: number): number {
  if (len <= 2) return 0;
  if (len <= 5) return 1;
  return 2;
}

function scoreTokenAgainstWords(token: string, words: string[], baseWeight: number): number {
  const maxEdits = maxEditsForLength(token.length);
  const phoneticToken = normalizePhonetic(token);
  let best = 0;

  for (const word of words) {
    if (!word) continue;
    if (word === token) return baseWeight * 1.4;
    if (word.startsWith(token)) {
      best = Math.max(best, baseWeight * 1.15);
      continue;
    }
    if (token.length >= 3 && word.includes(token)) {
      best = Math.max(best, baseWeight * 0.9);
      continue;
    }

    if (maxEdits > 0) {
      const dist = damerauLevenshtein(token, word);
      if (dist <= maxEdits) {
        best = Math.max(best, baseWeight * (dist === 1 ? 0.75 : 0.55));
        continue;
      }

      if (token.length >= 4 && word.length > token.length) {
        const prefixSlice = word.slice(0, token.length);
        if (damerauLevenshtein(token, prefixSlice) <= 1) {
          best = Math.max(best, baseWeight * 0.7);
          continue;
        }
      }

      if (phoneticToken.length >= 3) {
        const phoneticWord = normalizePhonetic(word);
        if (phoneticWord === phoneticToken || phoneticWord.startsWith(phoneticToken)) {
          best = Math.max(best, baseWeight * 0.8);
        } else if (damerauLevenshtein(phoneticToken, phoneticWord) <= 1) {
          best = Math.max(best, baseWeight * 0.6);
        }
      }
    }
  }

  return best;
}

export function scoreBookSearchMatch(book: SearchableBookFields, query: string): number {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return 1;

  const rawTokens = normalizedQuery.split(" ").filter(Boolean);
  const meaningfulTokens = rawTokens.filter((t) => !SEARCH_STOPWORDS.has(t));
  const tokens = meaningfulTokens.length > 0 ? meaningfulTokens : rawTokens;

  const titleNorm = normalizeSearchText(book.title);
  const primaryNorm = normalizeSearchText(
    [book.author, book.category, book.publisher, book.language, book.isbn, book.sku]
      .filter(Boolean)
      .join(" ")
  );
  const secondaryNorm = normalizeSearchText(
    [book.subtitle, book.arabicTitle, book.translator, book.binding, book.description]
      .filter(Boolean)
      .join(" ")
  );

  const titleWords = titleNorm.split(" ").filter(Boolean);
  const primaryWords = primaryNorm.split(" ").filter(Boolean);
  const secondaryWords = secondaryNorm.split(" ").filter(Boolean);

  let totalScore = 0;
  let matchedCount = 0;

  if (titleNorm === normalizedQuery) totalScore += 200;
  else if (titleNorm.startsWith(normalizedQuery)) totalScore += 120;
  else if (titleNorm.includes(normalizedQuery)) totalScore += 80;

  for (const token of tokens) {
    const variants = SYNONYM_LOOKUP.get(token) || [token];
    let tokenBest = 0;

    for (const variant of variants) {
      const variantMultiplier = variant === token ? 1 : 0.85;
      const tScore = scoreTokenAgainstWords(variant, titleWords, 60) * variantMultiplier;
      const pScore = scoreTokenAgainstWords(variant, primaryWords, 40) * variantMultiplier;
      const sScore = scoreTokenAgainstWords(variant, secondaryWords, 18) * variantMultiplier;
      tokenBest = Math.max(tokenBest, tScore, pScore, sScore);
    }

    if (tokenBest > 0) {
      matchedCount += 1;
      totalScore += tokenBest;
    }
  }

  const requiredMatches = tokens.length <= 2 ? tokens.length : Math.ceil(tokens.length * 0.6);
  if (matchedCount < requiredMatches || totalScore <= 0) {
    return 0;
  }

  if (matchedCount === tokens.length) {
    totalScore += 50;
  }

  return Math.round(totalScore);
}

export function matchesBookSearchQuery(
  book: SearchableBookFields,
  query: string
): boolean {
  return scoreBookSearchMatch(book, query) > 0;
}

export function slugifyBookTitle(title: string): string {
  const cleaned = title
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (cleaned.length <= 80) return cleaned || "book";
  const cut = cleaned.slice(0, 80);
  const lastDash = cut.lastIndexOf("-");
  return (lastDash > 40 ? cut.slice(0, lastDash) : cut).replace(/-+$/g, "") || "book";
}

export function getBookSlug(book: { id: string; title: string }): string {
  return `${slugifyBookTitle(book.title)}--${book.id}`;
}

export function getBookPath(book: { id: string; title: string }): string {
  return `/book/${getBookSlug(book)}`;
}

export function extractBookIdFromSlug(slug: string): string {
  const decoded = decodeURIComponent(slug || "").trim();
  const sepIndex = decoded.lastIndexOf("--");
  if (sepIndex !== -1) {
    return decoded.slice(sepIndex + 2).trim();
  }
  return decoded;
}
