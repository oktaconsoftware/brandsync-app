/**
 * Rule-Based Dynamic Hero Content System
 * Predefined, rule-based content templates based on businessType and category.
 * NO AI / LLM / External API calls.
 */

// Helper to replace placeholders like {businessName} and {location}
function formatString(template, vars = {}) {
  if (!template) return "";
  let result = String(template);
  const name = vars.businessName || "our business";
  const loc = vars.location ? ` in ${vars.location}` : "";

  result = result.replace(/\{businessName\}/g, name);
  result = result.replace(/\{location\}/g, loc);
  return result.trim();
}

// Category keyword matching logic
export function matchCategoryKey(rawCategory) {
  if (!rawCategory) return "general_business";
  const cat = String(rawCategory).toLowerCase().trim();

  if (cat.includes("construction") || cat.includes("building material") || cat.includes("cement") || cat.includes("steel")) {
    return "construction_materials";
  }
  if (cat.includes("real estate") || cat.includes("property") || cat.includes("realtor") || cat.includes("housing")) {
    return "real_estate";
  }
  if (cat.includes("interior") || cat.includes("decor") || cat.includes("architecture")) {
    return "interior_design";
  }
  if (cat.includes("furniture") || cat.includes("woodwork") || cat.includes("sofa") || cat.includes("furnishing")) {
    return "furniture";
  }
  if (cat.includes("fashion") || cat.includes("clothing") || cat.includes("apparel") || cat.includes("garment") || cat.includes("boutique") || cat.includes("wear")) {
    return "fashion_clothing";
  }
  if (cat.includes("electronic") || cat.includes("gadget") || cat.includes("mobile") || cat.includes("appliance") || cat.includes("computer")) {
    return "electronics";
  }
  if (cat.includes("automobile") || cat.includes("auto") || cat.includes("car") || cat.includes("vehicle") || cat.includes("garage") || cat.includes("bike")) {
    return "automobile";
  }
  if (cat.includes("restaurant") || cat.includes("food") || cat.includes("dining") || cat.includes("cafe") || cat.includes("bakery") || cat.includes("catering")) {
    return "restaurant_food";
  }
  if (cat.includes("salon") || cat.includes("beauty") || cat.includes("parlour") || cat.includes("spa") || cat.includes("hair") || cat.includes("makeup")) {
    return "salon_beauty";
  }
  if (cat.includes("gym") || cat.includes("fitness") || cat.includes("workout") || cat.includes("crossfit") || cat.includes("wellness")) {
    return "gym_fitness";
  }
  if (cat.includes("education") || cat.includes("school") || cat.includes("coaching") || cat.includes("academy") || cat.includes("institute") || cat.includes("tuition")) {
    return "education";
  }
  if (cat.includes("software") || cat.includes("it") || cat.includes("tech") || cat.includes("web") || cat.includes("developer") || cat.includes("cyber")) {
    return "it_software";
  }
  if (cat.includes("health") || cat.includes("medical") || cat.includes("clinic") || cat.includes("hospital") || cat.includes("doctor") || cat.includes("pharmacy")) {
    return "healthcare";
  }
  if (cat.includes("consult") || cat.includes("advisor") || cat.includes("agency") || cat.includes("firm") || cat.includes("chartered")) {
    return "consultancy";
  }
  if (cat.includes("retail") || cat.includes("shop") || cat.includes("store") || cat.includes("supermarket") || cat.includes("mart")) {
    return "retail";
  }
  if (cat.includes("manufactur") || cat.includes("factory") || cat.includes("industrial") || cat.includes("producer")) {
    return "manufacturing";
  }

  return "general_business";
}

