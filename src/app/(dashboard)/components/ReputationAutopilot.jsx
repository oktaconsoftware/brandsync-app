"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  MessageSquareReply,
  Inbox,
  Star,
  Loader2,
  Sparkles,
  Check,
  ExternalLink,
  Copy,
  CheckCircle2,
  Bot,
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
    new Date().toISOString();

  const replyText =
    review?.replyText || review?.reply?.comment || null;

  return {
    ...review,

    id:
      review?.id ||
      review?.googleReviewId ||
      review?.name ||
      `google-${createdAt}`,

    googleReviewId:
      review?.googleReviewId || review?.id || null,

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

export function Stars({ rating, size = 12 }) {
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
      <div className="mb-3 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-bold tracking-tight text-slate-900 sm:text-base">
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
     GENERATE AI REPLY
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
        throw new Error(data?.error || "Unable to generate AI reply.");
      }

      const reply = String(data?.reply || "").trim();

      if (!reply) {
        throw new Error("AI did not return a reply.");
      }

      setDrafts((previous) => ({
        ...previous,
        [review.id]: reply,
      }));

      onToast?.("AI reply generated. Edit it directly before posting.");
    } catch (error) {
      console.error("GENERATE_GOOGLE_REPLY_ERROR:", error);
      onToast?.(error?.message || "Unable to generate AI reply.");
    } finally {
      setBusyId(null);
    }
  };

  /* =======================================================
     SAVE DRAFT
  ======================================================= */

//Updated for the Review reply and sync by aditya salokhe
  const saveDraft = (reviewId) => {
    const reply = String(drafts?.[reviewId] || "").trim();

    if (!reply) {
      onToast?.("Generate an AI reply first.");
      return;
    }

    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(`brandsync_draft_${reviewId}`, reply);
      }
    } catch {
      // ignore storage errors
    }

    onToast?.("Reply draft saved.");
  };
//Updated for the Review reply and sync by aditya salokhe

  /* =======================================================
     COPY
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
     APPROVE & POST
  ======================================================= */

//Updated for the Review reply and sync by aditya salokhe
  const handleApproveAndPost = async (review) => {
    const reply = String(
      drafts?.[review.id] ?? review?.replyText ?? ""
    ).trim();

    if (!reply) {
      onToast?.("Generate an AI reply first.");
      return;
    }

    setBusyId(review.id);

    // 1. Copy the approved reply text to the clipboard
    try {
      await navigator.clipboard.writeText(reply);
      setCopiedId(review.id);
    } catch (clipErr) {
      console.error("APPROVE_AND_POST_CLIPBOARD_ERROR:", clipErr);
      onToast?.("Failed to copy reply to clipboard.");
      setBusyId(null);
      return;
    }

    // 3. Save the approved reply in BrandSync's database
    try {
      const response = await fetch("/api/google/reviews/reply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reviewId: review.id,
          googleReviewId: review.googleReviewId || review.id,
          replyText: reply,
          customerName: review.customerName || "Google Customer",
          rating: Number(review.rating) || 5,
          reviewText: review.text || review.reviewText || "",
          createdAt:
            review.createdAt ||
            review.createTime ||
            review.date ||
            new Date().toISOString(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data?.error || "Failed to save reply in BrandSync database.");
      }

      // 4. Update the internal review status to 'replied'
      // 5. Move the review from Need Reply to Replied in the UI
      // 6. Display the saved reply and an appropriate Posted status in BrandSync
      setReviews((previous) =>
        previous.map((item) =>
          item.id === review.id ||
          (review.googleReviewId && item.googleReviewId === review.googleReviewId)
            ? {
                ...item,
                status: "replied",
                replyText: reply,
              }
            : item
        )
      );

      // Clear draft since it is now persisted in BrandSync
      setDrafts((previous) => {
        const next = { ...previous };
        delete next[review.id];
        return next;
      });

      try {
        if (typeof window !== "undefined" && window.localStorage) {
          window.localStorage.removeItem(`brandsync_draft_${review.id}`);
        }
      } catch {
        // ignore
      }

      // 2. Open the existing Google Reviews page in a new browser tab, using the current working URL and behavior
      window.open(
        "https://business.google.com/reviews",
        "_blank",
        "noopener,noreferrer"
      );

      onToast?.("Reply approved & saved in BrandSync! Opening Google Reviews to paste...");
    } catch (saveErr) {
      console.error("APPROVE_AND_POST_SAVE_ERROR:", saveErr);
      onToast?.(saveErr?.message || "Failed to save reply in BrandSync database.");
    } finally {
      setBusyId(null);
      window.setTimeout(() => {
        setCopiedId(null);
      }, 1800);
    }
  };
