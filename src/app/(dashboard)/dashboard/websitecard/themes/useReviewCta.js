"use client";

import { useMemo } from "react";

/**
 * Shared Review CTA Link Association Hook / Utility.
 *
 * Responsibility is strictly limited to:
 * - Receiving the already-resolved review-link data from the Website Builder / public data flow.
 * - Determining whether a valid review destination is configured.
 * - Providing the correct business-specific CTA URL to the theme component.
 * - Providing a simple configured/unconfigured state and render-gate flag.
 *
 * Strictly contains NO theme markup, styling, layouts, buttons, or visual presentation.
 * All visual UI is owned exclusively by each individual theme component.
 */
export function useReviewCta({ reviewsData = {}, business = {}, isEditor = false } = {}) {
  return useMemo(() => {
    // 1. Check if section is explicitly disabled by website owner
    const isEnabled = reviewsData?.enabled !== false;

    // 2. Resolve destination URL automatically from QR Panel link or business data
    const reviewToken =
      reviewsData?.reviewToken ||
      business?.reviewToken ||
      "";

    const reviewUrl =
      reviewsData?.reviewUrl ||
      (reviewToken ? `/review/${reviewToken}` : "") ||
      business?.reviewUrl ||
      reviewsData?.googleReviewUrl ||
      business?.googleReviewUrl ||
      "";

    // 3. Verify whether the business has a configured review destination
    const isConfigured = Boolean(
      reviewsData?.isReviewConfigured ??
        (business?.isReviewConfigured ||
          business?.googleReviewUrl ||
          business?.googlePlaceId ||
          reviewsData?.googleReviewUrl ||
          reviewsData?.googlePlaceId)
    );

    const hasValidLink = Boolean(reviewUrl && isConfigured);

    // 4. Render condition:
    // - On public published website: gracefully hide if unconfigured or disabled.
    // - In editor preview: show if enabled so website owner sees configuration preview.
    const shouldRender = isEnabled && (hasValidLink || isEditor);

    // 5. User-editable text overrides
    const heading = reviewsData?.heading || "";
    const subheading = reviewsData?.subheading || "";
    const buttonText = reviewsData?.buttonText || "Rate Us on Google";

    return {
      isEnabled,
      reviewUrl,
      reviewToken,
      isConfigured,
      hasValidLink,
      shouldRender,
      heading,
      subheading,
      buttonText,
    };
  }, [
    reviewsData?.enabled,
    reviewsData?.reviewToken,
    reviewsData?.reviewUrl,
    reviewsData?.googleReviewUrl,
    reviewsData?.googlePlaceId,
    reviewsData?.isReviewConfigured,
    reviewsData?.heading,
    reviewsData?.subheading,
    reviewsData?.buttonText,
    business?.reviewToken,
    business?.reviewUrl,
    business?.googleReviewUrl,
    business?.googlePlaceId,
    business?.isReviewConfigured,
    isEditor,
  ]);
}

/**
 * Pure non-hook functional equivalent for direct synchronous state resolution.
 */
export function resolveReviewCtaState({ reviewsData = {}, business = {}, isEditor = false } = {}) {
  const isEnabled = reviewsData?.enabled !== false;

  const reviewToken =
    reviewsData?.reviewToken ||
    business?.reviewToken ||
    "";

  const reviewUrl =
    reviewsData?.reviewUrl ||
    (reviewToken ? `/review/${reviewToken}` : "") ||
    business?.reviewUrl ||
    reviewsData?.googleReviewUrl ||
    business?.googleReviewUrl ||
    "";

  const isConfigured = Boolean(
    reviewsData?.isReviewConfigured ??
      (business?.isReviewConfigured ||
        business?.googleReviewUrl ||
        business?.googlePlaceId ||
        reviewsData?.googleReviewUrl ||
        reviewsData?.googlePlaceId)
  );

  const hasValidLink = Boolean(reviewUrl && isConfigured);
  const shouldRender = isEnabled && (hasValidLink || isEditor);

  const heading = reviewsData?.heading || "";
  const subheading = reviewsData?.subheading || "";
  const buttonText = reviewsData?.buttonText || "Rate Us on Google";

  return {
    isEnabled,
    reviewUrl,
    reviewToken,
    isConfigured,
    hasValidLink,
    shouldRender,
    heading,
    subheading,
    buttonText,
  };
}

export default useReviewCta;
