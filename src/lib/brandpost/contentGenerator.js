const CONTENT_LIBRARY = [
  {
    type: "motivation",
    headline: "Small Steps, Better Results",
    subtitle:
      "[BUSINESS_NAME] believes that better choices today can create better results tomorrow.",
    cta: "Get Started",
  },
  {
    type: "educational",
    headline: "Make An Informed Choice",
    subtitle:
      "Understanding your [CATEGORY] options can help you make a more confident decision.",
    cta: "Learn More",
  },
  {
    type: "service",
    headline: "Professional [CATEGORY] Services",
    subtitle:
      "[BUSINESS_NAME] provides dependable [CATEGORY] services for customers in [CITY].",
    cta: "Contact Us",
  },
  {
    type: "local",
    headline: "[CATEGORY] You Can Trust in [CITY]",
    subtitle:
      "Looking for reliable [CATEGORY] services in [CITY]? [BUSINESS_NAME] is here to help.",
    cta: "Get in Touch",
  },
  {
    type: "trust",
    headline: "Built on Trust",
    subtitle:
      "[BUSINESS_NAME] focuses on quality service, clear communication and a better customer experience.",
    cta: "Talk to Us",
  },
  {
    type: "customer_value",
    headline: "Your Needs Come First",
    subtitle:
      "Great service starts with understanding what customers actually need.",
    cta: "Speak With Us",
  },
  {
    type: "tip",
    headline: "One Simple Tip",
    subtitle:
      "Taking the right step at the right time can make your [CATEGORY] experience easier and more effective.",
    cta: "Save This Tip",
  },
  {
    type: "growth",
    headline: "Keep Moving Forward",
    subtitle:
      "Every day is an opportunity to improve, grow and make a better choice.",
    cta: "Move Forward",
  },
  {
    type: "problem_solution",
    headline: "Don't Ignore the Problem",
    subtitle:
      "Getting professional guidance early can help you avoid unnecessary complications later.",
    cta: "Get Help",
  },
  {
    type: "community",
    headline: "Proud to Serve [CITY]",
    subtitle:
      "[BUSINESS_NAME] is proud to support customers and the local community in [CITY].",
    cta: "Visit Us",
  },
  {
    type: "quality",
    headline: "Quality Makes a Difference",
    subtitle:
      "When choosing [CATEGORY], look for quality, reliability and service you can depend on.",
    cta: "Choose Quality",
  },
  {
    type: "expertise",
    headline: "Experience Matters",
    subtitle:
      "Professional knowledge can make all the difference when choosing the right [CATEGORY] solution.",
    cta: "Ask Our Team",
  },
];

function replaceVariables(text, business) {
  return String(text || "")
    .replaceAll(
      "[BUSINESS_NAME]",
      business.businessName ||
        business.name ||
        "Your Business"
    )
    .replaceAll(
      "[CATEGORY]",
      business.category ||
        "professional service"
    )
    .replaceAll(
      "[CITY]",
      business.city ||
        "your city"
    );
}

function hash(text) {
  let value = 0;

  for (let i = 0; i < text.length; i++) {
    value =
      (value << 5) -
      value +
      text.charCodeAt(i);

    value |= 0;
  }

  return Math.abs(value);
}

export function generateContent({
  business,
  date,
  postNumber,
  usedTypes = [],
}) {
  /*
   * Give each business/date/post a different
   * starting point.
   */
  const seed = `${business.id}-${date}-${postNumber}`;

  const start = hash(seed) % CONTENT_LIBRARY.length;

  const candidates = [
    ...CONTENT_LIBRARY.slice(start),
    ...CONTENT_LIBRARY.slice(0, start),
  ];

  /*
   * Don't immediately reuse the same content type.
   */
  const selected =
    candidates.find(
      (item) =>
        !usedTypes.includes(item.type)
    ) ||
    candidates[0];

  return {
    postType: selected.type,

    headline: replaceVariables(
      selected.headline,
      business
    ),

    subtitle: replaceVariables(
      selected.subtitle,
      business
    ),

    cta: replaceVariables(
      selected.cta,
      business
    ),
  };
}