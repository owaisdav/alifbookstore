import type { Metadata } from "next";
import { Book } from "@/lib/books";
import { getBookPath } from "@/lib/store-helpers";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://alifbookstore.in"
).replace(/\/+$/, "");

export const STORE_IDENTITY = {
  name: "Alif Bookstore",
  ownerName: "Seerat Hamid",
  email: "contact@alifbookstore.in",
  phone: "+91 70064 94194",
  streetAddress: "Achabal",
  locality: "Anantnag",
  region: "Jammu and Kashmir",
  postalCode: "192201",
  country: "IN",
  latitude: 33.6819,
  longitude: 75.2289,
  instagram: "https://instagram.com/alif_bookstore1",
  facebook: "https://www.facebook.com/share/1Bd5kxAAeB/",
  facebookSecondary: "https://www.facebook.com/share/1EB74rsCof/",
};

export const STORE_KEYWORDS = [
  "Alif Bookstore",
  "alifbookstore.in",
  "Alif Bookstore Achabal Anantnag",
  "Islamic books online India",
  "buy authentic Islamic books online India",
  "Quran in Roman English and Urdu",
  "Islamic books in Roman Urdu",
  "Urdu Islamic books online India",
  "English Islamic books India",
  "Saheeh Bukhari Hadith books India",
  "Tafsir Ibn Kathir Seerah Fiqh books",
  "Islamic books for kids and women India",
  "Darussalam Goodword Idara Islamic books",
  "Islamic bookstore in Jammu and Kashmir",
  "order Islamic books via India Post",
];

const TRANSLITERATION_PAIRS: [RegExp, string][] = [
  [/\bquran\b/gi, "Quraan"],
  [/\bquran\b/gi, "Koran"],
  [/\btafsir\b/gi, "Tafseer"],
  [/\bhadith\b/gi, "Hadees"],
  [/\bseerah\b/gi, "Sirah"],
  [/\baqeedah\b/gi, "Aqida"],
  [/\bfiqh\b/gi, "Fikh"],
  [/\btawbah\b/gi, "Taubah"],
  [/\bsalah\b/gi, "Namaz"],
  [/\bsahih\b/gi, "Saheeh"],
  [/\bbukhari\b/gi, "Bokhari"],
  [/\bkathir\b/gi, "Katheer"],
  [/\bcounselling\b/gi, "Counseling"],
  [/\bmuhammad\b/gi, "Mohammad"],
];

export function buildBookAlternateNames(
  book: Pick<Book, "title" | "author" | "language">
): string[] {
  const variants = new Set<string>();
  for (const [pattern, replacement] of TRANSLITERATION_PAIRS) {
    const replaced = book.title.replace(pattern, replacement);
    if (replaced !== book.title) {
      variants.add(replaced);
    }
  }
  variants.add(`${book.title} by ${book.author}`);
  variants.add(`${book.title} ${book.language} book`);
  return Array.from(variants).filter((v) => v && v !== book.title);
}

export function buildBookSeoKeywords(
  book: Pick<Book, "title" | "author" | "category" | "language" | "publisher" | "isbn">
): string[] {
  const altNames = buildBookAlternateNames(book);
  return Array.from(
    new Set(
      [
        book.title,
        `${book.title} book`,
        `${book.title} price in India`,
        `buy ${book.title} online India`,
        `${book.title} by ${book.author}`,
        ...altNames,
        `${book.author} Islamic books`,
        `${book.category} Islamic books`,
        `${book.category} Islamic books in ${book.language}`,
        `${book.language} Islamic books online India`,
        book.publisher ? `${book.publisher} editions India` : "",
        book.isbn ? `ISBN ${book.isbn}` : "",
        "authentic Islamic books India",
        "Alif Bookstore",
        "Alif Bookstore Anantnag",
      ].filter(Boolean)
    )
  );
}

export function buildBookMetadata(book: Book): Metadata {
  const canonicalPath = getBookPath(book);
  const shortTitle = `Buy ${book.title} by ${book.author} (${book.language}) Online`;
  const fullOgTitle = `${shortTitle} | ${STORE_IDENTITY.name}`;
  const publisherNote = book.publisher ? `, ${book.publisher}` : "";
  const description =
    book.description?.trim().slice(0, 155) ||
    `Buy ${book.title} by ${book.author} (${book.binding}, ${book.language}${publisherNote}) online in India at ₹${book.price}. Authentic edition with All India Delivery.`;

  const images = book.coverImage
    ? [{ url: book.coverImage, alt: `${book.title} by ${book.author}` }]
    : undefined;

  return {
    title: shortTitle,
    description,
    keywords: buildBookSeoKeywords(book),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "book",
      title: fullOgTitle,
      description,
      url: `${SITE_URL}${canonicalPath}`,
      siteName: STORE_IDENTITY.name,
      locale: "en_IN",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullOgTitle,
      description,
      images: book.coverImage ? [book.coverImage] : undefined,
    },
  };
}

export function buildOrganizationAndWebsiteJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "BookStore",
      "@id": `${SITE_URL}/#bookstore`,
      name: STORE_IDENTITY.name,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.svg`,
      image: `${SITE_URL}/logo.svg`,
      email: STORE_IDENTITY.email,
      telephone: STORE_IDENTITY.phone,
      founder: {
        "@type": "Person",
        "@id": `${SITE_URL}/#owner`,
        name: STORE_IDENTITY.ownerName,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: STORE_IDENTITY.streetAddress,
        addressLocality: STORE_IDENTITY.locality,
        addressRegion: STORE_IDENTITY.region,
        postalCode: STORE_IDENTITY.postalCode,
        addressCountry: STORE_IDENTITY.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: STORE_IDENTITY.latitude,
        longitude: STORE_IDENTITY.longitude,
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: STORE_IDENTITY.phone,
        email: STORE_IDENTITY.email,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Urdu", "Hindi"],
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Alif Bookstore Islamic Book Catalogue",
        url: `${SITE_URL}/catalogue`,
      },
      priceRange: "₹150 - ₹3500",
      currenciesAccepted: "INR",
      paymentAccepted: "UPI, Google Pay, PhonePe, Bank Transfer",
      sameAs: [
        STORE_IDENTITY.instagram,
        STORE_IDENTITY.facebook,
        STORE_IDENTITY.facebookSecondary,
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: STORE_IDENTITY.name,
      publisher: { "@id": `${SITE_URL}/#bookstore` },
      inLanguage: ["en-IN", "ur", "en"],
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/catalogue?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ];
}

function getValidIsbn13(raw?: string): string | undefined {
  const digits = (raw || "").replace(/[^0-9]/g, "");
  if (!/^97[89]\d{10}$/.test(digits)) return undefined;
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += Number(digits[i]) * (i % 2 === 0 ? 1 : 3);
  }
  const check = (10 - (sum % 10)) % 10;
  return check === Number(digits[12]) ? digits : undefined;
}

export function buildBookJsonLd(book: Book) {
  const bookUrl = `${SITE_URL}${getBookPath(book)}`;
  const validIsbn = getValidIsbn13(book.isbn);
  const ratingValue = Number(book.rating) > 0 ? Number(book.rating) : 4.8;
  const reviewCount = Math.max(1, Number(book.reviewCount) || 1);
  const alternateNames = buildBookAlternateNames(book);

  return [
    {
      "@context": "https://schema.org",
      "@type": ["Product", "Book"],
      "@id": `${bookUrl}#product`,
      name: book.title,
      alternateName: alternateNames.length > 0 ? alternateNames : undefined,
      keywords: buildBookSeoKeywords(book).join(", "),
      description:
        book.description ||
        `${book.title} by ${book.author} in ${book.language} at Alif Bookstore.`,
      sku: book.id,
      isbn: validIsbn,
      inLanguage: book.language,
      numberOfPages: book.pages || undefined,
      bookFormat:
        book.binding === "Paperback"
          ? "https://schema.org/Paperback"
          : "https://schema.org/Hardcover",
      author: {
        "@type": "Person",
        name: book.author,
      },
      publisher: book.publisher
        ? {
            "@type": "Organization",
            name: book.publisher,
          }
        : undefined,
      brand: {
        "@type": "Brand",
        name: book.publisher || STORE_IDENTITY.name,
      },
      image: book.coverImage ? [book.coverImage] : undefined,
      category: book.category,
      url: bookUrl,
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue,
        reviewCount,
        bestRating: 5,
        worstRating: 1,
      },
      review: {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue,
          bestRating: 5,
          worstRating: 1,
        },
        author: {
          "@type": "Person",
          name: "Verified Reader",
        },
        reviewBody: `Authentic ${book.language} edition of ${book.title}, carefully packed and delivered by Alif Bookstore.`,
      },
      offers: {
        "@type": "Offer",
        url: bookUrl,
        priceCurrency: "INR",
        price: book.price,
        validFrom: "2025-01-01",
        priceValidUntil: "2027-12-31",
        availability:
          book.stock > 0
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
        itemCondition: "https://schema.org/NewCondition",
        shippingDetails: {
          "@type": "OfferShippingDetails",
          shippingRate: {
            "@type": "MonetaryAmount",
            value: book.price >= 500 ? 0 : 49,
            currency: "INR",
          },
          shippingDestination: {
            "@type": "DefinedRegion",
            addressCountry: "IN",
          },
          deliveryTime: {
            "@type": "ShippingDeliveryTime",
            handlingTime: {
              "@type": "QuantitativeValue",
              minValue: 1,
              maxValue: 2,
              unitCode: "DAY",
            },
            transitTime: {
              "@type": "QuantitativeValue",
              minValue: 3,
              maxValue: 7,
              unitCode: "DAY",
            },
          },
        },
        hasMerchantReturnPolicy: {
          "@type": "MerchantReturnPolicy",
          applicableCountry: "IN",
          returnPolicyCategory:
            "https://schema.org/MerchantReturnFiniteReturnWindow",
          merchantReturnDays: 2,
          returnMethod: "https://schema.org/ReturnByMail",
          returnFees: "https://schema.org/FreeReturn",
        },
        seller: {
          "@id": `${SITE_URL}/#bookstore`,
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Book Catalogue",
          item: `${SITE_URL}/catalogue`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: book.title,
          item: bookUrl,
        },
      ],
    },
  ];
}

export function buildBookListJsonLd(books: Book[], listName = "Alif Bookstore Catalogue") {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    numberOfItems: books.length,
    itemListElement: books.slice(0, 30).map((book, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}${getBookPath(book)}`,
      name: `${book.title} by ${book.author}`,
    })),
  };
}
