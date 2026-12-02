export const brand = "Moges Yimer Beyene";
export const photos = {
  beans: "/coffee/green-coffee.webp",
  cherries: "/coffee/cherries.webp",
  beds: "/coffee/raised-beds.webp",
  yard: "/coffee/drying-yard.webp",
} as const;

export const photoOptions = [
  { id: "beans", label: "Unroasted beans", labelAm: "ያልተቆላ ቡና" },
  { id: "cherries", label: "Coffee cherries", labelAm: "የቡና ፍሬ" },
  { id: "beds", label: "Raised drying beds", labelAm: "የቡና ማድረቂያ መደቦች" },
  { id: "yard", label: "Coffee drying yard", labelAm: "የቡና ማድረቂያ ቦታ" },
] as const;

export function isPhoto(value: string): value is keyof typeof photos {
  return Object.hasOwn(photos, value);
}

export const defaultCoffee = {
  id: 0,
  slug: "ethiopian-green-coffee",
  published: true,
  originEn: "",
  originAm: "",
  processing: "",
  grade: "",
  harvest: "",
  lotReference: "",
  availability: "",
  altitude: "",
  cupProfileEn: "",
  cupProfileAm: "",
  detailsEn: "",
  detailsAm: "",
  nameEn: "Ethiopian Green Coffee",
  nameAm: "ያልተቆላ የኢትዮጵያ ቡና",
  descriptionEn: "Explore unroasted Ethiopian coffee for your next purchase. Ask the sales team for available lots, specifications and order quantities.",
  descriptionAm: "ለቀጣዩ ግዢዎ ያልተቆላ የኢትዮጵያ ቡና ይመልከቱ። አሁን ስለሚገኘው ቡና፣ ዝርዝር መረጃና የትዕዛዝ መጠን የሽያጭ ቡድኑን ይጠይቁ።",
  photo: "beans",
};

export const markets = ["international", "domestic"] as const;
export const inquiryKinds = ["availability", "sample", "general"] as const;
export type Market = (typeof markets)[number];
export type InquiryKind = (typeof inquiryKinds)[number];
export type Language = "en" | "am";

export function isMarket(value: string): value is Market {
  return markets.some(market => market === value);
}

export function isInquiryKind(value: string): value is InquiryKind {
  return inquiryKinds.some(kind => kind === value);
}

export function isProductSlug(value: string): boolean {
  return value.length <= 80 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function sitePath(language: Language, path = "/") {
  return language === "am" ? `/am${path === "/" ? "" : path}` : path;
}

export function contactPath(language: Language, context: { market?: Market; kind?: InquiryKind; product?: string } = {}) {
  const query = new URLSearchParams();
  if (context.market) query.set("market", context.market);
  if (context.kind) query.set("kind", context.kind);
  if (context.product) query.set("product", context.product);
  const suffix = query.size ? `?${query}` : "";
  return sitePath(language, "/contact") + suffix;
}

export const coffeeProcesses = [
  { key: "washed", en: "Washed", am: "በውሃ የታጠበ" },
  { key: "natural", en: "Natural", am: "በፍሬው የደረቀ" },
  { key: "honey", en: "Honey", am: "ሃኒ" },
  { key: "anaerobic", en: "Anaerobic", am: "አናኤሮቢክ" },
  { key: "other", en: "Other process", am: "ሌላ የአዘገጃጀት ዘዴ" },
] as const;

export const lotAvailability = [
  { key: "available", en: "Available", am: "ይገኛል" },
  { key: "contracted", en: "Contracted", am: "በውል ተይዟል" },
  { key: "upcoming", en: "Upcoming harvest", am: "የሚቀጥለው ምርት" },
] as const;
