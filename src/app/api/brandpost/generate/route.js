import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import sharp from "sharp";

import { db } from "@/db";

import {
  businesses,
  brandPosts,
  festivals,
} from "@/db/schema";

import {
  uploadToR2,
  getR2SignedUrl,
  getRandomBackgroundKey,
  getBackgroundBuffer,
} from "@/lib/r2";

export const runtime = "nodejs";

/*
|--------------------------------------------------------------------------
| INDIA DATE
|--------------------------------------------------------------------------
*/

function getIndiaDate() {
  return new Intl.DateTimeFormat(
    "en-CA",
    {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }
  ).format(new Date());
}

/*
|--------------------------------------------------------------------------
| BASIC HELPERS
|--------------------------------------------------------------------------
*/

function escapeXml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function hashString(value) {
  let hash = 0;

  for (let i = 0; i < value.length; i++) {
    hash =
      (hash << 5) -
      hash +
      value.charCodeAt(i);

    hash |= 0;
  }

  return Math.abs(hash);
}

/*
|--------------------------------------------------------------------------
| TEXT WRAPPING
|--------------------------------------------------------------------------
*/

function wrapText(
  text,
  maxChars = 30,
  maxLines = 3
) {
  const words = String(text || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const lines = [];

  let current = "";

  for (const word of words) {
    const next = current
      ? `${current} ${word}`
      : word;

    if (
      next.length > maxChars &&
      current
    ) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }

  if (current) {
    lines.push(current);
  }

  return lines.slice(0, maxLines);
}

/*
|--------------------------------------------------------------------------
| TEXT SVG
|--------------------------------------------------------------------------
*/

function createTextLines({
  text,
  x,
  y,
  width = 900,
  maxChars = 30,
  maxLines = 3,
  fontSize = 32,
  lineHeight = 40,
  fill = "#111827",
  weight = 700,
  align = "left",
}) {
  if (!text) {
    return "";
  }

  const lines = wrapText(
    text,
    maxChars,
    maxLines
  );

  let finalX = x;
  let anchor = "start";

  if (align === "center") {
    finalX =
      x + width / 2;

    anchor = "middle";
  }

  if (align === "right") {
    finalX =
      x + width;

    anchor = "end";
  }

  return lines
    .map(
      (line, index) => `
        <text
          x="${finalX}"
          y="${y + index * lineHeight}"
          text-anchor="${anchor}"
          font-family="Arial, Helvetica, sans-serif"
          font-size="${fontSize}px"
          font-weight="${weight}"
          fill="${escapeXml(fill)}"
        >${escapeXml(line)}</text>
      `
    )
    .join("");
}

/*
|--------------------------------------------------------------------------
| NORMAL CONTENT LIBRARY
|--------------------------------------------------------------------------
|
| This is your current non-AI BrandSync
| content strategy.
|
| Later, this can be moved completely into
| contentGenerator.js / AI.
|
*/

const NORMAL_CONTENT = [
  {
    type: "motivation",
    headline:
      "Small Steps, Better Results",
    subtitle:
      "[BUSINESS_NAME] believes that better choices today can create better results tomorrow.",
    cta:
      "Get Started",
    primaryKeyword:
      "[KEYWORD]",
  },

  {
    type: "educational",
    headline:
      "Make An Informed Choice",
    subtitle:
      "Understanding your [CATEGORY] options can help you make a more confident decision.",
    cta:
      "Learn More",
    primaryKeyword:
      "[KEYWORD]",
  },

  {
    type: "service",
    headline:
      "Professional [CATEGORY] Services",
    subtitle:
      "[BUSINESS_NAME] provides dependable [CATEGORY] services for customers in [CITY].",
    cta:
      "Contact Us",
    primaryKeyword:
      "[KEYWORD]",
  },

  {
    type: "local",
    headline:
      "[CATEGORY] You Can Trust in [CITY]",
    subtitle:
      "Looking for reliable [CATEGORY] services in [CITY]? [BUSINESS_NAME] is here to help.",
    cta:
      "Get in Touch",
    primaryKeyword:
      "[KEYWORD]",
  },

  {
    type: "trust",
    headline:
      "Built on Trust",
    subtitle:
      "[BUSINESS_NAME] focuses on quality service, clear communication and a better customer experience.",
    cta:
      "Talk to Us",
    primaryKeyword:
      "[KEYWORD]",
  },

  {
    type: "customer_value",
    headline:
      "Your Needs Come First",
    subtitle:
      "Great service starts with understanding what customers actually need.",
    cta:
      "Speak With Us",
    primaryKeyword:
      "[KEYWORD]",
  },

  {
    type: "tip",
    headline:
      "One Simple Tip",
    subtitle:
      "Taking the right step at the right time can make your [CATEGORY] experience easier and more effective.",
    cta:
      "Save This Tip",
    primaryKeyword:
      "[KEYWORD]",
  },

  {
    type: "growth",
    headline:
      "Keep Moving Forward",
    subtitle:
      "Every day is an opportunity to improve, grow and make a better choice.",
    cta:
      "Move Forward",
    primaryKeyword:
      "[KEYWORD]",
  },

  {
    type: "problem_solution",
    headline:
      "Don't Ignore the Problem",
    subtitle:
      "Getting professional guidance early can help you avoid unnecessary complications later.",
    cta:
      "Get Help",
    primaryKeyword:
      "[KEYWORD]",
  },

  {
    type: "community",
    headline:
      "Proud to Serve [CITY]",
    subtitle:
      "[BUSINESS_NAME] is proud to support customers and the local community in [CITY].",
    cta:
      "Visit Us",
    primaryKeyword:
      "[KEYWORD]",
  },

  {
    type: "quality",
    headline:
      "Quality Makes a Difference",
    subtitle:
      "When choosing [CATEGORY], look for quality, reliability and service you can depend on.",
    cta:
      "Choose Quality",
    primaryKeyword:
      "[KEYWORD]",
  },

  {
    type: "expertise",
    headline:
      "Experience Matters",
    subtitle:
      "Professional knowledge can make all the difference when choosing the right [CATEGORY] solution.",
    cta:
      "Ask Our Team",
    primaryKeyword:
      "[KEYWORD]",
  },
];

/*
|--------------------------------------------------------------------------
| BUSINESS VARIABLES
|--------------------------------------------------------------------------
*/

function getBusinessKeyword(
  business
) {
  if (business.autoKeywords) {
    const values = String(
      business.autoKeywords
    )
      .split(",")
      .map((item) =>
        item.trim()
      )
      .filter(Boolean);

    if (values.length) {
      return values[0];
    }
  }

  return (
    business.category ||
    "professional service"
  );
}

function replaceVariables(
  value,
  business
) {
  const businessName =
    business.businessName ||
    business.name ||
    "Your Business";

  const category =
    business.category ||
    "professional service";

  const city =
    business.city ||
    "your city";

  const keyword =
    getBusinessKeyword(
      business
    );

  return String(value || "")
    .replaceAll(
      "[BUSINESS_NAME]",
      businessName
    )
    .replaceAll(
      "[CATEGORY]",
      category
    )
    .replaceAll(
      "[CITY]",
      city
    )
    .replaceAll(
      "[KEYWORD]",
      keyword
    );
}

/*
|--------------------------------------------------------------------------
| NORMAL POST CONTENT
|--------------------------------------------------------------------------
*/

function createNormalContent({
  business,
  date,
  postNumber,
}) {
  /*
   * Use date + business + postNumber
   * so Post 1 and Post 2 are different.
   */
  const seed =
    `${business.id}-${date}-${postNumber}-${Date.now()}`;

  const index =
    hashString(seed) %
    NORMAL_CONTENT.length;

  const selected =
    NORMAL_CONTENT[index];

  const secondaryKeywords = [
    business.autoKeywords,
    business.category,
    business.city
      ? `${business.category || ""} ${business.city}`
      : "",
  ]
    .flatMap((value) =>
      String(value || "")
        .split(",")
        .map((item) =>
          item.trim()
        )
    )
    .filter(Boolean)
    .slice(0, 8);

  return {
    postType:
      selected.type,

    headline:
      replaceVariables(
        selected.headline,
        business
      ),

    subtitle:
      replaceVariables(
        selected.subtitle,
        business
      ),

    cta:
      replaceVariables(
        selected.cta,
        business
      ),

    primaryKeyword:
      replaceVariables(
        selected.primaryKeyword,
        business
      ),

    secondaryKeywords,
  };
}

/*
|--------------------------------------------------------------------------
| FESTIVAL CONTENT
|--------------------------------------------------------------------------
*/

function createFestivalContent({
  business,
  festival,
  postNumber,
}) {
  const businessName =
    business.businessName ||
    business.name ||
    "Your Business";

  const city =
    business.city ||
    "";

  const category =
    business.category ||
    "business";

  const keywords = [
    business.autoKeywords,
    category,
    city
      ? `${category} ${city}`
      : "",
    festival.name,
  ]
    .flatMap((value) =>
      String(value || "")
        .split(",")
        .map((item) =>
          item.trim()
        )
    )
    .filter(Boolean)
    .slice(0, 8);

  if (postNumber === 1) {
    return {
      postType:
        "festival",

      headline:
        `Happy ${festival.name}`,

      subtitle:
        festival.greeting ||
        `Warm wishes from ${businessName}. May this special occasion bring happiness, peace and prosperity.`,

      cta:
        "Best Wishes",

      primaryKeyword:
        festival.name,

      secondaryKeywords:
        keywords,
    };
  }

  return {
    postType:
      "festival_business",

    headline:
      `${festival.name} Wishes from ${businessName}`,

    subtitle:
      `Celebrating this special occasion with our customers and community in ${
        city || "our community"
      }.`,

    cta:
      `Visit ${businessName}`,

    primaryKeyword:
      `${festival.name} ${category}`,

    secondaryKeywords:
      keywords,
  };
}

/*
|--------------------------------------------------------------------------
| CAPTION
|--------------------------------------------------------------------------
*/

function createCaption({
  business,
  content,
  festival,
}) {
  const businessName =
    business.businessName ||
    business.name ||
    "Your Business";

  const lines = [];

  lines.push(
    content.headline
  );

  lines.push("");

  lines.push(
    content.subtitle
  );

  lines.push("");

  if (festival) {
    lines.push(
      `Warm wishes from ${businessName}.`
    );

    lines.push("");
  } else {
    lines.push(
      `Looking for ${
        content.primaryKeyword ||
        business.category ||
        "professional services"
      }${
        business.city
          ? ` in ${business.city}`
          : ""
      }?`
    );

    lines.push("");
  }

  if (
    business.shippingAddress
  ) {
    lines.push(
      `📍 ${business.shippingAddress}`
    );
  }

  if (
    business.businessPhone
  ) {
    lines.push(
      `📞 ${business.businessPhone}`
    );
  }

  if (
    business.whatsappNumber
  ) {
    lines.push(
      `💬 WhatsApp: ${business.whatsappNumber}`
    );
  }

  if (
    business.emailAddress
  ) {
    lines.push(
      `✉️ ${business.emailAddress}`
    );
  }

  if (
    business.websiteUrl
  ) {
    lines.push(
      `🌐 ${business.websiteUrl}`
    );
  }

  return lines
    .filter(Boolean)
    .join("\n");
}

/*
|--------------------------------------------------------------------------
| HASHTAGS
|--------------------------------------------------------------------------
*/

function createHashtags({
  business,
  content,
  festival,
}) {
  const values = [
    business.category,
    business.city,
    content.primaryKeyword,
    ...(content.secondaryKeywords ||
      []),
    festival?.name,
  ];

  const hashtags = values
    .flatMap((value) =>
      String(value || "")
        .split(",")
    )
    .map((value) =>
      value
        .trim()
        .replace(
          /[^a-zA-Z0-9\s]/g,
          ""
        )
        .replace(
          /\s+/g,
          ""
        )
    )
    .filter(Boolean)
    .map(
      (value) =>
        `#${value}`
    );

  return [
    "#BrandSync",
    ...hashtags,
  ].filter(
    (value, index, array) =>
      array.indexOf(value) ===
      index
  );
}

/*
|--------------------------------------------------------------------------
| LAYOUTS
|--------------------------------------------------------------------------
*/

const LAYOUTS = [
  {
    name: "center",

    logo: {
      x: 70,
      y: 55,
      width: 120,
      height: 120,
    },

    businessName: {
      x: 220,
      y: 95,
      width: 700,
      fontSize: 28,
      align: "left",
    },

    category: {
      x: 90,
      y: 315,
      width: 900,
      fontSize: 17,
      align: "center",
    },

    headline: {
      x: 90,
      y: 400,
      width: 900,
      maxChars: 28,
      maxLines: 3,
      fontSize: 48,
      lineHeight: 58,
      align: "center",
    },

    subtitle: {
      x: 110,
      y: 585,
      width: 860,
      maxChars: 52,
      maxLines: 4,
      fontSize: 22,
      lineHeight: 32,
      align: "center",
    },

    cta: {
      x: 390,
      y: 750,
      width: 300,
      height: 62,
      fontSize: 20,
    },

    footer: {
      x: 70,
      width: 900,
    },
  },

  {
    name: "left",

    logo: {
      x: 70,
      y: 55,
      width: 115,
      height: 115,
    },

    businessName: {
      x: 205,
      y: 95,
      width: 740,
      fontSize: 28,
      align: "left",
    },

    category: {
      x: 70,
      y: 310,
      width: 760,
      fontSize: 17,
      align: "left",
    },

    headline: {
      x: 70,
      y: 395,
      width: 820,
      maxChars: 28,
      maxLines: 3,
      fontSize: 47,
      lineHeight: 56,
      align: "left",
    },

    subtitle: {
      x: 70,
      y: 575,
      width: 800,
      maxChars: 48,
      maxLines: 4,
      fontSize: 22,
      lineHeight: 32,
      align: "left",
    },

    cta: {
      x: 70,
      y: 750,
      width: 280,
      height: 60,
      fontSize: 20,
    },

    footer: {
      x: 70,
      width: 900,
    },
  },

  {
    name: "right",

    logo: {
      x: 890,
      y: 55,
      width: 115,
      height: 115,
    },

    businessName: {
      x: 100,
      y: 95,
      width: 760,
      fontSize: 28,
      align: "right",
    },

    category: {
      x: 220,
      y: 310,
      width: 760,
      fontSize: 17,
      align: "right",
    },

    headline: {
      x: 190,
      y: 395,
      width: 790,
      maxChars: 28,
      maxLines: 3,
      fontSize: 47,
      lineHeight: 56,
      align: "right",
    },

    subtitle: {
      x: 210,
      y: 575,
      width: 770,
      maxChars: 48,
      maxLines: 4,
      fontSize: 22,
      lineHeight: 32,
      align: "right",
    },

    cta: {
      x: 720,
      y: 750,
      width: 280,
      height: 60,
      fontSize: 20,
    },

    footer: {
      x: 70,
      width: 900,
    },
  },
];

/*
|--------------------------------------------------------------------------
| RANDOM LAYOUT
|--------------------------------------------------------------------------
*/

function getRandomLayout(
  excludeLayout = null
) {
  let candidates =
    LAYOUTS.filter(
      (layout) =>
        layout.name !==
        excludeLayout
    );

  if (!candidates.length) {
    candidates = LAYOUTS;
  }

  const index =
    Math.floor(
      Math.random() *
        candidates.length
    );

  return candidates[index];
}

/*
|--------------------------------------------------------------------------
| SAFE COLOR
|--------------------------------------------------------------------------
*/

function safeColor(
  value,
  fallback
) {
  if (
    typeof value ===
      "string" &&
    /^#[0-9A-Fa-f]{6}$/.test(
      value
    )
  ) {
    return value;
  }

  return fallback;
}

