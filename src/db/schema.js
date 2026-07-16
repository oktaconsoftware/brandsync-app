// import {
//   pgTable,
//   serial,
//   integer,
//   varchar,
//   text,
//   timestamp,
// } from "drizzle-orm/pg-core";

// /* ================= USERS ================= */

// export const users = pgTable("users", {
//   id: serial("id").primaryKey(),
//   email: varchar("email", { length: 255 }).unique(), // Now Nullable
//   phone: varchar("phone", { length: 20 }).unique(),  // Added for WhatsApp
//   passwordHash: text("password_hash"),              // Now Nullable
//   createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
// });

// export const otps = pgTable("otps", {
//   id: serial("id").primaryKey(),
//   identifier: varchar("identifier", { length: 255 }).notNull(), // Phone number
//   code: varchar("code", { length: 6 }).notNull(),
//   expiresAt: timestamp("expires_at").notNull(),
// });

// /* ================= BUSINESSES ================= */

// export const businesses = pgTable("businesses", {
//   id: serial("id").primaryKey(),

//   userId: integer("user_id")
//     .notNull()
//     .references(() => users.id, { onDelete: "cascade" }),

//   name: varchar("name", { length: 255 }).notNull(),

//   ownerName: varchar("owner_name", { length: 255 }),

//   whatsappNumber: varchar("whatsapp_number", { length: 20 }),

//   category: varchar("category", { length: 100 }),

//   googleReviewUrl: text("google_review_url"),

//   createdAt: timestamp("created_at", { withTimezone: true })
//     .defaultNow()
//     .notNull(),
// });

// /* ================= USER PLANS ================= */
// export const userPlans = pgTable("user_plans", {
//   id: serial("id").primaryKey(),

//   userId: integer("user_id")
//     .notNull()
//     .unique()
//     .references(() => users.id),

//   currentPlan: varchar("current_plan", { length: 20 })
//     .notNull(), // basic | pro | business

//   status: varchar("status", { length: 30 })
//     .notNull(), // active | pending_payment | scheduled_change

//   nextPlan: varchar("next_plan", { length: 20 }), // nullable

//   cycleEndsAt: timestamp("cycle_ends_at"),

//   createdAt: timestamp("created_at").defaultNow().notNull(),
//   updatedAt: timestamp("updated_at").defaultNow().notNull(),
// });

// import { pgTable, serial, integer, varchar, text, timestamp, primaryKey , boolean} from "drizzle-orm/pg-core";

// /* ================= AUTH.JS / GOOGLE TABLES ================= */

// // Updated User table to work with Google Auth
// export const users = pgTable("user", {
//   id: text("id").notNull().primaryKey().$defaultFn(() => crypto.randomUUID()),
//   name: text("name"),
//   email: text("email").notNull().unique(),
//   emailVerified: timestamp("emailVerified", { mode: "date" }),
//   image: text("image"),
//   onboarded: boolean("onboarded").default(false),
//   passwordHash: text("password_hash"), // Keep for your manual email login
//   createdAt: timestamp("created_at").defaultNow().notNull(),
// });

// // Required for OAuth providers like Google
// export const accounts = pgTable("account", {
//   userId: text("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
//   type: text("type").notNull(),
//   provider: text("provider").notNull(),
//   providerAccountId: text("providerAccountId").notNull(),
//   refresh_token: text("refresh_token"),
//   access_token: text("access_token"),
//   expires_at: integer("expires_at"),
//   token_type: text("token_type"),
//   scope: text("scope"),
//   id_token: text("id_token"),
//   session_state: text("session_state"),
// }, (account) => ({
//   compoundKey: primaryKey({ columns: [account.provider, account.providerAccountId] }),
// }));

// // Required if you use database sessions
// export const sessions = pgTable("session", {
//   sessionToken: text("sessionToken").notNull().primaryKey(),
//   userId: text("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
//   expires: timestamp("expires", { mode: "date" }).notNull(),
// });

// /* ================= BUSINESSES & PLANS ================= */

// // src/db/schema.js

// // export const businesses = pgTable("businesses", {
// //   id: serial("id").primaryKey(),
// //   userId: text("user_id")
// //     .notNull()
// //     .references(() => users.id, { onDelete: "cascade" }),
// //   name: varchar("name", { length: 255 }).notNull(),
// //   ownerName: varchar("owner_name", { length: 255 }),
// //   whatsappNumber: varchar("whatsapp_number", { length: 20 }),
// //   category: varchar("category", { length: 100 }),
  
