import {
  pgTable,
  integer,
  varchar,
  text,
  timestamp,
  uuid,
  unique,
  uniqueIndex,
  primaryKey,
  boolean,
  jsonb,
  date,
  real,
  serial,
  decimal,
  numeric,
} from "drizzle-orm/pg-core";

export const users = pgTable("user", {
  id: text("id").notNull().primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name"),
  email: text("email").notNull().unique(),
  emailVerified: timestamp("emailVerified", { mode: "date" }),
  image: text("image"),
  onboarded: boolean("onboarded").default(false),
  passwordHash: text("password_hash"),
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


export const businesses = pgTable("businesses", {
  id: integer("id")
    .primaryKey()
    .generatedByDefaultAsIdentity(),

  userId: text("user_id")
    .notNull()
    .references(() => users.id, {
      onDelete: "cascade",
    }),

  slug: varchar("slug", {
    length: 255,
  }).unique(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),

  marketingCode: varchar("marketing_code", {
    length: 255,
  }),

  marketingId: text("marketing_id")
    .references(() => marketers.id, {
      onDelete: "set null",
    }),

  couponId: integer("coupon_id")
    .references(() => coupons.id, {
      onDelete: "set null",
    }),

  couponCode: varchar("coupon_code", {
    length: 100,
  }),

  originalAmount: numeric("original_amount", {
    precision: 10,
    scale: 2,
  }),

  discountAmount: numeric("discount_amount", {
    precision: 10,
    scale: 2,
  })
    .notNull()
    .default("0"),

  finalAmount: numeric("final_amount", {
    precision: 10,
    scale: 2,
  }),

  brandColor: varchar("brand_color", {
    length: 10,
  }).default("#3182ce"),

  businessName: varchar("business_name", {
    length: 255,
  }),

  ownerName: varchar("owner_name", {
    length: 255,
  }),

  categoryId: integer("category_id")
    .references(() => categories.id, {
      onDelete: "set null",
    }),

  subcategoryIds: integer(
    "subcategory_ids"
  ).array(),

  businessType: varchar("business_type", {
    length: 30,
  }).default("Service Based"),

  description: text("description"),

  logoUrl: text("logo_url"),

  businessPhone: varchar("business_phone", {
    length: 20,
  }),

  emailAddress: varchar("email_address", {
    length: 255,
  }),

  instagramUrl: text("instagram_url"),

  facebookUrl: text("facebook_url"),

  websiteUrl: text("website_url"),

  shippingAddress: text(
    "shipping_address"
  ).notNull(),

  city: varchar("city", {
    length: 100,
  }),

  state: varchar("state", {
    length: 100,
  }),

  shippingPincode: varchar(
    "shipping_pincode",
    {
      length: 10,
    }
  ),

  googleMapsUrl: text("google_maps_url"),

  googleReviewUrl: text(
    "google_review_url"
  ),

  autoKeywords: text("auto_keywords"),

  aiKeywordSuggestions: text(
    "ai_keyword_suggestions"
  ),

  openTime: varchar("open_time", {
    length: 10,
  }).default("10:00"),

  closeTime: varchar("close_time", {
    length: 10,
  }).default("21:00"),

  isOnboarded: boolean("is_onboarded")
    .default(false)
    .notNull(),

  shippingStatus: text(
    "shipping_status"
  ).default("in-production"),

  isVerified: boolean(
    "is_verified"
  ).default(false),

  googlePlaceId: text(
    "google_place_id"
  ),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  paymentStatus: text(
    "payment_status"
  ).default("pending"),
});

export const categories = pgTable("categories", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  name: varchar("name", { length: 150 }).notNull().unique(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const subcategories = pgTable("subcategories", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  categoryId: integer("category_id").notNull().references(() => categories.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 150 }).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/* ================= REVIEWS & LOCATIONS ================= */

export const reviewSignals = pgTable("review_signals", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id),
  locationId: text("location_id"),
  googleReviewId: text("google_review_id").unique(),
  customerName: text("customer_name"),
  actionType: text("action_type"),
  starRating: integer("star_rating"),
  selectedChips: text("selected_chips"),
  reviewText: text("review_text"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  keywordUsed: text("keyword_used"),
  sourceTag: text("source_tag"),
  status: text("status").default("pending"),
  replyText: text("reply_text"),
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
  id: integer("id")
    .primaryKey()
    .generatedByDefaultAsIdentity(),

  planName: varchar("plan_name", {
    length: 50,
  })
    .notNull()
    .unique(),

  halfyearlyPrice: integer("half_yearly_price")
    .notNull()
    .default(2994),

  yearlyPrice: integer("yearly_price")
    .notNull()
    .default(5988),

  biennialPrice: integer("biennial_price")
    .notNull()
    .default(11976),

  triennialPrice: integer("triennial_price")
    .notNull()
    .default(17964),

  isActive: boolean("is_active")
    .default(true),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),
});


export const shieldedFeedback = pgTable("private_feedback", {
  id: uuid("id").primaryKey().defaultRandom(),
  businessId: integer("business_id")
    .notNull()
    .references(() => businesses.id, {
      onDelete: "cascade",
    }),
  rating: integer("rating").notNull(),
  feedback: text("feedback"),
  customerPhone: text("customer_phone"),
  resolved: boolean("resolved").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});


export const customers = pgTable("customers", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id).notNull(),
  name: text("name").notNull(),
  whatsappNumber: varchar("whatsapp_number", { length: 20 }).notNull(),
  email: varchar("email", { length: 255 }),
  message: text("message"),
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
    .references(() => support.id, { onDelete: "set null" }),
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
  type: text("type").notNull(),
  title: text("title").notNull(),
  detail: text("detail"),
  status: text("status").default("done"), // done | queued | skipped
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const digitalCardSettings = pgTable("digital_card_settings", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id, { onDelete: "cascade" }).notNull().unique(),
  theme: varchar("theme", { length: 30 }).default("modern").notNull(),
  primaryColor: varchar("primary_color", { length: 10 }).default("#3956BC"),
  secondaryColor: varchar("secondary_color", { length: 10 }).default("#0f172a"),
  accentColor: varchar("accent_color", { length: 10 }).default("#f59e0b"),
  textColor: varchar("text_color", { length: 10 }).default("#0f172a"),
  bgColor: varchar("bg_color", { length: 10 }).default("#ffffff"),
  headingFont: varchar("heading_font", { length: 50 }).default("Poppins"),
  showReviews: boolean("show_reviews").default(true),
  showProducts: boolean("show_products").default(true),
  showServices: boolean("show_services").default(true),
  showGallery: boolean("show_gallery").default(true),
  showTeam: boolean("show_team").default(true),
  showOffers: boolean("show_offers").default(true),
  showFaqs: boolean("show_faqs").default(true),
  showContact: boolean("show_contact").default(true),
  showHours: boolean("show_hours").default(true),
  showMap: boolean("show_map").default(true),
  heroHeadline: text("hero_headline"),
  heroSubline: text("hero_subline"),
  heroBgUrl: text("hero_bg_url"),
  ctaLabel: varchar("cta_label", { length: 80 }).default("Get in Touch"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const digitalCardProducts = pgTable("digital_card_products", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id, { onDelete: "cascade" }).notNull(),
  name: text("name").notNull(),
  description: text("description"),
  price: integer("price").notNull().default(0),
  currency: varchar("currency", { length: 5 }).default("INR"),
  imageUrl: text("image_url"),
  category: varchar("category", { length: 100 }),
  badge: varchar("badge", { length: 40 }),
  inStock: boolean("in_stock").default(true).notNull(),
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const digitalCardServices = pgTable("digital_card_services", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").references(() => businesses.id, { onDelete: "cascade" }).notNull(),
  name: text("name").notNull(),
  description: text("description"),
  price: integer("price"),
  priceLabel: varchar("price_label", { length: 60 }).default("Starting from"),
  duration: varchar("duration", { length: 60 }),
  imageUrl: text("image_url"),
  badge: varchar("badge", { length: 40 }),
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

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


export const ecommerceStores = pgTable("ecommerce_stores", {
  id: integer("id")
    .primaryKey()
    .generatedByDefaultAsIdentity(),

  businessId: integer("business_id")
    .references(() => businesses.id, {
      onDelete: "cascade",
    })
    .notNull()
    .unique(),

  storeName: varchar("store_name", {
    length: 200,
  }).notNull(),

  storeSlug: varchar("store_slug", {
    length: 160,
  }).notNull().unique(),

  storeType: varchar("store_type", {
    length: 30,
  })
    .default("product")
    .notNull(),
  // product | service | both

  logoUrl: text("logo_url"),

  primaryColor: varchar("primary_color", {
    length: 10,
  }).default("#3956BC"),

  accentColor: varchar("accent_color", {
    length: 10,
  }).default("#f59e0b"),

  heroHeadline: text("hero_headline"),

  heroSubline: text("hero_subline"),

  heroImageUrl: text("hero_image_url"),

  showProducts: boolean("show_products")
    .default(true)
    .notNull(),

  showServices: boolean("show_services")
    .default(true)
    .notNull(),

  showReviews: boolean("show_reviews")
    .default(true)
    .notNull(),

  showContact: boolean("show_contact")
    .default(true)
    .notNull(),

  whatsappEnabled: boolean("whatsapp_enabled")
    .default(true)
    .notNull(),

  isPublished: boolean("is_published")
    .default(false)
    .notNull(),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),
});

export const ecommerceOrders = pgTable(
  "ecommerce_orders",
  {
    id: integer("id")
      .primaryKey()
      .generatedByDefaultAsIdentity(),

    businessId: integer("business_id")
      .references(() => businesses.id, {
        onDelete: "cascade",
      })
      .notNull(),

    orderNumber: varchar(
      "order_number",
      {
        length: 50,
      }
    )
      .notNull()
      .unique(),

    customerName: varchar(
      "customer_name",
      {
        length: 255,
      }).notNull(),

    customerPhone: varchar(
      "customer_phone",
      {
        length: 30,
      }).notNull(),

    customerAddress: text(
      "customer_address"
    ),

    customerEmail: varchar(
      "customer_email",
      {
        length: 255,
      }
    ),

    notes: text("notes"),

    paymentMethod: varchar(
      "payment_method",
      {
        length: 30,
      }).default("cod"),

    paymentStatus: varchar(
      "payment_status",
      {
        length: 30,
      }
    )
      .default("pending")
      .notNull(),

    fulfillmentType: varchar(
      "fulfillment_type",
      {
        length: 30,
      }
    )
      .default("delivery")
      .notNull(),

    status: varchar(
      "status",
      {
        length: 30,
      }
    )
      .default("pending")
      .notNull(),

    subtotal: integer("subtotal")
      .default(0)
      .notNull(),

    shipping: integer("shipping")
      .default(0)
      .notNull(),

    total: integer("total")
      .default(0)
      .notNull(),

    createdAt: timestamp(
      "created_at"
    )
      .defaultNow()
      .notNull(),

    updatedAt: timestamp(
      "updated_at"
    )
      .defaultNow()
      .notNull(),
  }
);

export const ecommerceOrderItems = pgTable(
  "ecommerce_order_items",
  {
    id: integer("id")
      .primaryKey()
      .generatedByDefaultAsIdentity(),

    orderId: integer(
      "order_id"
    )
      .references(
        () => ecommerceOrders.id,
        {
          onDelete: "cascade",
        }
      )
      .notNull(),

    itemType: varchar(
      "item_type",
      {
        length: 30,
      }
    ).default("product"),

    productId: integer(
      "product_id"
    ),

    serviceId: integer(
      "service_id"
    ),

    productName: varchar(
      "product_name",
      {
        length: 255,
      }).notNull(),

    imageUrl: text("image_url"),

    quantity: integer(
      "quantity"
    )
      .notNull(),

    price: integer(
      "price"
    )
      .notNull(),

    total: integer(
      "total"
    )
      .notNull(),
  }
);

export const ecommerceCarts = pgTable(
  "ecommerce_carts",
  {
    id: integer("id")
      .primaryKey()
      .generatedByDefaultAsIdentity(),

    businessId: integer("business_id")
      .references(() => businesses.id, {
        onDelete: "cascade",
      })
      .notNull(),

    cartToken: varchar(
      "cart_token",
      {
        length: 255,
      }
    ).notNull(),

    customerName: varchar(
      "customer_name",
      {
        length: 255,
      }
    ),

    customerPhone: varchar(
      "customer_phone",
      {
        length: 30,
      }
    ),

    customerAddress: text(
      "customer_address"
    ),

    items: jsonb("items")
      .default([])
      .notNull(),

    status: varchar(
      "status",
      {
        length: 30,
      }
    )
      .default("active")
      .notNull(),

    createdAt: timestamp(
      "created_at"
    )
      .defaultNow()
      .notNull(),

    updatedAt: timestamp(
      "updated_at"
    )
      .defaultNow()
      .notNull(),
  }
);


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



// export const marketers = pgTable("marketers", {
//    id: text("id").primaryKey(),

//   userId: text("user_id")
//     .references(() => users.id),

//   name: text("name").notNull(),

//   email: text("email").unique().notNull(),

//   marketingCode: varchar("marketing_code", {
//     length: 255,
//   }).unique(),

//   profilePicture: text("profile_picture"),
//   image: text("image"),

//   onboarded: boolean("onboarded").default(false).notNull(),

//   passwordHash: text("password_hash").notNull(),

//   role: text("role").notNull(),

//   parentId: text("parent_id"),

//   profitSharingPercentage: real("profit_sharing_percentage")
//     .default(0)
//     .notNull(),

//   maxDiscountPercentage: real("max_discount_percentage")
//     .default(0)
//     .notNull(),

//   mmid: text("mmid"),
//   meid: text("meid"),

//   upiId: text("upi_id"),
//   phone: text("phone"),

//   createdAt: timestamp("created_at").defaultNow().notNull(),
//   updatedAt: timestamp("updated_at").defaultNow().notNull(),
// });

export const marketers = pgTable("marketers", {
  id: text("id").primaryKey(),

  userId: text("user_id")
    .references(() => users.id, {
      onDelete: "set null",
    }),

  name: text("name").notNull(),

  email: text("email").unique().notNull(),

  marketingCode: varchar("marketing_code", {
    length: 255,
  }).unique(),

  profilePicture: text("profile_picture"),

  image: text("image"),

  onboarded: boolean("onboarded")
    .default(false)
    .notNull(),

  passwordHash: text("password_hash").notNull(),

  role: text("role").notNull(),

  parentId: text("parent_id")
    .references(() => marketers.id, {
      onDelete: "set null",
    }),

  profitSharingPercentage: real(
    "profit_sharing_percentage"
  )
    .default(0)
    .notNull(),

  maxDiscountPercentage: real(
    "max_discount_percentage"
  )
    .default(0)
    .notNull(),

  mmid: text("mmid"),

  meid: text("meid"),

  upiId: text("upi_id"),

  phone: text("phone"),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),
});

export const coupons = pgTable("coupons", {
  id: serial("id").primaryKey(),

  code: varchar("code", {
    length: 100,
  })
    .notNull()
    .unique(),

  // Exact marketer who created the coupon
  marketingId: text("marketing_id")
    .references(() => marketers.id, {
      onDelete: "cascade",
    })
    .notNull(),

  // Snapshot of the marketer's referral code
  marketingCode: varchar("marketing_code", {
    length: 255,
  }),

  // percentage | fixed
  discountType: varchar("discount_type", {
    length: 20,
  })
    .notNull()
    .default("percentage"),

  // Example: 10 means 10%
  // or 500 means ₹500 for fixed discount
  discountValue: numeric("discount_value", {
    precision: 10,
    scale: 2,
  }).notNull(),

  // Optional maximum discount for percentage coupons
  maxDiscountAmount: numeric("max_discount_amount", {
    precision: 10,
    scale: 2,
  }),

  // Maximum number of times coupon can be used
  usageLimit: integer("usage_limit"),

  // Current number of successful uses
  usedCount: integer("used_count")
    .notNull()
    .default(0),

  validFrom: timestamp("valid_from"),

  validUntil: timestamp("valid_until"),

  status: varchar("status", {
    length: 20,
  })
    .notNull()
    .default("active"),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),
});

export const commissions = pgTable("commissions", {
  id: text("id").primaryKey(),

  marketerId: text("marketer_id")
    .notNull()
    .references(() => marketers.id, {
      onDelete: "cascade",
    }),

  businessId: integer("business_id")
    .notNull()
    .references(() => businesses.id, {
      onDelete: "cascade",
    }),

  paymentId: text("payment_id"),

  subscriptionId: text("subscription_id"),

  originalAmount: real("original_amount").notNull(),

  discountAmount: real("discount_amount").notNull(),

  finalAmount: real("final_amount").notNull(),

  commissionPercentage: real("commission_percentage").notNull(),

  commissionAmount: real("commission_amount").notNull(),

  status: text("status").default("pending").notNull(),

  type: text("type").default("initial").notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),

  paidAt: timestamp("paid_at"),
});


