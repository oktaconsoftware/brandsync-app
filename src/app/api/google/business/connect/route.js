// src/app/api/google/business/connect/route.js

import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { and, eq } from "drizzle-orm";

export async function GET(request) {
  try {
    /* =====================================================
       BRANDSYNC AUTH
    ====================================================== */

    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.redirect(
        new URL(
          "/?google_error=unauthorized",
          request.url
        )
      );
    }

    /* =====================================================
       GET BUSINESS ID
       
       Dashboard should call:
       /api/google/business/connect?businessId=2
    ====================================================== */

    const url = new URL(request.url);

    const businessIdParam =
      url.searchParams.get(
        "businessId"
      );

    const businessId =
      Number(
        businessIdParam
      );

    if (
      !Number.isInteger(
        businessId
      ) ||
      businessId <= 0
    ) {
      console.error(
        "GOOGLE_CONNECT_INVALID_BUSINESS_ID",
        {
          businessIdParam,
          userId:
            session.user.id,
        }
      );

      return NextResponse.redirect(
        new URL(
          "/dashboard?google_error=business_not_selected",
          request.url
        )
      );
    }

    /* =====================================================
       VERIFY THIS BUSINESS BELONGS TO THIS USER
    ====================================================== */

    const [
      business,
    ] = await db
      .select({
        id:
          businesses.id,

        businessName:
          businesses.businessName,
      })
      .from(
        businesses
      )
      .where(
        and(
          eq(
            businesses.id,
            businessId
          ),

          eq(
            businesses.userId,
            session.user.id
          )
        )
      )
      .limit(1);

    if (!business) {
      console.error(
        "GOOGLE_CONNECT_BUSINESS_NOT_OWNED",
        {
          businessId,
          userId:
            session.user.id,
        }
      );

      return NextResponse.redirect(
        new URL(
          "/dashboard?google_error=business_not_found",
          request.url
        )
      );
    }

    /* =====================================================
       ENV
    ====================================================== */

    const clientId =
      process.env.GOOGLE_CLIENT_ID;

    const redirectUri =
      process.env
        .GOOGLE_BUSINESS_PROFILE_REDIRECT_URI;

    if (!clientId) {
      return NextResponse.json(
        {
          error:
            "GOOGLE_CLIENT_ID is not configured.",
        },
        { status: 500 }
      );
    }

    if (!redirectUri) {
      return NextResponse.json(
        {
          error:
            "GOOGLE_BUSINESS_PROFILE_REDIRECT_URI is not configured.",
        },
        { status: 500 }
      );
    }

    /* =====================================================
       CREATE OAUTH STATE

       We store:
       - random state
       - exact Business ID
    ====================================================== */

    const randomState =
      crypto.randomUUID();

    const statePayload =
      {
        state:
          randomState,

        businessId:
          business.id,
      };

    const encodedState =
      Buffer.from(
        JSON.stringify(
          statePayload
        )
      ).toString(
        "base64url"
      );

    /* =====================================================
       GOOGLE OAUTH URL
    ====================================================== */

    const oauthUrl =
      new URL(
        "https://accounts.google.com/o/oauth2/v2/auth"
      );

    oauthUrl.searchParams.set(
      "client_id",
      clientId
    );

    oauthUrl.searchParams.set(
      "redirect_uri",
      redirectUri
    );

    oauthUrl.searchParams.set(
      "response_type",
      "code"
    );

    /*
     * IMPORTANT:
     * Google MUST receive the state value.
     * Your previous implementation missed this.
     */
    oauthUrl.searchParams.set(
      "state",
      randomState
    );

    oauthUrl.searchParams.set(
      "access_type",
      "offline"
    );

    /*
     * Force consent so the Business Profile
     * permission is requested.
     */
    oauthUrl.searchParams.set(
      "prompt",
      "consent"
    );

    oauthUrl.searchParams.set(
      "scope",
      [
        "openid",
        "email",
        "profile",
        "https://www.googleapis.com/auth/business.manage",
      ].join(" ")
    );

    /* =====================================================
       RESPONSE + SECURE STATE COOKIE
    ====================================================== */

    const response =
      NextResponse.redirect(
        oauthUrl.toString()
      );

    response.cookies.set(
      "google_business_oauth_state",
      encodedState,
      {
        httpOnly: true,

        secure:
          process.env.NODE_ENV ===
          "production",

        sameSite:
          "lax",

        path: "/",

        maxAge:
          10 * 60,
      }
    );

    console.log(
      "GOOGLE_BUSINESS_CONNECT_STARTED",
      {
        userId:
          session.user.id,

        businessId:
          business.id,

        businessName:
          business.businessName,
      }
    );

    return response;
  } catch (error) {
    console.error(
      "GOOGLE_BUSINESS_CONNECT_ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to start Google Business Profile connection.",
      },
      { status: 500 }
    );
  }
}