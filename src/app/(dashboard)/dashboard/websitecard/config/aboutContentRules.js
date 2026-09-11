/**
 * Rule-Based Dynamic About Content System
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

// Map businessType string to normalized key: product | service | both
export function normalizeBusinessType(rawType) {
  if (!rawType) return "service";
  const bt = String(rawType).toLowerCase().trim();
  if (bt === "product based" || bt === "product_based" || bt === "product") {
    return "product";
  }
  if (bt === "both") {
    return "both";
  }
  return "service";
}

// Rule Table mapping Category & Business Type to Content Templates
const ABOUT_CONTENT_RULES = {
  // 1. Construction Materials
  construction_materials: {
    product: {
      heading: "About {businessName}",
      subtitle: "Quality Materials. Reliable Service.",
      description: "{businessName} provides quality construction materials with a focus on reliable products, fair value and dependable customer service{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Professional Building & Construction Services",
      description: "{businessName} specializes in dependable construction supply and building solutions, ensuring high standards of execution and material integrity{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "Comprehensive Material Supplies & Project Execution",
      description: "{businessName} offers premium construction materials alongside skilled technical services to support infrastructure and building projects{location}.",
    },
  },

  // 2. Real Estate
  real_estate: {
    product: {
      heading: "About {businessName}",
      subtitle: "Prime Properties & Real Estate Solutions",
      description: "{businessName} presents curated real estate offerings, matching clients with residential and commercial properties that fit their needs{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Trusted Real Estate Advisory & Services",
      description: "{businessName} delivers professional real estate consultancy, property management, and transaction assistance with complete transparency{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "Complete Property Development & Advisory",
      description: "{businessName} offers property sales together with specialized real estate advisory services to help clients make informed property decisions{location}.",
    },
  },

  // 3. Interior Design
  interior_design: {
    product: {
      heading: "About {businessName}",
      subtitle: "Curated Furnishings & Architectural Decor",
      description: "{businessName} provides tasteful interior decor products and design elements crafted to elevate residential and commercial spaces{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Creative Space Planning & Interior Design",
      description: "{businessName} transforms concepts into refined interior spaces through thoughtful design, ergonomic planning, and expert execution{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "End-to-End Interior Architecture & Decor",
      description: "{businessName} combines bespoke interior design services with curated decor products for seamless residential and workplace transformations{location}.",
    },
  },

  // 4. Furniture
  furniture: {
    product: {
      heading: "About {businessName}",
      subtitle: "Durable & Elegant Furniture Collections",
      description: "{businessName} offers functional, high-quality furniture crafted for comfort, modern aesthetics, and long-lasting utility{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Custom Furniture Craftsmanship & Restoration",
      description: "{businessName} provides tailored woodworking, custom furniture fabrication, and professional space fitting services{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "Furniture Design, Supply & Custom Fitting",
      description: "{businessName} supplies quality furniture items alongside custom fitting and setup services for homes and corporate spaces{location}.",
    },
  },

  // 5. Fashion / Clothing
  fashion_clothing: {
    product: {
      heading: "About {businessName}",
      subtitle: "Stylish Apparel & Modern Fashion",
      description: "{businessName} brings you versatile, quality fashion apparel and accessories designed for contemporary style and daily comfort{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Bespoke Tailoring & Style Consultation",
      description: "{businessName} delivers personalized tailoring, altered fits, and wardrobe styling services crafted with precision{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "Exclusive Clothing Lines & Custom Tailoring",
      description: "{businessName} blends ready-to-wear fashion collections with custom tailoring services tailored to your aesthetic preference{location}.",
    },
  },

  // 6. Electronics
  electronics: {
    product: {
      heading: "About {businessName}",
      subtitle: "Latest Electronics & Smart Gadgets",
      description: "{businessName} supplies reliable electronic devices, gadgets, and home appliances sourced for performance and durability{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Expert Technical Repairs & Support",
      description: "{businessName} specializes in prompt diagnostic, maintenance, and repair services for electronic equipment and computing systems{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "Electronic Sales, Upgrades & Support",
      description: "{businessName} offers genuine electronic products alongside dependable repair and technical support services{location}.",
    },
  },

  // 7. Automobile
  automobile: {
    product: {
      heading: "About {businessName}",
      subtitle: "Quality Automotive Supplies & Vehicles",
      description: "{businessName} provides reliable automotive parts, accessories, and vehicle solutions maintained to stringent quality standards{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Professional Auto Maintenance & Servicing",
      description: "{businessName} offers routine vehicle maintenance, diagnostic inspection, and repair services focused on performance and safety{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "Complete Automobile Sales & Garage Services",
      description: "{businessName} integrates automotive product sales with comprehensive garage servicing to keep your vehicle running smoothly{location}.",
    },
  },

  // 8. Restaurant / Food
  restaurant_food: {
    product: {
      heading: "About {businessName}",
      subtitle: "Fresh Ingredients & Culinary Specialties",
      description: "{businessName} prepares and supplies delicious food items using fresh ingredients and hygienic food preparation methods{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Memorable Dining & Catering Experiences",
      description: "{businessName} delivers hospitable dining experiences and event catering services tailored to your taste and occasion{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "Quality Food Products & Catering Services",
      description: "{businessName} combines gourmet culinary products with professional catering and food delivery services{location}.",
    },
  },

  // 9. Salon / Beauty
  salon_beauty: {
    product: {
      heading: "About {businessName}",
      subtitle: "Premium Beauty & Personal Care Products",
      description: "{businessName} offers skin, hair, and personal care products formulated for wellness, radiance, and daily care{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Personalized Grooming & Salon Services",
      description: "{businessName} provides relaxing salon treatments, hair styling, and skincare services delivered by skilled professionals{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "Comprehensive Salon Services & Beauty Care",
      description: "{businessName} features specialized salon treatments together with curated beauty and personal care products{location}.",
    },
  },

  // 10. Gym / Fitness
  gym_fitness: {
    product: {
      heading: "About {businessName}",
      subtitle: "Fitness Gear & Nutritional Essentials",
      description: "{businessName} offers fitness accessories, training gear, and wellness supplements to support your active lifestyle{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Goal-Oriented Fitness Training & Coaching",
      description: "{businessName} conducts structured fitness programs, personal coaching, and group training focused on health and stamina{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "Fitness Coaching, Facilities & Equipment",
      description: "{businessName} provides guided fitness programs alongside specialized training gear and wellness products{location}.",
    },
  },

  // 11. Education
  education: {
    product: {
      heading: "About {businessName}",
      subtitle: "Educational Resources & Learning Material",
      description: "{businessName} publishes and distributes structured learning materials, study guides, and educational modules{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Quality Academic & Skill Training",
      description: "{businessName} delivers engaging coaching, skill development courses, and mentor-guided academic programs{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "Comprehensive Learning Programs & Courseware",
      description: "{businessName} pairs interactive coaching services with comprehensive study tools and educational materials{location}.",
    },
  },

  // 12. IT / Software
  it_software: {
    product: {
      heading: "About {businessName}",
      subtitle: "Innovative Software Solutions & Applications",
      description: "{businessName} builds reliable digital tools, software packages, and applications designed to streamline business workflows{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Custom Technology Development & IT Consulting",
      description: "{businessName} provides modern web development, software engineering, and cloud IT services tailored to client needs{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "Software Products & Digital Transformation",
      description: "{businessName} offers custom software solutions along with end-to-end technical consulting and deployment services{location}.",
    },
  },

  // 13. Healthcare
  healthcare: {
    product: {
      heading: "About {businessName}",
      subtitle: "Essential Healthcare & Wellness Products",
      description: "{businessName} supplies trusted medical supplies, healthcare products, and wellness essentials for everyday care{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Compassionate Medical & Clinical Services",
      description: "{businessName} offers patient-centered health consultations, diagnostic services, and professional care{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "Integrated Healthcare Services & Supplies",
      description: "{businessName} provides professional clinical consultations together with quality healthcare products and supplies{location}.",
    },
  },

  // 14. Consultancy
  consultancy: {
    product: {
      heading: "About {businessName}",
      subtitle: "Strategic Frameworks & Knowledge Tools",
      description: "{businessName} offers structured business toolkits, analytical reports, and advisory templates for organizational growth{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Expert Business Advisory & Strategic Guidance",
      description: "{businessName} partners with clients to deliver strategic advisory, financial planning, and operational insights{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "Business Advisory & Advisory Frameworks",
      description: "{businessName} combines strategic consultation with practical management tools to drive sustainable growth{location}.",
    },
  },

  // 15. Retail
  retail: {
    product: {
      heading: "About {businessName}",
      subtitle: "Everyday Essentials & Quality Goods",
      description: "{businessName} stocks a broad range of everyday products selected for quality, value, and customer satisfaction{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Attentive Shopping Assistance & Order Fulfillment",
      description: "{businessName} provides friendly retail services, customer support, and local delivery assistance{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "Quality Retail Store & Customer Services",
      description: "{businessName} offers diverse product selections backed by responsive customer service and hassle-free shopping{location}.",
    },
  },

  // 16. Manufacturing
  manufacturing: {
    product: {
      heading: "About {businessName}",
      subtitle: "Precision Manufactured Goods & Supplies",
      description: "{businessName} manufactures durable, high-grade goods engineered to meet strict quality specifications{location}.",
    },
    service: {
      heading: "About {businessName}",
      subtitle: "Contract Manufacturing & Industrial Fabrication",
      description: "{businessName} delivers specialized industrial fabrication, OEM manufacturing, and material processing services{location}.",
    },
    both: {
      heading: "About {businessName}",
      subtitle: "Industrial Manufacturing & Custom Fabrication",
      description: "{businessName} produces quality manufactured components alongside custom contract fabrication services{location}.",
    },
  },

  // 17. Fallback Categories
  general_products: {
    product: {
      heading: "About {businessName}",
      subtitle: "Quality Products & Dependable Value",
      description: "{businessName} is dedicated to delivering reliable products crafted with care and commitment to customer satisfaction{location}.",
    },
  },
  general_services: {
    service: {
      heading: "About {businessName}",
      subtitle: "Professional Services & Client Satisfaction",
      description: "{businessName} delivers professional services tailored to meet your requirements with efficiency and integrity{location}.",
    },
  },
  general_business: {
    both: {
      heading: "About {businessName}",
      subtitle: "Quality Products & Professional Services",
      description: "{businessName} provides quality products and professional services focused on customer satisfaction and excellence{location}.",
    },
  },
};

/**
 * Main Rule Generator for About Content
 * Uses fallback priority:
 * 1. Exact Category + Type match
 * 2. Category + generic type match
 * 3. Generic type fallback
 * 4. General business fallback
 */
