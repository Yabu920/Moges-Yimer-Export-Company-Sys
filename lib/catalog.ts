import { asc, eq } from "drizzle-orm";
import { getDb } from "../db";
import { catalog } from "../db/schema";
import { coffeeProcesses, defaultCoffee, isPhoto, lotAvailability, photoOptions, photos, type Language } from "./coffee";

export type Product = typeof catalog.$inferSelect;

export async function getCatalog(): Promise<Product[]> {
  const entries = await getDb().select().from(catalog).orderBy(asc(catalog.id));
  if (entries.some(item => item.slug === defaultCoffee.slug)) return entries;
  return [defaultCoffee, ...entries];
}

export async function getPublishedProducts(): Promise<Product[] | null> {
  try {
    return (await getCatalog()).filter(item => item.published);
  } catch {
    return null;
  }
}

export async function getPublishedProduct(slug: string): Promise<Product | null> {
  const [saved] = await getDb().select().from(catalog).where(eq(catalog.slug, slug));
  if (saved) return saved.published ? saved : null;
  return slug === defaultCoffee.slug ? defaultCoffee : null;
}

export function productPhoto(product: Product) {
  const key = isPhoto(product.photo) ? product.photo : "beans";
  return { url: photos[key], ...(photoOptions.find(({ id }) => id === key) ?? photoOptions[0]) };
}

export function productSpecifications(product: Product, language: Language) {
  const am = language === "am";
  const process = coffeeProcesses.find(item => item.key === product.processing);
  return [
    { label: am ? "የመገኛ ቦታ" : "Origin", value: am ? product.originAm || product.originEn : product.originEn || product.originAm },
    { label: am ? "አዘገጃጀት" : "Process", value: process?.[language] },
    { label: am ? "ደረጃ" : "Grade", value: product.grade },
    { label: am ? "የምርት ወቅት" : "Harvest", value: product.harvest },
    { label: am ? "አቅርቦት" : "Availability", value: lotAvailability.find(item => item.key === product.availability)?.[language] },
  ].filter(item => item.value);
}
