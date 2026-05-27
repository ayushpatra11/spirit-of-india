import { sqliteTable, text, integer, real, blob } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// ─── Users ────────────────────────────────────────────────────────────────────

export const users = sqliteTable("users", {
  id: text("id").primaryKey(), // CUID2
  email: text("email").notNull().unique(),
  name: text("name"),
  phone: text("phone"),
  role: text("role", { enum: ["admin", "customer"] })
    .notNull()
    .default("customer"),
  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

// ─── Tours / Packages ────────────────────────────────────────────────────────

export const tours = sqliteTable("tours", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description"),
  shortDescription: text("short_description"),
  duration: integer("duration").notNull(), // days
  price: real("price").notNull(), // INR base price
  maxGroupSize: integer("max_group_size").notNull().default(20),
  difficulty: text("difficulty", {
    enum: ["easy", "moderate", "challenging", "extreme"],
  }).default("moderate"),
  category: text("category", {
    enum: ["cultural", "adventure", "wildlife", "pilgrimage", "heritage", "beach", "honeymoon"],
  }).notNull(),
  coverImageKey: text("cover_image_key"), // R2 object key
  imagesJson: text("images_json"), // JSON array of R2 keys
  itineraryJson: text("itinerary_json"), // JSON array of day-by-day plan
  includedJson: text("included_json"), // JSON array of what's included
  excludedJson: text("excluded_json"), // JSON array of what's excluded
  startCity: text("start_city"),
  endCity: text("end_city"),
  isPublished: integer("is_published", { mode: "boolean" }).notNull().default(false),
  isFeatured: integer("is_featured", { mode: "boolean" }).notNull().default(false),
  rating: real("rating").default(0),
  reviewCount: integer("review_count").default(0),
  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

// ─── Bookings ─────────────────────────────────────────────────────────────────

export const bookings = sqliteTable("bookings", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  tourId: text("tour_id")
    .notNull()
    .references(() => tours.id),
  status: text("status", {
    enum: ["pending", "confirmed", "cancelled", "completed"],
  })
    .notNull()
    .default("pending"),
  travelDate: text("travel_date").notNull(), // ISO date string
  adultsCount: integer("adults_count").notNull().default(1),
  childrenCount: integer("children_count").notNull().default(0),
  totalAmount: real("total_amount").notNull(),
  paidAmount: real("paid_amount").notNull().default(0),
  paymentStatus: text("payment_status", {
    enum: ["unpaid", "partial", "paid", "refunded"],
  })
    .notNull()
    .default("unpaid"),
  stripePaymentIntentId: text("stripe_payment_intent_id"),
  specialRequests: text("special_requests"),
  contactName: text("contact_name").notNull(),
  contactEmail: text("contact_email").notNull(),
  contactPhone: text("contact_phone").notNull(),
  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

// ─── Reviews ──────────────────────────────────────────────────────────────────

export const reviews = sqliteTable("reviews", {
  id: text("id").primaryKey(),
  tourId: text("tour_id")
    .notNull()
    .references(() => tours.id),
  userId: text("user_id")
    .notNull()
    .references(() => users.id),
  bookingId: text("booking_id").references(() => bookings.id),
  rating: integer("rating").notNull(), // 1–5
  title: text("title"),
  body: text("body"),
  isPublished: integer("is_published", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

// ─── Enquiries ────────────────────────────────────────────────────────────────

export const enquiries = sqliteTable("enquiries", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  tourId: text("tour_id").references(() => tours.id),
  message: text("message").notNull(),
  source: text("source"), // landing page, tour page, etc.
  status: text("status", { enum: ["new", "contacted", "converted", "closed"] })
    .notNull()
    .default("new"),
  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});
