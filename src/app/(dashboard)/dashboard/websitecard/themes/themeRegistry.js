/**
 * BrandSync Website Builder - Centralized Theme Registry
 * Contains comprehensive metadata, categorization, visual tokens, and helper utilities
 * for all 14 Shopify-grade production themes.
 */

export const THEME_CATEGORIES = [
  { id: "all", label: "All Themes" },
  { id: "hospitality", label: "Hospitality" },
  { id: "food", label: "Restaurant & Cafe" },
  { id: "fashion", label: "Fashion & Luxury" },
  { id: "retail", label: "Modern Retail" },
  { id: "wellness", label: "Salon & Spa" },
  { id: "realestate", label: "Real Estate" },
  { id: "construction", label: "Construction" },
  { id: "fitness", label: "Fitness & Gym" },
  { id: "education", label: "Education" },
  { id: "healthcare", label: "Healthcare" },
  { id: "corporate", label: "Professional Services" },
  { id: "creative", label: "Creative Agency" },
  { id: "portfolio", label: "Portfolio" },
  { id: "wedding", label: "Wedding & Events" },
];

export const THEMES_REGISTRY = [
  {
    id: "hospitality-luxury",
    name: "Luxury Hospitality",
    tagline: "Editorial Grandeur & Sanctuary Elegance",
    description: "Tailored for boutique hotels, luxury resorts, and high-end stays. Editorial serif headlines, champagne accents, and spacious suite presentations.",
    category: "hospitality",
    categories: ["all", "hospitality", "premium"],
    badge: "Exclusive",
    primaryColor: "#C5A880",
    accentColor: "#D4AF37",
    bgClass: "bg-[#0c0d10]",
    headerBg: "bg-[#121318]",
    palette: ["#141416", "#C5A880", "#FDFBF7", "#D4AF37"],
    fontFamily: "Editorial Serif",
    features: ["Suite & Villa Cards", "Discreet Booking CTA", "Champagne Accents", "Editorial Narrative"],
    //thumbnail image preview
    previewImage: "/theme-thumbnails/luxury-hospitality.jpeg",
  },
  {
    id: "restaurant-cafe",
    name: "Restaurant & Cafe",
    tagline: "Warm Culinary Editorial & Artisan Kitchen",
    description: "Designed for fine dining, artisanal bakeries, cafes, and bistros. Warm cream backdrops, appetizing food grids, and instant online ordering actions.",
    category: "food",
    categories: ["all", "food", "retail"],
    badge: "Appetizing",
    primaryColor: "#C2410C",
    accentColor: "#F59E0B",
    bgClass: "bg-[#FDFBF7]",
    headerBg: "bg-[#FFFDF9]",
    palette: ["#C2410C", "#1C1917", "#FDFBF7", "#F59E0B"],
    fontFamily: "Warm Editorial Sans",
    features: ["Dish & Food Cards", "Table Reservation CTA", "Menu Hierarchy", "Quick Add to Order"],
    //thumbnail image preview
    previewImage: "/theme-thumbnails/restaurant-cafe.jpeg",
  },
  {
    id: "fashion-boutique",
    name: "Fashion & Luxury Retail",
    tagline: "Runway Minimal & High-End Lookbook",
    description: "Created for fashion houses, designer apparel, footwear, and luxury boutiques. Runway photography frames, rose-wine touches, and shopping bag integration.",
    category: "fashion",
    categories: ["all", "fashion", "retail"],
    badge: "Editorial",
    primaryColor: "#881337",
    accentColor: "#E2C4B8",
    bgClass: "bg-[#FAF9F6]",
    headerBg: "bg-[#FFFFFF]",
    palette: ["#881337", "#18181B", "#FAF9F6", "#E2C4B8"],
    fontFamily: "High Fashion Serif",
    features: ["Lookbook Product Cards", "Minimalist Price Badges", "Atelier Storytelling", "Luxury Bag Action"],
    //thumbnail image preview
    previewImage: "/theme-thumbnails/fashion-luxury-retail.jpeg",
  },
  {
    id: "modern-retail",
    name: "Modern Retail & E-Commerce",
    tagline: "Commercial Storefront & High Conversion",
    description: "Built for consumer brands, lifestyle goods, electronics, and general retail. Clear product discovery, live stock badges, and seamless WhatsApp checkout.",
    category: "retail",
    categories: ["all", "retail", "business"],
    badge: "High Conversion",
    primaryColor: "#2563EB",
    accentColor: "#3B82F6",
    bgClass: "bg-[#F8FAFC]",
    headerBg: "bg-[#FFFFFF]",
    palette: ["#2563EB", "#0F172A", "#F8FAFC", "#60A5FA"],
    fontFamily: "Crisp Commerce Sans",
    features: ["Retail Grid Cards", "Clear Price & Discount", "Commercial Cart Drawer", "Product Discovery"],
    //thumbnail image preview
    previewImage: "/theme-thumbnails/modern-retail-ecommerce.jpeg",
  },
  {
    id: "salon-spa",
    name: "Salon & Spa",
    tagline: "Botanical Calm & Wellness Sanctuary",
    description: "Crafted for luxury spas, beauty salons, aesthetic clinics, and wellness retreats. Soothing sage undertones, treatment cards, and tranquil booking actions.",
    category: "wellness",
    categories: ["all", "wellness", "lifestyle"],
    badge: "Serene",
    primaryColor: "#2D5A46",
    accentColor: "#9B7255",
    bgClass: "bg-[#F6F8F6]",
    headerBg: "bg-[#FDFBF7]",
    palette: ["#2D5A46", "#F6F8F6", "#9B7255", "#E8EFE9"],
    fontFamily: "Soft Humanist Sans",
    features: ["Treatment Ritual Cards", "Duration & Pricing Badges", "Calm Whitespace", "Booking Inquiries"],
    //thumbnail image preview
    previewImage: "/theme-thumbnails/salon-spa.jpeg",
  },
  {
    id: "real-estate",
    name: "Real Estate & Estates",
    tagline: "Architectural Grandeur & Property Showcase",
    description: "Engineered for real estate builders, brokers, and luxury property developments. Large estate photography, structured spec cards, and private tour actions.",
    category: "realestate",
    categories: ["all", "realestate", "business"],
    badge: "Prestigious",
    primaryColor: "#1C2541",
    accentColor: "#C8963E",
    bgClass: "bg-[#0B132B]",
    headerBg: "bg-[#101935]",
    palette: ["#0B132B", "#1C2541", "#C8963E", "#F8FAFC"],
    fontFamily: "Architectural Sans",
    features: ["Estate & Unit Cards", "Property Spec Badges", "Tour Booking CTA", "Trust Metrics"],
    //thumbnail image preview
    previewImage: "/theme-thumbnails/real-estate.jpeg",
  },
  {
    id: "construction-architecture",
    name: "Construction & Architecture",
    tagline: "Structural Precision & Engineering Strength",
    description: "Designed for civil contractors, architects, industrial suppliers, and builders. Structural slate layout, blueprint precision, and estimate quote CTAs.",
    category: "construction",
    categories: ["all", "construction", "business"],
    badge: "Robust",
    primaryColor: "#D97706",
    accentColor: "#EA580C",
    bgClass: "bg-[#0F172A]",
    headerBg: "bg-[#1E293B]",
    palette: ["#0F172A", "#1E293B", "#D97706", "#94A3B8"],
    fontFamily: "Technical Precision Sans",
    features: ["Material & Build Cards", "Project Portfolio Grid", "Request Quote CTA", "Compliance Badges"],
    //thumbnail image preview
    previewImage: "/theme-thumbnails/construction.jpeg",
  },
  {
    id: "fitness-gym",
    name: "Fitness & Athletic Club",
    tagline: "High-Energy Athleticism & Performance Club",
    description: "Built for premium gyms, crossfit boxes, personal trainers, and fitness studios. High-impact dark theme, membership tier cards, and trial booking CTAs.",
    category: "fitness",
    categories: ["all", "fitness", "lifestyle"],
    badge: "High Energy",
    primaryColor: "#E11D48",
    accentColor: "#3B82F6",
    bgClass: "bg-[#090A0F]",
    headerBg: "bg-[#11131A]",
    palette: ["#090A0F", "#E11D48", "#3B82F6", "#FFFFFF"],
    fontFamily: "Athletic Bold Sans",
    features: ["Membership & Plan Cards", "Coaching Session Cards", "High-Contrast UI", "Trial Pass CTA"],
    //thumbnail image preview
    previewImage: "/theme-thumbnails/fitness-gym.jpeg",
  },
  {
    id: "education-institute",
    name: "Education & Institutes",
    tagline: "Collegiate Authority & Academic Excellence",
    description: "Tailored for schools, academies, coaching institutes, and training centers. Scholarly navy palette, structured course cards, and enrollment actions.",
    category: "education",
    categories: ["all", "education", "business"],
    badge: "Trustworthy",
    primaryColor: "#1E3A8A",
    accentColor: "#B45309",
    bgClass: "bg-[#F8FAFC]",
    headerBg: "bg-[#FFFFFF]",
    palette: ["#1E3A8A", "#B45309", "#0F172A", "#F8FAFC"],
    fontFamily: "Collegiate Serif + Sans",
    features: ["Course & Program Cards", "Tuition & Fee Badges", "Accreditation Badges", "Admission CTA"],
    //thumbnail image preview
    previewImage: "/theme-thumbnails/education.jpeg",
  },
  {
    id: "medical-healthcare",
    name: "Medical & Healthcare",
    tagline: "Clinical Trust & Compassionate Patient Care",
    description: "Created for clinics, doctors, diagnostic centers, and healthcare providers. Soothing clinical teal, transparent treatment cards, and appointment actions.",
    category: "healthcare",
    categories: ["all", "healthcare", "wellness"],
    badge: "Clinical Care",
    primaryColor: "#0D9488",
    accentColor: "#0284C7",
    bgClass: "bg-[#F0FDFA]",
    headerBg: "bg-[#FFFFFF]",
    palette: ["#0D9488", "#0284C7", "#0F172A", "#F0FDFA"],
    fontFamily: "Accessible Humanist Sans",
    features: ["Treatment & Checkup Cards", "Doctor Consultation Badges", "Emergency Contact Bar", "Appointment CTA"],
    //thumbnail image preview
    previewImage: "/theme-thumbnails/medical-healthcare.jpeg",
  },
  {
    id: "professional-services",
    name: "Professional Services",
    tagline: "Executive Advisory & Corporate Credibility",
    description: "Built for management consultants, legal counsel, accountants, and executive firms. Boardroom slate tones, structured practice cards, and advisory retainers.",
    category: "corporate",
    categories: ["all", "corporate", "business"],
    badge: "Corporate",
    primaryColor: "#1E3A5F",
    accentColor: "#D97706",
    bgClass: "bg-[#F8FAFC]",
    headerBg: "bg-[#FFFFFF]",
    palette: ["#1E3A5F", "#0F172A", "#D97706", "#E2E8F0"],
    fontFamily: "Executive Sans",
    features: ["Retainer & Practice Cards", "Client Confidentiality", "Consultation Booking", "Corporate Hierarchy"],
    //thumbnail image preview
    previewImage: "/theme-thumbnails/professional-services.jpeg",
  },
  {
    id: "creative-agency",
    name: "Creative Agency & Studio",
    tagline: "Avant-Garde Art Direction & Digital Innovation",
    description: "Crafted for brand design agencies, marketing studios, and creative shops. Bold tracked display titles, creative deliverable cards, and project kickoff CTAs.",
    category: "creative",
    categories: ["all", "creative", "business"],
    badge: "Art-Directed",
    primaryColor: "#7C3AED",
    accentColor: "#8B5CF6",
    bgClass: "bg-[#0D0E15]",
    headerBg: "bg-[#141522]",
    palette: ["#0D0E15", "#7C3AED", "#8B5CF6", "#FBFBFD"],
    fontFamily: "Avant-Garde Display Sans",
    features: ["Design Deliverable Cards", "Case Study Showcase", "Start Project CTA", "High-Concept Aesthetics"],
    //thumbnail image preview
    previewImage: "/theme-thumbnails/creative-agency.jpeg",
  },
  {
    id: "portfolio-creator",
    name: "Portfolio & Personal Brand",
    tagline: "Gallery Minimal & Creator Showcase",
    description: "Engineered for photographers, creators, designers, and visual artists. Museum matte framing, art print cards, and direct creative inquiry actions.",
    category: "portfolio",
    categories: ["all", "portfolio", "creative"],
    badge: "Minimalist",
    primaryColor: "#18181B",
    accentColor: "#3B82F6",
    bgClass: "bg-[#09090B]",
    headerBg: "bg-[#121215]",
    palette: ["#09090B", "#18181B", "#FFFFFF", "#71717A"],
    fontFamily: "Clean Minimalist Sans",
    features: ["Fine Art Print Cards", "Curated Photo Grid", "Commission Inquiry", "Generous Whitespace"],
    //thumbnail image preview
    previewImage: "/theme-thumbnails/portfolio.jpeg",
  },
  {
    id: "wedding-events",
    name: "Wedding & Events",
    tagline: "Timeless Romance & Bespoke Celebrations",
    description: "Designed for wedding planners, event stylists, floral artists, and banquet venues. Romantic blush ivory, elegant package cards, and date booking CTAs.",
    category: "wedding",
    categories: ["all", "wedding", "lifestyle"],
    badge: "Romantic",
    primaryColor: "#F43F5E",
    accentColor: "#B45309",
    bgClass: "bg-[#FFFDFB]",
    headerBg: "bg-[#FFFFFF]",
    palette: ["#F43F5E", "#B45309", "#FFFDFB", "#FFE4E6"],
    fontFamily: "Romantic Editorial Serif",
    features: ["Wedding Package Cards", "Styling & Floral Cards", "Reserve Date CTA", "Delicate Gold Borders"],
    //thumbnail image preview
    previewImage: "/theme-thumbnails/wedding-events.jpeg",
  },
];