/*
|--------------------------------------------------------------------------
| NUMBER
|--------------------------------------------------------------------------
*/

function safeNumber(
  value,
  fallback,
  min = 0,
  max = 1080
) {
  const number =
    Number(value);

  if (
    !Number.isFinite(
      number
    )
  ) {
    return fallback;
  }

  return Math.min(
    Math.max(
      number,
      min
    ),
    max
  );
}

/*
|--------------------------------------------------------------------------
| APPLY USER SETTINGS TO LAYOUT
|--------------------------------------------------------------------------
*/

function buildLayout({
  baseLayout,
  settings = {},
}) {
  const layout = {
    ...baseLayout,

    logo: {
      ...baseLayout.logo,
    },

    businessName: {
      ...baseLayout.businessName,
    },

    category: {
      ...baseLayout.category,
    },

    headline: {
      ...baseLayout.headline,
    },

    subtitle: {
      ...baseLayout.subtitle,
    },

    cta: {
      ...baseLayout.cta,
    },

    footer: {
      ...baseLayout.footer,
    },
  };

  /*
   * User controls
   */

  if (
    settings.businessNameX !==
    undefined
  ) {
    layout.businessName.x =
      safeNumber(
        settings.businessNameX,
        layout.businessName.x
      );
  }

  if (
    settings.businessNameY !==
    undefined
  ) {
    layout.businessName.y =
      safeNumber(
        settings.businessNameY,
        layout.businessName.y
      );
  }

  if (
    settings.headlineX !==
    undefined
  ) {
    layout.headline.x =
      safeNumber(
        settings.headlineX,
        layout.headline.x
      );
  }

  if (
    settings.headlineY !==
    undefined
  ) {
    layout.headline.y =
      safeNumber(
        settings.headlineY,
        layout.headline.y
      );
  }

  if (
    settings.subtitleX !==
    undefined
  ) {
    layout.subtitle.x =
      safeNumber(
        settings.subtitleX,
        layout.subtitle.x
      );
  }

  if (
    settings.subtitleY !==
    undefined
  ) {
    layout.subtitle.y =
      safeNumber(
        settings.subtitleY,
        layout.subtitle.y
      );
  }

  if (
    settings.logoX !==
    undefined
  ) {
    layout.logo.x =
      safeNumber(
        settings.logoX,
        layout.logo.x,
        0,
        960
      );
  }

  if (
    settings.logoY !==
    undefined
  ) {
    layout.logo.y =
      safeNumber(
        settings.logoY,
        layout.logo.y,
        0,
        960
      );
  }

  if (
    settings.ctaX !==
    undefined
  ) {
    layout.cta.x =
      safeNumber(
        settings.ctaX,
        layout.cta.x,
        0,
        780
      );
  }

  if (
    settings.ctaY !==
    undefined
  ) {
    layout.cta.y =
      safeNumber(
        settings.ctaY,
        layout.cta.y
      );
  }

  return layout;
}

