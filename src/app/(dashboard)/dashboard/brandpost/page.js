


"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Sparkles,
  RefreshCw,
  Upload,
  Image as ImageIcon,
  Loader2,
  Wand2,
  Save,
  Download,
  Share2,
  CheckCircle2,
  MessageCircle,
  Instagram,
  Facebook,
  MapPin,
  Phone,
  Mail,
  Globe,
  Palette,
} from "lucide-react";

import {
  toPng,
  toBlob,
} from "html-to-image";

import BrandPostFrame from "../../../(dashboard)/components/brandpost/BrandPostFrame";

/*
|--------------------------------------------------------------------------
| R2 PUBLIC URL
|--------------------------------------------------------------------------
*/



const FOOTER_STYLES = [
  {
    id: "classic",
    name: "Classic",
  },
  {
    id: "modern",
    name: "Modern",
  },
  {
    id: "compact",
    name: "Compact",
  },
  {
    id: "premium",
    name: "Premium",
  },
  {
    id: "dark",
    name: "Dark",
  },
];

export default function BrandPostPage() {
  const posterRef = useRef(null);

  const [business, setBusiness] =
    useState(null);

  const [posts, setPosts] =
    useState([]);

  const [selectedIndex, setSelectedIndex] =
    useState(0);

  const [footerStyle, setFooterStyle] =
    useState("classic");

  const [backgroundUrl, setBackgroundUrl] =
    useState("");

  const [customBackgroundKey, setCustomBackgroundKey] =
    useState("");

  const [localBackgroundUrl, setLocalBackgroundUrl] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [generating, setGenerating] =
    useState(false);

  const [uploading, setUploading] =
    useState(false);

  const [exporting, setExporting] =
    useState(false);

  const [backgroundLoading, setBackgroundLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const currentPost =
    posts[selectedIndex] ||
    null;

    const [headline, setHeadline] =
  useState("");

const [subtitle, setSubtitle] =
  useState("");

const [cta, setCta] =
  useState("");

const [design, setDesign] =
  useState({
  headlineColor: "#FFFFFF",
  subtitleColor: "#E2E8F0",
  accentColor: "#FFFFFF",

  headlineX: 540,
  headlineY: 430,

  subtitleX: 540,
  subtitleY: 620,

  ctaX: 540,
  ctaY: 790,

  overlayOpacity: 20,

  textAlign: "center",

  footerHeight: 260,

  footerStyle: "modern",
});

useEffect(() => {
  if (!currentPost) {
    return;
  }

  setHeadline(
    currentPost.headline ||
      currentPost.title ||
      ""
  );

  setSubtitle(
    currentPost.subtitle ||
      currentPost.description ||
      currentPost.content ||
      ""
  );

  setCta(
    currentPost.cta ||
      "Learn More"
  );

  setDesign({
    headlineColor:
      currentPost.design?.headlineColor ||
      "#FFFFFF",

    subtitleColor:
      currentPost.design?.subtitleColor ||
      "#E2E8F0",

    accentColor:
      currentPost.design?.accentColor ||
      "#FFFFFF",

    headlineX:
      Number(
        currentPost.design?.headlineX
      ) || 540,

    headlineY:
      Number(
        currentPost.design?.headlineY
      ) || 430,

    subtitleX:
      Number(
        currentPost.design?.subtitleX
      ) || 540,

    subtitleY:
      Number(
        currentPost.design?.subtitleY
      ) || 620,

    ctaX:
      Number(
        currentPost.design?.ctaX
      ) || 540,

    ctaY:
      Number(
        currentPost.design?.ctaY
      ) || 790,

    overlayOpacity:
      Number(
        currentPost.design?.overlayOpacity
      ) || 20,

    textAlign:
      currentPost.design?.textAlign ||
      "center",

    footerStyle:
      currentPost.footerStyle ||
      "modern",
  });

  setFooterStyle(
    currentPost.footerStyle ||
      "modern"
  );

  setBackgroundUrl(
    currentPost.backgroundR2Key ||
      ""
  );
}, [currentPost]);


const previewContainerRef =
  useRef(null);

const [previewWidth, setPreviewWidth] =
  useState(320);
  /*
  |--------------------------------------------------------------------------
  | INITIALIZE
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    initialize();

    return () => {
      if (localBackgroundUrl) {
        URL.revokeObjectURL(
          localBackgroundUrl
        );
      }
    };
  }, []);

  /*
  |--------------------------------------------------------------------------
  | SELECTED POST
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (!currentPost) {
      return;
    }

    const savedFooter =
      currentPost.footerStyle ||
      currentPost.designConfig
        ?.footerStyle ||
      "classic";

    setFooterStyle(
      savedFooter
    );

    /*
     * Only load the R2 background
     * when a local uploaded preview
     * isn't currently active.
     */
    if (!localBackgroundUrl) {
      loadBackground(
        currentPost
      );
    }
  }, [
    currentPost,
    localBackgroundUrl,
  ]);

  useEffect(() => {
  const element =
    previewContainerRef.current;

  if (!element) {
    return;
  }

  const updatePreview = () => {
    const width =
      element.clientWidth;

    if (width > 0) {
      setPreviewWidth(
        Math.min(width, 620)
      );
    }
  };

  updatePreview();

  const observer =
    new ResizeObserver(
      updatePreview
    );

  observer.observe(element);

  return () => {
    observer.disconnect();
  };
}, []);

  /*
  |--------------------------------------------------------------------------
  | INITIALIZE
  |--------------------------------------------------------------------------
  */

  async function initialize() {
    try {
      setLoading(true);
      setError("");

      const response =
        await fetch(
          "/api/dashboard/metrics",
          {
            credentials:
              "same-origin",
            cache:
              "no-store",
          }
        );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data?.business?.id
      ) {
        throw new Error(
          data?.error ||
            "Business not found."
        );
      }

      setBusiness(
        data.business
      );

      /*
       * Load existing posts only for
       * showing the most recently generated
       * post. There is NO daily limit.
       */
      const existing =
        await fetchPosts(
          data.business.id
        );

      if (existing.length) {
        setPosts(
          existing
        );

        setSelectedIndex(
          existing.length - 1
        );
      } else {
        /*
         * Do not auto-create 2 posts.
         * User explicitly clicks Generate.
         */
        setPosts([]);
      }
    } catch (err) {
      console.error(
        "BRANDPOST INIT ERROR:",
        err
      );

      setError(
        err?.message ||
          "Unable to load BrandPost."
      );
    } finally {
      setLoading(false);
    }
  }

  /*
  |--------------------------------------------------------------------------
  | FETCH EXISTING POSTS
  |--------------------------------------------------------------------------
  */

  async function fetchPosts(
    businessId
  ) {
    const response =
      await fetch(
        `/api/brandpost/today?businessId=${businessId}`,
        {
          credentials:
            "same-origin",
          cache:
            "no-store",
        }
      );

    const data =
      await response.json();

    if (
      !response.ok ||
      !data?.success
    ) {
      throw new Error(
        data?.error ||
          "Unable to load posts."
      );
    }

    return (
      Array.isArray(
        data.posts
      )
        ? data.posts
        : []
    ).sort(
      (a, b) =>
        Number(
          a.postNumber || 1
        ) -
        Number(
          b.postNumber || 1
        )
    );
  }

  /*
  |--------------------------------------------------------------------------
  | REFRESH
  |--------------------------------------------------------------------------
  */

  async function refreshPosts() {
    if (!business?.id) {
      return;
    }

    try {
      setMessage("");
      setError("");

      const refreshed =
        await fetchPosts(
          business.id
        );

      setPosts(
        refreshed
      );

      if (
        refreshed.length
      ) {
        setSelectedIndex(
          refreshed.length - 1
        );
      }

      setMessage(
        "Posts refreshed."
      );
    } catch (err) {
      setError(
        err?.message ||
          "Unable to refresh posts."
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | BACKGROUND URL
  |--------------------------------------------------------------------------
  */

function buildBackgroundUrl(key) {
  if (!key) {
    return "";
  }

  if (
    /^https?:\/\//i.test(key)
  ) {
    /*
     * If an old record already contains
     * a complete R2 URL, extract the key
     * when possible.
     */
    try {
      const url =
        new URL(key);

      const pathname =
        url.pathname.replace(
          /^\/+brandsync-posts\/?/,
          ""
        );

      return `/api/brandpost/background?key=${encodeURIComponent(
        pathname
      )}`;
    } catch {
      return key;
    }
  }

  let cleanKey =
    String(key)
      .trim()
      .replace(
        /^\/+/,
        ""
      );

  if (
    cleanKey.startsWith(
      "brandsync-posts/"
    )
  ) {
    cleanKey =
      cleanKey.replace(
        /^brandsync-posts\//,
        ""
      );
  }

  return `/api/brandpost/background?key=${encodeURIComponent(
    cleanKey
  )}`;
}

  /*
  |--------------------------------------------------------------------------
  | LOAD R2 BACKGROUND
  |--------------------------------------------------------------------------
  */

function loadBackground(post) {
  if (
    !post?.backgroundR2Key
  ) {
    setBackgroundUrl("");
    return;
  }

  const url =
    buildBackgroundUrl(
      post.backgroundR2Key
    );

  console.log(
    "BRANDPOST BACKGROUND KEY:",
    post.backgroundR2Key
  );

  console.log(
    "BRANDPOST BACKGROUND PROXY:",
    url
  );

  setBackgroundLoading(true);

  setBackgroundUrl(url);
}

  /*
  |--------------------------------------------------------------------------
  | GENERATE NEW POST
  |--------------------------------------------------------------------------
  |
  | IMPORTANT:
  | backend must assign the NEXT postNumber
  | for a normal generate request.
  |
  */

  async function generateNewPost() {
    if (!business?.id) {
      return;
    }

    try {
      setGenerating(
        true
      );

      setError("");
      setMessage("");

      const response =
        await fetch(
          "/api/brandpost/generate",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            credentials:
              "same-origin",

            body: JSON.stringify({
              businessId:

                business.id,

              /*
               * ONE new post per click.
               *
               * There is no max.
               */
              postCount: 1,

              regenerate: false,

              regeneratePostNumber:
                null,

              settings: {
                footerStyle,
              },
            }),
          }
        );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data?.success
      ) {
        throw new Error(
          data?.error ||
            "Post generation failed."
        );
      }

      /*
       * Reload complete list.
       * This allows unlimited posts.
       */
      const refreshed =
        await fetchPosts(
          business.id
        );

      setPosts(
        refreshed
      );

      setSelectedIndex(
        refreshed.length - 1
      );

      setLocalBackgroundUrl(
        ""
      );

      setCustomBackgroundKey(
        ""
      );

      setMessage(
        `Post ${refreshed.length} generated successfully.`
      );
    } catch (err) {
      console.error(
        "GENERATE NEW POST ERROR:",
        err
      );

      setError(
        err?.message ||
          "Unable to generate post."
      );
    } finally {
      setGenerating(
        false
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | REGENERATE CURRENT POST
  |--------------------------------------------------------------------------
  */

  async function regenerateCurrent() {
    if (
      !business?.id ||
      !currentPost
    ) {
      return;
    }

    try {
      setGenerating(
        true
      );

      const response =
        await fetch(
          "/api/brandpost/generate",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            credentials:
              "same-origin",

            body: JSON.stringify({
              businessId:
                business.id,

              postCount: 1,

              regenerate: true,

              regeneratePostNumber:
                currentPost.postNumber,

              settings: {
                footerStyle,
              },
            }),
          }
        );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data?.success
      ) {
        throw new Error(
          data?.error ||
            "Regeneration failed."
        );
      }

      const refreshed =
        await fetchPosts(
          business.id
        );

      setPosts(
        refreshed
      );

      const newIndex =
        refreshed.findIndex(
          (post) =>
            Number(
              post.postNumber
            ) ===
            Number(
              currentPost.postNumber
            )
        );

      if (
        newIndex >= 0
      ) {
        setSelectedIndex(
          newIndex
        );
      }

      setMessage(
        "Post regenerated successfully."
      );
    } catch (err) {
      console.error(
        "REGENERATE ERROR:",
        err
      );

      setError(
        err?.message ||
          "Unable to regenerate post."
      );
    } finally {
      setGenerating(
        false
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | APPLY FOOTER
  |--------------------------------------------------------------------------
  */

  async function applyFooter() {
    if (!currentPost) {
      return;
    }

    /*
     * Footer changes are rendered immediately
     * in the preview.
     *
     * Save is done when the user clicks Save.
     */
    setMessage(
      "Footer design applied to preview."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | UPLOAD CUSTOM BACKGROUND
  |--------------------------------------------------------------------------
  */

  async function uploadBackground(
    event
  ) {
    const file =
      event.target.files?.[0];

    if (!file) {
      return;
    }

    /*
     * IMPORTANT:
     * Show image immediately on mobile/desktop.
     */
    const localUrl =
      URL.createObjectURL(
        file
      );

    if (localBackgroundUrl) {
      URL.revokeObjectURL(
        localBackgroundUrl
      );
    }

    setLocalBackgroundUrl(
      localUrl
    );

    /*
     * Clear old R2 background while
     * uploading.
     */
    setBackgroundUrl(
      localUrl
    );

    setBackgroundLoading(
      false
    );

    try {
      setUploading(
        true
      );

      setError("");
      setMessage("");

      if (
        !file.type.startsWith(
          "image/"
        )
      ) {
        throw new Error(
          "Please select an image."
        );
      }

      if (
        file.size >
        10 * 1024 * 1024
      ) {
        throw new Error(
          "Maximum image size is 10MB."
        );
      }

      const formData =
        new FormData();

      formData.append(
        "file",
        file
      );

      formData.append(
        "businessId",
        String(
          business.id
        )
      );

      const response =
        await fetch(
          "/api/brandpost/backgrounds/upload",
          {
            method: "POST",
            body:
              formData,
            credentials:
              "same-origin",
          }
        );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data?.success
      ) {
        throw new Error(
          data?.error ||
            "Background upload failed."
        );
      }

      const key =
        data.key ||
        data.r2ObjectKey ||
        "";

      setCustomBackgroundKey(
        key
      );

      /*
       * Keep local URL for the preview.
       * It is more reliable on mobile and
       * avoids waiting for R2/public CDN.
       */

      if (
        !currentPost
      ) {
        throw new Error(
          "Generate a post before selecting a custom background."
        );
      }

      setPosts(
        (previous) =>
          previous.map(
            (post, index) =>
              index ===
              selectedIndex
                ? {
                    ...post,
                    backgroundR2Key:
                      key,
                  }
                : post
          )
      );

      setMessage(
        "Background uploaded and preview updated."
      );
    } catch (err) {
      console.error(
        "BACKGROUND UPLOAD ERROR:",
        err
      );

      /*
       * Keep the local preview even if
       * server upload fails.
       */
      setMessage(
        "Your image is visible in the preview, but the server upload failed."
      );

      setError(
        err?.message ||
          "Background upload failed."
      );
    } finally {
      setUploading(
        false
      );

      event.target.value =
        "";
    }
  }

  /*
  |--------------------------------------------------------------------------
  | SAVE FINAL PNG
  |--------------------------------------------------------------------------
  */

  async function savePng() {
    if (
      !posterRef.current ||
      !currentPost?.id
    ) {
      setError(
        "Generate a post first."
      );

      return;
    }

    try {
      setExporting(
        true
      );

      const blob =
        await toBlob(
          posterRef.current,
          {
            cacheBust: true,
            width: 1080,
            height: 1080,
            pixelRatio: 1,
            backgroundColor:
              "#ffffff",
          }
        );

      if (!blob) {
        throw new Error(
          "Unable to create PNG."
        );
      }

      const formData =
        new FormData();

      formData.append(
        "postId",
        String(
          currentPost.id
        )
      );

      formData.append(
        "file",
        new File(
          [blob],
          "brandpost.png",
          {
            type:
              "image/png",
          }
        )
      );

      const response =
        await fetch(
          "/api/brandpost/image/save",
          {
            method: "POST",
            body:
              formData,
            credentials:
              "same-origin",
          }
        );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data?.success
      ) {
        throw new Error(
          data?.error ||
            "Unable to save poster."
        );
      }

      setPosts(
        (previous) =>
          previous.map(
            (post) =>
              post.id ===
              currentPost.id
                ? {
                    ...post,
                    r2ObjectKey:
                      data.key,
                  }
                : post
          )
      );

      setMessage(
        "Poster saved successfully."
      );
    } catch (err) {
      console.error(
        "SAVE POST ERROR:",
        err
      );

      setError(
        err?.message ||
          "Unable to save poster."
      );
    } finally {
      setExporting(
        false
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | DOWNLOAD PNG
  |--------------------------------------------------------------------------
  */

  async function downloadPng() {
    if (
      !posterRef.current
    ) {
      return;
    }

    try {
      setExporting(
        true
      );

      await document.fonts?.ready;

      const dataUrl =
        await toPng(
          posterRef.current,
          {
            cacheBust: true,
            width: 1080,
            height: 1080,
            pixelRatio: 1,
            backgroundColor:
              "#ffffff",
          }
        );

      const link =
        document.createElement(
          "a"
        );

      link.download =
        `brandsync-${currentPost?.postDate || "post"}-${currentPost?.postNumber || "new"}.png`;

      link.href =
        dataUrl;

      document.body.appendChild(
        link
      );

      link.click();

      link.remove();

      setMessage(
        "PNG downloaded."
      );
    } catch (err) {
      console.error(
        "DOWNLOAD PNG ERROR:",
        err
      );

      setError(
        "PNG export failed."
      );
    } finally {
      setExporting(
        false
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | SHARE
  |--------------------------------------------------------------------------
  */

  async function sharePost() {
    if (
      !posterRef.current
    ) {
      return;
    }

    try {
      const blob =
        await toBlob(
          posterRef.current,
          {
            cacheBust: true,
            width: 1080,
            height: 1080,
            pixelRatio: 1,
            backgroundColor:
              "#ffffff",
          }
        );

      if (!blob) {
        throw new Error(
          "Unable to create PNG."
        );
      }

      const file =
        new File(
          [blob],
          "brandsync-post.png",
          {
            type:
              "image/png",
          }
        );

      const caption =
        currentPost?.caption ||
        "";

      const hashtags =
        Array.isArray(
          currentPost?.hashtags
        )
          ? currentPost.hashtags.join(
              " "
            )
          : "";

      const text =
        [
          caption,
          hashtags,
        ]
          .filter(Boolean)
          .join(
            "\n\n"
          );

      if (
        navigator.canShare &&
        navigator.canShare({
          files: [file],
        })
      ) {
        await navigator.share({
          files: [file],
          title:
            "BrandSync Post",
          text,
        });

        return;
      }

      await navigator.clipboard.writeText(
        text
      );

      setMessage(
        "Caption copied. Download the PNG to share the image."
      );
    } catch (err) {
      if (
        err?.name ===
        "AbortError"
      ) {
        return;
      }

      setError(
        err?.message ||
          "Share failed."
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | COPY CAPTION
  |--------------------------------------------------------------------------
  */

  async function copyCaption() {
    try {
      const text =
        [
          currentPost?.caption ||
            "",
          Array.isArray(
            currentPost?.hashtags
          )
            ? currentPost.hashtags.join(
                " "
              )
            : "",
        ]
          .filter(Boolean)
          .join(
            "\n\n"
          );

      await navigator.clipboard.writeText(
        text
      );

      setMessage(
        "Caption copied."
      );
    } catch {
      setError(
        "Unable to copy caption."
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | LOADING
  |--------------------------------------------------------------------------
  */

  if (loading) {
    return (
      <main className="min-h-[500px] flex items-center justify-center">
        <Loader2
          size={34}
          className="animate-spin text-[#3182ce]"
        />
      </main>
    );
  }

  return (
    <main className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 pb-20">

      {/* HEADER */}

      <header className="pt-5 pb-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">

        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-50 border border-violet-100 text-violet-600 text-[10px] font-extrabold uppercase tracking-widest">
            <Sparkles size={12} />
            BrandPost Studio
          </div>

          <h1 className="mt-3 text-2xl sm:text-3xl font-black text-slate-900">
            Create Brand Post
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-slate-500">
            Your template stays unchanged. BrandSync adds the business footer.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">

          <button
            type="button"
            onClick={
              refreshPosts
            }
            className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold flex items-center gap-2"
          >
            <RefreshCw
              size={13}
            />
            Refresh
          </button>

          <button
            type="button"
            onClick={
              generateNewPost
            }
            disabled={
              generating
            }
            className="px-5 py-2.5 rounded-xl bg-slate-950 text-white text-xs font-bold flex items-center gap-2 disabled:opacity-50"
          >
            {generating ? (
              <Loader2
                size={14}
                className="animate-spin"
              />
            ) : (
              <Wand2
                size={14}
              />
            )}

            Generate New Post
          </button>
        </div>
      </header>

      {/* STATUS */}

      {message && (
        <div className="mb-5 rounded-xl bg-emerald-50 border border-emerald-100 px-4 py-3 text-xs font-bold text-emerald-700 flex items-center gap-2">
          <CheckCircle2
            size={14}
          />
          {message}
        </div>
      )}

      {error && (
        <div className="mb-5 rounded-xl bg-rose-50 border border-rose-100 px-4 py-3 text-xs font-bold text-rose-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">

        {/* LEFT */}

        <section className="xl:col-span-3 space-y-4">

          {/* GENERATE */}

          <div className="bg-white border border-slate-200 rounded-3xl p-5">

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#3182ce] grid place-items-center">
                <Wand2
                  size={17}
                />
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400">
                  Posts
                </p>

                <p className="text-sm font-black text-slate-900">
                  Unlimited Generation
                </p>
              </div>

            </div>

            <p className="mt-3 text-xs leading-5 text-slate-500">
              Generate a new post whenever you need one. There is no daily post limit in the UI.
            </p>

            <button
              type="button"
              onClick={
                generateNewPost
              }
              disabled={
                generating
              }
              className="w-full mt-4 py-3 rounded-xl bg-[#3182ce] text-white text-xs font-bold disabled:opacity-50"
            >
              Generate New Post
            </button>

          </div>

          {/* BACKGROUND */}

          <div className="bg-white border border-slate-200 rounded-3xl p-5">

            <div className="flex items-center gap-2">
              <ImageIcon
                size={15}
                className="text-[#3182ce]"
              />

              <p className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400">
                Template Background
              </p>
            </div>

            <p className="mt-2 text-xs text-slate-500 leading-5">
              Choose one of your BrandSync designs or upload your own image.
            </p>

            <div className="grid grid-cols-2 gap-2 mt-4">

              <button
                type="button"
                onClick={
                  regenerateCurrent
                }
                disabled={
                  generating ||
                  !currentPost
                }
                className="py-3 rounded-xl bg-slate-950 text-white text-xs font-bold disabled:opacity-50"
              >
                Random R2
              </button>

              <label className="py-3 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer">

                <Upload
                  size={13}
                />

                {uploading
                  ? "Uploading..."
                  : "Upload Image"}

                <input
                  type="file"
                  hidden
                  accept="image/png,image/jpeg,image/webp"
                  onChange={
                    uploadBackground
                  }
                />

              </label>

            </div>

            {localBackgroundUrl && (
              <div className="mt-4 overflow-hidden">
                <img
                  src={
                    localBackgroundUrl
                  }
                  alt="Uploaded preview"
                  className="w-10 rounded-sm overflow-hidden"
                />
              </div>
            )}

          </div>

          {/* FOOTER */}

          <div className="bg-white border border-slate-200 rounded-3xl p-5">

            <div className="flex items-center gap-2">
              <Palette
                size={15}
                className="text-[#3182ce]"
              />

              <p className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400">
                Footer Design
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4">

              {FOOTER_STYLES.map(
                (style) => (
                  <button
                    key={
                      style.id
                    }
                    type="button"
                    onClick={() =>
                      setFooterStyle(
                        style.id
                      )
                    }
                    className={`py-2.5 rounded-xl text-[10px] font-bold ${
                      footerStyle ===
                      style.id
                        ? "bg-[#3182ce] text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {style.name}
                  </button>
                )
              )}

            </div>

            <button
              type="button"
              onClick={
                applyFooter
              }
              className="w-full mt-3 py-3 rounded-xl bg-[#3182ce] text-white text-xs font-bold"
            >
              Apply Footer
            </button>

          </div>

        </section>

        {/* CENTER */}

<section className="xl:col-span-6 min-w-0 w-full">
  <div className="w-full bg-slate-200/60 border border-slate-200 rounded-3xl p-2.5 sm:p-5">

    {/* HEADER */}
    <div className="flex items-center justify-between mb-3 sm:mb-4 px-1">
      <span className="text-[9px] sm:text-[10px] uppercase tracking-widest font-extrabold text-slate-500">
        Live Preview
      </span>

      <span className="text-[8px] sm:text-[9px] font-bold text-slate-400">
        1080 × 1350
      </span>
    </div>

    {/* PREVIEW */}
    <div className="w-full flex justify-center overflow-hidden">

      <div
        ref={previewContainerRef}
        className="
          relative
          w-full
          max-w-[320px]
          overflow-hidden
          bg-white
          shadow-2xl
        "
        style={{
          height: `${previewWidth * 1.25}px`,
        }}
      >
        {/* REAL 1080 × 1350 POSTER */}

        <div
          className="absolute left-0 top-0"
          style={{
            width: "1080px",
            height: "1350px",

            transform:
              `scale(${previewWidth / 1080})`,

            transformOrigin:
              "top left",
          }}
        >
<BrandPostFrame
  ref={posterRef}
  backgroundUrl={backgroundUrl}
  business={business}
  headline={headline}
  subtitle={subtitle}

  design={design}
  brandColor={
    business?.brandColor ||
    "#3182ce"
  }
  footerStyle={footerStyle}
  onBackgroundLoad={() => {
    setBackgroundLoading(false);
  }}
  onBackgroundError={() => {
    setBackgroundLoading(false);
    setError(
      "Unable to load post background."
    );
  }}
/>
        </div>
      </div>

    </div>

    {/* LOADING */}

    {backgroundLoading && (
      <div className="mt-3 px-3 py-3 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold flex items-center gap-2">
        <Loader2
          size={13}
          className="animate-spin shrink-0"
        />

        Loading template...
      </div>
    )}

    {/* ACTIONS */}

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3 sm:mt-4">

      <button
        type="button"
        onClick={downloadPng}
        disabled={
          exporting ||
          !posterRef.current
        }
        className="
          min-h-[44px]
          w-full
          rounded-xl
          bg-[#3182ce]
          text-white
          text-xs
          font-bold
          flex
          items-center
          justify-center
          gap-2
          disabled:opacity-50
        "
      >
        <Download size={14} />
        Download PNG
      </button>

      <button
        type="button"
        onClick={savePng}
        disabled={
          exporting ||
          !currentPost ||
          !posterRef.current
        }
        className="
          min-h-[44px]
          w-full
          rounded-xl
          bg-slate-950
          text-white
          text-xs
          font-bold
          flex
          items-center
          justify-center
          gap-2
          disabled:opacity-50
        "
      >
        <Save size={14} />
        Save
      </button>

      <button
        type="button"
        onClick={sharePost}
        disabled={!posterRef.current}
        className="
          min-h-[44px]
          w-full
          rounded-xl
          bg-white
          border
          border-slate-200
          text-slate-700
          text-xs
          font-bold
          flex
          items-center
          justify-center
          gap-2
          disabled:opacity-50
        "
      >
        <Share2 size={14} />
        Share
      </button>

    </div>

  </div>
</section>

        {/* RIGHT */}

        <section className="xl:col-span-3 space-y-4">

          

          {/* BUSINESS */}

          <div className="bg-white border border-slate-200 rounded-3xl p-5">

            <p className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400">
              Business Details
            </p>

            <h2 className="mt-3 text-base font-black text-slate-900">
              {business?.businessName ||
                business?.name ||
                "Your Business"}
            </h2>

            <div className="mt-4 space-y-3">

              <div className="flex gap-2">
                <MapPin
                  size={14}
                  className="text-slate-400 mt-0.5"
                />

                <span className="text-xs text-slate-600">
                  {business?.city ||
                    "Kolhapur"}
                </span>
              </div>

              <div className="flex gap-2">
                <Mail
                  size={14}
                  className="text-slate-400"
                />

                <span className="text-xs text-slate-600 break-all">
                  {business?.emailAddress ||
                    "contact@brandsync.com"}
                </span>
              </div>

              <div className="flex gap-2">
                <Phone
                  size={14}
                  className="text-slate-400"
                />

                <span className="text-xs text-slate-600">
                  {business?.businessPhone ||
                    business?.whatsappNumber ||
                    "+91 9119422727"}
                </span>
              </div>

              <div className="flex gap-2">
                <Globe
                  size={14}
                  className="text-slate-400"
                />

                <span className="text-xs text-slate-600 break-all">
                  {business?.websiteUrl ||
                    "https://brandsync.com"}
                </span>
              </div>

            </div>

          </div>

          {/* CAPTION */}

          <div className="bg-white border border-slate-200 rounded-3xl p-5">

            <div className="flex items-center justify-between">

              <p className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400">
                Caption
              </p>

              <button
                type="button"
                onClick={
                  copyCaption
                }
                className="px-2.5 py-2 rounded-lg bg-slate-100 text-[10px] font-bold"
              >
                Copy
              </button>

            </div>

            <div className="mt-3 p-4 rounded-2xl bg-slate-50 text-xs leading-6 text-slate-600 whitespace-pre-wrap max-h-[320px] overflow-y-auto">
              {currentPost?.caption ||
                "Generate a post to create the caption."}
            </div>

          </div>

          {/* SHARE */}

          <div className="bg-slate-950 rounded-3xl p-5 text-white">

            <p className="text-[10px] uppercase tracking-widest font-extrabold text-violet-300">
              Share
            </p>

            <div className="mt-4 space-y-2">

              <button
                type="button"
                onClick={
                  sharePost
                }
                className="w-full py-3 rounded-xl bg-emerald-500 text-xs font-bold flex items-center justify-center gap-2"
              >
                <MessageCircle
                  size={14}
                />
                WhatsApp
              </button>

              <button
                type="button"
                onClick={
                  sharePost
                }
                className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400 text-xs font-bold flex items-center justify-center gap-2"
              >
                <Instagram
                  size={14}
                />
                Instagram
              </button>

              <button
                type="button"
                onClick={
                  sharePost
                }
                className="w-full py-3 rounded-xl bg-[#1877F2] text-xs font-bold flex items-center justify-center gap-2"
              >
                <Facebook
                  size={14}
                />
                Facebook
              </button>

            </div>
          </div>

        </section>

      </div>

    </main>
  );
}