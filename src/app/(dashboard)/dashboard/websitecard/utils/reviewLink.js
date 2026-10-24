import crypto from "crypto";

/**
 * Signs a business ID using the application's authentication secret.
 * Reuses the exact same HMAC-SHA256 signature algorithm used by the QR Panel (/api/review-link).
 *
 * @param {number|string} id - Business ID
 * @returns {string} Encoded token in format: `${payload}.${signature}`
 */
export function signBusinessId(id) {
  if (!id) return "";

  const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;

  if (!secret) {
    // Fallback secret for dev/staging if env is missing to prevent total crash
    console.warn("[reviewLink] AUTH_SECRET is not defined in environment.");
    return "";
  }

  const payload = Buffer.from(String(id)).toString("base64url");

  const signature = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  return `${payload}.${signature}`;
}

/**
 * Returns the review token for a business.
 *
 * @param {number|string} businessId
 * @returns {string} Signed token
 */
export function getReviewTokenForBusiness(businessId) {
  return signBusinessId(businessId);
}

/**
 * Constructs the canonical review landing-page URL for a business.
 * Sourced automatically from the QR review gateway route (/review/[token]).
 *
 * @param {number|string} businessId
 * @param {string} [baseUrl=""] - Optional base origin (e.g. window.location.origin)
 * @returns {string} Review URL (relative or absolute)
 */
export function getReviewUrlForBusiness(businessId, baseUrl = "") {
  const token = signBusinessId(businessId);
  if (!token) return "";

  const cleanBase = String(baseUrl || "").trim().replace(/\/+$/, "");
  return cleanBase ? `${cleanBase}/review/${token}` : `/review/${token}`;
}

/**
 * Checks whether a business has a valid Google Review destination configured.
 * A business must have a googleReviewUrl or googlePlaceId set to accept Google reviews.
 *
 * @param {object} business - Business entity
 * @returns {boolean} True if configured
 */
export function isReviewConfigured(business) {
  if (!business) return false;
  const reviewUrl = String(business.googleReviewUrl || "").trim();
  const placeId = String(business.googlePlaceId || "").trim();
  return Boolean((reviewUrl && reviewUrl.length >= 5) || placeId);
}
