"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  MessageSquareReply,
  Inbox,
  Star,
  Loader2,
  Sparkles,
  Check,
  Copy,
  CheckCircle2,
  Bot,
  RefreshCw,
} from "lucide-react";

/* =========================================================
   HELPERS (PRESERVED FROM REVIEWS COMMAND CENTER)
========================================================= */

export function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

export function safeObject(value) {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value
    : {};
}

export function getInitial(name) {
  const value = String(name || "G").trim();
  return (value.charAt(0) || "G").toUpperCase();
}

export function timeAgo(value) {
  if (!value) {
    return "";
  }

  const timestamp = new Date(value).getTime();

  if (!Number.isFinite(timestamp)) {
    return "";
  }

  const minutes = Math.floor((Date.now() - timestamp) / 60000);

  if (minutes < 1) {
    return "just now";
  }

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours}h ago`;
  }

  return `${Math.floor(hours / 24)}d ago`;
}

export function normalizeLiveGoogleReview(review) {
  if (!review || typeof review !== "object") {
    return null;
  }

  const rating = Number(review?.rating ?? review?.starRating ?? 0);

  const createdAt =
    review?.createdAt ||
    review?.createTime ||
    review?.updateTime ||
    review?.date ||
    new Date().toISOString();

  const replyText =
    review?.replyText || review?.reply?.comment || null;

  // Genuine Google Review ID check: ignore synthetic Places IDs ("17382910-0")
  const candidateGId = review?.googleReviewId;
  const isSynthetic = candidateGId && /^\d+-\d+$/.test(candidateGId);
  const genuineGoogleReviewId = isSynthetic ? null : candidateGId || null;

  return {
    ...review,

    id:
      review?.id ||
      genuineGoogleReviewId ||
      review?.name ||
      `google-${createdAt}`,

    googleReviewId: genuineGoogleReviewId,

    customerName:
      review?.customerName ||
      review?.reviewer?.displayName ||
      "Google Customer",

    customerPhoto:
      review?.customerPhoto ||
      review?.reviewer?.profilePhotoUrl ||
      null,

    rating: Number.isFinite(rating) ? rating : 0,

    text:
      review?.text ||
      review?.reviewText ||
      review?.comment ||
      "",

    reviewText:
      review?.reviewText ||
      review?.text ||
      review?.comment ||
      "",

    createdAt,

    createTime: review?.createTime || createdAt,

    updateTime: review?.updateTime || createdAt,

    replyText,

    status:
      review?.status ||
      (replyText ? "replied" : "pending"),

    source: "google",
  };
}

/* =========================================================
   STARS COMPONENT
========================================================= */

export function Stars({ rating, size = 13 }) {
  const safe = Math.max(
    0,
    Math.min(5, Math.round(Number(rating) || 0))
  );

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={
            star <= safe
              ? "fill-amber-400 text-amber-400"
              : "fill-slate-100 text-slate-200"
          }
        />
      ))}
    </div>
  );
}

/* =========================================================
   SECTION CONTAINER
========================================================= */

export function Section({ icon, iconBg, title, children }) {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 sm:text-lg">
          <div className={`rounded-lg p-1.5 ${iconBg}`}>
            {icon}
          </div>

          {title}
        </h2>
      </div>

      {children}
    </section>
  );
}

/* =========================================================
   REVIEW INBOX COMPONENT
========================================================= */

export function ReviewInbox({
  initialReviews = [],
  onToast,
  onRefresh,
  businessName,
  loading = false,
}) {
  const [reviews, setReviews] = useState(safeArray(initialReviews));
  const [filter, setFilter] = useState("all");
  const [busyId, setBusyId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [drafts, setDrafts] = useState({});
  const [variants, setVariants] = useState({});
  const [variantBusy, setVariantBusy] = useState(null);
  const [failedPhotos, setFailedPhotos] = useState({});
  const [publishingId, setPublishingId] = useState(null);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    setReviews(safeArray(initialReviews));
  }, [initialReviews]);

  useEffect(() => {
    setFailedPhotos({});
  }, [initialReviews]);

  const customerReviews = useMemo(
    () => reviews.filter((review) => review?.status !== "shielded"),
    [reviews]
  );

  const stats = useMemo(() => {
    const pending = customerReviews.filter(
      (review) => !review?.replyText && review?.status !== "replied"
    ).length;

    const replied = customerReviews.filter(
      (review) => Boolean(review?.replyText) || review?.status === "replied"
    ).length;

    const rated = customerReviews.filter((review) => {
      const rating = Number(review?.rating);
      return Number.isFinite(rating) && rating >= 1 && rating <= 5;
    });

    const average = rated.length
      ? (
          rated.reduce(
            (total, review) => total + Number(review.rating),
            0
          ) / rated.length
        ).toFixed(1)
      : "—";

    return {
      total: customerReviews.length,
      pending,
      replied,
      average,
    };
  }, [customerReviews]);

  const visibleReviews = useMemo(() => {
    if (filter === "pending" || filter === "needs_reply") {
      return customerReviews.filter(
        (review) => !review?.replyText && review?.status !== "replied"
      );
    }

    if (filter === "replied") {
      return customerReviews.filter(
        (review) =>
          Boolean(review?.replyText) || review?.status === "replied"
      );
    }

    return customerReviews;
  }, [customerReviews, filter]);

  /* =======================================================
     GENERATE AI REPLY (UNCHANGED)
  ======================================================= */

  const generateReply = async (review) => {
    if (!review) {
      onToast?.("Review data is missing.");
      return;
    }

    setBusyId(review.id);

    try {
      const response = await fetch("/api/google/business/generate-reply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName: review.customerName || "Google Customer",
          rating: Number(review.rating) || 0,
          reviewText: review.text || review.reviewText || "",
          businessName: businessName || "Our Business",
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data?.error || "Unable to generate reply.");
      }

      const reply = String(data?.reply || "").trim();

      if (!reply) {
        throw new Error("Did not receive a reply.");
      }

      setDrafts((previous) => ({
        ...previous,
        [review.id]: reply,
      }));

      onToast?.("Reply generated. Edit it directly before publishing.");
    } catch (error) {
      console.error("GENERATE_GOOGLE_REPLY_ERROR:", error);
      onToast?.(error?.message || "Unable to generate reply.");
    } finally {
      setBusyId(null);
    }
  };

  /* =======================================================
     SAVE DRAFT
  ======================================================= */

  const saveDraft = (reviewId) => {
    const reply = String(drafts?.[reviewId] || "").trim();

    if (!reply) {
      onToast?.("Write or generate a reply first.");
      return;
    }

    onToast?.("Reply draft saved.");
  };

  /* =======================================================
     COPY REPLY
  ======================================================= */

  const copyReply = async (reviewId, reply) => {
    try {
      await navigator.clipboard.writeText(reply);
      setCopiedId(reviewId);

      window.setTimeout(() => {
        setCopiedId(null);
      }, 1800);

      onToast?.("Reply copied.");
    } catch (error) {
      console.error("COPY_REPLY_ERROR:", error);
      onToast?.("Unable to copy reply.");
    }
  };

  /* =======================================================
     APPROVE & PUBLISH DIRECTLY TO GOOGLE
  ======================================================= */

  //added by aditya salokhe for review sync and review reply
  const handleApproveAndPublish = async (review) => {
    const reply = String(
      drafts?.[review.id] ?? review?.replyText ?? ""
    ).trim();

    if (!reply) {
      onToast?.("Please write or generate a reply first.");
      return;
    }

    if (publishingId === review.id) {
      return; // Prevent duplicate concurrent publishing requests
    }

    setPublishingId(review.id);

    try {
      const response = await fetch("/api/google/reviews/reply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reviewId: review.id,
          googleReviewId: review.googleReviewId,
          replyText: reply,
          customerName: review.customerName,
          rating: review.rating,
          reviewText: review.text || review.reviewText || "",
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data?.error || "Failed to publish reply to Google.");
      }

      // Success verified by Google: update review status to 'replied'
      setReviews((prev) =>
        prev.map((r) =>
          r.id === review.id
            ? { ...r, status: "replied", replyText: reply }
            : r
        )
      );

      // Remove from drafts
      setDrafts((prev) => {
        const next = { ...prev };
        delete next[review.id];
        return next;
      });

      onToast?.("Reply published to Google Business Profile successfully!");

      // Refresh parent dashboard data in background to preserve state
      if (typeof onRefresh === "function") {
        onRefresh();
      }
    } catch (error) {
      console.error("APPROVE_AND_PUBLISH_ERROR:", error);
      // Keep review in Pending, preserve draft text in textarea for owner retry
      onToast?.(error?.message || "Failed to publish reply to Google.");
    } finally {
      setPublishingId(null);
    }
  };

  /* =======================================================
     MANUAL SYNC REVIEWS FROM GOOGLE
  ======================================================= */

  const handleSyncReviews = async () => {
    if (syncing) return;
    setSyncing(true);

    try {
      const res = await fetch("/api/google/reviews/sync", {
        method: "POST",
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.error || "Failed to sync reviews from Google.");
      }

      onToast?.(data?.message || "Google reviews synchronized successfully!");

      if (typeof onRefresh === "function") {
        await onRefresh();
      }
    } catch (err) {
      console.error("SYNC_REVIEWS_ERROR:", err);
      onToast?.(err?.message || "Unable to sync Google reviews.");
    } finally {
      setSyncing(false);
    }
  };

  /* =======================================================
     TONE VARIANTS (PRESERVED)
  ======================================================= */

  const loadVariants = async (reviewId) => {
    if (variants?.[reviewId]) {
      setVariants((previous) => ({
        ...previous,
        [reviewId]: null,
      }));
      return;
    }

    setVariantBusy(reviewId);

    try {
      const response = await fetch("/api/reviews/variants", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reviewId,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data?.error || "Unable to generate variants.");
      }

      setVariants((previous) => ({
        ...previous,
        [reviewId]: safeArray(data?.variants),
      }));
    } catch (error) {
      console.error("LOAD_VARIANTS_ERROR:", error);
      onToast?.(error?.message || "Couldn't load reply tones.");
    } finally {
      setVariantBusy(null);
    }
  };

  const applyVariant = (reviewId, text) => {
    setDrafts((previous) => ({
      ...previous,
      [reviewId]: text,
    }));

    setVariants((previous) => ({
      ...previous,
      [reviewId]: null,
    }));

    onToast?.("Tone selected. Edit it directly before publishing.");
  };

  /* =======================================================
     IMAGE FALLBACK
  ======================================================= */

  const handlePhotoError = (reviewId) => {
    setFailedPhotos((previous) => ({
      ...previous,
      [reviewId]: true,
    }));
  };

  const tabs = [
    {
      id: "all",
      label: "All reviews",
      count: stats.total,
    },
    {
      id: "needs_reply",
      label: "Needs reply",
      count: stats.pending,
    },
    {
      id: "replied",
      label: "Replied",
      count: stats.replied,
    },
  ];

  return (
    <div
      id="review-inbox"
      className="overflow-hidden rounded-[1.5rem] border border-slate-200/70 bg-white shadow-sm sm:rounded-[2rem]"
    >
      {/* ===================================================
          HEADER
      =================================================== */}
      <div className="border-b border-slate-100 p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blue-50 text-[#4285F4]">
              <MessageSquareReply size={19} />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
                  Google review replies
                </h2>

                <span className="rounded-lg border border-blue-100 bg-blue-50 px-2 py-1 text-[8px] font-semibold text-[#4285F4]">
                  Owner approval
                </span>
              </div>

              <p className="mt-1 max-w-2xl text-[10px] font-medium leading-relaxed text-slate-400 sm:text-[11px]">
                Review customer feedback, generate or edit replies, and publish directly to Google Business Profile.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:min-w-[300px]">
            <div className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-center">
              <p className="text-lg font-semibold text-slate-900">
                {stats.average}
              </p>
              <p className="text-[8px] text-slate-400">Avg rating</p>
            </div>

            <div className="rounded-xl border border-amber-100 bg-amber-50/60 px-3 py-2.5 text-center">
              <p className="text-lg font-semibold text-amber-600">
                {stats.pending}
              </p>
              <p className="text-[8px] text-slate-400">Pending</p>
            </div>

            <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 px-3 py-2.5 text-center">
              <p className="text-lg font-semibold text-emerald-600">
                {stats.replied}
              </p>
              <p className="text-[8px] text-slate-400">Replied</p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 overflow-x-auto pb-1">
          <div className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`shrink-0 rounded-xl px-3 py-2 text-[10px] font-bold ${
                  filter === tab.id
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                }`}
              >
                {tab.label}
                <span className="ml-1 opacity-60">({tab.count})</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleSyncReviews}
            disabled={syncing}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-bold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            title="Sync latest reviews from Google Business Profile"
          >
            <RefreshCw size={11} className={syncing ? "animate-spin text-blue-500" : ""} />
            {syncing ? "Syncing..." : "Sync from Google"}
          </button>
        </div>
      </div>

      {/* ===================================================
          REVIEW LIST
      =================================================== */}
      <div className="divide-y divide-slate-100">
        {loading ? (
          <div className="flex items-center justify-center gap-2 px-5 py-14 text-center">
            <Loader2 size={18} className="animate-spin text-slate-400" />
            <p className="text-xs font-semibold text-slate-500">
              Loading Google reviews...
            </p>
          </div>
        ) : visibleReviews.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-400">
              <Inbox size={21} />
            </div>

            <p className="text-sm font-semibold text-slate-900">
              No reviews found
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Google reviews will appear here automatically when synced with your Google Business Profile.
            </p>
          </div>
        ) : (
          visibleReviews.map((review) => {
            const replyText =
              drafts?.[review.id] ?? review?.replyText ?? "";

            const hasPhoto =
              Boolean(review?.customerPhoto) &&
              !failedPhotos[review.id];

            const isReplied =
              Boolean(review?.replyText) || review?.status === "replied";

            return (
              <div key={review.id} className="p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  {/* CUSTOMER IMAGE WITH FALLBACK */}
                  <div className="h-10 w-10 shrink-0">
                    {hasPhoto ? (
                      <img
                        src={review.customerPhoto}
                        alt={review.customerName || "Google Customer"}
                        className="h-10 w-10 rounded-full object-cover"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => handlePhotoError(review.id)}
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-500">
                        {getInitial(review.customerName)}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    {/* REVIEW HEADER */}
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-slate-900">
                          {review.customerName}
                        </p>

                        <div className="mt-1 flex items-center gap-2">
                          <Stars rating={review.rating} size={12} />
                          <span className="text-[9px] text-slate-400">
                            {timeAgo(
                              review.createdAt ||
                                review.createTime ||
                                review.date
                            )}
                          </span>
                        </div>
                      </div>

                      <span className="rounded-lg bg-slate-100 px-2 py-1 text-[8px] font-bold uppercase tracking-wider text-slate-500">
                        Google
                      </span>
                    </div>

                    {/* REVIEW TEXT */}
                    <p className="mt-3 text-xs leading-6 text-slate-600">
                      {review.text ||
                        review.reviewText ||
                        review.comment ||
                        "No written review."}
                    </p>

                    {/* AI REPLY NOT GENERATED YET */}
                    {!replyText && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => generateReply(review)}
                          disabled={busyId === review.id}
                          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-3 py-2 text-[10px] font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {busyId === review.id ? (
                            <Loader2
                              size={12}
                              className="animate-spin"
                            />
                          ) : (
                            <Sparkles size={12} />
                          )}
                          Generate AI reply
                        </button>

                        <button
                          type="button"
                          onClick={() => loadVariants(review.id)}
                          disabled={variantBusy === review.id}
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {variantBusy === review.id ? (
                            <Loader2
                              size={12}
                              className="animate-spin"
                            />
                          ) : (
                            <Sparkles size={12} />
                          )}
                          Tone variants
                        </button>
                      </div>
                    )}

                    {/* REPLY GENERATED / PUBLISHED */}
                    {replyText && (
                      <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/40 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[9px] font-bold uppercase tracking-widest ${
                              isReplied ? "text-emerald-600" : "text-[#4285F4]"
                            }`}
                          >
                            {isReplied
                              ? "Google Business Reply"
                              : "AI reply — edit before publishing"}
                          </span>
                          <span
                            className={`rounded-md px-1.5 py-0.5 text-[8px] font-semibold ${
                              isReplied
                                ? "border border-emerald-200 bg-emerald-50 text-emerald-600"
                                : "text-slate-400"
                            }`}
                          >
                            {isReplied ? "Published" : "Draft"}
                          </span>
                        </div>

                        <textarea
                          value={replyText}
                          onChange={(event) =>
                            setDrafts((previous) => ({
                              ...previous,
                              [review.id]: event.target.value,
                            }))
                          }
                          rows={4}
                          className="mt-3 w-full rounded-xl border border-blue-100 bg-white p-3 text-xs leading-6 text-slate-700 outline-none transition focus:border-[#4285F4] focus:ring-2 focus:ring-[#4285F4]/10"
                          placeholder="Reply text will appear here..."
                        />

                        <div className="mt-3 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => saveDraft(review.id)}
                            disabled={!replyText.trim() || publishingId === review.id}
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <Check size={12} />
                            Save draft
                          </button>

                          <button
                            type="button"
                            onClick={() => handleApproveAndPublish(review)}
                            disabled={!replyText.trim() || publishingId === review.id}
                            className="inline-flex items-center gap-2 rounded-xl bg-[#4285F4] px-3 py-2 text-[10px] font-bold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {publishingId === review.id ? (
                              <>
                                <Loader2 size={12} className="animate-spin" />
                                Publishing...
                              </>
                            ) : (
                              <>
                                <CheckCircle2 size={12} />
                                {isReplied ? "Update Reply" : "Approve & Publish"}
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => copyReply(review.id, replyText)}
                            disabled={!replyText.trim()}
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {copiedId === review.id ? (
                              <CheckCircle2 size={12} />
                            ) : (
                              <Copy size={12} />
                            )}
                            {copiedId === review.id ? "Copied" : "Copy"}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* VARIANT OPTIONS */}
                    {safeArray(variants?.[review.id]).length > 0 && (
                      <div className="mt-3 grid gap-2 sm:grid-cols-3">
                        {safeArray(variants[review.id]).map(
                          (variant, index) => (
                            <button
                              key={index}
                              type="button"
                              onClick={() =>
                                applyVariant(review.id, variant)
                              }
                              className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left text-[10px] leading-5 text-slate-600 transition hover:bg-white"
                            >
                              {variant}
                            </button>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

/* =========================================================
   EXPORTED REPUTATION AUTOPILOT SECTION WRAPPER
========================================================= */

export default function ReputationAutopilotSection({
  reviews = [],
  onToast,
  onRefresh,
  businessName = "Our Business",
  loading = false,
}) {
  return (
    <Section
      icon={<Bot size={18} />}
      iconBg="bg-violet-100 text-violet-600"
      title="Reputation Autopilot"
    >
      <ReviewInbox
        initialReviews={reviews}
        onToast={onToast}
        onRefresh={onRefresh}
        businessName={businessName}
        loading={loading}
      />
    </Section>
  );
}
