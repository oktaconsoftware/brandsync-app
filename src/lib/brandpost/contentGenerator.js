// const NORMAL_CONTENT = [
//   {
//     type: "educational",
//     headline:
//       "Make Better Choices Every Day",
//     subtitle:
//       "[BUSINESS_NAME] believes the right guidance can help you make a more confident decision.",
//     cta:
//       "Learn More",
//   },

//   {
//     type: "service",
//     headline:
//       "Professional [CATEGORY] Services",
//     subtitle:
//       "[BUSINESS_NAME] provides dependable service for customers in [CITY].",
//     cta:
//       "Contact Us",
//   },

//   {
//     type: "local",
//     headline:
//       "Trusted [CATEGORY] in [CITY]",
//     subtitle:
//       "Looking for reliable [CATEGORY] services in [CITY]? We are here to help.",
//     cta:
//       "Get in Touch",
//   },

//   {
//     type: "trust",
//     headline:
//       "Built on Trust",
//     subtitle:
//       "[BUSINESS_NAME] focuses on quality service, clear communication and a better customer experience.",
//     cta:
//       "Talk to Us",
//   },

//   {
//     type: "motivation",
//     headline:
//       "Small Steps, Better Results",
//     subtitle:
//       "Every better choice today can create better results tomorrow.",
//     cta:
//       "Get Started",
//   },

//   {
//     type: "customer_value",
//     headline:
//       "Your Needs Come First",
//     subtitle:
//       "Great service starts with understanding what customers actually need.",
//     cta:
//       "Speak With Us",
//   },

//   {
//     type: "tip",
//     headline:
//       "One Simple Tip",
//     subtitle:
//       "The right professional guidance can make your [CATEGORY] experience easier and more effective.",
//     cta:
//       "Save This Tip",
//   },

//   {
//     type: "quality",
//     headline:
//       "Quality Makes a Difference",
//     subtitle:
//       "When choosing [CATEGORY], look for quality, reliability and service you can depend on.",
//     cta:
//       "Choose Quality",
//   },

//   {
//     type: "community",
//     headline:
//       "Proud to Serve [CITY]",
//     subtitle:
//       "[BUSINESS_NAME] is proud to support customers and the local community.",
//     cta:
//       "Visit Us",
//   },

//   {
//     type: "expertise",
//     headline:
//       "Experience Matters",
//     subtitle:
//       "Professional knowledge can make all the difference when choosing the right [CATEGORY] solution.",
//     cta:
//       "Ask Our Team",
//   },
// ];

// function replaceVariables(
//   text,
//   business
// ) {
//   const businessName =
//     business.businessName ||
//     business.name ||
//     "Your Business";

//   const category =
//     business.category ||
//     "professional service";

//   const city =
//     business.city ||
//     "your city";

//   const keyword =
//     business.autoKeywords
//       ? String(
//           business.autoKeywords
//         )
//           .split(",")[0]
//           .trim()
//       : category;

//   return String(text || "")
//     .replaceAll(
//       "[BUSINESS_NAME]",
//       businessName
//     )
//     .replaceAll(
//       "[CATEGORY]",
//       category
//     )
//     .replaceAll(
//       "[CITY]",
//       city
//     )
//     .replaceAll(
//       "[KEYWORD]",
//       keyword
//     );
// }

// function hashString(value) {
//   let hash = 0;

//   for (
//     let i = 0;
//     i < value.length;
//     i++
//   ) {
//     hash =
//       (hash << 5) -
//       hash +
//       value.charCodeAt(i);

//     hash |= 0;
//   }

//   return Math.abs(hash);
// }

// export function generateNormalContent({
//   business,
//   date,
//   postNumber,
// }) {
//   const seed =
//     `${business.id}-${date}-${postNumber}-${Date.now()}`;

//   const index =
//     hashString(seed) %
//     NORMAL_CONTENT.length;

//   const template =
//     NORMAL_CONTENT[index];

//   const secondaryKeywords =
//     [
//       business.autoKeywords,
//       business.category,
//       business.city
//         ? `${business.category || ""} ${business.city}`
//         : "",
//     ]
//       .flatMap(
//         (value) =>
//           String(
//             value || ""
//           )
//             .split(",")
//             .map(
//               (item) =>
//                 item.trim()
//             )
//       )
//       .filter(Boolean)
//       .slice(0, 8);

