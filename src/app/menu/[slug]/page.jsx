// import { db } from "@/db";
// import { businesses, menus } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { notFound } from "next/navigation";
// import PublicMenuClient from "./PublicMenuClient";
// import { getR2Object } from "@/lib/r2";

// export const dynamic = "force-dynamic";

// function slugify(text) {
//   if (!text) return "";
//   return text
//     .toString()
//     .toLowerCase()
//     .trim()
//     .replace(/\s+/g, "-")
//     .replace(/[^\w\-]+/g, "")
//     .replace(/\-\-+/g, "-")
//     .replace(/^-+/, "")
//     .replace(/-+$/, "");
// }

// export async function generateMetadata({ params }) {
//   const { slug } = await params;
//   let [biz] = await db
//     .select()
//     .from(businesses)
//     .where(eq(businesses.slug, slug))
//     .limit(1);

//   if (!biz && !isNaN(Number(slug))) {
//     [biz] = await db
//       .select()
//       .from(businesses)
//       .where(eq(businesses.id, Number(slug)))
//       .limit(1);
//   }

//   if (!biz) return { title: "Digital Menu" };

//   return {
//     title: `${biz.businessName || biz.ownerName || "Digital"} Menu | BrandSync`,
//     description: `Explore the digital menu for ${biz.businessName || biz.ownerName}. Scan to view items, prices, and specials.`,
//     openGraph: {
//       title: `${biz.businessName || biz.ownerName} — Digital Menu`,
//       description: `View items and prices for ${biz.businessName || biz.ownerName}.`,
//     },
//   };
// }

// export default async function PublicMenuPage({ params }) {
//   const { slug } = await params;

//   // 1. Fetch business by slug or numeric ID
//   let [biz] = await db
//     .select()
//     .from(businesses)
//     .where(eq(businesses.slug, slug))
//     .limit(1);

//   if (!biz && !isNaN(Number(slug))) {
//     [biz] = await db
//       .select()
//       .from(businesses)
//       .where(eq(businesses.id, Number(slug)))
//       .limit(1);
//   }

//   // Fallback: match by slugified businessName
//   if (!biz) {
//     const allBiz = await db.select().from(businesses);
//     biz = allBiz.find(
//       (b) =>
//         b.slug === slug ||
//         (b.businessName && slugify(b.businessName) === slug) ||
//         String(b.id) === slug
//     );
//   }

//   if (!biz) notFound();

//   // 2. Fetch menu items directly from R2 key: menus/[slug].json
//   let rawItems = [];
//   let savedTheme = "theme11";

//   const r2Key = `menus/${biz.slug || String(biz.id)}.json`;
//   try {
//     const r2Buffer = await getR2Object(r2Key);
//     const menuData = JSON.parse(r2Buffer.toString("utf-8"));
//     rawItems = menuData.menus || [];
//     savedTheme = menuData.theme || "theme11";
//   } catch (r2Err) {
//     // If not in R2 yet, fall back to checking legacy database table if available
//     try {
//       rawItems = await db
//         .select()
//         .from(menus)
//         .where(eq(menus.businessId, biz.id));
//       savedTheme = rawItems.find((i) => i.theme)?.theme || "theme11";
//     } catch (e) {
//       rawItems = [];
//     }
//   }

//   // Group items by category
//   const categories = Object.values(
//     rawItems.reduce((acc, item) => {
//       if (!acc[item.menuId]) {
//         acc[item.menuId] = {
//           menuId: item.menuId,
//           menuName: item.menuName,
//           items: [],
//         };
//       }
//       acc[item.menuId].items.push(item);
//       return acc;
//     }, {})
//   );

//   return (
//     <PublicMenuClient
//       businessName={biz.businessName || biz.ownerName || "Our Business"}
//       logoUrl={biz.logoUrl || ""}
//       themeId={savedTheme}
//       categories={categories}
//       slug={biz.slug || String(biz.id)}
//     />
//   );
// }
import { db } from "@/db";
import {
  businesses,
  menus,
} from "@/db/schema";

import {
  eq,
  desc,
} from "drizzle-orm";

import {
  notFound,
} from "next/navigation";

import PublicMenuClient from "./PublicMenuClient";

import {
  getR2Object,
} from "@/lib/r2";

import {
  getNormalizedThemeId,
} from "@/app/(dashboard)/components/digitalmenu/themes/themeConfig";

export const dynamic = "force-dynamic";
export const revalidate = 0;

/* ============================================================
   HELPERS
============================================================ */