// //   // --- NEW FIELDS ADDED BELOW ---
// //   googleReviewUrl: text("google_review_url"),
// //   googlePlaceId: text("google_place_id"), // Added for Google API sync
// //   isNewBusiness: boolean("is_new_business").default(false).notNull(), // Added for Internal Mode
  
// //   createdAt: timestamp("created_at").defaultNow().notNull(),
// // });


// // old working  business form 
// // export const businesses = pgTable("businesses", {
// //   id: serial("id").primaryKey(),
// //   userId: text("user_id")
// //     .notNull()
// //     .references(() => users.id, { onDelete: "cascade" }),
  
// //   // --- IDENTITY (Section 1) ---
// //   name: varchar("name", { length: 255 }).notNull(),           // Internal/Group Name
// //   legalName: varchar("legal_name", { length: 255 }).notNull(), // Exact G-Maps Name
// //   ownerName: varchar("owner_name", { length: 255 }),
// //   whatsappNumber: varchar("whatsapp_number", { length: 20 }).notNull(),
// //   category: varchar("category", { length: 100 }).default("Automotive"),
  
// //   // NEW Fields Added Basic in Form
// //   managerName: varchar("manager_name", { length: 255 }), 
// //   instagramUrl: text("instagram_url"),                  
// //   facebookUrl: text("facebook_url"),                    
// //   websiteUrl: text("website_url"),  
  
// //   // --- LOGISTICS ADDITION PRO ---
// // shippingPincode: varchar("shipping_pincode", { length: 10 }), 

// // // --- AI AUTOMATION TOGGLES (₹799 Plan Features) ---
// // cooldownPeriod: integer("cooldown_period").default(30),        
// // enableSmartReminders: boolean("enable_smart_reminders").default(true), 
// // enableFestivalGreetings: boolean("enable_festival_greetings").default(true), 
// // enableDrySpellProtection: boolean("enable_dry_spell_protection").default(true),
  
// //   // --- GOOGLE SYNC & MODE ---
// //   googleReviewUrl: text("google_review_url"),
// //   isVerified: boolean("is_verified").default(false),
// //   googlePlaceId: text("google_place_id"),
// //   isNewBusiness: boolean("is_new_business").default(false).notNull(),

// //   // --- LOGISTICS (Section 3) ---
// //   shippingAddress: text("shipping_address").notNull(),
// //   standTagline: varchar("stand_tagline", { length: 100 }).default("Tap to Rate our Service"),
  

// //   isPrinting: boolean("is_printing").default(false).notNull(),
// //   isEncoded: boolean("is_encoded").default(false).notNull(),
// //   isOnboarded: boolean("is_onboarded").default(false).notNull(),
  
// //   // Optional: Add a text status for shipping
// //   shippingStatus: text("shipping_status").default("in-production"),

// //   // --- BRANDING ---
// //   brandColor: varchar("brand_color", { length: 10 }).default("#3956BC"),
// //   logoUrl: text("logo_url"),

// //   // --- SYSTEM LOGIC & AI (Section 2) ---
// //   openTime: varchar("open_time", { length: 10 }).default("10:00"),
// //   closeTime: varchar("close_time", { length: 10 }).default("21:00"),
// //   aiLanguage: varchar("ai_language", { length: 50 }).default("English"),
// //   revisitDays: integer("revisit_days").default(30), // Stored as number for logic
// //   usePersonalization: boolean("use_personalization").default(true),
// //   ownerPrivateWhatsapp: varchar("owner_private_whatsapp", { length: 20 }), // Negative Shield Number
  
// //   // --- ENTERPRISE LOGIC (Section 4) ---
// //   fullAutopilot: boolean("full_autopilot").default(false),
// //   locationTwoName: varchar("location_two_name", { length: 255 }),
// //   locationTwoUrl: text("location_two_url"),

// //   createdAt: timestamp("created_at").defaultNow().notNull(),
// // });

// // by mrudula 



// export const businesses = pgTable("businesses", {
//   id: serial("id").primaryKey(),
//   userId: text("user_id")
//     .notNull()
//     .references(() => users.id, { onDelete: "cascade" }),

//   // ── STEP 1: IDENTITY & SOCIALS ──────────────────────────────────────────────
//   businessName:   varchar("business_name",   { length: 255 }), // Captured as form.businessName
//   ownerName:      varchar("owner_name",      { length: 255 }),
//   category:       varchar("category",        { length: 100 }).default("Automotive"),
//   industry:       varchar("industry",        { length: 100 }).default("Food & Beverage"),
//   businessType: varchar("business_type", { length: 30 }).default("Service Based"),
//   description:    text("description"),
//   logoUrl:        text("logo_url"),
  
