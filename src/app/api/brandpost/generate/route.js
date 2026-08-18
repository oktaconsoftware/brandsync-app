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
| XML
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

/*
|--------------------------------------------------------------------------
| TEXT WRAP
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

  return lines.slice(
    0,
    maxLines
  );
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
    finalX = x + width / 2;
    anchor = "middle";
  }

  if (align === "right") {
    finalX = x + width;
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
        >
          ${escapeXml(line)}
        </text>
      `
    )
    .join("");
}

/*
|--------------------------------------------------------------------------
| CONTENT LIBRARY
|--------------------------------------------------------------------------
|
| No AI yet.
| This gives different business-related content.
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
| REPLACE BUSINESS VARIABLES
|--------------------------------------------------------------------------
*/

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
    business.autoKeywords
      ? String(
          business.autoKeywords
        )
          .split(",")[0]
          ?.trim() ||
        category
      : category;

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
| HASH
|--------------------------------------------------------------------------
*/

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
| NORMAL CONTENT
|--------------------------------------------------------------------------
*/

function createNormalContent({
  business,
  date,
  postNumber,
}) {
  const seed =
    `${business.id}-${date}-${postNumber}`;

  const startIndex =
    hashString(seed) %
    NORMAL_CONTENT.length;

  /*
   * Rotate the library based on:
   * business + date + post number.
   */
  const ordered = [
    ...NORMAL_CONTENT.slice(
      startIndex
    ),
    ...NORMAL_CONTENT.slice(
      0,
      startIndex
    ),
  ];

  const selected =
    ordered[0];

  const secondaryKeywords =
    [
      business.autoKeywords,
      business.category,
      business.city
        ? `${business.category || ""} ${business.city}`
        : null,
    ]
      .flatMap(
        (value) =>
          String(value || "")
            .split(",")
            .map((item) =>
              item.trim()
            )
      )
      .filter(Boolean)
      .slice(0, 5);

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

  const keywords =
    [
      business.autoKeywords,
      category,
      city
        ? `${category} ${city}`
        : null,
      festival.name,
    ]
      .flatMap(
        (value) =>
          String(value || "")
            .split(",")
            .map((item) =>
              item.trim()
            )
      )
      .filter(Boolean)
      .slice(0, 5);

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
      `Celebrating this special occasion with our customers and community in ${city || "our community"}.`,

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
    business.websiteUrl
  ) {
    lines.push(
      `🌐 ${business.websiteUrl}`
    );
  }

  return lines
    .filter(
      (item) =>
        item !== null &&
        item !== undefined &&
        item !== ""
    )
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
      (value) => `#${value}`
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
|
| Each generated post gets a different
| placement style.
|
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
      align: "left",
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
      align: "left",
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
      align: "left",
    },
  },
];

function getLayout({
  postNumber,
  businessId,
  date,
}) {
  const seed =
    `${businessId}-${date}-${postNumber}`;

  return LAYOUTS[
    hashString(seed) %
      LAYOUTS.length
  ];
}

/*
|--------------------------------------------------------------------------
| PICK RANDOM BACKGROUND
|--------------------------------------------------------------------------
*/

async function pickBackground(
  previousKey = null
) {
  let key =
    await getRandomBackgroundKey();

  /*
   * Try to avoid same background
   * for Post 1 and Post 2.
   */
  let attempts = 0;

  while (
    key === previousKey &&
    attempts < 5
  ) {
    key =
      await getRandomBackgroundKey();

    attempts++;
  }

  return key;
}

/*
|--------------------------------------------------------------------------
| CREATE OVERLAY
|--------------------------------------------------------------------------
*/

function createOverlaySvg({
  business,
  content,
  layout,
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
    /^#[0-9A-Fa-f]{6}$/.test(
      business.brandColor ||
        ""
    )
      ? business.brandColor
      : "#3182ce";

  const category =
    business.category ||
    "";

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
        "#111827",
      weight:
        800,
      align:
        layout.businessName.align,
    });

  const categorySvg =
    createTextLines({
      text:
        String(
          category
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
        "#111827",
      weight:
        900,
      align:
        layout.headline.align,
    });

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
        "#475569",
      weight:
        500,
      align:
        layout.subtitle.align,
    });

  const cta = layout.cta;

  const ctaSvg = content.cta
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
              fill="#334155"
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
              fill="#334155"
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
| DOWNLOAD BUSINESS LOGO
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
      return null;
    }

    return Buffer.from(
      await response.arrayBuffer()
    );
  } catch (error) {
    console.error(
      "LOGO FETCH ERROR:",
      error
    );

    return null;
  }
}

/*
|--------------------------------------------------------------------------
| CREATE FINAL POSTER
|--------------------------------------------------------------------------
*/

