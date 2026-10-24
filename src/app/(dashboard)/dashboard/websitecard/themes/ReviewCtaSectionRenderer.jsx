"use client";

import React from "react";
import useReviewCta, { resolveReviewCtaState } from "./useReviewCta";
import ReviewCtaEditorNotice from "./ReviewCtaEditorNotice";

export { useReviewCta, resolveReviewCtaState };

/**
 * ReviewCtaSectionRenderer (Backward-compatibility adapter)
 *
 * Architecture Refactor Notice:
 * Each of the 14 canonical themes now defines and renders its own native Review CTA UI,
 * consuming shared review-link association logic from `useReviewCta.js`.
 *
 * This renderer is maintained purely for backward compatibility so that any legacy
 * calls gracefully resolve their link association through `useReviewCta`.
 */
export default function ReviewCtaSectionRenderer({
  reviewsData = {},
  business = {},
  isEditor = false,
}) {
  const { shouldRender, hasValidLink, reviewUrl, buttonText, heading, subheading } =
    useReviewCta({ reviewsData, business, isEditor });

  if (!shouldRender) return null;

  return (
    <section id="reviews" className="w-full py-12 px-4 text-center" aria-label="Review Call to Action">
      <div className="max-w-xl mx-auto">
        <h2 className="text-xl font-bold mb-2">{heading || "Rate Us on Google"}</h2>
        {subheading && <p className="text-sm text-gray-600 mb-6">{subheading}</p>}
        {hasValidLink ? (
          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-blue-600 text-white font-medium text-sm shadow-sm"
          >
            {buttonText}
          </a>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              disabled
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-blue-600/50 text-white font-medium text-sm cursor-not-allowed"
            >
              {buttonText}
            </button>
            <ReviewCtaEditorNotice />
          </div>
        )}
      </div>
    </section>
  );
}