//   // Contact info from Form Step 1
//   whatsappNumber: varchar("whatsapp_number", { length: 20 }).notNull(),
//   businessPhone:  varchar("business_phone",  { length: 20 }),
//   emailAddress:   varchar("email_address",   { length: 255 }),

//   // Social media links
//   instagramUrl:   text("instagram_url"),
//   facebookUrl:    text("facebook_url"),
//   websiteUrl:     text("website_url"),

//   // ── STEP 2: LOCATION & BRANDING ──────────────────────────────────────────
//   shippingAddress: text("shipping_address").notNull(),
//   city:            varchar("city",            { length: 100 }),
//   state:           varchar("state",           { length: 100 }),
//   shippingPincode: varchar("shipping_pincode", { length: 10 }),
//   googleMapsUrl:   text("google_maps_url"),
//   googleReviewUrl: text("google_review_url"),

//   // Brand identity printed on hardware
//   brandColor:   varchar("brand_color",   { length: 10 }).default("#3956BC"),
//   standTagline: varchar("stand_tagline", { length: 100 }).default("Scan to Review"),

//   // ── STEP 3: AI SETTINGS & REPUTATION SHIELD ──────────────────────────────
//   openTime:   varchar("open_time",  { length: 10 }).default("10:00"),
//   closeTime:  varchar("close_time", { length: 10 }).default("21:00"),
//   aiLanguage: varchar("ai_language", { length: 50 }).default("English"),
  
//   revisitDays:    integer("revisit_days").default(30),
//   cooldownPeriod: integer("cooldown_period").default(30),

//   // Automation feature toggles
//   enableSmartReminders:     boolean("enable_smart_reminders").default(true),
//   enableFestivalGreetings:   boolean("enable_festival_greetings").default(true),
//   enableDrySpellProtection: boolean("enable_dry_spell_protection").default(true),
//   usePersonalization:       boolean("use_personalization").default(true),

//   // Reputation shield — private number for negative-review alerts
//   ownerPrivateWhatsapp: varchar("owner_private_whatsapp", { length: 20 }),

//   // ── STEP 4 / HARDWARE STATE (Set server-side) ──────────────────────────────
//   isPrinting:     boolean("is_printing").default(false).notNull(),
//   isEncoded:      boolean("is_encoded").default(false).notNull(),
//   isOnboarded:    boolean("is_onboarded").default(false).notNull(),
//   shippingStatus: text("shipping_status").default("in-production"),

//   // ── GOOGLE / VERIFICATION ─────────────────────────────────────────────────
//   isVerified:    boolean("is_verified").default(false),
//   googlePlaceId: text("google_place_id"),
//   isNewBusiness: boolean("is_new_business").default(false).notNull(),

//   // ── LEGACY / PRESERVED FIELDS (Kept for backward compatibility) ───────────
//   name:            varchar("name", { length: 255 }), // Older alias for legalName
//   fullAutopilot:   boolean("full_autopilot").default(false),
//   locationTwoName: varchar("location_two_name", { length: 255 }),
//   locationTwoUrl:  text("location_two_url"),

//   // ── TIMESTAMPS ────────────────────────────────────────────────────────────
//   createdAt: timestamp("created_at").defaultNow().notNull(),
// });

// export const userPlans = pgTable("user_plans", {
//   id: serial("id").primaryKey(),
//   userId: text("user_id").notNull().unique().references(() => users.id),
//   currentPlan: varchar("current_plan", { length: 20 }).notNull(),
//   status: varchar("status", { length: 30 }).notNull(),
//   nextPlan: varchar("next_plan", { length: 20 }),
//   cycleEndsAt: timestamp("cycle_ends_at"),
//   createdAt: timestamp("created_at").defaultNow().notNull(),
//   updatedAt: timestamp("updated_at").defaultNow().notNull(),
// });

// export const reviewSignals = pgTable("review_signals", {
//   id: serial("id").primaryKey(),
//   businessId: integer("business_id").references(() => businesses.id),
//   customerName: text("customer_name"),
//   actionType: text("action_type"), // "SCAN", "GENERATE", "REDIRECT"
//   starRating: integer("star_rating"),
//   selectedChips: text("selected_chips"), // Stringified array
//   createdAt: timestamp("created_at").defaultNow().notNull(),
// });
//This Code is commented By Aditya Salokhe 
import { pgTable, serial, integer, varchar, text, timestamp, primaryKey , boolean, jsonb} from "drizzle-orm/pg-core";