//Updated for the Review reply and sync by aditya salokhe

  /* =======================================================
     TONE VARIANTS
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

    onToast?.("Tone selected. Edit it directly before posting.");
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

//Updated for the Review reply and sync by aditya salokhe
  const renderReplySection = (review) => {
    const isReplied =
      Boolean(review?.replyText) || review?.status === "replied";

    const savedReply = String(review?.replyText || "").trim();
    const currentDraft = drafts?.[review.id];
    const hasDraft =
      typeof currentDraft === "string" && currentDraft.length > 0;
    const isBusy = busyId === review.id;

    return (
      <div className="mt-3 space-y-3">
        {/* REPLIED SECTION: Display existing saved reply and Posted status */}
        {isReplied && (
          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-emerald-100">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                  <CheckCircle2 size={11} className="text-emerald-700" />
                  Posted (BrandSync)
                </span>
                <span className="text-[10px] text-slate-500">
                  Saved in BrandSync · Handed off to Google for manual posting (not verified by Google)
                </span>
              </div>

              {savedReply && (
                <button
                  type="button"
                  onClick={() => copyReply(review.id, savedReply)}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] font-medium text-slate-600 shadow-2xs hover:bg-slate-50"
                >
                  {copiedId === review.id ? (
                    <CheckCircle2 size={11} className="text-emerald-600" />
                  ) : (
                    <Copy size={11} />
                  )}
                  {copiedId === review.id ? "Copied" : "Copy saved reply"}
                </button>
              )}
            </div>

            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              {savedReply || "No reply text saved."}
            </p>
          </div>
        )}

        {/* CONTROLS: Keep Generate Reply visible and functional */}
        <div className="flex flex-wrap items-center gap-2">
          {(!isReplied || !hasDraft) && (
            <button
              type="button"
              onClick={() => generateReply(review)}
              disabled={isBusy}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold shadow-2xs transition disabled:opacity-50 ${
                isReplied
                  ? "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  : "bg-slate-900 text-white hover:bg-slate-800"
              }`}
            >
              {isBusy ? (
                <Loader2 size={12} className="animate-spin" />
              ) : (
                <Sparkles size={12} className={isReplied ? "text-amber-500" : ""} />
              )}
              {isReplied ? "Generate replacement reply" : "Generate AI reply"}
            </button>
          )}

          {(!isReplied && !hasDraft) && (
            <button
              type="button"
              onClick={() => loadVariants(review.id)}
              disabled={variantBusy === review.id}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50 disabled:opacity-50"
            >
              {variantBusy === review.id ? (
                <Loader2 size={12} className="animate-spin" />
              ) : (
                <Sparkles size={12} />
              )}
              Tone variants
            </button>
          )}

          {isReplied && hasDraft && (
            <button
              type="button"
              onClick={() => generateReply(review)}
              disabled={isBusy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
            >
              {isBusy ? (
                <Loader2 size={12} className="animate-spin" />
              ) : (
                <Sparkles size={12} className="text-amber-500" />
              )}
              Regenerate AI replacement
            </button>
          )}

          {isReplied && (
            <button
              type="button"
              onClick={() => loadVariants(review.id)}
              disabled={variantBusy === review.id}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
            >
              {variantBusy === review.id ? (
                <Loader2 size={12} className="animate-spin" />
              ) : (
                <Sparkles size={12} />
              )}
              Tone variants
            </button>
          )}
        </div>

        {/* DRAFT / REPLACEMENT EDITING AREA */}
        {hasDraft && (
          <div className="rounded-xl border border-blue-100 bg-blue-50/30 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold tracking-wide text-[#4285F4]">
                {isReplied
                  ? "Replacement reply draft — preserves existing reply until approved"
                  : "AI reply draft — edit before posting"}
              </span>
              <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[9px] font-semibold text-[#4285F4]">
                Draft
              </span>
            </div>

            <textarea
              value={currentDraft}
              onChange={(event) =>
                setDrafts((previous) => ({
                  ...previous,
                  [review.id]: event.target.value,
                }))
              }
              rows={4}
              className="mt-2 w-full rounded-lg border border-blue-200/60 bg-white p-2.5 text-xs leading-relaxed text-slate-800 outline-none transition focus:border-[#4285F4] focus:ring-2 focus:ring-[#4285F4]/10"
              placeholder={
                isReplied
                  ? "Type or generate replacement reply..."
                  : "AI generated reply will appear here..."
              }
            />

            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => saveDraft(review.id)}
                disabled={!currentDraft.trim()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50 disabled:opacity-50"
              >
                <Check size={12} />
                Save draft
              </button>

              <button
                type="button"
                onClick={() => handleApproveAndPost(review)}
                disabled={!currentDraft.trim() || isBusy}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#4285F4] px-3 py-1.5 text-[11px] font-semibold text-white shadow-2xs transition hover:bg-blue-600 disabled:opacity-50"
              >
                {isBusy ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : (
                  <ExternalLink size={12} />
                )}
                Approve & Post
              </button>

              <button
                type="button"
                onClick={() => copyReply(review.id, currentDraft)}
                disabled={!currentDraft.trim()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50 disabled:opacity-50"
              >
                {copiedId === review.id ? (
                  <CheckCircle2 size={12} className="text-emerald-600" />
                ) : (
                  <Copy size={12} />
                )}
                {copiedId === review.id ? "Copied" : "Copy draft"}
              </button>

              {isReplied && (
                <button
                  type="button"
                  onClick={() => {
                    setDrafts((prev) => {
                      const next = { ...prev };
                      delete next[review.id];
                      return next;
                    });
                    onToast?.("Replacement draft cancelled. Existing reply preserved.");
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-500 hover:bg-slate-50"
                >
                  Discard replacement
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };
//Updated for the Review reply and sync by aditya salokhe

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
      className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs"
    >
      {/* ===================================================
          HEADER
      ================================================   */}
      <div className="border-b border-slate-100 bg-slate-50/50 px-4 py-3.5 sm:px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-[#4285F4]">
              <MessageSquareReply size={16} />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-bold tracking-tight text-slate-900 sm:text-sm">
                  Google review replies
                </h3>
                <span className="rounded-md border border-blue-100 bg-blue-50 px-1.5 py-0.5 text-[9px] font-semibold text-[#4285F4]">
                  Owner approval
                </span>
              </div>
              <p className="text-[10px] text-slate-500">
                Generate AI replies, edit directly, and post to Google.
              </p>
            </div>
          </div>

          {/* STATS PILLS */}
          <div className="flex items-center gap-1.5 self-start sm:self-auto">
            <div className="rounded-lg border border-slate-200/60 bg-white px-2.5 py-1 text-center shadow-2xs">
              <span className="text-xs font-bold text-slate-900">{stats.average}</span>
              <span className="ml-1 text-[9px] text-slate-400">Avg</span>
            </div>

            <div className="rounded-lg border border-amber-200/60 bg-amber-50/50 px-2.5 py-1 text-center shadow-2xs">
              <span className="text-xs font-bold text-amber-600">{stats.pending}</span>
              <span className="ml-1 text-[9px] text-amber-500/80">Pending</span>
            </div>

            <div className="rounded-lg border border-emerald-200/60 bg-emerald-50/50 px-2.5 py-1 text-center shadow-2xs">
              <span className="text-xs font-bold text-emerald-600">{stats.replied}</span>
              <span className="ml-1 text-[9px] text-emerald-500/80">Replied</span>
            </div>
          </div>
        </div>

        {/* TABS & FILTER BAR */}
        <div className="mt-3 flex items-center gap-1.5 border-t border-slate-200/60 pt-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${filter === tab.id
                ? "bg-slate-900 text-white shadow-2xs"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/60"
                }`}
            >
              {tab.label}
              <span className="ml-1 opacity-70">({tab.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* ===================================================
          REVIEW LIST
      ================================================   */}
      <div className="divide-y divide-slate-100">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-10 text-center">
            <Loader2 size={16} className="animate-spin text-slate-400" />
            <p className="text-xs font-medium text-slate-500">
              Loading Google reviews...
            </p>
          </div>
        ) : visibleReviews.length === 0 ? (
          <div className="py-10 text-center">
            <div className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-400">
              <Inbox size={18} />
            </div>
            <p className="text-xs font-semibold text-slate-800">
              No reviews found
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Google reviews will appear here automatically when connected.
            </p>
          </div>
        ) : (
          visibleReviews.map((review) => {
            const hasPhoto =
              Boolean(review?.customerPhoto) &&
              !failedPhotos[review.id];

            return (
              <div key={review.id} className="p-4 transition-colors hover:bg-slate-50/40 sm:p-5">
                <div className="flex items-start gap-3">
                  {/* CUSTOMER IMAGE / INITIALS */}
                  <div className="h-9 w-9 shrink-0">
                    {hasPhoto ? (
                      <img
                        src={review.customerPhoto}
                        alt={review.customerName || "Google Customer"}
                        className="h-9 w-9 rounded-full object-cover ring-1 ring-slate-200"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => handlePhotoError(review.id)}
                      />
                    ) : (
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 ring-1 ring-slate-200">
                        {getInitial(review.customerName)}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    {/* REVIEW HEADER */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-bold text-slate-900">
                          {review.customerName}
                        </span>
                        <Stars rating={review.rating} size={11} />
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-medium text-slate-400">
                          {timeAgo(
                            review.createdAt ||
                            review.createTime ||
                            review.date
                          )}
                        </span>
                        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-slate-500">
                          Google
                        </span>
                      </div>
                    </div>

                    {/* REVIEW TEXT */}
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {review.text ||
                        review.reviewText ||
                        review.comment ||
                        "No written review."}
                    </p>

                    {/* REVIEW REPLY WORKFLOW */}
                    {/* //Updated for the Review reply and sync by aditya salokhe */}
                    {renderReplySection(review)}
                    {/* //Updated for the Review reply and sync by aditya salokhe */}

                    {/* VARIANT OPTIONS */}
                    {safeArray(variants?.[review.id]).length > 0 && (
                      <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                        {safeArray(variants[review.id]).map(
                          (variant, index) => (
                            <button
                              key={index}
                              type="button"
                              onClick={() =>
                                applyVariant(review.id, variant)
                              }
                              className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-left text-[11px] leading-relaxed text-slate-600 transition hover:bg-white hover:border-slate-300"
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
  businessName = "Our Business",
  loading = false,
}) {
  return (
    <Section
      icon={<Bot size={16} />}
      iconBg="bg-violet-100 text-violet-600"
      title="Reputation Autopilot"
    >
      <ReviewInbox
        initialReviews={reviews}
        onToast={onToast}
        businessName={businessName}
        loading={loading}
      />
    </Section>
  );
}