/* ================= GOOGLE CONNECTIONS ================= */


export const googleBusinessConnections = pgTable("google_business_connections", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  businessId: integer("business_id").notNull().references(() => businesses.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  googleAccountId: text("google_account_id"),
  googleLocationId: text("google_location_id"),
  googleEmail: text("google_email"),
  tokenType: text("token_type").default("Bearer"),
  scope: text("scope"),
  expiresAt: timestamp("expires_at"),
  status: text("status").default("connected"),
  connected: boolean("connected").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});


// Brand Post 

export const festivals = pgTable(
  "festivals",
  {
    id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
    name: varchar("name", { length: 150 }).notNull(),
    festivalDate: date("festival_date").notNull(),
    year: integer("year").notNull(),
    country: varchar("country", { length: 50 }).default("India").notNull(),
    type: varchar("type", { length: 50 }),
    greeting: text("greeting"),
    apiSource: varchar("api_source", { length: 100 }),
    externalId: varchar("external_id", { length: 255 }),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    festivalUnique: unique("festival_year_date_unique").on(
      table.name,
      table.festivalDate,
      table.year
    ),
  })
);

export const brandPostTemplates = pgTable("brand_post_templates", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),

  name: varchar("name", { length: 150 }).notNull(),

  templateType: varchar("template_type", { length: 50 }).notNull(),

  festivalId: integer("festival_id").references(() => festivals.id, {
    onDelete: "set null",
  }),

  r2ObjectKey: text("r2_object_key").notNull(),

  layout: jsonb("layout").notNull(),

  width: integer("width").default(1080).notNull(),

  height: integer("height").default(1350).notNull(),

  isActive: boolean("is_active").default(true).notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),

  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const brandPosts = pgTable(
  "brand_posts",
  {
    id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
    businessId: integer("business_id")
      .notNull()
      .references(() => businesses.id, {
        onDelete: "cascade",
      }),
    postDate: date("post_date").notNull(),
    postNumber: integer("post_number").notNull().default(1),
    postType: varchar("post_type", { length: 50 }).notNull(),
    templateId: integer("template_id"),
    festivalId: integer("festival_id").references(() => festivals.id, {
      onDelete: "set null",
    }),
    headline: varchar("headline", { length: 255 }),
    subtitle: text("subtitle"),
    caption: text("caption"),
    hashtags: jsonb("hashtags"),
    primaryKeyword: varchar("primary_keyword", { length: 255 }),
    secondaryKeywords: jsonb("secondary_keywords"),
    cta: varchar("cta", { length: 150 }),
    backgroundR2Key: text("background_r2_key"),
    footerStyle: varchar("footer_style", { length: 50 }),
    designConfig: jsonb("design_config"),
    r2ObjectKey: text("r2_object_key"),
    status: varchar("status", { length: 30 }).default("generated").notNull(),
    errorMessage: text("error_message"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    businessDateNumberUnique: unique(
      "brand_posts_business_date_number_unique"
    ).on(table.businessId, table.postDate, table.postNumber),
  })
);

