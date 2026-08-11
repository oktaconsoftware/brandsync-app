import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  businesses,
  dashboardAnnouncements,
  reviewSignals,
  supportTickets,
} from "@/db/schema";
import { auth } from "@/auth";
import { eq, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

function keywordSuggestions(business, current) {
  const city = business.city?.trim() || "your city";
  const category = business.category?.trim() || business.industry?.trim() || "business";
  const name = business.businessName?.trim() || "Local Business";
  const candidates = [
    `Best ${category} in ${city}`,
    `Top rated ${category} in ${city}`,
    `Trusted ${category} near me`,
    `Affordable ${category} in ${city}`,
    `${name} reviews`,
    `Professional ${category} in ${city}`,
    `Highly recommended ${category} in ${city}`,
    `Local ${category} near me`,
    `Premium ${category} in ${city}`,
    `${category} customer reviews ${city}`,
    `Best rated ${category} near me`,
    `Quality ${category} services in ${city}`,
  ];
  const existing = new Set(current.map((item) => item.toLowerCase()));
  return [...new Set(candidates)]
    .filter((item) => !existing.has(item.toLowerCase()))
    .slice(0, 10);
}

function postForToday(business, keywords) {
  const day = new Date().getDay();
  const name = business.businessName || "our business";
  const city = business.city || "our city";
  const keyword = keywords[day % Math.max(keywords.length, 1)] || `trusted ${business.category || "local business"} in ${city}`;
  const posts = [
    { theme: "Sunday Gratitude", tone: "from-violet-500 to-indigo-600", caption: `A grateful Sunday from ${name} 💜 Thank you to every customer who chooses and recommends us. Your trust inspires us to improve every day.` },
    { theme: "Monday Expert Tip", tone: "from-blue-500 to-cyan-500", caption: `Monday tip from ${name}: consistency creates the best results. Our team is always happy to guide you with the right solution for your needs.` },
    { theme: "Tuesday Behind the Scenes", tone: "from-emerald-500 to-teal-600", caption: `A little behind the scenes at ${name} ✨ Every detail is prepared with care before we welcome you through our doors.` },
    { theme: "Wednesday Customer Love", tone: "from-amber-400 to-orange-500", caption: `Midweek customer love ⭐ Your feedback helps ${name} grow and helps more people discover a ${keyword}. Thank you for sharing your experience!` },
    { theme: "Thursday Expertise", tone: "from-indigo-500 to-violet-600", caption: `Why choose ${name}? Experience, attention to detail, and service designed around you. Proud to be known as a ${keyword}.` },
    { theme: "Friday Community Post", tone: "from-rose-500 to-pink-600", caption: `It’s Friday! Tag someone who deserves an amazing experience at ${name}. We can’t wait to welcome you this weekend 🎉` },
    { theme: "Saturday Review CTA", tone: "from-slate-800 to-slate-950", caption: `Visited ${name} recently? Your 30-second Google review helps local customers make a confident choice. Scan, share, and support local ❤️` },
  ];
  const post = posts[day];
  const hashtagSource = [business.category, business.city, ...keywords.slice(0, 2)]
    .filter(Boolean)
    .map((item) => `#${String(item).replace(/[^a-z0-9]+/gi, "")}`)
    .filter((tag) => tag.length > 1);
  return {
    ...post,
    date: new Date().toISOString(),
    caption: `${post.caption}\n\n${[...new Set(hashtagSource)].slice(0, 5).join(" ")}`,
    keyword,
  };
}

function notificationFor(signal) {
  if (signal.actionType === "SHIELDED") {
    return {
      type: "risk",
      title: "Private feedback needs attention",
      message: `${signal.customerName || "A customer"} submitted a ${signal.starRating || "low"}-star concern.`,
    };
  }
  if (["REVIEW_SUBMIT", "google_review"].includes(signal.actionType)) {
    return {
      type: "review",
      title: "New review submitted",
      message: `${signal.customerName || "A customer"} shared a ${signal.starRating || "new"}-star review.`,
    };
  }
  if (signal.actionType === "RATING") {
    return {
      type: "rating",
      title: "New rating received",
      message: `A visitor rated their experience ${signal.starRating || ""} stars.`,
    };
  }
  return {
    type: "scan",
    title: "Smart Stand scanned",
    message: `A customer opened your review gateway${signal.sourceTag ? ` via ${signal.sourceTag}` : ""}.`,
  };
}

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const [business] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);
    if (!business) return NextResponse.json({ error: "Business not found" }, { status: 404 });

    // Parse keywords directly inline
    const keywords = business.autoKeywords
      ? String(business.autoKeywords)
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean)
      : [];

    const now = Date.now();
    const announcementRows = await db
      .select()
      .from(dashboardAnnouncements)
      .where(eq(dashboardAnnouncements.isActive, true))
      .orderBy(desc(dashboardAnnouncements.createdAt));
    const announcements = announcementRows
      .filter((item) => (!item.businessId || item.businessId === business.id) && new Date(item.startsAt).getTime() <= now && (!item.endsAt || new Date(item.endsAt).getTime() >= now))
      .map((item) => ({ ...item, startsAt: item.startsAt?.toISOString(), endsAt: item.endsAt?.toISOString(), createdAt: item.createdAt?.toISOString() }));

    const recentSignals = await db
      .select()
      .from(reviewSignals)
      .where(eq(reviewSignals.businessId, business.id))
      .orderBy(desc(reviewSignals.createdAt))
      .limit(12);
    const readAt = business.lastNotificationReadAt?.getTime?.() || 0;
    const notifications = recentSignals.map((signal) => ({
      id: signal.id,
      ...notificationFor(signal),
      sourceTag: signal.sourceTag,
      createdAt: signal.createdAt?.toISOString(),
      unread: (signal.createdAt?.getTime?.() || 0) > readAt,
    }));

    const ticketRows = await db
      .select()
      .from(supportTickets)
      .where(eq(supportTickets.businessId, business.id))
      .orderBy(desc(supportTickets.createdAt))
      .limit(3);

    const socialItems = [
      { key: "instagram", label: "Instagram", connected: Boolean(business.instagramUrl), href: business.instagramUrl },
      { key: "facebook", label: "Facebook", connected: Boolean(business.facebookUrl), href: business.facebookUrl },
      { key: "website", label: "Website", connected: Boolean(business.websiteUrl), href: business.websiteUrl },
    ];

    return NextResponse.json({
      keywords,
      keywordSuggestions: keywordSuggestions(business, keywords),
      announcements,
      notifications,
      unreadCount: notifications.filter((item) => item.unread).length,
      dailyPost: postForToday(business, keywords),
      socialProfile: {
        items: socialItems,
        connected: socialItems.filter((item) => item.connected).length,
        total: socialItems.length,
        missing: socialItems.filter((item) => !item.connected).map((item) => item.label),
      },
      tutorial: {
        title: "How to use BrandSync",
        duration: "4 min",
        videoUrl: process.env.BRANDSYNC_VIDEO_URL || "https://www.youtube-nocookie.com/embed/ScMzIvxBSi4",
      },
      recentTickets: ticketRows.map((ticket) => ({ ...ticket, createdAt: ticket.createdAt?.toISOString(), updatedAt: ticket.updatedAt?.toISOString() })),
    });
  } catch (error) {
    console.error("[/api/dashboard/workspace] failed:", error);
    return NextResponse.json({ error: "Workspace could not be loaded" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const body = await req.json();
    if (body.action !== "mark-notifications-read") return NextResponse.json({ error: "Invalid action" }, { status: 400 });

    await db
      .update(businesses)
      .set({ lastNotificationReadAt: new Date(), updatedAt: new Date() })
      .where(eq(businesses.userId, session.user.id));
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[/api/dashboard/workspace POST] failed:", error);
    return NextResponse.json({ error: "Notifications could not be updated" }, { status: 500 });
  }
}