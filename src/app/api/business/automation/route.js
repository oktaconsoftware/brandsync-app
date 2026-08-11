import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";

const MODES = new Set(["manual", "assisted", "autopilot"]);
const LANGUAGES = new Set(["English", "Hindi", "Marathi", "Hinglish"]);

function clampNumber(value, min, max, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.min(max, Math.max(min, Math.round(parsed))) : fallback;
}

export async function POST(req) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const automationMode = MODES.has(body.automationMode) ? body.automationMode : "assisted";
  const aiLanguage = LANGUAGES.has(body.aiLanguage) ? body.aiLanguage : "English";

  const values = {
    automationMode,
    fullAutopilot: automationMode === "autopilot",
    autoReplyMinRating: clampNumber(body.autoReplyMinRating, 1, 5, 3),
    aiLanguage,
    revisitDays: clampNumber(body.revisitDays, 1, 365, 30),
    cooldownPeriod: clampNumber(body.cooldownPeriod, 1, 180, 30),
    enableSmartReminders: Boolean(body.enableSmartReminders),
    enableFestivalGreetings: Boolean(body.enableFestivalGreetings),
    enableDrySpellProtection: Boolean(body.enableDrySpellProtection),
    usePersonalization: Boolean(body.usePersonalization),
    updatedAt: new Date(),
  };

  const [updated] = await db
    .update(businesses)
    .set(values)
    .where(eq(businesses.userId, session.user.id))
    .returning({
      automationMode: businesses.automationMode,
      fullAutopilot: businesses.fullAutopilot,
      autoReplyMinRating: businesses.autoReplyMinRating,
      aiLanguage: businesses.aiLanguage,
      revisitDays: businesses.revisitDays,
      cooldownPeriod: businesses.cooldownPeriod,
      enableSmartReminders: businesses.enableSmartReminders,
      enableFestivalGreetings: businesses.enableFestivalGreetings,
      enableDrySpellProtection: businesses.enableDrySpellProtection,
      usePersonalization: businesses.usePersonalization,
    });

  if (!updated) {
    return NextResponse.json({ error: "Business not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true, settings: updated });
}