// Comprehensive Rule Table mapping Category & Business Type to Content Templates
const HERO_CONTENT_RULES = {
  // 1. Construction Materials
  construction_materials: {
    product: {
      heading: "Quality Construction Materials for Every Project",
      subtitle: "Trusted products. Reliable quality. Fair value.",
      description: "Explore high-grade building & construction materials engineered for durability and structural excellence at {businessName}.",
      primaryButtonText: "Explore Products",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Us",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Professional Construction & Building Solutions",
      subtitle: "Expert craftsmanship. Dependable execution.",
      description: "Delivering reliable construction and material supply services tailored to meet your residential and commercial project needs{location}.",
      primaryButtonText: "Our Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Get a Quote",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Complete Construction Materials & Building Services",
      subtitle: "Premium materials. Professional execution.",
      description: "Your trusted partner for top-tier building supplies and expert construction services under one roof at {businessName}.",
      primaryButtonText: "View Offerings",
      primaryButtonLink: "#services",
      secondaryButtonText: "Contact Us",
      secondaryButtonLink: "#contact",
    },
  },

  // 2. Real Estate
  real_estate: {
    product: {
      heading: "Find Your Ideal Property & Investment Opportunity",
      subtitle: "Prime locations. Verified properties. Trusted value.",
      description: "Discover premier residential and commercial real estate offerings selected for modern living and growth by {businessName}.",
      primaryButtonText: "Browse Properties",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Us",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Expert Real Estate Services & Property Advisory",
      subtitle: "Trusted guidance. Seamless transactions.",
      description: "Providing comprehensive property consultation, sales assistance, and real estate management services at {businessName}.",
      primaryButtonText: "Our Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Get in Touch",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Premier Real Estate Listings & Advisory Services",
      subtitle: "Verified listings. Dedicated expertise.",
      description: "Connecting buyers, sellers, and investors with prime properties and end-to-end real estate solutions at {businessName}.",
      primaryButtonText: "Explore Listings",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Advisory",
      secondaryButtonLink: "#contact",
    },
  },

  // 3. Interior Design
  interior_design: {
    product: {
      heading: "Curated Interior Decor & Designer Furnishings",
      subtitle: "Elegance. Craftsmanship. Modern aesthetics.",
      description: "Transform your living spaces with premium interior decor products and handcrafted accents from {businessName}.",
      primaryButtonText: "Explore Decor",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Store",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Transforming Spaces with Inspired Interior Design",
      subtitle: "Elegance. Functionality. Tailored aesthetic.",
      description: "Bringing your dream interiors to life with creative design concepts and meticulous attention to detail at {businessName}.",
      primaryButtonText: "View Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Book Consultation",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Bespoke Interior Design & Signature Decor Products",
      subtitle: "Tailored concepts. Handcrafted furnishings.",
      description: "Experience complete interior solutions combining personalized design services and curated decor items from {businessName}.",
      primaryButtonText: "Explore Portfolio",
      primaryButtonLink: "#services",
      secondaryButtonText: "Get in Touch",
      secondaryButtonLink: "#contact",
    },
  },

  // 4. Furniture
  furniture: {
    product: {
      heading: "Crafted Furniture for Living & Workspace Style",
      subtitle: "Ergonomic comfort. Premium materials. Timeless style.",
      description: "Enhance your home and office with handcrafted, modern furniture collections designed for comfort and durability by {businessName}.",
      primaryButtonText: "Explore Furniture",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Us",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Custom Furniture Design & Restoration Services",
      subtitle: "Precision woodworking. Custom tailoring.",
      description: "Specialized in custom furniture crafting, space planning, and furniture restoration services tailored to your space at {businessName}.",
      primaryButtonText: "Our Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Inquire Now",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Handcrafted Furniture & Custom Space Solutions",
      subtitle: "Quality craftsmanship. Tailored design.",
      description: "Providing premium furniture products along with custom design and fitting services for homes and offices by {businessName}.",
      primaryButtonText: "View Collection",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Us",
      secondaryButtonLink: "#contact",
    },
  },

  // 5. Fashion / Clothing
  fashion_clothing: {
    product: {
      heading: "Elevate Your Style with Curated Fashion",
      subtitle: "Trendsetting designs. Uncompromising comfort.",
      description: "Discover modern apparel and timeless fashion collections crafted for everyday elegance and special occasions at {businessName}.",
      primaryButtonText: "Shop Collection",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Store",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Custom Tailoring & Personal Fashion Styling",
      subtitle: "Flawless fit. Expert craftsmanship.",
      description: "Offering bespoke tailoring, garment alterations, and personalized fashion styling services at {businessName}.",
      primaryButtonText: "Styling Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Book Appointment",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Designer Fashion Collection & Bespoke Tailoring",
      subtitle: "Curated apparel. Custom craftsmanship.",
      description: "Explore exclusive clothing lines alongside custom tailoring services tailored for your unique style at {businessName}.",
      primaryButtonText: "View Fashion",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Us",
      secondaryButtonLink: "#contact",
    },
  },

  // 6. Electronics
  electronics: {
    product: {
      heading: "Cutting-Edge Electronics & Technology Solutions",
      subtitle: "Innovative devices. Guaranteed authentic. Fair prices.",
      description: "Explore the latest consumer electronics, smart gadgets, and tech hardware selected for top performance at {businessName}.",
      primaryButtonText: "Explore Gadgets",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Support",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Expert Electronics Repair & Technical Maintenance",
      subtitle: "Certified technicians. Fast turnaround.",
      description: "Dependable repair, installation, and maintenance services for all your electronic devices and appliances at {businessName}.",
      primaryButtonText: "Repair Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Book Repair",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Premium Electronics Store & Reliable Tech Services",
      subtitle: "Authentic hardware. Professional care.",
      description: "Your complete tech hub offering authentic electronic products and comprehensive technical repair services at {businessName}.",
      primaryButtonText: "Explore Tech",
      primaryButtonLink: "#products",
      secondaryButtonText: "Get Service",
      secondaryButtonLink: "#contact",
    },
  },

  // 7. Automobile
  automobile: {
    product: {
      heading: "Genuine Automotive Products & Vehicle Components",
      subtitle: "High performance. Proven reliability.",
      description: "Top-grade automotive spare parts, accessories, and supplies curated for vehicle safety and performance by {businessName}.",
      primaryButtonText: "Explore Auto Parts",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Us",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Reliable Automotive Maintenance & Vehicle Services",
      subtitle: "Precision tuning. Experienced mechanics.",
      description: "Professional auto servicing, diagnostic checks, and maintenance solutions to keep your vehicle running smoothly at {businessName}.",
      primaryButtonText: "Auto Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Book Service",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Complete Automotive Sales, Parts & Repair Care",
      subtitle: "Genuine parts. Master technicians.",
      description: "Delivering quality auto products and complete vehicle care solutions under one roof at {businessName}.",
      primaryButtonText: "View Products",
      primaryButtonLink: "#products",
      secondaryButtonText: "Schedule Service",
      secondaryButtonLink: "#contact",
    },
  },

  // 8. Restaurant / Food
  restaurant_food: {
    product: {
      heading: "Authentic Flavors & Handcrafted Culinary Delights",
      subtitle: "Fresh ingredients. Signature recipes.",
      description: "Indulge in delicious gourmet food products, bakery treats, and specialty dishes prepared daily at {businessName}.",
      primaryButtonText: "Explore Menu",
      primaryButtonLink: "#products",
      secondaryButtonText: "Order Now",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Unforgettable Dining & Premium Catering Services",
      subtitle: "Warm hospitality. Memorable dining.",
      description: "Providing exceptional dining experiences, event catering, and customized food service solutions at {businessName}.",
      primaryButtonText: "Catering Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Book Event",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Delicious Dining Menu & Full-Service Event Catering",
      subtitle: "Crafted taste. Exceptional service.",
      description: "Savor exquisite meals at our venue or bring our signature catering service to your special events with {businessName}.",
      primaryButtonText: "View Offerings",
      primaryButtonLink: "#products",
      secondaryButtonText: "Reserve Table",
      secondaryButtonLink: "#contact",
    },
  },

  // 9. Salon / Beauty
  salon_beauty: {
    product: {
      heading: "Professional Beauty & Skincare Products",
      subtitle: "Salon quality. Radiant care.",
      description: "Enhance your beauty routine with premium hair care, skincare, and cosmetics recommended by experts at {businessName}.",
      primaryButtonText: "Explore Beauty",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Salon",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Premium Beauty & Personal Pampering Experience",
      subtitle: "Refined pampering. Expert stylists.",
      description: "Rejuvenate your look with professional hair styling, skincare rituals, and grooming treatments at {businessName}.",
      primaryButtonText: "View Treatments",
      primaryButtonLink: "#services",
      secondaryButtonText: "Book Appointment",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Luxury Salon Services & Professional Beauty Care",
      subtitle: "Expert styling. Exclusive products.",
      description: "Transformative beauty services combined with top-tier beauty products tailored for your personal style at {businessName}.",
      primaryButtonText: "Our Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Book Session",
      secondaryButtonLink: "#contact",
    },
  },

  // 10. Gym / Fitness
  gym_fitness: {
    product: {
      heading: "High-Performance Fitness Gear & Nutrition",
      subtitle: "Premium gear. Authentic supplements.",
      description: "Fuel your active lifestyle with top-quality gym equipment, sportswear, and nutritional supplements from {businessName}.",
      primaryButtonText: "Shop Fitness Gear",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Us",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Transform Your Health & Empower Your Fitness",
      subtitle: "Modern equipment. Expert coaching.",
      description: "Achieve your physical fitness goals with specialized workouts, personal training, and wellness coaching at {businessName}.",
      primaryButtonText: "Explore Programs",
      primaryButtonLink: "#services",
      secondaryButtonText: "Join Today",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Complete Fitness Center & Premium Wellness Supplies",
      subtitle: "Certified trainers. Total fitness.",
      description: "State-of-the-art training facility offering personalized coaching alongside authentic fitness gear at {businessName}.",
      primaryButtonText: "View Offerings",
      primaryButtonLink: "#services",
      secondaryButtonText: "Get Started",
      secondaryButtonLink: "#contact",
    },
  },

  // 11. Education
  education: {
    product: {
      heading: "Comprehensive Educational Resources & Books",
      subtitle: "Curated learning materials. Quality content.",
      description: "Empower your study journey with top-rated learning guides, textbooks, and educational tools from {businessName}.",
      primaryButtonText: "Explore Books",
      primaryButtonLink: "#products",
      secondaryButtonText: "Inquire Store",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Empowering Minds with High-Quality Education",
      subtitle: "Structured learning. Experienced faculty.",
      description: "Comprehensive educational courses, tutoring, and skill development programs designed for academic growth at {businessName}.",
      primaryButtonText: "View Courses",
      primaryButtonLink: "#services",
      secondaryButtonText: "Enroll Now",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Quality Educational Programs & Learning Materials",
      subtitle: "Expert teaching. Complete study resources.",
      description: "Combining expert instruction with comprehensive learning kits to support academic excellence at {businessName}.",
      primaryButtonText: "Explore Courses",
      primaryButtonLink: "#services",
      secondaryButtonText: "Contact Admission",
      secondaryButtonLink: "#contact",
    },
  },

  // 12. IT / Software
  it_software: {
    product: {
      heading: "Ready-to-Deploy Software & Digital Solutions",
      subtitle: "Secure. Scalable. User-friendly.",
      description: "Explore enterprise-ready software applications, digital tools, and tech products built for efficiency by {businessName}.",
      primaryButtonText: "Explore Products",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Sales",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Scalable Software & Modern Technology Services",
      subtitle: "Innovative code. Seamless integration.",
      description: "Empowering businesses with custom software development, cloud solutions, and technical consultancy from {businessName}.",
      primaryButtonText: "Our Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Get in Touch",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Innovative Software Products & Custom Tech Services",
      subtitle: "End-to-end technology solutions.",
      description: "Delivering custom technology development and proprietary software products to accelerate your digital growth with {businessName}.",
      primaryButtonText: "Explore Solutions",
      primaryButtonLink: "#services",
      secondaryButtonText: "Contact Us",
      secondaryButtonLink: "#contact",
    },
  },

  // 13. Healthcare
  healthcare: {
    product: {
      heading: "Reliable Medical Supplies & Healthcare Products",
      subtitle: "Certified quality. Trusted safety.",
      description: "Providing essential medical equipment, wellness products, and healthcare supplies backed by safety standards at {businessName}.",
      primaryButtonText: "View Products",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Store",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Compassionate Care & Trusted Medical Services",
      subtitle: "Patient first. Experienced professionals.",
      description: "Providing reliable clinical care, diagnostic testing, and specialized health consultation at {businessName}.",
      primaryButtonText: "View Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Book Appointment",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Trusted Healthcare Services & Medical Solutions",
      subtitle: "Dedicated professionals. Genuine care.",
      description: "Comprehensive medical services paired with certified healthcare products focused on your family's health at {businessName}.",
      primaryButtonText: "Our Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Consult Us",
      secondaryButtonLink: "#contact",
    },
  },

  // 14. Consultancy
  consultancy: {
    product: {
      heading: "Actionable Business Frameworks & Resource Guides",
      subtitle: "Proven methodologies. Practical tools.",
      description: "Equip your organization with specialized business templates, reports, and strategy toolkits from {businessName}.",
      primaryButtonText: "Explore Tools",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Us",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Strategic Business Insights & Professional Advisory",
      subtitle: "Expert direction. Proven strategies.",
      description: "Navigating complex corporate challenges with customized business management, financial, and strategic advice from {businessName}.",
      primaryButtonText: "Our Advisory",
      primaryButtonLink: "#services",
      secondaryButtonText: "Book Consultation",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Expert Advisory Services & Business Growth Toolkits",
      subtitle: "Strategic vision. Measurable results.",
      description: "Combining high-impact consulting services with strategic resource kits to drive sustainable growth at {businessName}.",
      primaryButtonText: "View Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Contact Advisor",
      secondaryButtonLink: "#contact",
    },
  },

  // 15. Retail
  retail: {
    product: {
      heading: "Your Go-To Destination for Quality Everyday Products",
      subtitle: "Curated selection. Fair prices.",
      description: "Discover a diverse collection of high-quality retail products selected for reliability and value at {businessName}.",
      primaryButtonText: "Explore Shop",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Store",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Personalized Retail Solutions & Customer Support",
      subtitle: "Dedicated care. Convenient service.",
      description: "Offering personalized shopping assistance, bulk ordering, and dedicated customer care at {businessName}.",
      primaryButtonText: "Our Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Inquire Store",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Premium Retail Store & Customer Fulfillment Services",
      subtitle: "Variety. Convenience. Value.",
      description: "Bringing you an exceptional range of retail items accompanied by reliable customer service at {businessName}.",
      primaryButtonText: "Explore Products",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Us",
      secondaryButtonLink: "#contact",
    },
  },

  // 16. Manufacturing
  manufacturing: {
    product: {
      heading: "Precision Manufactured Industrial Components",
      subtitle: "High standards. Consistent performance.",
      description: "Delivering industrial-grade manufactured products built to strict quality specifications by {businessName}.",
      primaryButtonText: "View Products",
      primaryButtonLink: "#products",
      secondaryButtonText: "Request Sample",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Custom Industrial Fabrication & Production Services",
      subtitle: "Advanced engineering. Scalable capacity.",
      description: "Specialized in contract manufacturing, custom component fabrication, and engineering assembly at {businessName}.",
      primaryButtonText: "Our Capabilities",
      primaryButtonLink: "#services",
      secondaryButtonText: "Get a Quote",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Industrial Manufacturing & Custom Engineering Solutions",
      subtitle: "Quality output. Reliable delivery.",
      description: "Your partner for high-precision manufactured goods and flexible production services at {businessName}.",
      primaryButtonText: "View Capabilities",
      primaryButtonLink: "#services",
      secondaryButtonText: "Contact Us",
      secondaryButtonLink: "#contact",
    },
  },

  // 17. General Product-Based Fallback
  general_product: {
    product: {
      heading: "Quality Products Crafted for Value & Performance",
      subtitle: "Trusted quality. Reliable value.",
      description: "Explore our range of premium products selected to meet your high standards at {businessName}.",
      primaryButtonText: "Explore Products",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Us",
      secondaryButtonLink: "#contact",
    },
  },

  // 18. General Service-Based Fallback
  general_service: {
    service: {
      heading: "Professional Services Delivered with Excellence",
      subtitle: "Dedicated support. Experienced execution.",
      description: "Providing dependable and specialized service solutions tailored to your unique requirements at {businessName}.",
      primaryButtonText: "Explore Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Get in Touch",
      secondaryButtonLink: "#contact",
    },
  },

  // 19. Global General Business Fallback
  general_business: {
    product: {
      heading: "Quality Products & Dedicated Customer Satisfaction",
      subtitle: "Reliable quality. Great value.",
      description: "Discover exceptional products selected with care and commitment to excellence at {businessName}.",
      primaryButtonText: "Explore Products",
      primaryButtonLink: "#products",
      secondaryButtonText: "Contact Us",
      secondaryButtonLink: "#contact",
    },
    service: {
      heading: "Excellence & Reliability You Can Depend On",
      subtitle: "Quality. Integrity. Dedicated service.",
      description: "Welcome to {businessName}. We are committed to delivering exceptional service solutions designed for your satisfaction.",
      primaryButtonText: "Explore Services",
      primaryButtonLink: "#services",
      secondaryButtonText: "Get in Touch",
      secondaryButtonLink: "#contact",
    },
    both: {
      heading: "Comprehensive Products & Professional Services",
      subtitle: "Quality offerings. Dedicated care.",
      description: "Bringing together high-quality products and specialized service solutions for your complete satisfaction at {businessName}.",
      primaryButtonText: "View Offerings",
      primaryButtonLink: "#services",
      secondaryButtonText: "Contact Us",
      secondaryButtonLink: "#contact",
    },
  },
};

