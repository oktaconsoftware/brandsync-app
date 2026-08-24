import { auth } from "@/auth";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import crypto from "crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function signBusinessId(id) {
  const secret =
    process.env.AUTH_SECRET ||
    process.env.NEXTAUTH_SECRET;

  if (!secret) {
    throw new Error(
      "AUTH_SECRET is required."
    );
  }

  const payload = Buffer.from(
    String(id)
  ).toString("base64url");

  const signature =
    crypto
      .createHmac(
        "sha256",
        secret
      )
      .update(payload)
      .digest("base64url");

  return `${payload}.${signature}`;
}

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const [business] =
      await db
        .select({
          id: businesses.id,
        })
        .from(businesses)
        .where(
          eq(
            businesses.userId,
            session.user.id
          )
        )
        .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          error:
            "Business not found.",
        },
        { status: 404 }
      );
    }

    const token =
      signBusinessId(
        business.id
      );

    return NextResponse.json({
      success: true,
      token,
    });
  } catch (error) {
    console.error(
      "REVIEW_LINK_ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to create review link.",
      },
      { status: 500 }
    );
  }
}