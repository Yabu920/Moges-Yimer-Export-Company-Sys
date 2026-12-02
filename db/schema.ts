import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const catalog = sqliteTable("catalog", {
  id: integer().primaryKey(),
  slug: text().notNull().default("ethiopian-green-coffee").unique(),
  published: integer({ mode: "boolean" }).notNull().default(true),
  originEn: text("origin_en").notNull().default(""),
  originAm: text("origin_am").notNull().default(""),
  processing: text().notNull().default(""),
  grade: text().notNull().default(""),
  lotReference: text("lot_reference").notNull().default(""),
  availability: text().notNull().default(""),
  altitude: text().notNull().default(""),
  cupProfileEn: text("cup_profile_en").notNull().default(""),
  cupProfileAm: text("cup_profile_am").notNull().default(""),
  harvest: text().notNull().default(""),
  detailsEn: text("details_en").notNull().default(""),
  detailsAm: text("details_am").notNull().default(""),
  nameEn: text("name_en").notNull(),
  nameAm: text("name_am").notNull(),
  descriptionEn: text("description_en").notNull(),
  descriptionAm: text("description_am").notNull(),
  photo: text().notNull(),
});

export const inquiries = sqliteTable("inquiries", {
  id: text().primaryKey(),
  market: text().notNull(),
  kind: text().notNull(),
  productSlug: text("product_slug"),
  company: text(),
  destination: text(),
  quantity: text(),
  name: text().notNull(),
  email: text().notNull(),
  message: text().notNull(),
  createdAt: integer("created_at").notNull(),
}, (table) => [index("inquiries_created_at").on(table.createdAt)]);
