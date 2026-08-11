import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviewSignals, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { reviewId } = await req.json();
    if (!reviewId) {
      return NextResponse.json({ error: "reviewId is required" }, { status: 400 });
    }

    const [signal] = await db
      .select()
      .from(reviewSignals)
      .where(eq(reviewSignals.id, Number(reviewId)))
      .limit(1);

    if (!signal) {
      return NextResponse.json({ error: "Review not found" }, { status: 404 });
    }

    const [business] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.id, signal.businessId))
      .limit(1);

    const shopName = business?.businessName || "our business";
    const seoPhrase = business?.autoKeywords
      ? JSON.parse(business.autoKeywords)[0] || "local business"
      : "local business";

    const name = signal.customerName && signal.customerName !== "Guest Customer" ? signal.customerName.split(" ")[0] : "there";

    // Dynamic, high-quality tone variations
    const variants = [
      {
        tone: "professional",
        emoji: "💼",
        label: "Professional Tone",
        text: `Dear ${name}, thank you for your kind feedback. We are committed to providing the best service as your premier ${seoPhrase} in Kolhapur, and we are delighted to know you had an excellent visit. We look forward to welcoming you back to ${shopName} soon.`,
      },
      {
        tone: "friendly",
        emoji: "😊",
        label: "Friendly Tone",
        text: `Hi ${name}! Thanks a million for the stars! We love helping you out as your go-to local ${seoPhrase}. Hearing that you enjoyed your visit puts a huge smile on our faces. Can't wait to see you again at ${shopName}!`,
      },
      {
        tone: "short",
        emoji: "⚡",
        label: "Short & Sweet",
        text: `Thank you for the review, ${name}! We appreciate the support for our ${seoPhrase} at ${shopName}. See you soon!`,
      },
      {
        tone: "charming",
        emoji: "✨",
        label: "Charming & Warm",
        text: `You just made our day, ${name}! ✨ There is nothing we love more than being the ultimate ${seoPhrase} for you. Thanks for choosing ${shopName} — we can't wait to pamper you again on your next visit!`,
      },
    ];

    return NextResponse.json({ ok: true, variants });
  } catch (error) {
    console.error("[POST /api/reviews/variants] failed:", error);
    return NextResponse.json({ error: "Failed to generate reply variations" }, { status: 500 });
  }
}
