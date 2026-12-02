import { eq } from "drizzle-orm";
import { getDb } from "../../../db";
import { catalog } from "../../../db/schema";
import { coffeeProcesses, defaultCoffee, isPhoto, lotAvailability, isProductSlug } from "../../../lib/coffee";
import { backTo, canManageCatalog, readForm } from "../../../lib/coffee-server";

export async function POST(request: Request) {
  if (!await canManageCatalog()) return new Response("Forbidden", { status: 403 });
  const form = await readForm(request);
  if (!form) return new Response("Invalid form", { status: 400 });

  const field = (name: string) => form.get(name)?.trim() || "";
  const creating = field("mode") === "create";
  const slug = field("slug") || (creating ? "" : defaultCoffee.slug);
  const editPath = creating ? "/admin?new=1" : "/admin?edit=" + encodeURIComponent(slug);
  const entry = {
    nameEn: field("nameEn"),
    nameAm: field("nameAm"),
    descriptionEn: field("descriptionEn"),
    descriptionAm: field("descriptionAm"),
    originEn: field("originEn"),
    originAm: field("originAm"),
    processing: field("processing"),
    grade: field("grade"),
    harvest: field("harvest"),
    lotReference: field("lotReference"),
    availability: field("availability"),
    altitude: field("altitude"),
    cupProfileEn: field("cupProfileEn"),
    cupProfileAm: field("cupProfileAm"),
    detailsEn: field("detailsEn"),
    detailsAm: field("detailsAm"),
    photo: field("photo"),
    published: form.get("published") !== "false",
  };
  if (
    !isProductSlug(slug) ||
    !entry.nameEn || entry.nameEn.length > 100 ||
    !entry.nameAm || entry.nameAm.length > 100 ||
    !entry.descriptionEn || entry.descriptionEn.length > 700 ||
    !entry.descriptionAm || entry.descriptionAm.length > 700 ||
    entry.originEn.length > 100 || entry.originAm.length > 100 ||
    (entry.processing !== "" && !coffeeProcesses.some(item => item.key === entry.processing)) ||
    (entry.availability !== "" && !lotAvailability.some(item => item.key === entry.availability)) ||
    entry.lotReference.length > 80 || entry.altitude.length > 60 ||
    entry.cupProfileEn.length > 300 || entry.cupProfileAm.length > 300 ||
    entry.grade.length > 40 || entry.harvest.length > 40 ||
    entry.detailsEn.length > 1200 || entry.detailsAm.length > 1200 ||
    !isPhoto(entry.photo)
  ) return backTo(editPath + "&save=invalid");
  if (creating && slug === defaultCoffee.slug) return backTo(editPath + "&save=duplicate");

  try {
    const db = getDb();
    if (creating) {
      const result = await db.insert(catalog).values({ slug, ...entry }).onConflictDoNothing({ target: catalog.slug });
      if (!result.meta.changes) return backTo(editPath + "&save=duplicate");
    } else if (slug === defaultCoffee.slug) {
      await db.insert(catalog).values({ slug, ...entry }).onConflictDoUpdate({ target: catalog.slug, set: entry });
    } else {
      const result = await db.update(catalog).set(entry).where(eq(catalog.slug, slug));
      if (!result.meta.changes) return backTo("/admin?save=missing");
    }
    return backTo("/admin?edit=" + encodeURIComponent(slug) + "&save=done");
  } catch {
    return backTo(editPath + "&save=unavailable");
  }
}