export function getThemesByCategory(category = "all") {
  if (!category || category === "all") return THEMES_REGISTRY;
  return THEMES_REGISTRY.filter((t) => t.categories.includes(category));
}

// 14 Canonical New Theme IDs
export const NEW_THEMES = [
  "hospitality-luxury",
  "restaurant-cafe",
  "fashion-boutique",
  "modern-retail",
  "salon-spa",
  "real-estate",
  "construction-architecture",
  "fitness-gym",
  "education-institute",
  "medical-healthcare",
  "professional-services",
  "creative-agency",
  "portfolio-creator",
  "wedding-events",
];

// 13 Legacy Production Theme IDs
export const LEGACY_THEMES = [
  "modern",
  "minimal",
  "bold",
  "luxury",
  "fashion",
  "aurora",
  "editorial",
  "nova",
  "heritage",
  "zen",
  "craft",
  "urban",
  "prestige",
];

// Additional Numeric & Legacy Alias IDs for robust backward compatibility
export const ALIAS_THEMES = [
  "theme1",
  "theme2",
  "theme3",
  "theme4",
  "theme5",
  "theme6",
  "theme7",
  "theme8",
  "theme9",
  "theme10",
  "theme11",
  "theme12",
  "theme13",
  "theme14",
  "theme15",
  "theme16",
  "theme17",
  "theme18",
  "classic",
  "classic-minimal",
  "dark-luxury",
  "elegant",
  "premium",
  "restaurant",
  "cafe",
  "botanical-teal",
  "bakery",
  "lookies",
  "retro-pop-bakery",
  "horangi",
  "korean",
  "korean-doodle-cafe",
  "brewhaus",
  "cobalt",
  "midnight-cobalt",
  "little-joy",
  "artisan",
  "artisan-coastal",
  "calmo",
  "bistro",
  "bistro-ultramarine",
  "lavender-elegance",
  "obsidian-gold",
  "lookies-pop",
  "horangi-doodle",
  "brewhaus-cobalt",
  "little-joy-artisan",
  "calmo-bistro",
];

