import { pgTable, uuid, text, integer, boolean, timestamp, decimal } from "drizzle-orm/pg-core";

export const collections = pgTable("collections", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  urdu: text("urdu").notNull(),
  description: text("description").notNull(),
  image: text("image").notNull(),
  productCount: integer("product_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const products = pgTable("products", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  weight: text("weight").notNull(),
  mizaj: text("mizaj").notNull(),
  images: text("images").array().notNull(),
  bestseller: boolean("bestseller").default(false).notNull(),
  featured: boolean("featured").default(false).notNull(),
  collectionSlug: text("collection_slug").references(() => collections.slug),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
