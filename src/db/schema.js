
// import { pgTable, integer, varchar, text, timestamp, uuid,
//   primaryKey , boolean, jsonb} from "drizzle-orm/pg-core";
//   import { businesses } from "./schema"; // Ensure you import your existing businesses table

// /* ================= AUTH.JS / GOOGLE TABLES ================= */

// // Updated User table to work with Google Auth and Role-Based Access
// export const users = pgTable("user", {
//   id: text("id").notNull().primaryKey().$defaultFn(() => crypto.randomUUID()),
//   name: text("name"),
//   email: text("email").notNull().unique(),
//   emailVerified: timestamp("emailVerified", { mode: "date" }),
//   image: text("image"),
//   onboarded: boolean("onboarded").default(false), // Keeps track of onboarding status
//   passwordHash: text("password_hash"), 
  
//   // 🚀 ADDED ROLE FIELD: Defaults to "owner" for all normal sign-ups
//   role: varchar("role", { length: 20 }).default("owner").notNull(),
  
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


// export const businesses = pgTable("businesses", {
//   id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
//   userId: text("user_id")
//     .notNull()
//     .references(() => users.id, { onDelete: "cascade" }),
//     // 🚀 ADD THESE MISSING FIELDS
//   slug: varchar("slug", { length: 255 }).unique(),
//   updatedAt: timestamp("updated_at").defaultNow().notNull(),
//   marketingCode: varchar("marketing_code", { length: 255 }),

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

//   // NEW: Added for auto-review keywords
//   autoKeywords:    text("auto_keywords"),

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
//   // NEW: Track payment status right on the business profile
//   paymentStatus: text("payment_status").default("pending"),
// });

// export const userPlans = pgTable("user_plans", {
//   id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
//   userId: text("user_id").notNull().unique().references(() => users.id),
//   currentPlan: varchar("current_plan", { length: 20 }).notNull(),
//   status: varchar("status", { length: 30 }).notNull(),
//   nextPlan: varchar("next_plan", { length: 20 }),
//   cycleEndsAt: timestamp("cycle_ends_at"),
//   createdAt: timestamp("created_at").defaultNow().notNull(),
//   updatedAt: timestamp("updated_at").defaultNow().notNull(),
// });

// export const reviewSignals = pgTable("review_signals", {
//  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
//   businessId: integer("business_id").references(() => businesses.id),
//   customerName: text("customer_name"),
//   actionType: text("action_type"), // "SCAN", "GENERATE", "REDIRECT"
//   starRating: integer("star_rating"),
//   selectedChips: text("selected_chips"), // Stringified array
//   createdAt: timestamp("created_at").defaultNow().notNull(),
// });


// //Payment & Subscription Tables


// export const subscriptions = pgTable("subscriptions", {
//   id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  
//   userId: text("user_id").unique().notNull(),

//   // 'smart' or 'pro'
//   planType: varchar("plan_type", { length: 50 }).notNull(), 
  
//   // 'monthly' or 'yearly'
//   billingCycle: varchar("billing_cycle", { length: 20 }).notNull(), 

//   // 'razorpay', 'stripe', etc.
//   paymentGateway: varchar("payment_gateway", { length: 50 }).notNull(),
  
//   // The universal ID for the recurring profile (Stripe/Razorpay both use sub_xxxxx)
//   gatewaySubscriptionId: varchar("gateway_subscription_id", { length: 255 }).unique().notNull(),

//   // Standardized Status: 'active', 'past_due', 'canceled', 'completed'
//   status: varchar("status", { length: 50 }).default("active").notNull(),

//   // Tracks when the next payment is going to happen
//   currentPeriodStart: timestamp("current_period_start"),
//   currentPeriodEnd: timestamp("current_period_end"),
  
//   // If true, the user canceled, but they still have access until currentPeriodEnd
//   cancelAtPeriodEnd: boolean("cancel_at_period_end").default(false),

//   // Webhook payload dump
//   gatewayResponse: jsonb("gateway_response"),