// Unified Allowed Themes list for API and client validation
export const ALLOWED_THEMES = [
  ...NEW_THEMES,
  ...LEGACY_THEMES,
  ...ALIAS_THEMES,
];

/**
 * Robust Theme Render Mapping
 * Maps any legacy ID, alias ID, or new ID to its canonical active theme implementation
 */
export const THEME_RENDER_MAP = {
  // New canonical IDs map to themselves
  "hospitality-luxury": "hospitality-luxury",
  "restaurant-cafe": "restaurant-cafe",
  "fashion-boutique": "fashion-boutique",
  "modern-retail": "modern-retail",
  "salon-spa": "salon-spa",
  "real-estate": "real-estate",
  "construction-architecture": "construction-architecture",
  "fitness-gym": "fitness-gym",
  "education-institute": "education-institute",
  "medical-healthcare": "medical-healthcare",
  "professional-services": "professional-services",
  "creative-agency": "creative-agency",
  "portfolio-creator": "portfolio-creator",
  "wedding-events": "wedding-events",

  // Legacy Theme Mappings
  modern: "modern-retail",
  minimal: "portfolio-creator",
  bold: "fitness-gym",
  luxury: "hospitality-luxury",
  fashion: "fashion-boutique",
  aurora: "creative-agency",
  editorial: "wedding-events",
  nova: "construction-architecture",
  heritage: "education-institute",
  zen: "salon-spa",
  craft: "restaurant-cafe",
  urban: "modern-retail",
  prestige: "real-estate",

  // 14 Theme Number Mappings (1 to 14)
  theme1: "hospitality-luxury",
  theme2: "restaurant-cafe",
  theme3: "fashion-boutique",
  theme4: "modern-retail",
  theme5: "salon-spa",
  theme6: "real-estate",
  theme7: "construction-architecture",
  theme8: "fitness-gym",
  theme9: "education-institute",
  theme10: "medical-healthcare",
  theme11: "professional-services",
  theme12: "creative-agency",
  theme13: "portfolio-creator",
  theme14: "wedding-events",
  theme15: "modern-retail",
  theme16: "creative-agency",
  theme17: "wedding-events",
  theme18: "construction-architecture",

  // Semantic & Brand Aliases
  "lavender-elegance": "creative-agency",
  "obsidian-gold": "hospitality-luxury",
  "lookies-pop": "fitness-gym",
  "horangi-doodle": "restaurant-cafe",
  "brewhaus-cobalt": "modern-retail",
  "little-joy-artisan": "restaurant-cafe",
  "calmo-bistro": "salon-spa",
  classic: "portfolio-creator",
  "classic-minimal": "portfolio-creator",
  "dark-luxury": "hospitality-luxury",
  elegant: "wedding-events",
  premium: "hospitality-luxury",
  restaurant: "restaurant-cafe",
  cafe: "restaurant-cafe",
  "botanical-teal": "salon-spa",
  bakery: "restaurant-cafe",
  lookies: "fitness-gym",
  "retro-pop-bakery": "restaurant-cafe",
  horangi: "restaurant-cafe",
  korean: "restaurant-cafe",
  "korean-doodle-cafe": "restaurant-cafe",
  brewhaus: "restaurant-cafe",
  cobalt: "modern-retail",
  "midnight-cobalt": "modern-retail",
  "little-joy": "restaurant-cafe",
  artisan: "restaurant-cafe",
  "artisan-coastal": "restaurant-cafe",
  calmo: "salon-spa",
  bistro: "restaurant-cafe",
  "bistro-ultramarine": "modern-retail",
};