function slugify(text) {
  if (!text) {
    return "";
  }

  return String(text)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/\-\-+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

function normalizeTheme(theme) {
  try {
    return getNormalizedThemeId(
      theme || "theme11",
    );
  } catch (error) {
    console.error(
      "THEME_NORMALIZATION_ERROR:",
      error,
    );

    return "theme11";
  }
}

function normalizeMenuItem(
  item,
  index = 0,
) {
  return {
    ...item,

    menuId:
      Number(item?.menuId) ||
      index + 1,

    submenuId:
      Number(item?.submenuId) ||
      index + 1,

    menuName:
      item?.menuName ||
      "Menu",

    submenuName:
      item?.submenuName ||
      "Menu Item",

    price:
      item?.price !== undefined &&
      item?.price !== null
        ? String(item.price)
        : "",

    description:
      item?.description ||
      "",

    imageUrl:
      item?.imageUrl ||
      "",

    isVeg:
      item?.isVeg === true
        ? true
        : item?.isVeg === false
          ? false
          : null,

    isFeatured:
      item?.isFeatured === true,

    isBestSeller:
      item?.isBestSeller === true,

    isRecommended:
      item?.isRecommended === true,

    isAvailable:
      item?.isAvailable !== false,

    isActive:
      item?.isActive !== false,

    addOns:
      Array.isArray(
        item?.addOns,
      )
        ? item.addOns
        : [],

    tags:
      Array.isArray(
        item?.tags,
      )
        ? item.tags
        : [],

    sortOrder:
      Number.isFinite(
        Number(
          item?.sortOrder,
        ),
      )
        ? Number(
            item.sortOrder,
          )
        : index,
  };
}

/* ============================================================
   FIND BUSINESS
============================================================ */

async function findBusinessBySlug(
  slug,
) {
  /*
   * 1. Exact slug
   */
  let [business] =
    await db
      .select()
      .from(businesses)
      .where(
        eq(
          businesses.slug,
          slug,
        ),
      )
      .limit(1);

  /*
   * 2. Numeric ID fallback
   */
  if (
    !business &&
    /^\d+$/.test(
      String(slug),
    )
  ) {
    [business] =
      await db
        .select()
        .from(businesses)
        .where(
          eq(
            businesses.id,
            Number(slug),
          ),
        )
        .limit(1);
  }

  /*
   * 3. Slugified business name fallback
   */
  if (!business) {
    const allBusinesses =
      await db
        .select()
        .from(businesses);

    business =
      allBusinesses.find(
        (entry) => {
          const directSlug =
            String(
              entry?.slug || "",
            );

          const nameSlug =
            entry?.businessName
              ? slugify(
                  entry.businessName,
                )
              : "";

          return (
            directSlug ===
              String(slug) ||
            nameSlug ===
              String(slug) ||
            String(
              entry?.id,
            ) === String(slug)
          );
        },
      );
  }

  return business || null;
}

/* ============================================================
   GET THEME FROM DATABASE
============================================================ */

async function getBusinessMenuTheme(
  businessId,
) {
  try {
    /*
     * The selected theme is stored in menus.theme.
     *
     * Example:
     *
     * theme1
     * theme5
     * theme11
     *
     * We order by updatedAt so the newest menu record
     * represents the most recently saved theme.
     */

    const rows =
      await db
        .select({
          theme:
            menus.theme,
          updatedAt:
            menus.updatedAt,
        })
        .from(menus)
        .where(
          eq(
            menus.businessId,
            businessId,
          ),
        )
        .orderBy(
          desc(
            menus.updatedAt,
          ),
        );

    /*
     * Find the newest valid theme1-theme12 value.
     */

    const validTheme =
      rows.find(
        (row) => {
          const value =
            String(
              row?.theme || "",
            )
              .trim()
              .toLowerCase();

          return /^theme\d+$/.test(
            value,
          );
        },
      )?.theme;

    /*
     * If your DB contains an old value such as:
     *
     * classic-minimal
     *
     * getNormalizedThemeId() can still handle it.
     */

    const fallbackTheme =
      rows.find(
        (row) =>
          row?.theme &&
          String(
            row.theme,
          ).trim(),
      )?.theme;

    return normalizeTheme(
      validTheme ||
        fallbackTheme ||
        "theme11",
    );
  } catch (error) {
    console.error(
      "DATABASE_THEME_LOAD_ERROR:",
      error,
    );

    return "theme11";
  }
}

/* ============================================================
   LOAD MENU FROM R2
============================================================ */

async function loadR2Menu(
  business,
) {
  const possibleKeys = [];

  /*
   * Primary:
   * menus/{business.slug}.json
   */
  if (
    business?.slug
  ) {
    possibleKeys.push(
      `menus/${business.slug}.json`,
    );
  }

  /*
   * Numeric fallback:
   * menus/{business.id}.json
   */
  if (
    business?.id !==
      undefined &&
    business?.id !==
      null
  ) {
    possibleKeys.push(
      `menus/${business.id}.json`,
    );
  }

  for (
    const key of possibleKeys
  ) {
    try {
      const buffer =
        await getR2Object(
          key,
        );

      const jsonText =
        buffer.toString(
          "utf-8",
        );

      const data =
        JSON.parse(
          jsonText,
        );

      return {
        found: true,
        key,
        data,
      };
    } catch (error) {
      console.warn(
        `R2 menu not found at ${key}:`,
        error?.message ||
          error,
      );
    }
  }

  return {
    found: false,
    key: null,
    data: null,
  };
}

/* ============================================================
   LOAD DATABASE MENU ITEMS
============================================================ */

async function loadDatabaseMenuItems(
  businessId,
) {
  try {
    return await db
      .select()
      .from(menus)
      .where(
        eq(
          menus.businessId,
          businessId,
        ),
      )
      .orderBy(
        desc(
          menus.updatedAt,
        ),
      );
  } catch (error) {
    console.error(
      "DATABASE_MENU_ITEMS_ERROR:",
      error,
    );

    return [];
  }
}

/* ============================================================
   GROUP MENU ITEMS
============================================================ */

function groupMenuItems(
  items,
) {
  const grouped = {};

  if (!Array.isArray(items)) {
    return [];
  }

  items.forEach(
    (
      rawItem,
      index,
    ) => {
      const item =
        normalizeMenuItem(
          rawItem,
          index,
        );

      const menuId =
        Number(item.menuId) ||
        index + 1;

      if (
        !grouped[menuId]
      ) {
        grouped[menuId] = {
          menuId,
          menuName:
            item.menuName ||
            "Menu",
          items: [],
        };
      }

      grouped[
        menuId
      ].items.push(
        item,
      );
    },
  );

  return Object.values(
    grouped,
  ).map(
    (category) => ({
      ...category,

      items:
        category.items.sort(
          (
            a,
            b,
          ) =>
            Number(
              a.sortOrder,
            ) -
            Number(
              b.sortOrder,
            ),
        ),
    }),
  );
}

/* ============================================================
   METADATA
============================================================ */

export async function generateMetadata({
  params,
}) {
  const {
    slug,
  } = await params;

  const business =
    await findBusinessBySlug(
      slug,
    );

  if (!business) {
    return {
      title:
        "Digital Menu | BrandSync",
      description:
        "Digital menu powered by BrandSync.",
    };
  }

  const businessName =
    business.businessName ||
    business.ownerName ||
    "Digital Menu";

  return {
    title:
      `${businessName} Menu | BrandSync`,

    description:
      `Explore the digital menu for ${businessName}. View items, prices and specials.`,

    openGraph: {
      title:
        `${businessName} — Digital Menu`,

      description:
        `View menu items and prices for ${businessName}.`,
    },
  };
}

/* ============================================================
   PUBLIC MENU PAGE
============================================================ */

export default async function PublicMenuPage({
  params,
}) {
  const {
    slug,
  } = await params;

  /* ==========================================================
     1. FIND BUSINESS
  ========================================================== */

  const business =
    await findBusinessBySlug(
      slug,
    );

  if (!business) {
    notFound();
  }

  /* ==========================================================
     2. GET THEME DIRECTLY FROM DATABASE
  ========================================================== */

  const savedTheme =
    await getBusinessMenuTheme(
      business.id,
    );

  /*
   * IMPORTANT:
   *
   * The public menu theme comes from:
   *
   * menus.theme
   *
   * NOT:
   *
   * R2 theme
   * QR URL
   * localStorage
   */

  console.log(
    "PUBLIC DIGITAL MENU:",
    {
      businessId:
        business.id,

      businessName:
        business.businessName ||
        business.ownerName,

      databaseTheme:
        savedTheme,
    },
  );

  /* ==========================================================
     3. LOAD MENU CONTENT FROM R2
  ========================================================== */

  const r2Result =
    await loadR2Menu(
      business,
    );

  let rawItems = [];

  if (
    r2Result.found &&
    Array.isArray(
      r2Result.data?.menus,
    )
  ) {
    rawItems =
      r2Result.data.menus;
  }

  /* ==========================================================
     4. DATABASE FALLBACK FOR MENU ITEMS
  ========================================================== */

  if (
    rawItems.length ===
    0
  ) {
    rawItems =
      await loadDatabaseMenuItems(
        business.id,
      );
  }

  /* ==========================================================
     5. GROUP INTO CATEGORIES
  ========================================================== */

  const categories =
    groupMenuItems(
      rawItems,
    );

  /* ==========================================================
     6. BUSINESS DATA
  ========================================================== */

  const businessName =
    business.businessName ||
    business.ownerName ||
    "Our Business";

  const logoUrl =
    business.logoUrl ||
    "";

  const publicSlug =
    business.slug ||
    String(
      business.id,
    );

  /* ==========================================================
     7. RENDER PUBLIC MENU
  ========================================================== */

  return (
    <PublicMenuClient
      businessName={
        businessName
      }
      logoUrl={
        logoUrl
      }
      themeId={
        savedTheme
      }
      categories={
        categories
      }
      slug={
        publicSlug
      }
    />
  );
}