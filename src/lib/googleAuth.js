import { db } from "@/db";
import { googleBusinessConnections } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getValidAccessToken(businessId) {
  // 1. Fetch the connection from the DB
  const connection = await db
    .select()
    .from(googleBusinessConnections)
    .where(eq(googleBusinessConnections.businessId, Number(businessId)))
    .limit(1);

  if (!connection.length) throw new Error("No Google Connection found");
  
  const conn = connection[0];

  // 2. Check if the token is still valid (give a 5-minute buffer)
  const isExpired = !conn.expiresAt || new Date() >= new Date(conn.expiresAt.getTime() - 5 * 60000);

  if (!isExpired) {
    return conn.accessToken; // Token is still good!
  }

  // 3. Token is expired. Use the refresh token to get a new one.
  if (!conn.refreshToken) {
    throw new Error("Access token expired and no refresh token available.");
  }

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      refresh_token: conn.refreshToken,
      grant_type: "refresh_token",
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Failed to refresh Google token");
  }

  // 4. Update the DB with the new token and expiry
  const newExpiresAt = new Date(Date.now() + data.expires_in * 1000);

  await db
    .update(googleBusinessConnections)
    .set({
      accessToken: data.access_token,
      expiresAt: newExpiresAt,
      // Google sometimes sends a new refresh token; if so, update it. If not, keep the old one.
      refreshToken: data.refresh_token || conn.refreshToken, 
      updatedAt: new Date(),
    })
    .where(eq(googleBusinessConnections.businessId, Number(businessId)));

  return data.access_token;
}