async function createFinalPoster({
  business,
  content,
  layout,
  backgroundKey,
}) {
  /*
   * Get selected background
   */
const backgroundBuffer =
  await getBackgroundBuffer(
    backgroundKey
  );

  if (!backgroundBuffer) {
    throw new Error(
      "Background image could not be loaded."
    );
  }

  /*
   * Overlay
   */
  const overlaySvg =
    createOverlaySvg({
      business,
      content,
      layout,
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
   * Business logo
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
            fit: "contain",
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
        input: logo,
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
   * Final WebP
   */
  return sharp(
    backgroundBuffer
  )
    .resize(1080, 1080, {
      fit: "cover",
      position: "centre",
    })
    .composite(
      layers
    )
    .webp({
      quality: 88,
    })
    .toBuffer();
}

/*
|--------------------------------------------------------------------------
| POST /api/brandpost/generate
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

    const requestedCount =
      Number(
        body.postCount
      ) || 2;

    /*
     * BrandSync always creates
     * maximum 2 posts/day.
     */
    const postCount =
      Math.min(
        Math.max(
          requestedCount,
          1
        ),
        2
      );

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
     * TODAY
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
     * GET EXISTING POSTS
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
     * If today's 2 posts already exist,
     * return them.
     * This prevents refresh from creating
     * new content.
     * --------------------------------------------------------
     */

    if (
      existingPosts.length >=
      postCount
    ) {
      const resultPosts =
        [];

      for (
        const post of existingPosts
          .sort(
            (a, b) =>
              a.postNumber -
              b.postNumber
          )
      ) {
        let imageUrl =
          null;

        if (
          post.r2ObjectKey
        ) {
          imageUrl =
            await getR2SignedUrl(
              post.r2ObjectKey,
              900
            );
        }

        resultPosts.push({
          ...post,
          imageUrl,
        });
      }

      return NextResponse.json({
        success: true,
        alreadyExists: true,
        generated: false,
        date: today,
        posts: resultPosts,
      });
    }

    /*
     * --------------------------------------------------------
     * Generate missing posts
     * --------------------------------------------------------
     */

    const generatedPosts =
      [];

    let previousBackground =
      null;

    for (
      let postNumber = 1;
      postNumber <=
        postCount;
      postNumber++
    ) {
      /*
       * Check if this specific post
       * already exists.
       */
      const existingPost =
        existingPosts.find(
          (item) =>
            Number(
              item.postNumber
            ) ===
            postNumber
        );

      /*
       * If the post already exists
       * and has an image, return it.
       */
      if (
        existingPost &&
        existingPost.r2ObjectKey
      ) {
        const imageUrl =
          await getR2SignedUrl(
            existingPost.r2ObjectKey,
            900
          );

        generatedPosts.push({
          ...existingPost,
          imageUrl,
        });

        previousBackground =
          existingPost.backgroundR2Key ||
          null;

        continue;
      }

      /*
       * ------------------------------------------------------
       * Content
       * ------------------------------------------------------
       */

      const content =
        festival
          ? createFestivalContent({
              business,
              festival,
              postNumber,
            })
          : createNormalContent({
              business,
              date: today,
              postNumber,
            });

      /*
       * ------------------------------------------------------
       * Caption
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
       * Hashtags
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
       * Layout
       * ------------------------------------------------------
       */

      const layout =
        getLayout({
          businessId,
          date: today,
          postNumber,
        });

      /*
       * ------------------------------------------------------
       * Background
       * ------------------------------------------------------
       */

      const backgroundKey =
        await pickBackground(
          previousBackground
        );

      previousBackground =
        backgroundKey;

      /*
       * ------------------------------------------------------
       * Render
       * ------------------------------------------------------
       */

      const finalImage =
        await createFinalPoster({
          business,
          content,
          layout,
          backgroundKey,
        });

      if (
        !finalImage ||
        finalImage.length ===
          0
      ) {
        throw new Error(
          `Failed to generate poster ${postNumber}.`
        );
      }

      /*
       * ------------------------------------------------------
       * R2 final key
       * ------------------------------------------------------
       */

      const [
        year,
        month,
        day,
      ] = today.split(
        "-"
      );

      const r2ObjectKey =
        `generated/business/${businessId}/${year}/${month}/${day}-${postNumber}.webp`;

      /*
       * ------------------------------------------------------
       * Upload
       * ------------------------------------------------------
       */

      await uploadToR2({
        key:
          r2ObjectKey,

        body:
          finalImage,

        contentType:
          "image/webp",

        cacheControl:
          "public, max-age=31536000, immutable",
      });

      /*
       * ------------------------------------------------------
       * Save database
       * ------------------------------------------------------
       */

      let savedPost;

      if (
        existingPost
      ) {
        const [
          updated,
        ] = await db
          .update(
            brandPosts
          )
          .set({
            postNumber,

            postType:
              content.postType,

            festivalId:
              festival?.id ||
              null,

            backgroundR2Key:
              backgroundKey,

            layoutStyle:
              layout.name,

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
          })
          .where(
            eq(
              brandPosts.id,
              existingPost.id
            )
          )
          .returning();

        savedPost =
          updated;
      } else {
        const [
          inserted,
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

            backgroundR2Key:
              backgroundKey,

            layoutStyle:
              layout.name,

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
          })
          .returning();

        savedPost =
          inserted;
      }

      /*
       * ------------------------------------------------------
       * Signed URL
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
      });
    }

    /*
     * --------------------------------------------------------
     * RESULT
     * --------------------------------------------------------
     */

    return NextResponse.json({
      success: true,

      alreadyExists: false,

      generated: true,

      date: today,

      festival: festival
        ? {
            id:
              festival.id,

            name:
              festival.name,

            date:
              festival.festivalDate,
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
        generatedPosts.sort(
          (a, b) =>
            a.postNumber -
            b.postNumber
        ),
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
          "Failed to generate today's BrandSync posts.",
      },
      {
        status: 500,
      }
    );
  }
}