/**
 * Normalizes any incoming theme ID:
 * - If clean canonical new theme, returns as-is
 * - If a mapped legacy or alias ID, returns its resolved canonical new theme
 * - Fallback to "hospitality-luxury"
 */
export function normalizeTheme(id) {
  if (!id) return "hospitality-luxury";
  const raw = typeof id === "object" && id !== null ? (id.id || "") : id;
  const clean = String(raw).toLowerCase().trim();
  if (!clean) return "hospitality-luxury";

  if (NEW_THEMES.includes(clean)) {
    return clean;
  }
  if (THEME_RENDER_MAP[clean]) {
    return THEME_RENDER_MAP[clean];
  }

  // Handle "theme-N" or "theme_N" -> "themeN"
  const themeMatch = clean.match(/^theme[\s_-]*(\d+)$/);
  if (themeMatch) {
    const candidate = `theme${themeMatch[1]}`;
    if (THEME_RENDER_MAP[candidate]) {
      return THEME_RENDER_MAP[candidate];
    }
  }

  // Handle pure digits: "1" -> "theme1"
  if (/^\d+$/.test(clean)) {
    const candidate = `theme${Number(clean)}`;
    if (THEME_RENDER_MAP[candidate]) {
      return THEME_RENDER_MAP[candidate];
    }
  }

  return "hospitality-luxury";
}

