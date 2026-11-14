import { db } from "@/db";
import { googleBusinessConnections, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";

/**
 * Returns a valid, non-expired Google OAuth access token for the given business.
 * If expired (or expiring within 5 minutes), automatically refreshes using the stored refresh_token.
 */
export async function getValidAccessToken(businessId) {
  const [conn] = await db
    .select()
    .from(googleBusinessConnections)
    .where(eq(googleBusinessConnections.businessId, Number(businessId)))
    .limit(1);

  if (!conn) {
    throw new Error("No Google Business connection found for this business. Please connect in Settings.");
  }

  // Check if token is still valid (5-minute safety buffer)
  const expiresAtMs = conn.expiresAt ? new Date(conn.expiresAt).getTime() : 0;
  const isExpired = !expiresAtMs || Date.now() >= expiresAtMs - 5 * 60 * 1000;

  if (!isExpired && conn.accessToken) {
    return conn.accessToken;
  }

  // Token expired: refresh it using the refresh token
  if (!conn.refreshToken) {
    throw new Error("Google access token has expired and no refresh token is stored. Please reconnect your Google account in Settings.");
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Google OAuth client configuration (GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET) is missing in environment variables.");
  }

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: conn.refreshToken,
      grant_type: "refresh_token",
    }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    console.error("🔴 [GOOGLE TOKEN REFRESH FAILED]:", response.status, data);
    throw new Error(data.error_description || data.error || "Failed to refresh Google OAuth access token. Please reconnect your account.");
  }

  const newExpiresAt = new Date(Date.now() + (Number(data.expires_in) || 3600) * 1000);

  await db
    .update(googleBusinessConnections)
    .set({
      accessToken: data.access_token,
      expiresAt: newExpiresAt,
      refreshToken: data.refresh_token || conn.refreshToken,
      updatedAt: new Date(),
    })
    .where(eq(googleBusinessConnections.businessId, Number(businessId)));

  return data.access_token;
}

/**
 * Resolves the Google Business Profile location resource path required for GMB API v4:
 * Format: "accounts/{accountId}/locations/{locationId}"
 * 
 * Never returns a Google Maps Place ID (ChIJ...) as a GMB v4 location path.
 */
//added by aditya salokhe for review sync and review reply
export async function resolveGoogleLocationPath(businessId, connection, accessToken) {
  // 1. Check if googleAccountId and googleLocationId are already stored on the connection
  if (connection?.googleAccountId && connection?.googleLocationId) {
    const accId = String(connection.googleAccountId).replace(/^accounts\//, "").trim();
    const locId = String(connection.googleLocationId)
      .replace(/^locations\//, "")
      .replace(/^accounts\/[^/]+\/locations\//, "")
      .trim();

    if (accId && locId) {
      return `accounts/${accId}/locations/${locId}`;
    }
  }

  // 2. Check if googleLocationId on connection already has the full "accounts/{acc}/locations/{loc}" format
  if (connection?.googleLocationId && connection.googleLocationId.startsWith("accounts/")) {
    return connection.googleLocationId.trim();
  }

  // 3. Dynamically discover Account & Location from official Google Business Profile APIs
  if (accessToken) {
    try {
      console.log(`🟡 [GBP RESOLVER] Discovering Google Business accounts for business ${businessId}...`);
      const accountsRes = await fetch("https://mybusinessaccountmanagement.googleapis.com/v1/accounts", {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
      });

      if (accountsRes.ok) {
        const accountsData = await accountsRes.json();
        const primaryAccount = accountsData.accounts?.[0];

        if (primaryAccount?.name) {
          const accountName = primaryAccount.name; // e.g. "accounts/1122334455"
          const accId = accountName.replace(/^accounts\//, "");

          console.log(`🟡 [GBP RESOLVER] Found account "${accountName}". Discovering locations...`);
          const locationsRes = await fetch(
            `https://mybusinessbusinessinformation.googleapis.com/v1/${accountName}/locations?readMask=name,title`,
            {
              headers: { Authorization: `Bearer ${accessToken}` },
              cache: "no-store",
            }
          );

          if (locationsRes.ok) {
            const locationsData = await locationsRes.json();
            const primaryLoc = locationsData.locations?.[0];

            if (primaryLoc?.name) {
              const rawLocName = primaryLoc.name; // e.g. "locations/998877"
              const locId = rawLocName
                .replace(/^locations\//, "")
                .replace(/^accounts\/[^/]+\/locations\//, "");

              const resolvedPath = `accounts/${accId}/locations/${locId}`;
              console.log(`🟢 [GBP RESOLVER] Successfully resolved location path: ${resolvedPath}`);

              // Persist to googleBusinessConnections for immediate reuse
              await db
                .update(googleBusinessConnections)
                .set({
                  googleAccountId: accId,
                  googleLocationId: locId,
                  updatedAt: new Date(),
                })
                .where(eq(googleBusinessConnections.businessId, Number(businessId)));

              return resolvedPath;
            }
          }
        }
      }
    } catch (discErr) {
      console.warn("⚠️ [GBP RESOLVER] Dynamic location discovery encountered an error:", discErr.message);
    }
  }

  // 4. Check if the business table's googlePlaceId is accidentally storing a full accounts/.../locations/... path
  const [biz] = await db
    .select({ googlePlaceId: businesses.googlePlaceId })
    .from(businesses)
    .where(eq(businesses.id, Number(businessId)))
    .limit(1);

  if (biz?.googlePlaceId && biz.googlePlaceId.startsWith("accounts/")) {
    return biz.googlePlaceId.trim();
  }

  throw new Error(
    "Google Business Profile location could not be resolved. Please make sure your Google Business Profile is connected and has at least one verified location."
  );
}

/**
 * Returns a verified Google Business Profile client context containing:
 * - valid accessToken (auto-refreshed if needed)
 * - resolved locationPath ("accounts/{accId}/locations/{locId}")
 * - connection database record
 */
export async function getGoogleBusinessClient(businessId) {
  const [connection] = await db
    .select()
    .from(googleBusinessConnections)
    .where(eq(googleBusinessConnections.businessId, Number(businessId)))
    .limit(1);

  if (!connection) {
    throw new Error("No Google Business Profile connection found. Please connect your Google account in Settings.");
  }

  const accessToken = await getValidAccessToken(businessId);
  const locationPath = await resolveGoogleLocationPath(businessId, connection, accessToken);

  return {
    accessToken,
    locationPath,
    connection,
  };
}