export function generateAboutContent(businessData = {}) {
  const name = businessData.businessName || "Our Brand";
  const rawCategory = businessData.category || businessData.categoryName || "";
  const rawType = businessData.businessType || "Service Based";
  const typeKey = normalizeBusinessType(rawType);
  const categoryKey = matchCategoryKey(rawCategory);

  const locationParts = [businessData.city, businessData.state].filter(Boolean);
  const location = locationParts.length > 0 ? locationParts.join(", ") : "";

  const vars = { businessName: name, location };

  // Rule Lookup Priority
  const catRules = ABOUT_CONTENT_RULES[categoryKey] || {};
  let selectedRule = catRules[typeKey] || catRules["service"] || catRules["product"] || catRules["both"];

  if (!selectedRule) {
    if (typeKey === "product") {
      selectedRule = ABOUT_CONTENT_RULES.general_products.product;
    } else if (typeKey === "service") {
      selectedRule = ABOUT_CONTENT_RULES.general_services.service;
    } else {
      selectedRule = ABOUT_CONTENT_RULES.general_business.both;
    }
  }

  // Format templates
  const heading = formatString(selectedRule.heading, vars);
  const subtitle = formatString(selectedRule.subtitle, vars);
  let description = formatString(selectedRule.description, vars);

  // If existing business.description is present and non-trivial (>= 10 chars), prioritize it
  if (businessData.description && String(businessData.description).trim().length >= 10) {
    description = String(businessData.description).trim();
  }

  return {
    style: "style1",
    title: heading,
    subtitle: subtitle,
    description: description,
    imageUrl: businessData.logoUrl || "",
  };
}