/*
|--------------------------------------------------------------------------
| OVERLAY SVG
|--------------------------------------------------------------------------
*/

function createOverlaySvg({
  business,
  content,
  layout,
  settings,
}) {
  const businessName =
    business.businessName ||
    business.name ||
    "Your Business";

  const address =
    business.shippingAddress ||
    business.city ||
    "";

  const phone =
    business.businessPhone ||
    business.whatsappNumber ||
    "";

  const website =
    business.websiteUrl ||
    "";

  const brandColor =
    safeColor(
      settings?.accentColor,
      business.brandColor ||
        "#3182ce"
    );

  const textColor =
    safeColor(
      settings?.textColor,
      "#111827"
    );

  const secondaryTextColor =
    safeColor(
      settings?.secondaryTextColor,
      "#475569"
    );

  /*
   * Business name
   */
  const businessNameSvg =
    createTextLines({
      text:
        businessName,

      x:
        layout.businessName.x,

      y:
        layout.businessName.y,

      width:
        layout.businessName.width,

      maxChars: 28,

      maxLines: 2,

      fontSize:
        layout.businessName.fontSize,

      lineHeight: 34,

      fill:
        textColor,

      weight:
        800,

      align:
        layout.businessName.align,
    });

  /*
   * Category
   */
  const categorySvg =
    createTextLines({
      text:
        String(
          business.category ||
            ""
        ).toUpperCase(),

      x:
        layout.category.x,

      y:
        layout.category.y,

      width:
        layout.category.width,

      maxChars: 45,

      maxLines: 1,

      fontSize:
        layout.category.fontSize,

      lineHeight: 22,

      fill:
        brandColor,

      weight:
        800,

      align:
        layout.category.align,
    });

  /*
   * Headline
   */
  const headlineSvg =
    createTextLines({
      text:
        content.headline,

      x:
        layout.headline.x,

      y:
        layout.headline.y,

      width:
        layout.headline.width,

      maxChars:
        layout.headline.maxChars,

      maxLines:
        layout.headline.maxLines,

      fontSize:
        layout.headline.fontSize,

      lineHeight:
        layout.headline.lineHeight,

      fill:
        textColor,

      weight:
        900,

      align:
        layout.headline.align,
    });

  /*
   * Subtitle
   */
  const subtitleSvg =
    createTextLines({
      text:
        content.subtitle,

      x:
        layout.subtitle.x,

      y:
        layout.subtitle.y,

      width:
        layout.subtitle.width,

      maxChars:
        layout.subtitle.maxChars,

      maxLines:
        layout.subtitle.maxLines,

      fontSize:
        layout.subtitle.fontSize,

      lineHeight:
        layout.subtitle.lineHeight,

      fill:
        secondaryTextColor,

      weight:
        500,

      align:
        layout.subtitle.align,
    });

  /*
   * CTA
   */
  const cta =
    layout.cta;

  const ctaSvg =
    content.cta
      ? `
        <rect
          x="${cta.x}"
          y="${cta.y}"
          width="${cta.width}"
          height="${cta.height}"
          rx="30"
          fill="${escapeXml(
            brandColor
          )}"
        />

        <text
          x="${
            cta.x +
            cta.width / 2
          }"
          y="${
            cta.y +
            cta.height / 2 +
            cta.fontSize / 3
          }"
          text-anchor="middle"
          font-family="Arial, Helvetica, sans-serif"
          font-size="${cta.fontSize}px"
          font-weight="800"
          fill="#ffffff"
        >
          ${escapeXml(
            content.cta
          )}
        </text>
      `
      : "";

  /*
   * Footer
   */
  const footerAddress =
    address
      ? `📍 ${address}`
      : "";

  const footerPhone =
    phone
      ? `📞 ${phone}`
      : "";

  const footerWebsite =
    website
      ? `🌐 ${website}`
      : "";

  return `
    <svg
      width="1080"
      height="1080"
      viewBox="0 0 1080 1080"
      xmlns="http://www.w3.org/2000/svg"
    >

      ${businessNameSvg}

      ${categorySvg}

      ${headlineSvg}

      ${subtitleSvg}

      ${ctaSvg}

      ${
        footerAddress
          ? `
            <text
              x="${layout.footer.x}"
              y="935"
              font-family="Arial, Helvetica, sans-serif"
              font-size="17px"
              font-weight="600"
              fill="${escapeXml(
                secondaryTextColor
              )}"
            >
              ${escapeXml(
                footerAddress
              )}
            </text>
          `
          : ""
      }

      ${
        footerPhone
          ? `
            <text
              x="${layout.footer.x}"
              y="970"
              font-family="Arial, Helvetica, sans-serif"
              font-size="17px"
              font-weight="600"
              fill="${escapeXml(
                secondaryTextColor
              )}"
            >
              ${escapeXml(
                footerPhone
              )}
            </text>
          `
          : ""
      }

      ${
        footerWebsite
          ? `
            <text
              x="${layout.footer.x}"
              y="1005"
              font-family="Arial, Helvetica, sans-serif"
              font-size="16px"
              font-weight="700"
              fill="${escapeXml(
                brandColor
              )}"
            >
              ${escapeXml(
                footerWebsite
              )}
            </text>
          `
          : ""
      }

    </svg>
  `;
}

