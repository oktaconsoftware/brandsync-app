import { NextResponse } from "next/server";
import crypto from "crypto";

import { db } from "../../../../db";
import {
  instagramAccounts,
  instagramPosts,
} from "../../../../db/schema/instagram";

import { eq } from "drizzle-orm";

const INSTAGRAM_TOKEN_URL =
  "https://api.instagram.com/oauth/access_token";

const INSTAGRAM_GRAPH_URL =
  "https://graph.instagram.com";

function verifyState(state) {
  const [encoded, signature] = state.split(".");

  if (!encoded || !signature) {
    throw new Error("Invalid OAuth state");
  }

  const expectedSignature = crypto
    .createHmac(
      "sha256",
      process.env.INSTAGRAM_STATE_SECRET
    )
    .update(encoded)
    .digest("hex");

  if (signature !== expectedSignature) {
    throw new Error("OAuth state verification failed");
  }

  return JSON.parse(
    Buffer.from(encoded, "base64url").toString("utf8")
  );
}

async function exchangeCodeForToken(code) {
  const body = new URLSearchParams();

  body.append(
    "client_id",
    process.env.INSTAGRAM_APP_ID
  );

  body.append(
    "client_secret",
    process.env.INSTAGRAM_APP_SECRET
  );

  body.append(
    "grant_type",
    "authorization_code"
  );

  body.append(
    "redirect_uri",
    process.env.INSTAGRAM_REDIRECT_URI
  );

  body.append("code", code);

  const response = await fetch(
    INSTAGRAM_TOKEN_URL,
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/x-www-form-urlencoded",
      },
      body,
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok || !data?.access_token) {
    console.error(
      "Instagram token exchange failed:",
      data
    );

    throw new Error(
      data?.error_message ||
        "Unable to get Instagram access token"
    );
  }

  return data;
}

async function getLongLivedToken(shortLivedToken) {
  const params = new URLSearchParams({
    grant_type: "ig_exchange_token",
    client_secret:
      process.env.INSTAGRAM_APP_SECRET,
    access_token: shortLivedToken,
  });

  const response = await fetch(
    `${INSTAGRAM_GRAPH_URL}/access_token?${params.toString()}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok || !data?.access_token) {
    console.error(
      "Long-lived token exchange failed:",
      data
    );

    throw new Error(
      data?.error?.message ||
        "Unable to get long-lived Instagram token"
    );
  }

  return data;
}

async function getProfile(accessToken) {
  const fields = [
    "user_id",
    "username",
    "name",
    "account_type",
    "profile_picture_url",
    "biography",
    "followers_count",
    "follows_count",
    "media_count",
  ].join(",");

  const params = new URLSearchParams({
    fields,
    access_token: accessToken,
  });

  const response = await fetch(
    `${INSTAGRAM_GRAPH_URL}/me?${params.toString()}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    console.error(
      "Instagram profile request failed:",
      data
    );

    throw new Error(
      data?.error?.message ||
        "Unable to fetch Instagram profile"
    );
  }

  return data;
}

