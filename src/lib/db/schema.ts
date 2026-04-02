import { 
  pgTable, 
  text, 
  timestamp, 
  uuid, 
  varchar, 
  decimal, 
  boolean,
  integer,
  pgEnum
} from "drizzle-orm/pg-core";

// Enums
export const roleEnum = pgEnum("role", ["ADMIN", "VENDOR", "CUSTOMER"]);
export const bookingStatusEnum = pgEnum("booking_status", ["PENDING", "ACCEPTED", "REJECTED"]);

// Users Table
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  supabaseId: uuid("supabase_id").notNull().unique(), // Linked to auth.users.id
  email: varchar("email", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  role: roleEnum("role").default("CUSTOMER").notNull(),
  phoneNumber: varchar("phone_number", { length: 20 }),
  avatarUrl: text("avatar_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Agency Table (Linked to Vendor)
export const agencies = pgTable("agencies", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  agencyName: varchar("agency_name", { length: 255 }).notNull(),
  isVerified: boolean("is_verified").default(false).notNull(),
  verificationDocUrl: text("verification_doc_url"), // ID card image
  verificationVideoUrl: text("verification_video_url"), // 1-minute video
  registrationNumber: varchar("registration_number", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Vehicles Table
export const vehicles = pgTable("vehicles", {
  id: uuid("id").primaryKey().defaultRandom(),
  agencyId: uuid("agency_id").references(() => agencies.id, { onDelete: "cascade" }).notNull(),
  make: varchar("make", { length: 100 }).notNull(),
  model: varchar("model", { length: 100 }).notNull(),
  year: integer("year").notNull(),
  plateNumber: varchar("plate_number", { length: 20 }).notNull(),
  type: varchar("type", { length: 50 }).notNull(), // SUV, Sedan, etc.
  dailyRate: decimal("daily_rate", { precision: 10, scale: 2 }).notNull(), // Decimal string in DB
  monthlyRate: decimal("monthly_rate", { precision: 10, scale: 2 }).notNull(),
  withDriverOnly: boolean("with_driver_only").default(false).notNull(),
  withoutDriverAvailable: boolean("without_driver_available").default(true).notNull(),
  description: text("description"),
  mainImageUrl: text("main_image_url"),
  images: text("images").array(), // Array of image URLs
  city: varchar("city", { length: 100 }).notNull(),
  isAvailable: boolean("is_available").default(true).notNull(),
  transmission: varchar("transmission", { length: 20 }).default("Automatic"), // Manual / Automatic
  fuelType: varchar("fuel_type", { length: 20 }).default("Petrol"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Bookings Table
export const bookings = pgTable("bookings", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  vehicleId: uuid("vehicle_id").references(() => vehicles.id).notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  pickupLocation: text("pickup_location").notNull(),
  dropoffLocation: text("dropoff_location").notNull(),
  status: bookingStatusEnum("status").default("PENDING").notNull(),
  totalPrice: decimal("total_price", { precision: 12, scale: 2 }).notNull(),
  withDriver: boolean("with_driver").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Messages/Chat Threads Table
export const threads = pgTable("threads", {
  id: uuid("id").primaryKey().defaultRandom(),
  bookingId: uuid("booking_id").references(() => bookings.id).notNull(),
  customerId: uuid("customer_id").references(() => users.id).notNull(),
  vendorId: uuid("vendor_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const messages = pgTable("messages", {
  id: uuid("id").primaryKey().defaultRandom(),
  threadId: uuid("thread_id").references(() => threads.id).notNull(),
  senderId: uuid("sender_id").references(() => users.id).notNull(),
  content: text("content").notNull(),
  imageUrl: text("image_url"), // Optional image in chat
  bookingCardId: uuid("booking_card_id"), // Optional: linked to a specific booking action
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Notifications Table
export const notifications = pgTable("notifications", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  isRead: boolean("is_read").default(false).notNull(),
  link: text("link"), // URL to redirect (e.g. to chat)
  type: varchar("type", { length: 50 }), // Booking, Message, Alert
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