// New Table brandsyncAds created by Aditya Salokhe to accept ads from admin dashboard and display in on dashboard
export const brandsyncAds = pgTable("brandsync_ads", {
  id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  imageUrl: text("image_url"),
  imageR2Key: text("image_r2_key"),
  href: text("href"),
  status: varchar("status", { length: 30 }).default("active").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

//Menu card creator table 
export const menus = pgTable("menus", {
  id: serial("id").primaryKey(),
  businessId: integer("business_id").notNull().references(() => businesses.id, { onDelete: "cascade" }),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  menuId: integer("menu_id").notNull(),
  submenuId: integer("submenu_id").notNull(),
  menuName: varchar("menu_name", { length: 255 }).notNull(),
  submenuName: varchar("submenu_name", { length: 255 }).notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  description: text("description"),
  theme: varchar("theme", { length: 50 }).default("classic-minimal"),
  isAvailable: boolean("is_available").default(true).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/* ================= WEBSITE BUILDER / WEBSITE CARD TABLES ================= */

export const websiteCards = pgTable(
  "website_cards",
  {
    id: integer("id")
      .primaryKey()
      .generatedByDefaultAsIdentity(),

    businessId: integer("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),

    theme: varchar("theme", { length: 50 })
      .notNull()
      .default("modern"),

    showLogo: boolean("show_logo").default(true).notNull(),

    headerData: jsonb("header_data").default({}),

    heroData: jsonb("hero_data").default({}),

    aboutData: jsonb("about_data").default({}),

    instagramData: jsonb("instagram_data").default({}),

    photosData: jsonb("photos_data").default([]),

    videosData: jsonb("videos_data").default([]),

    reviewsData: jsonb("reviews_data").default({}),

    footerData: jsonb("footer_data").default({}),

    status: varchar("status", { length: 20 })
      .notNull()
      .default("draft"),

    createdAt: timestamp("created_at")
      .defaultNow()
      .notNull(),

    updatedAt: timestamp("updated_at")
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    uniqueBusinessWebsite: uniqueIndex(
      "website_cards_business_id_unique"
    ).on(table.businessId),
  })
);

export const websiteItems = pgTable("website_items", {
  id: integer("id")
    .primaryKey()
    .generatedByDefaultAsIdentity(),

  websiteCardId: integer("website_card_id")
    .notNull()
    .references(() => websiteCards.id, {
      onDelete: "cascade",
    }),

  businessId: integer("business_id")
    .notNull()
    .references(() => businesses.id, {
      onDelete: "cascade",
    }),

  type: varchar("type", { length: 20 })
    .notNull(),

  title: varchar("title", { length: 255 })
    .notNull(),

  description: text("description"),

  imageUrl: text("image_url"),

  price: varchar("price", { length: 100 }),

  sortOrder: integer("sort_order")
    .notNull()
    .default(0),

  isActive: boolean("is_active")
    .notNull()
    .default(true),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),
});




// digital Menu

export const digitalMenuTables = pgTable(
  "digital_menu_tables",
  {
    id: integer("id")
      .primaryKey()
      .generatedByDefaultAsIdentity(),

    businessId: integer("business_id")
      .references(() => businesses.id, {
        onDelete: "cascade",
      })
      .notNull(),

    tableNumber: integer("table_number")
      .notNull(),

    tableName: varchar("table_name", {
      length: 100,
    }),

    capacity: integer("capacity")
      .default(4)
      .notNull(),

    status: varchar("status", {
      length: 30,
    })
      .default("available")
      .notNull(),

    isActive: boolean("is_active")
      .default(true)
      .notNull(),

    createdAt: timestamp("created_at")
      .defaultNow()
      .notNull(),

    updatedAt: timestamp("updated_at")
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    businessTableUnique: unique().on(
      table.businessId,
      table.tableNumber
    ),
  })
);

export const digitalMenuOrders = pgTable(
  "digital_menu_orders",
  {
    id: integer("id")
      .primaryKey()
      .generatedByDefaultAsIdentity(),

    businessId: integer("business_id")
      .references(() => businesses.id, {
        onDelete: "cascade",
      })
      .notNull(),

    tableId: integer("table_id")
      .references(() => digitalMenuTables.id, {
        onDelete: "set null",
      }),

    tableNumber: integer("table_number"),

    orderNumber: varchar("order_number", {
      length: 50,
    })
      .notNull()
      .unique(),

    orderType: varchar("order_type", {
      length: 30,
    })
      .default("dine_in")
      .notNull(),

    customerName: varchar("customer_name", {
      length: 255,
    }),

    customerPhone: varchar("customer_phone", {
      length: 30,
    }),

    status: varchar("status", {
      length: 30,
    })
      .default("pending")
      .notNull(),

    paymentStatus: varchar("payment_status", {
      length: 30,
    })
      .default("pending")
      .notNull(),

    paymentMethod: varchar("payment_method", {
      length: 30,
    }),

    subtotal: integer("subtotal")
      .default(0)
      .notNull(),

    tax: integer("tax")
      .default(0)
      .notNull(),

    discount: integer("discount")
      .default(0)
      .notNull(),

    total: integer("total")
      .default(0)
      .notNull(),

    notes: text("notes"),

    createdAt: timestamp("created_at")
      .defaultNow()
      .notNull(),

    updatedAt: timestamp("updated_at")
      .defaultNow()
      .notNull(),
  }
);

export const digitalMenuOrderItems = pgTable(
  "digital_menu_order_items",
  {
    id: integer("id")
      .primaryKey()
      .generatedByDefaultAsIdentity(),

    orderId: integer("order_id")
      .references(() => digitalMenuOrders.id, {
        onDelete: "cascade",
      })
      .notNull(),

    menuItemId: integer("menu_item_id")
      .references(() => menus.id, {
        onDelete: "set null",
      }),

    itemName: varchar("item_name", {
      length: 255,
    }).notNull(),

    quantity: integer("quantity")
      .notNull(),

    price: integer("price")
      .notNull(),

    total: integer("total")
      .notNull(),

    notes: text("notes"),
  }
);


export const instagramAccounts = pgTable("instagram_accounts", {
  id: serial("id").primaryKey(),

  // Connect this to your existing businesses table later
  businessId: integer("business_id").notNull().unique(),

  instagramUserId: varchar("instagram_user_id", { length: 100 }).notNull(),
  username: varchar("username", { length: 255 }).notNull(),

  name: varchar("name", { length: 255 }),
  biography: text("biography"),
  profilePictureUrl: text("profile_picture_url"),

  followersCount: integer("followers_count"),
  followingCount: integer("following_count"),
  mediaCount: integer("media_count"),

  accessToken: text("access_token").notNull(),
  tokenExpiresAt: timestamp("token_expires_at"),

  lastSyncedAt: timestamp("last_synced_at"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const instagramPosts = pgTable("instagram_posts", {
  id: serial("id").primaryKey(),

  businessId: integer("business_id").notNull(),

  instagramMediaId: varchar("instagram_media_id", {
    length: 100,
  }).notNull().unique(),

  mediaType: varchar("media_type", { length: 50 }),
  mediaUrl: text("media_url"),
  thumbnailUrl: text("thumbnail_url"),

  caption: text("caption"),
  permalink: text("permalink"),

  publishedAt: timestamp("published_at"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});