async function getPosts(
  accessToken,
  instagramUserId
) {
  const fields = [
    "id",
    "caption",
    "media_type",
    "media_url",
    "thumbnail_url",
    "permalink",
    "timestamp",
  ].join(",");

  const params = new URLSearchParams({
    fields,
    limit: "12",
    access_token: accessToken,
  });

  const response = await fetch(
    `${INSTAGRAM_GRAPH_URL}/${instagramUserId}/media?${params.toString()}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    console.error(
      "Instagram posts request failed:",
      data
    );

    throw new Error(
      data?.error?.message ||
        "Unable to fetch Instagram posts"
    );
  }

  return data;
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(
      request.url
    );

    const code = searchParams.get("code");
    const state = searchParams.get("state");
    const error = searchParams.get("error");
    const errorReason =
      searchParams.get("error_reason");
    const errorDescription =
      searchParams.get("error_description");

    // User rejected Instagram authorization
    if (error) {
      const message =
        errorDescription ||
        errorReason ||
        error ||
        "Instagram authorization failed";

      return NextResponse.redirect(
        new URL(
          `/instagram?error=${encodeURIComponent(
            message
          )}`,
          request.url
        )
      );
    }

    if (!code) {
      throw new Error(
        "Instagram authorization code is missing"
      );
    }

    if (!state) {
      throw new Error(
        "Instagram OAuth state is missing"
      );
    }

    // Check OAuth state cookie
    const savedState =
      request.cookies.get(
        "instagram_oauth_state"
      )?.value;

    if (!savedState) {
      throw new Error(
        "Instagram OAuth session expired"
      );
    }

    if (savedState !== state) {
      throw new Error(
        "Instagram OAuth state mismatch"
      );
    }

    // Decode/verify state
    const stateData = verifyState(state);

    const businessId = Number(
      stateData.businessId
    );

    if (!businessId) {
      throw new Error(
        "Invalid BrandSync business ID"
      );
    }

    /*
     * 1. Exchange authorization code
     */
    const tokenData =
      await exchangeCodeForToken(code);

    const shortLivedToken =
      tokenData.access_token;

    /*
     * 2. Get long-lived token
     */
    let accessToken = shortLivedToken;
    let expiresIn = null;

    try {
      const longLived =
        await getLongLivedToken(
          shortLivedToken
        );

      accessToken =
        longLived.access_token;

      expiresIn =
        longLived.expires_in || null;
    } catch (error) {
      console.warn(
        "Long-lived token could not be generated:",
        error.message
      );
    }

    /*
     * 3. Get Instagram profile
     */
    const profile =
      await getProfile(accessToken);

    const instagramUserId =
      profile.user_id;

    if (!instagramUserId) {
      throw new Error(
        "Instagram user ID was not returned"
      );
    }

    /*
     * 4. Calculate token expiry
     */
    let tokenExpiresAt = null;

    if (expiresIn) {
      tokenExpiresAt = new Date(
        Date.now() +
          Number(expiresIn) * 1000
      );
    }

    /*
     * 5. Save / update Instagram account
     */
    const existingAccount =
      await db
        .select()
        .from(instagramAccounts)
        .where(
          eq(
            instagramAccounts.businessId,
            businessId
          )
        )
        .limit(1);

    const accountData = {
      businessId,

      instagramUserId:
        String(instagramUserId),

      username:
        profile.username,

      name:
        profile.name || null,

      biography:
        profile.biography || null,

      profilePictureUrl:
        profile.profile_picture_url ||
        null,

      followersCount:
        profile.followers_count ??
        null,

      followingCount:
        profile.follows_count ??
        null,

      mediaCount:
        profile.media_count ??
        null,

      accessToken,

      tokenExpiresAt,

      updatedAt: new Date(),
    };

    if (existingAccount.length > 0) {
      await db
        .update(instagramAccounts)
        .set(accountData)
        .where(
          eq(
            instagramAccounts.businessId,
            businessId
          )
        );
    } else {
      await db
        .insert(instagramAccounts)
        .values({
          ...accountData,
          createdAt: new Date(),
        });
    }

    /*
     * 6. Fetch latest Instagram posts
     */
    const postsData =
      await getPosts(
        accessToken,
        instagramUserId
      );

    /*
     * 7. Save posts
     */
    for (const post of postsData?.data ||
      []) {
      const mediaId = String(post.id);

      const publishedAt =
        post.timestamp
          ? new Date(post.timestamp)
          : null;

      const existingPost =
        await db
          .select()
          .from(instagramPosts)
          .where(
            eq(
              instagramPosts.instagramMediaId,
              mediaId
            )
          )
          .limit(1);

      const postData = {
        businessId,

        instagramMediaId:
          mediaId,

        mediaType:
          post.media_type || null,

        mediaUrl:
          post.media_url || null,

        thumbnailUrl:
          post.thumbnail_url ||
          null,

        caption:
          post.caption || null,

        permalink:
          post.permalink || null,

        publishedAt,
      };

      if (existingPost.length > 0) {
        await db
          .update(instagramPosts)
          .set(postData)
          .where(
            eq(
              instagramPosts.instagramMediaId,
              mediaId
            )
          );
      } else {
        await db
          .insert(instagramPosts)
          .values({
            ...postData,
            createdAt: new Date(),
          });
      }
    }

    /*
     * 8. Update sync time
     */
    await db
      .update(instagramAccounts)
      .set({
        lastSyncedAt: new Date(),
      })
      .where(
        eq(
          instagramAccounts.businessId,
          businessId
        )
      );

    /*
     * 9. Redirect back to BrandSync
     */
    const redirectUrl =
      new URL(
        `/instagram?connected=1&businessId=${businessId}`,
        request.url
      );

    const response =
      NextResponse.redirect(
        redirectUrl
      );

    response.cookies.delete(
      "instagram_oauth_state"
    );

    return response;
  } catch (error) {
    console.error(
      "Instagram callback error:",
      error
    );

    const errorUrl =
      new URL(
        "/instagram",
        request.url
      );

    errorUrl.searchParams.set(
      "error",
      error.message ||
        "Instagram connection failed"
    );

    const response =
      NextResponse.redirect(
        errorUrl
      );

    response.cookies.delete(
      "instagram_oauth_state"
    );

    return response;
  }
}