/*
|--------------------------------------------------------------------------
| LOGO
|--------------------------------------------------------------------------
*/

async function getLogoBuffer(
  business
) {
  if (!business.logoUrl) {
    return null;
  }

  try {
    const response =
      await fetch(
        business.logoUrl,
        {
          cache:
            "no-store",
        }
      );

    if (!response.ok) {
      console.warn(
        "BUSINESS LOGO REQUEST FAILED:",
        response.status
      );

      return null;
    }

    return Buffer.from(
      await response.arrayBuffer()
    );
  } catch (error) {
    console.error(
      "BUSINESS LOGO ERROR:",
      error
    );

    return null;
  }
}

/*
|--------------------------------------------------------------------------
| FINAL POSTER
|--------------------------------------------------------------------------
*/

async function createFinalPoster({
  business,
  content,
  layout,
  backgroundKey,
  settings,
}) {
  /*
   * Background comes from your public R2
   * background URL through getBackgroundBuffer.
   */
  const backgroundBuffer =
    await getBackgroundBuffer(
      backgroundKey
    );

  if (
    !backgroundBuffer ||
    !backgroundBuffer.length
  ) {
    throw new Error(
      `Background image could not be loaded: ${backgroundKey}`
    );
  }

  /*
   * Dynamic text layer
   */
  const overlaySvg =
    createOverlaySvg({
      business,
      content,
      layout,
      settings,
    });

  const layers = [
    {
      input:
        Buffer.from(
          overlaySvg
        ),

      left: 0,

      top: 0,
    },
  ];

  /*
   * Logo
   */
  const logoBuffer =
    await getLogoBuffer(
      business
    );

  if (logoBuffer) {
    try {
      const logo =
        await sharp(
          logoBuffer
        )
          .resize({
            width:
              layout.logo.width,

            height:
              layout.logo.height,

            fit:
              "contain",

            background: {
              r: 255,
              g: 255,
              b: 255,
              alpha: 0,
            },
          })
          .png()
          .toBuffer();

      layers.push({
        input:
          logo,

        left:
          layout.logo.x,

        top:
          layout.logo.y,
      });
    } catch (error) {
      console.error(
        "LOGO PROCESS ERROR:",
        error
      );
    }
  }

  /*
   * Render PNG
   */
  return sharp(
    backgroundBuffer
  )
    .resize(
      1080,
      1080,
      {
        fit: "cover",
        position: "centre",
      }
    )
    .composite(
      layers
    )
    .png({
      compressionLevel: 8,
      quality: 100,
    })
    .toBuffer();
}

