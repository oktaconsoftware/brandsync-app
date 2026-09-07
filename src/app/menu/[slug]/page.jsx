import { db } from "@/db";
import { businesses, menus } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import PublicMenuClient from "./PublicMenuClient";
import { getR2Object } from "@/lib/r2";

export const dynamic = "force-dynamic";

function slugify(text) {
  if (!text) return "";
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  let [biz] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.slug, slug))
    .limit(1);

  if (!biz && !isNaN(Number(slug))) {
    [biz] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.id, Number(slug)))
      .limit(1);
  }

  if (!biz) return { title: "Digital Menu" };

  return {
    title: `${biz.businessName || biz.ownerName || "Digital"} Menu | BrandSync`,
    description: `Explore the digital menu for ${biz.businessName || biz.ownerName}. Scan to view items, prices, and specials.`,
    openGraph: {
      title: `${biz.businessName || biz.ownerName} — Digital Menu`,
      description: `View items and prices for ${biz.businessName || biz.ownerName}.`,
    },
  };
}

export default async function PublicMenuPage({ params }) {
  const { slug } = await params;

  // 1. Fetch business by slug or numeric ID
  let [biz] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.slug, slug))
    .limit(1);

  if (!biz && !isNaN(Number(slug))) {
    [biz] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.id, Number(slug)))
      .limit(1);
  }

  // Fallback: match by slugified businessName
  if (!biz) {
    const allBiz = await db.select().from(businesses);
    biz = allBiz.find(
      (b) =>
        b.slug === slug ||
        (b.businessName && slugify(b.businessName) === slug) ||
        String(b.id) === slug
    );
  }

  if (!biz) notFound();

  // 2. Fetch menu items directly from R2 key: menus/[slug].json
  let rawItems = [];
  let savedTheme = "theme11";

  const r2Key = `menus/${biz.slug || String(biz.id)}.json`;
  try {
    const r2Buffer = await getR2Object(r2Key);
    const menuData = JSON.parse(r2Buffer.toString("utf-8"));
    rawItems = menuData.menus || [];
    savedTheme = menuData.theme || "theme11";
  } catch (r2Err) {
    // If not in R2 yet, fall back to checking legacy database table if available
    try {
      rawItems = await db
        .select()
        .from(menus)
        .where(eq(menus.businessId, biz.id));
      savedTheme = rawItems.find((i) => i.theme)?.theme || "theme11";
    } catch (e) {
      rawItems = [];
    }
  }

  // Group items by category
  const categories = Object.values(
    rawItems.reduce((acc, item) => {
      if (!acc[item.menuId]) {
        acc[item.menuId] = {
          menuId: item.menuId,
          menuName: item.menuName,
          items: [],
        };
      }
      acc[item.menuId].items.push(item);
      return acc;
    }, {})
  );

  return (
    <PublicMenuClient
      businessName={biz.businessName || biz.ownerName || "Our Business"}
      logoUrl={biz.logoUrl || ""}
      themeId={savedTheme}
      categories={categories}
      slug={biz.slug || String(biz.id)}
    />
  );
}

