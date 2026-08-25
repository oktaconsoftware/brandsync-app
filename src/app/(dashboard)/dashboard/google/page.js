"use client";

import { useEffect, useState } from "react";
import {
  Star,
  RefreshCw,
  MessageSquare,
  AlertCircle,
  ExternalLink,
  User,
  CalendarDays,
  Sparkles,
} from "lucide-react";

export default function GoogleReviewsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  async function loadReviews(isRefresh = false) {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError("");

      const res = await fetch("/api/google/business", {
        method: "GET",
        cache: "no-store",
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json?.error || "Unable to fetch Google reviews.");
      }

      setData(json);
    } catch (err) {
      console.error("FAILED_TO_LOAD_REVIEWS:", err);
      setError(err?.message || "Failed to load reviews.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadReviews();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 p-6">
        <div className="mx-auto max-w-5xl animate-pulse space-y-6">
          <div className="h-8 w-64 rounded bg-slate-200" />
          <div className="h-4 w-96 rounded bg-slate-200" />
          <div className="h-36 rounded-3xl bg-white border border-slate-200" />
          <div className="grid gap-4 md:grid-cols-2">
            <div className="h-44 rounded-3xl bg-white border border-slate-200" />
            <div className="h-44 rounded-3xl bg-white border border-slate-200" />
          </div>
        </div>
      </main>
    );
  }

  const reviews = data?.reviews || [];

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="mx-auto max-w-5xl">
        {/* HEADER */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Live Google Reviews
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Real-time reviews and customer feedback fetched directly from Google Maps.
            </p>
          </div>

          <button
            type="button"
            onClick={() => loadReviews(true)}
            disabled={refreshing}
            className="inline-flex h-10 items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={refreshing ? "animate-spin text-blue-600" : ""}
            />
            {refreshing ? "Refreshing..." : "Refresh Reviews"}
          </button>
        </div>

        {/* ERROR STATE */}
        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4">
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-600" />
            <div>
              <p className="font-semibold text-red-800">Unable to load reviews</p>
              <p className="mt-1 text-sm text-red-700">{error}</p>
            </div>
          </div>
        )}

        {/* BUSINESS OVERVIEW CARD */}
        {data && (
          <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 mb-2">
                  <Sparkles size={13} /> Verified Listing
                </span>
                <h2 className="text-xl font-bold text-slate-900">
                  {data.businessName}
                </h2>

                <div className="mt-2 flex items-center gap-3">
                  <div className="flex items-center text-amber-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={18}
                        className={
                          star <= Math.round(data.averageRating)
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-200"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-slate-800">
                    {data.averageRating?.toFixed(1) || "0.0"}
                  </span>
                  <span className="text-sm text-slate-400">•</span>
                  <span className="text-sm text-slate-500">
                    {data.totalRatings} total Google ratings
                  </span>
                </div>
              </div>

              {data.googleReviewUrl && (
                <a
                  href={data.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors self-start sm:self-auto"
                >
                  View on Google Maps
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          </section>
        )}

        {/* REVIEWS GRID */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">
              Latest Reviews ({reviews.length})
            </h3>
          </div>

          {reviews.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
              <MessageSquare size={36} className="mx-auto text-slate-300" />
              <h4 className="mt-3 font-semibold text-slate-900">No reviews found</h4>
              <p className="mt-1 text-sm text-slate-500">
                There are currently no customer reviews available for this listing.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        {review.customerPhoto ? (
                          <img
                            src={review.customerPhoto}
                            alt={review.customerName}
                            className="h-10 w-10 rounded-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                            <User size={18} />
                          </div>
                        )}
                        <div>
                          <h4 className="font-semibold text-slate-900 leading-tight">
                            {review.customerName}
                          </h4>
                          <span className="text-xs text-slate-400">
                            {review.relativeTime || "Recent review"}
                          </span>
                        </div>
                      </div>

                      <div className="flex text-amber-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={14}
                            className={
                              star <= review.rating
                                ? "fill-amber-400 text-amber-400"
                                : "text-slate-200"
                            }
                          />
                        ))}
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-700">
                      {review.text || (
                        <span className="italic text-slate-400">
                          (Customer left a star rating with no written text)
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-xs text-slate-400">
                    <CalendarDays size={13} />
                    {new Date(review.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}