/*
|--------------------------------------------------------------------------
| RESOLVE CONTENT
|--------------------------------------------------------------------------
*/

function resolveContent({
  business,
  festival,
  postNumber,
  date,
  customContent,
}) {
  /*
   * When Apply Changes sends edited
   * headline/subtitle/cta, preserve them.
   */
  if (
    customContent &&
    typeof customContent ===
      "object" &&
    (
      customContent.headline ||
      customContent.subtitle ||
      customContent.cta
    )
  ) {
    const primaryKeyword =
      customContent.primaryKeyword ||
      getBusinessKeyword(
        business
      );

    return {
      postType:
        customContent.postType ||
        (
          festival
            ? "festival"
            : "custom"
        ),

      headline:
        customContent.headline ||
        "Today's Update",

      subtitle:
        customContent.subtitle ||
        "",

      cta:
        customContent.cta ||
        "Contact Us",

      primaryKeyword,

      secondaryKeywords:
        Array.isArray(
          customContent.secondaryKeywords
        )
          ? customContent.secondaryKeywords
          : [],
    };
  }

  /*
   * Festival
   */
  if (festival) {
    return createFestivalContent({
      business,
      festival,
      postNumber,
    });
  }

  /*
   * Normal
   */
  return createNormalContent({
    business,
    date,
    postNumber,
  });
}