export const getNormalizedThemeId = normalizeTheme;

/**
 * Validates whether an incoming theme ID is allowed:
 * Returns true if in NEW_THEMES, LEGACY_THEMES, or recognized ALIAS_THEMES
 */
export function isValidTheme(id) {
  if (!id) return false;
  const raw = typeof id === "object" && id !== null ? (id.id || "") : id;
  const clean = String(raw).toLowerCase().trim();
  if (!clean) return false;

  if (ALLOWED_THEMES.includes(clean)) return true;

  const themeMatch = clean.match(/^theme[\s_-]*(\d+)$/);
  if (themeMatch) {
    const candidate = `theme${themeMatch[1]}`;
    if (ALLOWED_THEMES.includes(candidate)) return true;
  }

  if (/^\d+$/.test(clean)) {
    const candidate = `theme${Number(clean)}`;
    if (ALLOWED_THEMES.includes(candidate)) return true;
  }

  return false;
}

export function getThemeById(id) {
  if (!id) return THEMES_REGISTRY[0];
  const raw = typeof id === "object" && id !== null ? (id.id || "") : id;
  const clean = String(raw).toLowerCase().trim();
  const direct = THEMES_REGISTRY.find((t) => t.id === clean);
  if (direct) return direct;
  const mapped = THEME_RENDER_MAP[clean];
  if (mapped) {
    const matched = THEMES_REGISTRY.find((t) => t.id === mapped);
    if (matched) return matched;
  }
  return THEMES_REGISTRY[0];
}
