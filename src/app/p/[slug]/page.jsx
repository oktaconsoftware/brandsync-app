import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import PublicDigitalCard from "./PublicDigitalCard";
import { loadCardData } from "@/app/api/digital-card/route";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [biz] = await db.select().from(businesses).where(eq(businesses.slug, slug)).limit(1);
  if (!biz) return { title: "Digital Card" };
  return {
    title: biz.businessName || "Digital Card",
    description: biz.description || `Connect with ${biz.businessName}`,
  };
}

export default async function PublicCardPage({ params, searchParams }) {
  const { slug } = await params;
  const sp = await searchParams;

  const [biz] = await db.select().from(businesses).where(eq(businesses.slug, slug)).limit(1);
  if (!biz) notFound();

  const data = await loadCardData(biz.id);
  if (!data) notFound();

  // Merge any live preview overrides (dashboard instant preview without save).
  // When the dashboard changes a colour, it reloads the iframe with ?p=#hex&acc=...
  const settings = { ...data.settings };
  if (sp?.theme) settings.theme = sp.theme;
  if (sp?.p) settings.primaryColor = "#" + String(sp.p).replace("#", "");
  if (sp?.acc) settings.accentColor = "#" + String(sp.acc).replace("#", "");
  if (sp?.bg) settings.bgColor = "#" + String(sp.bg).replace("#", "");
  if (sp?.sec) settings.secondaryColor = "#" + String(sp.sec).replace("#", "");

  const props = {
    business: data.business,
    settings,
    products: data.products,
    services: data.services,
    reviews: data.reviews,
    stats: data.stats,
    gallery: data.gallery || [],
    team: data.team || [],
    offers: data.offers || [],
    faqs: data.faqs || [],
  };

  return <PublicDigitalCard {...props} />;
}