/*
|--------------------------------------------------------------------------
| PICK BACKGROUND
|--------------------------------------------------------------------------
*/

async function pickBackground({
  settings,
  previousBackgroundKey,
}) {
  /*
   * USER UPLOADED BACKGROUND
   */
  if (
    settings?.backgroundMode ===
      "custom" &&
    settings?.backgroundKey
  ) {
    return settings.backgroundKey;
  }

  /*
   * RANDOM BRANDSYNC BACKGROUND
   */
  let selected =
    await getRandomBackgroundKey(
      previousBackgroundKey
    );

  /*
   * Make sure Post 1 and Post 2
   * don't get the same background.
   */
  let attempts = 0;

  while (
    selected ===
      previousBackgroundKey &&
    attempts < 5
  ) {
    selected =
      await getRandomBackgroundKey(
        previousBackgroundKey
      );

    attempts++;
  }

  return selected;
}

/*
|--------------------------------------------------------------------------
| MAIN API
|--------------------------------------------------------------------------
*/

export async function POST(
  request
) {
  try {
    const body =
      await request
        .json()
        .catch(
          () => ({})
        );

    const businessId =
      Number(
        body.businessId
      );

    /*
     * NO MAXIMUM LIMIT.
     *
     * Default = 2.
     */
    const postCount = Math.max(
      1,
      Number(
        body.postCount
      ) || 2
    );

    const regenerate =
      Boolean(
        body.regenerate
      );

    const regeneratePostNumber =
      body.regeneratePostNumber
        ? Number(
            body.regeneratePostNumber
          )
        : null;

    const customContent =
      body.content || null;

    const incomingSettings =
      body.settings || {};

    /*
     * --------------------------------------------------------
     * VALIDATE BUSINESS
     * --------------------------------------------------------
     */

    if (
      !businessId ||
      Number.isNaN(
        businessId
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "businessId is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * --------------------------------------------------------
     * BUSINESS
     * --------------------------------------------------------
     */

    const [
      business,
    ] = await db
      .select()
      .from(
        businesses
      )
      .where(
        eq(
          businesses.id,
          businessId
        )
      )
      .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Business not found.",
        },
        {
          status: 404,
        }
      );
    }

    /*
     * --------------------------------------------------------
     * DATE
     * --------------------------------------------------------
     */

    const today =
      getIndiaDate();

    /*
     * --------------------------------------------------------
     * FESTIVAL
     * --------------------------------------------------------
     */

    const [
      festival,
    ] = await db
      .select()
      .from(
        festivals
      )
      .where(
        and(
          eq(
            festivals.festivalDate,
            today
          ),
          eq(
            festivals.isActive,
            true
          )
        )
      )
      .limit(1);

    /*
     * --------------------------------------------------------
     * EXISTING POSTS
     * --------------------------------------------------------
     */

    const existingPosts =
      await db
        .select()
        .from(
          brandPosts
        )
        .where(
          and(
            eq(
              brandPosts.businessId,
              businessId
            ),
            eq(
              brandPosts.postDate,
              today
            )
          )
        );

    /*
     * --------------------------------------------------------
     * IMPORTANT
     *
     * NO "ALREADY EXISTS" RETURN HERE.
     *
     * This is the main fix.
     *
     * Every POST to this endpoint is
     * allowed to generate/replace posts.
     * --------------------------------------------------------
     */

    /*
     * --------------------------------------------------------
     * Which post numbers should be generated?
     *
     * Regenerate selected:
     *   only selected number.
     *
     * Normal generation:
     *   post 1..postCount.
     * --------------------------------------------------------
     */

    const postNumbers =
      regenerate &&
      regeneratePostNumber
        ? [
            regeneratePostNumber,
          ]
        : Array.from(
            {
              length:
                postCount,
            },
            (_, index) =>
              index + 1
          );

    /*
     * --------------------------------------------------------
     * SORT EXISTING
     * --------------------------------------------------------
     */

    const sortedExisting =
      [...existingPosts].sort(
        (a, b) =>
          Number(
            a.postNumber || 1
          ) -
          Number(
            b.postNumber || 1
          )
      );

    /*
     * Previous background used by
     * another post.
     */
    let previousBackgroundKey =
      null;

    const generatedPosts =
      [];

    /*
     * --------------------------------------------------------
     * GENERATE
     * --------------------------------------------------------
     */

    for (
      const postNumber of
        postNumbers
    ) {
      const existingPost =
        sortedExisting.find(
          (item) =>
            Number(
              item.postNumber
            ) ===
            Number(
              postNumber
            )
        );

      /*
       * For regenerate, we NEVER reuse
       * the existing image/content.
       *
       * This is the second major fix.
       */

      /*
       * ------------------------------------------------------
       * CONTENT
       * ------------------------------------------------------
       */

      let customForThisPost =
        null;

      /*
       * If page is applying changes to
       * selected post, use its edited text.
       */
      if (
        regenerate &&
        regeneratePostNumber ===
          postNumber
      ) {
        customForThisPost =
          customContent;
      }

      const content =
        resolveContent({
          business,
          festival,
          postNumber,
          date: today,
          customContent:
            customForThisPost,
        });

      /*
       * ------------------------------------------------------
       * CAPTION
       * ------------------------------------------------------
       */

      const caption =
        createCaption({
          business,
          content,
          festival,
        });

      /*
       * ------------------------------------------------------
       * HASHTAGS
       * ------------------------------------------------------
       */

      const hashtags =
        createHashtags({
          business,
          content,
          festival,
        });

      /*
       * ------------------------------------------------------
       * LAYOUT
       *
       * If the user passes layoutStyle
       * we use it.
       *
       * Otherwise randomize.
       * ------------------------------------------------------
       */

      let baseLayout =
        getRandomLayout(
          postNumber === 2
            ? null
            : undefined
        );

      const requestedLayout =
        incomingSettings.layout;

      if (
        requestedLayout &&
        requestedLayout !==
          "auto" &&
        requestedLayout !==
          "custom" &&
        requestedLayout !==
          "random"
      ) {
        const matchingLayout =
          LAYOUTS.find(
            (layout) =>
              layout.name ===
              requestedLayout
          );

        if (
          matchingLayout
        ) {
          baseLayout =
            matchingLayout;
        }
      }

      const layout =
        buildLayout({
          baseLayout,
          settings:
            incomingSettings,
        });

      /*
       * ------------------------------------------------------
       * BACKGROUND
       * ------------------------------------------------------
       */

      const backgroundKey =
        await pickBackground({
          settings:
            incomingSettings,

          previousBackgroundKey,
        });

      previousBackgroundKey =
        backgroundKey;

      /*
       * ------------------------------------------------------
       * RENDER PNG
       * ------------------------------------------------------
       */

      const finalImage =
        await createFinalPoster({
          business,

          content,

          layout,

          backgroundKey,

          settings:
            incomingSettings,
        });

      if (
        !finalImage ||
        finalImage.length ===
          0
      ) {
        throw new Error(
          `Poster renderer returned an empty image for post ${postNumber}.`
        );
      }

      /*
       * ------------------------------------------------------
       * UNIQUE R2 NAME
       *
       * Every regeneration gets a brand
       * new object.
       *
       * This eliminates stale preview/cache.
       * ------------------------------------------------------
       */

      const [
        year,
        month,
        day,
      ] = today.split(
        "-"
      );

      const version =
        `${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 8)}`;

      const r2ObjectKey =
        `generated/business/${businessId}/${year}/${month}/${day}-post-${postNumber}-${version}.png`;

      /*
       * ------------------------------------------------------
       * UPLOAD
       * ------------------------------------------------------
       */

      await uploadToR2({
        key:
          r2ObjectKey,

        body:
          finalImage,

        contentType:
          "image/png",

        cacheControl:
          "no-cache, no-store, must-revalidate",
      });

      /*
       * ------------------------------------------------------
       * DATABASE
       * ------------------------------------------------------
       */

      let savedPost;

      /*
       * Design fields.
       *
       * These will be saved only if your schema
       * contains these columns.
       */
      const designFields = {
        backgroundR2Key:
          backgroundKey,

        layoutStyle:
          layout.name,

        /*
         * These fields assume you added them
         * to brand_posts:
         *
         * textColor
         * secondaryTextColor
         * accentColor
         * headlineX
         * headlineY
         * subtitleX
         * subtitleY
         * businessNameX
         * businessNameY
         * logoX
         * logoY
         * ctaX
         * ctaY
         */
        textColor:
          safeColor(
            incomingSettings.textColor,
            "#111827"
          ),

        secondaryTextColor:
          safeColor(
            incomingSettings.secondaryTextColor,
            "#475569"
          ),

        accentColor:
          safeColor(
            incomingSettings.accentColor,
            business.brandColor ||
              "#3182ce"
          ),

        headlineX:
          safeNumber(
            incomingSettings.headlineX,
            layout.headline.x
          ),

        headlineY:
          safeNumber(
            incomingSettings.headlineY,
            layout.headline.y
          ),

        subtitleX:
          safeNumber(
            incomingSettings.subtitleX,
            layout.subtitle.x
          ),

        subtitleY:
          safeNumber(
            incomingSettings.subtitleY,
            layout.subtitle.y
          ),

        businessNameX:
          safeNumber(
            incomingSettings.businessNameX,
            layout.businessName.x
          ),

        businessNameY:
          safeNumber(
            incomingSettings.businessNameY,
            layout.businessName.y
          ),

        logoX:
          safeNumber(
            incomingSettings.logoX,
            layout.logo.x,
            0,
            960
          ),

        logoY:
          safeNumber(
            incomingSettings.logoY,
            layout.logo.y,
            0,
            960
          ),

        ctaX:
          safeNumber(
            incomingSettings.ctaX,
            layout.cta.x,
            0,
            780
          ),

        ctaY:
          safeNumber(
            incomingSettings.ctaY,
            layout.cta.y
          ),
      };

      if (
        existingPost
      ) {
        /*
         * Replace the current Post 1/2.
         */
        const [
          updatedPost,
        ] = await db
          .update(
            brandPosts
          )
          .set({
            postType:
              content.postType,

            festivalId:
              festival?.id ||
              null,

            headline:
              content.headline,

            subtitle:
              content.subtitle,

            caption,

            hashtags,

            primaryKeyword:
              content.primaryKeyword ||
              null,

            secondaryKeywords:
              content.secondaryKeywords ||
              [],

            cta:
              content.cta ||
              null,

            r2ObjectKey,

            status:
              "generated",

            errorMessage:
              null,

            updatedAt:
              new Date(),

            ...designFields,
          })
          .where(
            eq(
              brandPosts.id,
              existingPost.id
            )
          )
          .returning();

        savedPost =
          updatedPost;
      } else {
        /*
         * Create new Post 1/2/etc.
         */
        const [
          insertedPost,
        ] = await db
          .insert(
            brandPosts
          )
          .values({
            businessId,

            postDate:
              today,

            postNumber,

            postType:
              content.postType,

            templateId:
              null,

            festivalId:
              festival?.id ||
              null,

            headline:
              content.headline,

            subtitle:
              content.subtitle,

            caption,

            hashtags,

            primaryKeyword:
              content.primaryKeyword ||
              null,

            secondaryKeywords:
              content.secondaryKeywords ||
              [],

            cta:
              content.cta ||
              null,

            r2ObjectKey,

            status:
              "generated",

            errorMessage:
              null,

            ...designFields,
          })
          .returning();

        savedPost =
          insertedPost;
      }

      /*
       * ------------------------------------------------------
       * NEW SIGNED URL
       * ------------------------------------------------------
       */

      const imageUrl =
        await getR2SignedUrl(
          r2ObjectKey,
          900
        );

      generatedPosts.push({
        ...savedPost,

        imageUrl,

        imageType:
          "image/png",

        imageSize:
          finalImage.length,

        generatedAt:
          new Date().toISOString(),
      });
    }

    /*
     * --------------------------------------------------------
     * RETURN
     * --------------------------------------------------------
     */

    /*
     * If selected regeneration was requested,
     * also return the other existing posts so
     * the page can immediately display both.
     */
    let allTodayPosts =
      [];

    if (
      regenerate &&
      regeneratePostNumber
    ) {
      const refreshedPosts =
        await db
          .select()
          .from(
            brandPosts
          )
          .where(
            and(
              eq(
                brandPosts.businessId,
                businessId
              ),
              eq(
                brandPosts.postDate,
                today
              )
            )
          );

      allTodayPosts =
        await Promise.all(
          refreshedPosts
            .sort(
              (a, b) =>
                Number(
                  a.postNumber ||
                    1
                ) -
                Number(
                  b.postNumber ||
                    1
                )
            )
            .map(
              async (post) => ({
                ...post,

                imageUrl:
                  post.r2ObjectKey
                    ? await getR2SignedUrl(
                        post.r2ObjectKey,
                        900
                      )
                    : null,
              })
            )
        );
    } else {
      allTodayPosts =
        generatedPosts.sort(
          (a, b) =>
            Number(
              a.postNumber
            ) -
            Number(
              b.postNumber
            )
        );
    }

    return NextResponse.json({
      success: true,

      generated: true,

      regenerate,

      regeneratePostNumber,

      date: today,

      festival: festival
        ? {
            id:
              festival.id,

            name:
              festival.name,

            date:
              festival.festivalDate,

            greeting:
              festival.greeting,
          }
        : null,

      business: {
        id:
          business.id,

        businessName:
          business.businessName,

        category:
          business.category,

        city:
          business.city,

        state:
          business.state,
      },

      posts:
        allTodayPosts,

      message:
        regenerate
          ? `Post ${regeneratePostNumber || ""} regenerated successfully.`
          : `${postNumbers.length} post(s) generated successfully.`,
    });
  } catch (error) {
    console.error(
      "BRANDPOST GENERATE ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,

        error:
          error?.message ||
          "Failed to generate BrandSync posts.",

        details:
          process.env.NODE_ENV ===
          "development"
            ? String(error?.stack || "")
            : undefined,
      },
      {
        status: 500,
      }
    );
  }
}