/* ================= AUTH.JS / GOOGLE TABLES ================= */

// Updated User table to work with Google Auth
export const users = pgTable("user", {
  id: text("id").notNull().primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name"),
  email: text("email").notNull().unique(),
  emailVerified: timestamp("emailVerified", { mode: "date" }),
  image: text("image"),
  onboarded: boolean("onboarded").default(false), // Keeps track of onboarding status
  passwordHash: text("password_hash"), 
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
// Required for OAuth providers like Google
export const accounts = pgTable("account", {
  userId: text("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  type: text("type").notNull(),
  provider: text("provider").notNull(),
  providerAccountId: text("providerAccountId").notNull(),
  refresh_token: text("refresh_token"),
  access_token: text("access_token"),
  expires_at: integer("expires_at"),
  token_type: text("token_type"),
  scope: text("scope"),
  id_token: text("id_token"),
  session_state: text("session_state"),
}, (account) => ({
  compoundKey: primaryKey({ columns: [account.provider, account.providerAccountId] }),
}));

// Required if you use database sessions
export const sessions = pgTable("session", {
  sessionToken: text("sessionToken").notNull().primaryKey(),
  userId: text("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
});

export const businesses = pgTable("businesses", {
  id: serial("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),

  // ── STEP 1: IDENTITY & SOCIALS ──────────────────────────────────────────────
  businessName:   varchar("business_name",   { length: 255 }), // Captured as form.businessName
  ownerName:      varchar("owner_name",      { length: 255 }),
  category:       varchar("category",        { length: 100 }).default("Automotive"),
  industry:       varchar("industry",        { length: 100 }).default("Food & Beverage"),
  businessType: varchar("business_type", { length: 30 }).default("Service Based"),
  description:    text("description"),
  logoUrl:        text("logo_url"),
  
  // Contact info from Form Step 1
  whatsappNumber: varchar("whatsapp_number", { length: 20 }).notNull(),
  businessPhone:  varchar("business_phone",  { length: 20 }),
  emailAddress:   varchar("email_address",   { length: 255 }),

  // Social media links
  instagramUrl:   text("instagram_url"),
  facebookUrl:    text("facebook_url"),
  websiteUrl:     text("website_url"),

  // ── STEP 2: LOCATION & BRANDING ──────────────────────────────────────────
  shippingAddress: text("shipping_address").notNull(),
  city:            varchar("city",            { length: 100 }),
  state:           varchar("state",           { length: 100 }),
  shippingPincode: varchar("shipping_pincode", { length: 10 }),
  googleMapsUrl:   text("google_maps_url"),
  googleReviewUrl: text("google_review_url"),

  // NEW: Added for auto-review keywords
  autoKeywords:    text("auto_keywords"),

  // Brand identity printed on hardware
  brandColor:   varchar("brand_color",   { length: 10 }).default("#3956BC"),
  standTagline: varchar("stand_tagline", { length: 100 }).default("Scan to Review"),

  // ── STEP 3: AI SETTINGS & REPUTATION SHIELD ──────────────────────────────
  openTime:   varchar("open_time",  { length: 10 }).default("10:00"),
  closeTime:  varchar("close_time", { length: 10 }).default("21:00"),
  aiLanguage: varchar("ai_language", { length: 50 }).default("English"),
  
  revisitDays:    integer("revisit_days").default(30),
  cooldownPeriod: integer("cooldown_period").default(30),

  // Automation feature toggles
  enableSmartReminders:     boolean("enable_smart_reminders").default(true),
  enableFestivalGreetings:   boolean("enable_festival_greetings").default(true),
  enableDrySpellProtection: boolean("enable_dry_spell_protection").default(true),
  usePersonalization:       boolean("use_personalization").default(true),

  // Reputation shield — private number for negative-review alerts
  ownerPrivateWhatsapp: varchar("owner_private_whatsapp", { length: 20 }),

  // ── STEP 4 / HARDWARE STATE (Set server-side) ──────────────────────────────
  isPrinting:     boolean("is_printing").default(false).notNull(),
  isEncoded:      boolean("is_encoded").default(false).notNull(),
  isOnboarded:    boolean("is_onboarded").default(false).notNull(),
  shippingStatus: text("shipping_status").default("in-production"),

  // ── GOOGLE / VERIFICATION ─────────────────────────────────────────────────
  isVerified:    boolean("is_verified").default(false),
  googlePlaceId: text("google_place_id"),
  isNewBusiness: boolean("is_new_business").default(false).notNull(),

  // ── LEGACY / PRESERVED FIELDS (Kept for backward compatibility) ───────────
  name:            varchar("name", { length: 255 }), // Older alias for legalName
  fullAutopilot:   boolean("full_autopilot").default(false),
  locationTwoName: varchar("location_two_name", { length: 255 }),
  locationTwoUrl:  text("location_two_url"),

  // ── TIMESTAMPS ────────────────────────────────────────────────────────────
  createdAt: timestamp("created_at").defaultNow().notNull(),
  // NEW: Track payment status right on the business profile
  paymentStatus: text("payment_status").default("pending"),
});

export const userPlans = pgTable("user_plans", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().unique().references(() => users.id),
  currentPlan: varchar("current_plan", { length: 20 }).notNull(),
  status: varchar("status", { length: 30 }).notNull(),
  nextPlan: varchar("next_plan", { length: 20 }),
  cycleEndsAt: timestamp("cycle_ends_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const reviewSignals = pgTable("review_signals", {
  id: serial("id").primaryKey(),
  businessId: integer("business_id").references(() => businesses.id),
  customerName: text("customer_name"),
  actionType: text("action_type"), // "SCAN", "GENERATE", "REDIRECT"
  starRating: integer("star_rating"),
  selectedChips: text("selected_chips"), // Stringified array
  createdAt: timestamp("created_at").defaultNow().notNull(),
});


//Payment & Subscription Tables

// ============================================================================
// 1. SUBSCRIPTIONS TABLE (Tracks the ongoing Autopay agreement)
// ============================================================================
export const subscriptions = pgTable("subscriptions", {
  id: serial("id").primaryKey(),
  
  userId: text("user_id").unique().notNull(),

  // 'smart' or 'pro'
  planType: varchar("plan_type", { length: 50 }).notNull(), 
  
  // 'monthly' or 'yearly'
  billingCycle: varchar("billing_cycle", { length: 20 }).notNull(), 

  // 'razorpay', 'stripe', etc.
  paymentGateway: varchar("payment_gateway", { length: 50 }).notNull(),
  
  // The universal ID for the recurring profile (Stripe/Razorpay both use sub_xxxxx)
  gatewaySubscriptionId: varchar("gateway_subscription_id", { length: 255 }).unique().notNull(),

  // Standardized Status: 'active', 'past_due', 'canceled', 'completed'
  status: varchar("status", { length: 50 }).default("active").notNull(),

  // Tracks when the next payment is going to happen
  currentPeriodStart: timestamp("current_period_start"),
  currentPeriodEnd: timestamp("current_period_end"),
  
  // If true, the user canceled, but they still have access until currentPeriodEnd
  cancelAtPeriodEnd: boolean("cancel_at_period_end").default(false),

  // Webhook payload dump
  gatewayResponse: jsonb("gateway_response"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ============================================================================
// 2. PAYMENTS TABLE (Tracks the actual money deducted every month/year)
// ============================================================================
export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  
  userId: text("user_id").unique().notNull(),

  // Link to the subscription that triggered this payment (Nullable just in case you ever do one-time setups)
  subscriptionId: integer("subscription_id")
    .references(() => subscriptions.id, { onDelete: "set null" }),

  paymentGateway: varchar("payment_gateway", { length: 50 }).notNull(),

  // The ID created BEFORE checkout starts (e.g., order_id or invoice_id)
  gatewayOrderId: varchar("gateway_order_id", { length: 255 }).unique(),
  
  // The ID received AFTER a successful payment (e.g., pay_id or charge_id)
  gatewayPaymentId: varchar("gateway_payment_id", { length: 255 }),
  
  // Security verification hash
  gatewaySignature: text("gateway_signature"),

  // 🌟 THE LIFESAVER COLUMN (Dump the raw webhook object here)
  gatewayResponse: jsonb("gateway_response"),
  
  // Amount in smallest currency unit (e.g., ₹399 = 39900)
  amount: integer("amount").notNull(), 
  currency: varchar("currency", { length: 10 }).default("INR").notNull(),
  
  // 'pending', 'success', 'failed', 'refunded'
  status: varchar("status", { length: 50 }).default("pending").notNull(), 

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});