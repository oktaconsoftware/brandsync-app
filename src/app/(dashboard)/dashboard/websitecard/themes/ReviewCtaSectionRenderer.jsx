"use client";

import React from "react";
import useReviewCta, { resolveReviewCtaState } from "./useReviewCta";
import ReviewCtaEditorNotice from "./ReviewCtaEditorNotice";

import InlineText from "../components/InlineText";

export { useReviewCta, resolveReviewCtaState };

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
        <h2 className="text-xl font-bold mb-2">
          <InlineText
            as="span"
            sectionKey="reviewsData"
            fieldKey="heading"
            value={reviewsData?.heading}
            fallback={heading || "Rate Us on Google"}
          />
        </h2>
        <p className="text-sm text-gray-600 mb-6">
          <InlineText
            as="span"
            sectionKey="reviewsData"
            fieldKey="subheading"
            value={reviewsData?.subheading}
            fallback={subheading || "We'd love to hear your feedback on Google"}
          />
        </p>
        {hasValidLink ? (
          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-blue-600 text-white font-medium text-sm shadow-sm"
          >
            <InlineText
              as="span"
              sectionKey="reviewsData"
              fieldKey="buttonText"
              value={reviewsData?.buttonText}
              fallback={buttonText || "Rate Us on Google"}
            />
          </a>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              disabled
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-blue-600/50 text-white font-medium text-sm cursor-not-allowed"
            >
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="buttonText"
                value={reviewsData?.buttonText}
                fallback={buttonText || "Rate Us on Google"}
              />
            </button>
            <ReviewCtaEditorNotice />
          </div>
        )}
      </div>
    </section>
  );
}
