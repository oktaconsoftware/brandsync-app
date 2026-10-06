import { NextResponse } from "next/server";
import crypto from "crypto";

const INSTAGRAM_OAUTH_URL =
  "https://www.instagram.com/oauth/authorize";

function createSignedState(businessId) {
  const payload = {
    businessId: String(businessId),
    nonce: crypto.randomBytes(24).toString("hex"),
    createdAt: Date.now(),
  };

  const encoded = Buffer.from(
    JSON.stringify(payload)
  ).toString("base64url");

  const signature = crypto
    .createHmac(
      "sha256",
      process.env.INSTAGRAM_STATE_SECRET
    )
    .update(encoded)
    .digest("hex");

  return `${encoded}.${signature}`;
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const businessId = searchParams.get("businessId");

    if (!businessId) {
      return NextResponse.json(
        {
          success: false,
          error: "businessId is required",
        },
        { status: 400 }
      );
    }

    const appId = process.env.INSTAGRAM_APP_ID;
    const redirectUri =
      process.env.INSTAGRAM_REDIRECT_URI;
    const stateSecret =
      process.env.INSTAGRAM_STATE_SECRET;

    if (!appId) {
      throw new Error(
        "INSTAGRAM_APP_ID is missing in .env.local"
      );
    }

    if (!redirectUri) {
      throw new Error(
        "INSTAGRAM_REDIRECT_URI is missing in .env.local"
      );
    }

    if (!stateSecret) {
      throw new Error(
        "INSTAGRAM_STATE_SECRET is missing in .env.local"
      );
    }

    // Create state BEFORE using it
    const state = createSignedState(businessId);

    console.log(
      "INSTAGRAM_APP_ID:",
      appId
    );

    console.log(
      "INSTAGRAM_REDIRECT_URI:",
      redirectUri
    );

    console.log(
      "INSTAGRAM STATE CREATED"
    );

    const params = new URLSearchParams({
      client_id: appId,
      redirect_uri: redirectUri,
      response_type: "code",
      scope: "instagram_business_basic",
      state: state,
    });

    const instagramUrl =
      `${INSTAGRAM_OAUTH_URL}?${params.toString()}`;

    console.log(
      "INSTAGRAM OAUTH URL:",
      instagramUrl
    );

    const response =
      NextResponse.redirect(instagramUrl);

    response.cookies.set(
      "instagram_oauth_state",
      state,
      {
        httpOnly: true,
        secure:
          process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 10,
        path: "/",
      }
    );

    return response;
  } catch (error) {
    console.error(
      "Instagram connect error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Unable to start Instagram connection",
      },
      { status: 500 }
    );
  }
}