//   return {
//     postType:
//       template.type,

//     headline:
//       replaceVariables(
//         template.headline,
//         business
//       ),

//     subtitle:
//       replaceVariables(
//         template.subtitle,
//         business
//       ),

//     cta:
//       replaceVariables(
//         template.cta,
//         business
//       ),

//     primaryKeyword:
//       secondaryKeywords[0] ||
//       business.category ||
//       "",

//     secondaryKeywords,
//   };
// }

// export function generateFestivalContent({
//   business,
//   festival,
//   postNumber,
// }) {
//   const businessName =
//     business.businessName ||
//     business.name ||
//     "Your Business";

//   const city =
//     business.city ||
//     "";

//   const category =
//     business.category ||
//     "business";

//   const keywords = [
//     business.autoKeywords,
//     category,
//     city
//       ? `${category} ${city}`
//       : "",
//     festival.name,
//   ]
//     .flatMap(
//       (value) =>
//         String(value || "")
//           .split(",")
//           .map(
//             (item) =>
//               item.trim()
//           )
//     )
//     .filter(Boolean)
//     .slice(0, 8);

//   if (postNumber === 1) {
//     return {
//       postType:
//         "festival",

//       headline:
//         `Happy ${festival.name}`,

//       subtitle:
//         festival.greeting ||
//         `Warm wishes from ${businessName}. May this special occasion bring happiness, peace and prosperity.`,

//       cta:
//         "Best Wishes",

//       primaryKeyword:
//         festival.name,

//       secondaryKeywords:
//         keywords,
//     };
//   }

//   return {
//     postType:
//       "festival_business",

//     headline:
//       `${festival.name} Wishes from ${businessName}`,

//     subtitle:
//       `Celebrating this special occasion with our customers and community in ${
//         city || "our community"
//       }.`,

//     cta:
//       `Visit ${businessName}`,

//     primaryKeyword:
//       `${festival.name} ${category}`,

//     secondaryKeywords:
//       keywords,
//   };
// }

// export function generateCaption({
//   business,
//   content,
//   festival,
// }) {
//   const lines = [
//     content.headline,
//     "",
//     content.subtitle,
//     "",
//   ];

//   if (festival) {
//     lines.push(
//       `Warm wishes from ${
//         business.businessName ||
//         business.name ||
//         "Your Business"
//       }.`,
//       ""
//     );
//   } else {
//     lines.push(
//       `Looking for ${
//         content.primaryKeyword ||
//         business.category ||
//         "professional services"
//       }${
//         business.city
//           ? ` in ${business.city}`
//           : ""
//       }?`,
//       ""
//     );
//   }

//   if (
//     business.shippingAddress
//   ) {
//     lines.push(
//       `📍 ${business.shippingAddress}`
//     );
//   }

//   if (
//     business.businessPhone
//   ) {
//     lines.push(
//       `📞 ${business.businessPhone}`
//     );
//   }

//   if (
//     business.whatsappNumber
//   ) {
//     lines.push(
//       `💬 WhatsApp: ${business.whatsappNumber}`
//     );
//   }

//   if (
//     business.emailAddress
//   ) {
//     lines.push(
//       `✉️ ${business.emailAddress}`
//     );
//   }

//   if (
//     business.websiteUrl
//   ) {
//     lines.push(
//       `🌐 ${business.websiteUrl}`
//     );
//   }

//   return lines
//     .filter(Boolean)
//     .join("\n");
// }

// export function generateHashtags({
//   business,
//   content,
//   festival,
// }) {
//   const values = [
//     business.category,
//     business.city,
//     content.primaryKeyword,
//     ...(content.secondaryKeywords ||
//       []),
//     festival?.name,
//   ];

//   const hashtags =
//     values
//       .flatMap((value) =>
//         String(value || "")
//           .split(",")
//       )
//       .map((value) =>
//         value
//           .trim()
//           .replace(
//             /[^a-zA-Z0-9\s]/g,
//             ""
//           )
//           .replace(
//             /\s+/g,
//             ""
//           )
//       )
//       .filter(Boolean)
//       .map(
//         (value) =>
//           `#${value}`
//       );

//   return [
//     "#BrandSync",
//     ...hashtags,
//   ].filter(
//     (item, index, arr) =>
//       arr.indexOf(item) ===
//       index
//   );
// }