//   createdAt: timestamp("created_at").defaultNow().notNull(),
//   updatedAt: timestamp("updated_at").defaultNow().notNull(),
// });

// export const payments = pgTable("payments", {
//   id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  
//   // 🚀 CRITICAL FIX: Removed .unique() from userId so they can make multiple payments over time
//   userId: text("user_id").notNull(),

//   subscriptionId: integer("subscription_id")
//     .references(() => subscriptions.id, { onDelete: "set null" }),

//   paymentGateway: varchar("payment_gateway", { length: 50 }).notNull(),
//   gatewayOrderId: varchar("gateway_order_id", { length: 255 }).unique(),
//   gatewayPaymentId: varchar("gateway_payment_id", { length: 255 }),
//   gatewaySignature: text("gateway_signature"),
//   gatewayResponse: jsonb("gateway_response"),
  
//   amount: integer("amount").notNull(), 
//   currency: varchar("currency", { length: 10 }).default("INR").notNull(),
//   status: varchar("status", { length: 50 }).default("pending").notNull(), 

//   createdAt: timestamp("created_at").defaultNow().notNull(),
//   updatedAt: timestamp("updated_at").defaultNow().notNull(),
// });

// export const plans = pgTable("plans", {
//   id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
//   planName: varchar("plan_name", { length: 50 }).notNull().unique(),
//   monthlyPrice: integer("monthly_price").notNull().default(399),
//   yearlyPrice: integer("yearly_price").notNull().default(3999),
//   isActive: boolean("is_active").default(true),
//   updatedAt: timestamp("updated_at").defaultNow().notNull(),
// });


// //////////////////// New Functionality: Multi-Location & Shielded Feedback ////////////////////

// export const locations = pgTable("business_locations", {
//   id: uuid("id").primaryKey().defaultRandom(),
//   businessId: integer("business_id").references(() => businesses.id).notNull(), 
//   name: text("name").notNull(), 
//   googlePlaceId: text("google_place_id"), 
//   googleReviewLink: text("google_review_link"), 
//   createdAt: timestamp("created_at").defaultNow(),
// });

// // Change the database table name from "shielded_feedback" to "private_feedback"
// export const shieldedFeedback = pgTable("private_feedback", {
//   id: uuid("id").primaryKey().defaultRandom(),
//   locationId: uuid("location_id").references(() => locations.id).notNull(), 
//   rating: integer("rating").notNull(),
//   feedback: text("feedback"),
//   customerPhone: text("customer_phone"),
//   resolved: boolean("resolved").default(false),
//   createdAt: timestamp("created_at").defaultNow(),
// });


import { 
  pgTable, 
  integer, 
  varchar, 
  text, 
  timestamp, 
  uuid,
  primaryKey, 
  boolean, 
  jsonb,
  real 
} from "drizzle-orm/pg-core";

/* ================= AUTH.JS / GOOGLE TABLES ================= */