/**
 * Fallback Resolution Logic
 * 1. Exact category + businessType
 * 2. Exact category + generic type
 * 3. General category + businessType
 * 4. Global fallback
 */
export function generateHeroContent(business = {}) {
  const bizName = business.businessName?.trim() || "";
  const rawType = String(business.businessType || "").toLowerCase().trim();
  const rawCat = String(business.category || business.categoryName || "").toLowerCase().trim();
  const location = [business.city, business.state].filter(Boolean).join(", ");
  const customDesc = business.description?.trim() || "";

  let typeKey = "service";
  if (rawType.includes("product") && rawType.includes("service")) {
    typeKey = "both";
  } else if (rawType.includes("both")) {
    typeKey = "both";
  } else if (rawType.includes("product")) {
    typeKey = "product";
  } else if (rawType.includes("service")) {
    typeKey = "service";
  }

  const catKey = matchCategoryKey(rawCat);

  const catRules = HERO_CONTENT_RULES[catKey] || {};
  let selectedRule =
    catRules[typeKey] ||
    catRules.both ||
    catRules.service ||
    catRules.product ||
    HERO_CONTENT_RULES[`general_${typeKey}`]?.[typeKey] ||
    HERO_CONTENT_RULES.general_business[typeKey] ||
    HERO_CONTENT_RULES.general_business.service;

  const vars = {
    businessName: bizName,
    location,
  };

  const heading = formatString(selectedRule.heading, vars);
  const subtitle = formatString(selectedRule.subtitle, vars);

  // Preserve user custom description if detailed, otherwise use template description
  let description = formatString(selectedRule.description, vars);
  if (customDesc && customDesc.length >= 15) {
    description = customDesc;
  }

  const primaryText = formatString(selectedRule.primaryButtonText, vars) || "Get in Touch";
  const primaryLink = selectedRule.primaryButtonLink || (typeKey === "product" ? "#products" : "#services");

  const secondaryText = formatString(selectedRule.secondaryButtonText, vars) || "Contact Us";
  const secondaryLink = selectedRule.secondaryButtonLink || "#contact";

  return {
    style: "style1",
    heading,
    title: heading,
    subtitle,
    description,
    image: business.logoUrl || "",
    primaryButton: {
      enabled: true,
      text: primaryText,
      link: primaryLink,
    },
    secondaryButton: {
      enabled: true,
      text: secondaryText,
      link: secondaryLink,
    },
    // Backwards compatibility properties for existing hero components
    buttonText: primaryText,
    buttonLink: primaryLink,
    secondaryButtonText: secondaryText,
    secondaryButtonLink: secondaryLink,
  };
}
