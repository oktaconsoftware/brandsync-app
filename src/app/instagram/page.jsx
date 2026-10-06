import { db } from "@/db";
import {
  instagramAccounts,
  instagramPosts,
} from "../../db/schema";
import { eq, desc } from "drizzle-orm";
import Link from "next/link";

function formatNumber(value) {
  if (value === null || value === undefined) return "—";

  return new Intl.NumberFormat("en-IN", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

export default async function InstagramPage({
  searchParams,
}) {
  const params = await searchParams;

  const businessId = Number(
    params?.businessId || 1
  );

  const connected = params?.connected === "1";
  const error = params?.error;

  if (!businessId) {
    return (
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-5xl rounded-3xl bg-white p-10 text-center">
          <h1 className="text-xl font-bold text-gray-900">
            Invalid business
          </h1>
        </div>
      </main>
    );
  }

  // Get Instagram account
  const accounts = await db
    .select()
    .from(instagramAccounts)
    .where(
      eq(
        instagramAccounts.businessId,
        businessId
      )
    )
    .limit(1);

  const account = accounts[0];

  // Get latest posts
  let posts = [];

  if (account) {
    posts = await db
      .select()
      .from(instagramPosts)
      .where(
        eq(
          instagramPosts.businessId,
          businessId
        )
      )
      .orderBy(
        desc(instagramPosts.publishedAt)
      )
      .limit(6);
  }

  const instagramUrl = account
    ? `https://www.instagram.com/${account.username}`
    : null;

  return (
    <main className="min-h-screen bg-[#f7f8fa]">
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">

        {/* PAGE HEADER */}
        <div className="mb-8">
          <p className="text-sm font-medium text-gray-500">
            Social Media Integration
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-gray-950">
            Instagram
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Connect your Instagram account and showcase
            your latest posts on your website.
          </p>
        </div>

        {/* CONNECT CARD */}
        <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">

          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100">

                  {/* Instagram Icon */}
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 text-gray-900"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="5"
                    />

                    <circle
                      cx="12"
                      cy="12"
                      r="4"
                    />

                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>

                </div>

                <div>
                  <h2 className="text-lg font-bold text-gray-950">
                    Instagram
                  </h2>

                  <p className="text-sm text-gray-500">
                    Connect your business Instagram
                  </p>
                </div>
              </div>
            </div>

            {/* CONNECT BUTTON */}
            {!account ? (
              <Link
                href={`/api/instagram/connect?businessId=${businessId}`}
                className="inline-flex items-center justify-center rounded-full bg-gray-950 px-7 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                Connect Instagram
              </Link>
            ) : (
              <div className="flex items-center gap-3">

                {/* Connected badge */}
                <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                  Connected
                </span>

                {/* Reconnect */}
                <Link
                  href={`/api/instagram/connect?businessId=${businessId}`}
                  className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Reconnect
                </Link>

              </div>
            )}
          </div>

          {/* Error */}
          {error && (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
              <span className="font-semibold">
                Instagram connection failed:
              </span>{" "}
              {decodeURIComponent(error)}
            </div>
          )}

          {/* SUCCESS MESSAGE */}
          {connected && account && (
            <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 px-5 py-4">

              <div className="flex items-center gap-3">

                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-500 text-white">
                  ✓
                </div>

                <div>
                  <p className="text-sm font-bold text-green-800">
                    Instagram connected successfully
                  </p>

                  <p className="text-sm text-green-700">
                    @{account.username} is now connected
                    with BrandSync.
                  </p>
                </div>

              </div>
            </div>
          )}

        </section>

        {/* =============================== */}
        {/* INSTAGRAM SHOWCASE               */}
        {/* =============================== */}

        {account && (
          <section className="mt-8 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

            {/* PROFILE HEADER */}
            <div className="p-6 md:p-10">

              <div className="flex flex-col gap-7 lg:flex-row lg:items-center">

                {/* PROFILE IMAGE */}
                <div className="shrink-0">

                  {account.profilePictureUrl ? (
                    <img
                      src={account.profilePictureUrl}
                      alt={`@${account.username}`}
                      className="h-24 w-24 rounded-full object-cover ring-4 ring-gray-100 md:h-28 md:w-28"
                    />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-100 text-2xl font-bold text-gray-700 md:h-28 md:w-28">
                      {account.username
                        ?.charAt(0)
                        ?.toUpperCase() || "I"}
                    </div>
                  )}

                </div>

                {/* PROFILE INFORMATION */}
                <div className="min-w-0 flex-1">

                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">

                    <div>

                      <a
                        href={instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-2xl font-bold tracking-tight text-gray-950 hover:underline"
                      >
                        @{account.username}
                      </a>

                      {account.name && (
                        <p className="mt-1 text-base font-semibold text-gray-700">
                          {account.name}
                        </p>
                      )}

                      {account.biography && (
                        <p className="mt-2 max-w-xl whitespace-pre-line text-sm leading-6 text-gray-500">
                          {account.biography}
                        </p>
                      )}

                    </div>

                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit rounded-full bg-gray-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                    >
                      Follow on Instagram
                    </a>

                  </div>

                  {/* STATS */}
                  <div className="mt-7 flex flex-wrap gap-3">

                    <div className="min-w-[110px] rounded-2xl bg-gray-50 px-5 py-4">
                      <p className="text-xl font-bold text-gray-950">
                        {formatNumber(
                          account.mediaCount
                        )}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Posts
                      </p>
                    </div>

                    <div className="min-w-[110px] rounded-2xl bg-gray-50 px-5 py-4">
                      <p className="text-xl font-bold text-gray-950">
                        {formatNumber(
                          account.followersCount
                        )}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Followers
                      </p>
                    </div>

                    <div className="min-w-[110px] rounded-2xl bg-gray-50 px-5 py-4">
                      <p className="text-xl font-bold text-gray-950">
                        {formatNumber(
                          account.followingCount
                        )}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Following
                      </p>
                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* POSTS TITLE */}
            <div className="border-t border-gray-100 px-6 py-5 md:px-10">

              <div className="flex items-center justify-between">

                <div>
                  <h3 className="text-xl font-bold text-gray-950">
                    Latest Posts
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Latest Instagram content from this account.
                  </p>
                </div>

                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden text-sm font-semibold text-gray-700 hover:text-black md:block"
                >
                  View Instagram →
                </a>

              </div>

            </div>

            {/* POSTS GRID */}
            <div className="px-3 pb-3 md:px-6 md:pb-6">

              {posts.length === 0 ? (
                <div className="rounded-2xl bg-gray-50 py-16 text-center">

                  <p className="font-semibold text-gray-900">
                    No posts available
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Instagram is connected, but no posts
                    have been synced yet.
                  </p>

                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3">

                  {posts.map((post) => {

                    const image =
                      post.thumbnailUrl ||
                      post.mediaUrl;

                    return (
                      <a
                        key={post.id}
                        href={
                          post.permalink ||
                          instagramUrl
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative aspect-square overflow-hidden rounded-2xl bg-gray-100"
                      >

                        {image ? (
                          <img
                            src={image}
                            alt={
                              post.caption ||
                              "Instagram post"
                            }
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-sm text-gray-500">
                            No preview
                          </div>
                        )}

                        {/* HOVER OVERLAY */}
                        <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/25" />

                        {/* VIDEO BADGE */}
                        {post.mediaType === "VIDEO" && (
                          <div className="absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                            Video
                          </div>
                        )}

                      </a>
                    );
                  })}

                </div>
              )}

            </div>

          </section>
        )}

      </div>
    </main>
  );
}