// Updated User table to work with Google Auth and Role-Based Access
export const users = pgTable("user", {
  id: text("id").notNull().primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name"),
  email: text("email").notNull().unique(),
  emailVerified: timestamp("emailVerified", { mode: "date" }),
  image: text("image"),
  onboarded: boolean("onboarded").default(false),
  passwordHash: text("password_hash"), 
  
  // ROLE FIELD: Defaults to "owner" for all normal sign-ups
  role: varchar("role", { length: 20 }).default("owner").notNull(),
  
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


/* ================= BUSINESS & PLAN TABLES ================= */

export const businesses = pgTable("businesses", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  
  slug: varchar("slug", { length: 255 }).unique(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  marketingCode: varchar("marketing_code", { length: 255 }),
  brandColor: varchar("brand_color", { length: 10 }).default("#3182ce"), 

  // ── STEP 1: IDENTITY & SOCIALS ──────────────────────────────────────────────
  businessName:   varchar("business_name",   { length: 255 }), 
  ownerName:      varchar("owner_name",      { length: 255 }),
  category:       varchar("category", { length: 100 }).default("Automotive"),
  businessType:   varchar("business_type",   { length: 30 }).default("Service Based"),
  description:    text("description"),
  logoUrl:        text("logo_url"),
  
  // Contact info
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

  // Auto-review keywords
  autoKeywords:    text("auto_keywords"),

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

  // ── TIMESTAMPS & STATUS ───────────────────────────────────────────────────
  createdAt: timestamp("created_at").defaultNow().notNull(),
  paymentStatus: text("payment_status").default("pending"),
});


/* ================= PAYMENTS & SUBSCRIPTIONS ================= */

export const subscriptions = pgTable("subscriptions", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  userId: text("user_id").unique().notNull().references(() => users.id), // Added foreign key to users
  planType: varchar("plan_type", { length: 50 }).notNull(), 
  billingCycle: varchar("billing_cycle", { length: 20 }).notNull(), 
  paymentGateway: varchar("payment_gateway", { length: 50 }).notNull(),
  gatewaySubscriptionId: varchar("gateway_subscription_id", { length: 255 }).unique().notNull(),
  status: varchar("status", { length: 50 }).default("active").notNull(),
  currentPeriodStart: timestamp("current_period_start"),
  currentPeriodEnd: timestamp("current_period_end"),
  cancelAtPeriodEnd: boolean("cancel_at_period_end").default(false),
  gatewayResponse: jsonb("gateway_response"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const payments = pgTable("payments", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  userId: text("user_id").notNull().references(() => users.id), // Added foreign key to users
  subscriptionId: integer("subscription_id").references(() => subscriptions.id, { onDelete: "set null" }),
  paymentGateway: varchar("payment_gateway", { length: 50 }).notNull(),
  gatewayOrderId: varchar("gateway_order_id", { length: 255 }).unique(),
  gatewayPaymentId: varchar("gateway_payment_id", { length: 255 }),
  gatewaySignature: text("gateway_signature"),
  gatewayResponse: jsonb("gateway_response"),
  amount: integer("amount").notNull(), 
  currency: varchar("currency", { length: 10 }).default("INR").notNull(),
  status: varchar("status", { length: 50 }).default("pending").notNull(), 
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const plans = pgTable("plans", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  planName: varchar("plan_name", { length: 50 }).notNull().unique(),
  monthlyPrice: integer("monthly_price").notNull().default(499),
  quarterlyPrice: integer("quarterly_price").notNull().default(1422),
  halfyearlyPrice: integer("half_yearly_price").notNull().default(2695),
  yearlyPrice: integer("yearly_price").notNull().default(5090),
  isActive: boolean("is_active").default(true),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});


/* ================= REVIEWS & LOCATIONS ================= */

export const reviewSignals = pgTable("review_signals", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id),
  locationId: text("location_id"),  
  customerName: text("customer_name"),
  actionType: text("action_type"), 
  starRating: integer("star_rating"),
  selectedChips: text("selected_chips"), 
  reviewText: text("review_text"), 
  createdAt: timestamp("created_at").defaultNow().notNull(),
  keywordUsed: text("keyword_used"),
  sourceTag: text("source_tag"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  status: text("status").default("pending"), 
  replyText: text("reply_text"),
});

export const locations = pgTable("business_locations", {
  id: uuid("id").primaryKey().defaultRandom(),
  businessId: integer("business_id").references(() => businesses.id).notNull(), 
  name: text("name").notNull(), 
  googlePlaceId: text("google_place_id"), 
  googleReviewLink: text("google_review_link"), 
  createdAt: timestamp("created_at").defaultNow(),
});

export const shieldedFeedback = pgTable("private_feedback", {
  id: uuid("id").primaryKey().defaultRandom(),
  locationId: uuid("location_id").references(() => locations.id).notNull(), 
  rating: integer("rating").notNull(),
  feedback: text("feedback"),
  customerPhone: text("customer_phone"),
  resolved: boolean("resolved").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Add this at the bottom of your schema.js
export const customers = pgTable("customers", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id).notNull(),
  name: text("name").notNull(),
  whatsappNumber: varchar("whatsapp_number", { length: 20 }).notNull(),
  source: varchar("source", { length: 50 }).default("Digital Card"), // "Digital Card", "QR Scan", "Manual"
  tags: jsonb("tags").default([]),
  lastActive: timestamp("last_active").defaultNow(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});


/* ================= DASHBOARD OPERATIONS ================= */

export const supportTickets = pgTable("support_tickets", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  userId: text("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  businessId: integer("business_id").references(() => businesses.id, { onDelete: "cascade" }).notNull(),
  subject: varchar("subject", { length: 180 }).notNull(),
  category: varchar("category", { length: 50 }).default("General").notNull(),
  priority: varchar("priority", { length: 20 }).default("normal").notNull(),
  message: text("message").notNull(),
  assignedSupportId: text("assigned_support_id")
    .references(() => support.id, { onDelete: "set null" }), // <-- Added foreign key
  status: varchar("status", { length: 30 }).default("open").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});


export const dashboardAnnouncements = pgTable("dashboard_announcements", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  title: varchar("title", { length: 180 }).notNull(),
  message: text("message").notNull(),
  type: varchar("type", { length: 30 }).default("announcement").notNull(),
  ctaLabel: varchar("cta_label", { length: 60 }),
  ctaHref: text("cta_href"),
  startsAt: timestamp("starts_at").defaultNow().notNull(),
  endsAt: timestamp("ends_at"),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/* ================= DIGITAL CARD / MINI WEBSITE ================= */

export const automationEvents = pgTable("automation_events", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id),
  // AI_REPLY | REMINDER | DRY_SPELL | FESTIVAL | SHIELD_ALERT | DIGEST
  type: text("type").notNull(),
  title: text("title").notNull(),
  detail: text("detail"),
  status: text("status").default("done"), // done | queued | skipped
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Theme and layout customisation for the public digital card
export const digitalCardSettings = pgTable("digital_card_settings", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id, { onDelete: "cascade" }).notNull().unique(),
  theme: varchar("theme", { length: 30 }).default("modern").notNull(),
  primaryColor:    varchar("primary_color",    { length: 10 }).default("#3956BC"),
  secondaryColor:  varchar("secondary_color",  { length: 10 }).default("#0f172a"),
  accentColor:     varchar("accent_color",     { length: 10 }).default("#f59e0b"),
  textColor:       varchar("text_color",       { length: 10 }).default("#0f172a"),
  bgColor:         varchar("bg_color",         { length: 10 }).default("#ffffff"),
  headingFont:     varchar("heading_font",     { length: 50 }).default("Poppins"),
  showReviews:     boolean("show_reviews").default(true),
  showProducts:    boolean("show_products").default(true),
  showServices:    boolean("show_services").default(true),
  showGallery:     boolean("show_gallery").default(true),
  showTeam:        boolean("show_team").default(true),
  showOffers:      boolean("show_offers").default(true),
  showFaqs:        boolean("show_faqs").default(true),
  showContact:     boolean("show_contact").default(true),
  showHours:       boolean("show_hours").default(true),
  showMap:         boolean("show_map").default(true),
  heroHeadline:    text("hero_headline"),
  heroSubline:     text("hero_subline"),
  heroBgUrl:       text("hero_bg_url"),
  ctaLabel:        varchar("cta_label", { length: 80 }).default("Get in Touch"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Products the business sells (mini-ecommerce; order goes to WhatsApp)
export const digitalCardProducts = pgTable("digital_card_products", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id, { onDelete: "cascade" }).notNull(),
  name:        text("name").notNull(),
  description: text("description"),
  price:       integer("price").notNull().default(0),
  currency:    varchar("currency", { length: 5 }).default("INR"),
  imageUrl:    text("image_url"),
  category:    varchar("category", { length: 100 }),
  badge:       varchar("badge", { length: 40 }),
  inStock:     boolean("in_stock").default(true).notNull(),
  sortOrder:   integer("sort_order").default(0),
  isActive:    boolean("is_active").default(true).notNull(),
  createdAt:   timestamp("created_at").defaultNow().notNull(),
});

// Services the business offers (inquiry → WhatsApp)
export const digitalCardServices = pgTable("digital_card_services", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id, { onDelete: "cascade" }).notNull(),
  name:        text("name").notNull(),
  description: text("description"),
  price:       integer("price"),
  priceLabel:  varchar("price_label", { length: 60 }).default("Starting from"),
  duration:    varchar("duration",    { length: 60 }),
  imageUrl:    text("image_url"),
  badge:       varchar("badge", { length: 40 }),
  sortOrder:   integer("sort_order").default(0),
  isActive:    boolean("is_active").default(true).notNull(),
  createdAt:   timestamp("created_at").defaultNow().notNull(),
});

// Enquiries / orders placed via the digital card
export const cardEnquiries = pgTable("card_enquiries", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id).notNull(),
  itemType: varchar("item_type", { length: 20 }).default("product").notNull(), // product | service
  itemName: varchar("item_name", { length: 255 }).notNull(),
  customerName: varchar("customer_name", { length: 255 }).notNull(),
  customerPhone: varchar("customer_phone", { length: 20 }).notNull(),
  message: text("message"),
  type: varchar("type", { length: 20 }).default("enquiry").notNull(), // enquiry | order
  status: varchar("status", { length: 30 }).default("new").notNull(), // new | seen | replied
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/* ---- RICH CONTENT: Gallery, Team, Offers, FAQs ---- */
export const digitalGallery = pgTable("digital_gallery", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id, { onDelete: "cascade" }).notNull(),
  imageUrl: text("image_url").notNull(),
  title: varchar("title", { length: 120 }),
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const digitalTeam = pgTable("digital_team", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id, { onDelete: "cascade" }).notNull(),
  name: varchar("name", { length: 120 }).notNull(),
  role: varchar("role", { length: 120 }),
  bio: text("bio"),
  photoUrl: text("photo_url"),
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const digitalOffers = pgTable("digital_offers", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id, { onDelete: "cascade" }).notNull(),
  title: varchar("title", { length: 160 }).notNull(),
  description: text("description"),
  code: varchar("code", { length: 40 }),
  discount: varchar("discount", { length: 40 }),
  badge: varchar("badge", { length: 40 }),
  validUntil: varchar("valid_until", { length: 60 }),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const digitalFaqs = pgTable("digital_faqs", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id, { onDelete: "cascade" }).notNull(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});


// New support table

export const support = pgTable("support", {
  id: text("id").notNull().primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  mobileNo: text("mobile_no").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: varchar("role", { length: 50 }).default("support").notNull(),
  designation: text("designation").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  image: text("image"), // added the profile picture
});


export const helpArticles = pgTable("help_articles", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  title: varchar("title", { length: 255 }).notNull(),
  category: varchar("category", { length: 100 }).default("general"),
  type: varchar("type", { length: 50 }).default("article"),
  content: text("content"),
  mediaUrl: text("media_url"),
  order: integer("order").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});



export const feedbackSubmissions = pgTable("feedback_submissions", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id, { onDelete: "cascade" }),
  rating: integer("rating").default(5),
  feedback: text("feedback"),
  createdAt: timestamp("created_at").defaultNow(),
});


//Marketers table Added by Aditya to configure the marketers and their profit sharing percentage
export const marketers = pgTable('marketers', {
  id: text('id').primaryKey(),
  userId: text('user_id').references(() => users.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  profilePicture: text('profile_picture'),
  image: text('image'),
  onboarded: boolean('onboarded').default(false).notNull(),
  passwordHash: text('password_hash').notNull(),
  role: text("role").notNull(), // 'mdirector', 'm_manager', 'm_executive'
  parentId: text("parent_id"), // <--- ADDED: Single source of truth for hierarchy
  profitSharingPercentage: real('profit_sharing_percentage').default(0).notNull(),
  mmid: text('mmid'),
  meid: text('meid'),
  upiId: text('upi_id'), // Added UPI ID column
  phone: text('phone'), // Added phone column
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
