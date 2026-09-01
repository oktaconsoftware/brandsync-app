"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  forwardRef,
} from "react";

import {
  Search,
  Download,
  Share2,
  Loader2,
  RefreshCw,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  LayoutTemplate,
  Image as ImageIcon,
  Phone,
  Globe,
  Building2,
  Eye,
  Type,
  Sparkles,
  X,
} from "lucide-react";

import { toPng } from "html-to-image";

/* ==========================================================================
   API
   ========================================================================== */

const TEMPLATE_API =
  "/api/brandpost/template_use";

const BUSINESS_API =
  "/api/brandpost/business_details";

const IMAGE_PROXY_API =
  "/api/brandpost/background";

const PAGE_SIZE = 24;

const CANVAS_WIDTH = 1080;
const CANVAS_HEIGHT = 1350;

/* ==========================================================================
   CATEGORIES
   ========================================================================== */

const CATEGORIES = [
  {
    value: "all",
    label: "All",
  },
  {
    value: "festival",
    label: "Festival",
  },
  {
    value: "business",
    label: "Business",
  },
  {
    value: "offer",
    label: "Offers",
  },
  {
    value: "product",
    label: "Product",
  },
  {
    value: "service",
    label: "Service",
  },
  {
    value: "greeting",
    label: "Greetings",
  },
  {
    value: "announcement",
    label: "Announcements",
  },
];

const LOGO_POSITIONS = [
  {
    value: "top-left",
    label: "Top Left",
  },
  {
    value: "top-right",
    label: "Top Right",
  },
];

/* ==========================================================================
   HELPERS
   ========================================================================== */

function safeString(value) {
  if (
    value === null ||
    value === undefined
  ) {
    return "";
  }

  return String(value).trim();
}

function clampNumber(
  value,
  fallback = 0
) {
  const number = Number(value);

  return Number.isFinite(number)
    ? number
    : fallback;
}

function getBusinessName(business) {
  return (
    safeString(
      business?.businessName
    ) ||
    safeString(business?.name)
  );
}

function getBusinessPhone(business) {
  return (
    safeString(
      business?.businessPhone
    ) ||
    safeString(
      business?.mobileNumber
    ) ||
    safeString(
      business?.phone
    )
  );
}

function getBusinessWebsite(business) {
  return (
    safeString(
      business?.websiteUrl
    ) ||
    safeString(
      business?.website
    )
  );
}

function getBusinessLogo(business) {
  return (
    safeString(
      business?.logoUrl
    ) ||
    safeString(
      business?.logo
    )
  );
}

function getBusinessBrandColor(
  business
) {
  return (
    safeString(
      business?.brandColor
    ) ||
    "#3182ce"
  );
}

function normalizeWebsite(
  value
) {
  const website =
    safeString(value);

  if (!website) {
    return "";
  }

  return website
    .replace(
      /^https?:\/\//i,
      ""
    );
}

/*
 * IMPORTANT:
 *
 * Prefer the same-origin proxy when we have an R2 key.
 * This makes html-to-image exports much more reliable
 * than directly exporting a remote R2 image.
 */
function getTemplateImageUrl(
  template
) {
  if (!template) {
    return "";
  }

  if (
    template.r2ObjectKey
  ) {
    return (
      `${IMAGE_PROXY_API}?key=` +
      encodeURIComponent(
        template.r2ObjectKey
      )
    );
  }

  if (
    template.imageUrl
  ) {
    return template.imageUrl;
  }

  if (
    template.previewUrl
  ) {
    return template.previewUrl;
  }

  return "";
}

function getInitialContent(
  template
) {
  const content = {};

  const fields =
    Array.isArray(
      template?.layout?.fields
    )
      ? template.layout.fields
      : [];

  fields.forEach(
    (field) => {
      if (!field?.id) {
        return;
      }

      content[field.id] =
        field.defaultValue ||
        "";
    }
  );

  return content;
}

function getFieldLabel(
  field
) {
  return (
    field?.label ||
    field?.name ||
    field?.id ||
    "Text"
  );
}

/* ==========================================================================
   COLOR HELPERS
   ========================================================================== */

function hexToRgba(
  hex,
  opacity
) {
  const clean =
    safeString(hex).replace(
      "#",
      ""
    );

  if (
    clean.length !== 3 &&
    clean.length !== 6
  ) {
    return `rgba(0,0,0,${opacity})`;
  }

  const full =
    clean.length === 3
      ? clean
          .split("")
          .map(
            (char) =>
              char + char
          )
          .join("")
      : clean;

  const red = parseInt(
    full.substring(0, 2),
    16
  );

  const green =
    parseInt(
      full.substring(2, 4),
      16
    );

  const blue = parseInt(
    full.substring(4, 6),
    16
  );

  return `rgba(${red},${green},${blue},${opacity})`;
}

function getTextColorForWash(
  washColor
) {
  const clean =
    safeString(
      washColor
    ).replace("#", "");

  if (
    clean.length !== 6
  ) {
    return "#FFFFFF";
  }

  const red = parseInt(
    clean.substring(0, 2),
    16
  );

  const green =
    parseInt(
      clean.substring(2, 4),
      16
    );

  const blue = parseInt(
    clean.substring(4, 6),
    16
  );

  const brightness =
    (red * 299 +
      green * 587 +
      blue * 114) /
    1000;

  return brightness > 165
    ? "#111827"
    : "#FFFFFF";
}

/* ==========================================================================
   DEFAULT BRANDING
   ========================================================================== */

function getDefaultBranding(
  layout = {}
) {
  const saved =
    layout?.businessBranding ||
    {};

  return {
    logo: {
      enabled:
        saved.logo?.enabled !==
        false,

      position:
        saved.logo?.position ||
        "top-right",

      /*
       * Increased logo size.
       */
      width: clampNumber(
        saved.logo?.width,
        180
      ),

      height: clampNumber(
        saved.logo?.height,
        160
      ),

    

      /*
       * NO top/bottom padding.
       */
      paddingLeft:
        clampNumber(
          saved.logo
            ?.paddingLeft,
          0
        ),

      paddingRight:
        clampNumber(
          saved.logo
            ?.paddingRight,
          0
        ),

      paddingTop: 0,

      paddingBottom: 0,

      borderRadius:
        clampNumber(
          saved.logo
            ?.borderRadius,
          20
        ),

      style:
        saved.logo?.style ||
        "rounded",

      shadow:
        saved.logo?.shadow !==
        false,
    },

    businessName: {
      enabled:
        saved.businessName
          ?.enabled !== false,

      fontSize:
        clampNumber(
          saved.businessName
            ?.fontSize,
          31
        ),

      fontWeight:
        clampNumber(
          saved.businessName
            ?.fontWeight,
          700
        ),

      color:
        saved.businessName
          ?.color || "auto",
    },

    phone: {
      enabled:
        saved.phone?.enabled !==
        false,

      fontSize:
        clampNumber(
          saved.phone?.fontSize,
          21
        ),

      fontWeight:
        clampNumber(
          saved.phone
            ?.fontWeight,
          600
        ),

      color:
        saved.phone?.color ||
        "auto",

      icon:
        saved.phone?.icon !==
        false,
    },

    website: {
      enabled:
        saved.website
          ?.enabled !== false,

      fontSize:
        clampNumber(
          saved.website?.fontSize,
          18
        ),

      fontWeight:
        clampNumber(
          saved.website
            ?.fontWeight,
          500
        ),

      color:
        saved.website?.color ||
        "auto",

      icon:
        saved.website?.icon !==
        false,
    },

    /*
     * ALWAYS ENABLED
     *
     * The wash is FIXED to the bottom.
     * Only color and opacity are configurable.
     */
    colorWash: {
      enabled: true,

      color:
        saved.colorWash?.color ||
        "#000000",

      opacity:
        clampNumber(
          saved.colorWash?.opacity,
          0.34
        ),
    },
  };
}

/* ==========================================================================
   MAIN PAGE
   ========================================================================== */

export default function BrandPostPage() {
  const posterRef =
    useRef(null);
    const messageTimerRef = useRef(null);

  const [business, setBusiness] =
    useState(null);

  const [templates, setTemplates] =
    useState([]);

  const [
    selectedTemplate,
    setSelectedTemplate,
  ] = useState(null);

  const [content, setContent] =
    useState({});

  const [branding, setBranding] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [
    templateLoading,
    setTemplateLoading,
  ] = useState(false);

  const [exporting, setExporting] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("all");

  const [page, setPage] =
    useState(1);

  const [
    totalPages,
    setTotalPages,
  ] = useState(1);

  const [
    totalTemplates,
    setTotalTemplates,
  ] = useState(0);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const [
    showCustomizer,
    setShowCustomizer,
  ] = useState(false);

  /* -----------------------------------------------------------------------
     INIT
     ----------------------------------------------------------------------- */

  useEffect(() => {
    initialize();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function initialize() {
    try {
      setLoading(true);
      setError("");

      const response =
        await fetch(
          BUSINESS_API,
          {
            method: "GET",
            credentials:
              "include",
            cache: "no-store",
            headers: {
              Accept:
                "application/json",
            },
          }
        );

      const data =
        await response
          .json()
          .catch(
            () => null
          );

      if (
        !response.ok ||
        !data?.success ||
        !data?.business?.id
      ) {
        throw new Error(
          data?.error ||
            `Unable to load business details (${response.status}).`
        );
      }

      setBusiness(
        data.business
      );

      await fetchTemplates({
        page: 1,
        search: "",
        category: "all",
      });
    } catch (err) {
      console.error(
        "BRANDPOST INITIALIZE ERROR:",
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

  /* -----------------------------------------------------------------------
     TEMPLATES
     ----------------------------------------------------------------------- */

  async function fetchTemplates({
    page: requestedPage = 1,
    search: requestedSearch = "",
    category:
      requestedCategory = "all",
  } = {}) {
    try {
      setTemplateLoading(
        true
      );
      setError("");

      const params =
        new URLSearchParams();

      params.set(
        "page",
        String(requestedPage)
      );

      params.set(
        "limit",
        String(PAGE_SIZE)
      );

      if (
        requestedSearch?.trim()
      ) {
        params.set(
          "search",
          requestedSearch.trim()
        );
      }

      if (
        requestedCategory &&
        requestedCategory !==
          "all"
      ) {
        params.set(
          "category",
          requestedCategory
        );
      }

      const response =
        await fetch(
          `${TEMPLATE_API}?${params.toString()}`,
          {
            method: "GET",
            credentials:
              "include",
            cache: "no-store",
            headers: {
              Accept:
                "application/json",
            },
          }
        );

      const data =
        await response
          .json()
          .catch(
            () => null
          );

      if (
        !response.ok ||
        !data?.success
      ) {
        throw new Error(
          data?.error ||
            "Unable to load templates."
        );
      }

      setTemplates(
        Array.isArray(
          data.templates
        )
          ? data.templates
          : []
      );

      setPage(
        Number(
          data.pagination?.page ||
            requestedPage
        )
      );

      setTotalPages(
        Math.max(
          Number(
            data.pagination
              ?.totalPages || 1
          ),
          1
        )
      );

      setTotalTemplates(
        Number(
          data.pagination
            ?.total || 0
        )
      );
    } catch (err) {
      console.error(
        "BRANDPOST TEMPLATE FETCH ERROR:",
        err
      );

      setError(
        err?.message ||
          "Unable to load templates."
      );

      setTemplates([]);
    } finally {
      setTemplateLoading(
        false
      );
    }
  }

  function handleSearchSubmit(
    event
  ) {
    event.preventDefault();

    fetchTemplates({
      page: 1,
      search,
      category,
    });
  }

  function handleCategoryChange(
    nextCategory
  ) {
    setCategory(
      nextCategory
    );

    fetchTemplates({
      page: 1,
      search,
      category:
        nextCategory,
    });
  }

  /* -----------------------------------------------------------------------
     TEMPLATE SELECT
     ----------------------------------------------------------------------- */

function selectTemplate(template) {
  setSelectedTemplate(template);

  setContent(
    getInitialContent(template)
  );

  setBranding(
    getDefaultBranding(
      template?.layout || {}
    )
  );

  setShowCustomizer(true);

  // Show success toast
  setMessage(`${template?.name || "Template"} selected.`);
  setError("");

  // Automatically hide toast
  window.setTimeout(() => {
    setMessage("");
  }, 2500);
}

useEffect(() => {
  return () => {
    if (messageTimerRef.current) {
      clearTimeout(messageTimerRef.current);
    }
  };
}, []);

  /* -----------------------------------------------------------------------
     CONTENT UPDATE
     ----------------------------------------------------------------------- */

  function updateContent(
    fieldId,
    value
  ) {
    setContent(
      (previous) => ({
        ...previous,
        [fieldId]:
          value,
      })
    );
  }

  /* -----------------------------------------------------------------------
     BRANDING UPDATE
     ----------------------------------------------------------------------- */

  function updateBranding(
    section,
    property,
    value
  ) {
    setBranding(
      (previous) => ({
        ...previous,

        [section]: {
          ...(previous?.[
            section
          ] || {}),

          [property]:
            value,
        },
      })
    );
  }

  function toggleBrandingField(
    field,
    enabled
  ) {
    updateBranding(
      field,
      "enabled",
      enabled
    );
  }

  /* -----------------------------------------------------------------------
     EXPORT
     ----------------------------------------------------------------------- */

  async function generatePostDataUrl() {
    if (
      !posterRef.current
    ) {
      throw new Error(
        "Please select a template first."
      );
    }

    /*
     * Wait for all web fonts.
     */
    if (
      document.fonts?.ready
    ) {
      await document.fonts.ready;
    }

    /*
     * Let the browser finish the final render.
     */
    await new Promise(
      (resolve) =>
        requestAnimationFrame(
          () => resolve()
        )
    );

    const dataUrl =
      await toPng(
        posterRef.current,
        {
          cacheBust: true,

          width:
            CANVAS_WIDTH,

          height:
            CANVAS_HEIGHT,

          canvasWidth:
            CANVAS_WIDTH,

          canvasHeight:
            CANVAS_HEIGHT,

          pixelRatio: 1,

          backgroundColor:
            "#FFFFFF",

          skipFonts: false,
        }
      );

    if (
      !dataUrl ||
      !dataUrl.startsWith(
        "data:image/"
      )
    ) {
      throw new Error(
        "Poster export failed."
      );
    }

    return dataUrl;
  }

  function createSafeFileName() {
    const base =
      String(
        selectedTemplate?.name ||
          "brandpost"
      )
        .toLowerCase()
        .replace(
          /[^a-z0-9]+/g,
          "-"
        )
        .replace(
          /^-+|-+$/g,
          "");

    return (
      base ||
      "brandpost"
    );
  }

  async function downloadPng() {
    try {
      setExporting(true);
      setError("");
      setMessage("");

      const dataUrl =
        await generatePostDataUrl();

      const link =
        document.createElement(
          "a"
        );

      link.download =
        `${createSafeFileName()}-${Date.now()}.png`;

      link.href = dataUrl;

      link.style.display =
        "none";

      document.body.appendChild(
        link
      );

      link.click();

      document.body.removeChild(
        link
      );

      setMessage(
        "BrandPost downloaded successfully."
      );
    } catch (err) {
      console.error(
        "BRANDPOST DOWNLOAD ERROR:",
        err
      );

      setError(
        err?.message ||
          "Unable to download the BrandPost."
      );
    } finally {
      setExporting(false);
    }
  }

  /* -----------------------------------------------------------------------
     SHARE
     ----------------------------------------------------------------------- */

  async function sharePost() {
    try {
      setExporting(true);
      setError("");
      setMessage("");

      const dataUrl =
        await generatePostDataUrl();

      const blob =
        await fetch(
          dataUrl
        ).then(
          (response) =>
            response.blob()
        );

      const file =
        new File(
          [
            blob,
          ],
          `${createSafeFileName()}.png`,
          {
            type: "image/png",
          }
        );

      const shareText =
        buildShareText();

      /*
       * Native mobile sharing.
       *
       * Android / iOS browsers can share the
       * actual generated image file.
       */
      if (
        typeof navigator !==
          "undefined" &&
        navigator.share &&
        navigator.canShare?.({
          files: [file],
        })
      ) {
        await navigator.share({
          files: [file],

          title:
            selectedTemplate?.name ||
            "BrandPost",

          text:
            shareText,
        });

        setMessage(
          "BrandPost shared successfully."
        );

        return;
      }

      /*
       * Desktop fallback.
       */
      if (
        navigator.clipboard &&
        shareText
      ) {
        try {
          await navigator.clipboard.writeText(
            shareText
          );
        } catch {
          // Clipboard may be blocked.
        }
      }

      const link =
        document.createElement(
          "a"
        );

      link.download =
        `${createSafeFileName()}.png`;

      link.href = dataUrl;

      link.style.display =
        "none";

      document.body.appendChild(
        link
      );

      link.click();

      document.body.removeChild(
        link
      );

      setMessage(
        "Image downloaded and caption copied. You can upload it to Instagram, Facebook, WhatsApp or any other platform."
      );
    } catch (err) {
      if (
        err?.name ===
        "AbortError"
      ) {
        return;
      }

      console.error(
        "BRANDPOST SHARE ERROR:",
        err
      );

      setError(
        err?.message ||
          "Unable to share BrandPost."
      );
    } finally {
      setExporting(false);
    }
  }

  function buildShareText() {
    const fieldValues =
      Object.values(
        content || {}
      ).filter(Boolean);

    return [
      selectedTemplate?.name,
      getBusinessName(
        business
      ),
      ...fieldValues,
      getBusinessPhone(
        business
      ),
      getBusinessWebsite(
        business
      ),
    ]
      .filter(Boolean)
      .join("\n");
  }

  /* -----------------------------------------------------------------------
     BUSINESS INFO
     ----------------------------------------------------------------------- */

  const businessInfo =
    useMemo(
      () => ({
        id:
          business?.id || "",

        name:
          getBusinessName(
            business
          ),

        logo:
          getBusinessLogo(
            business
          ),

        phone:
          getBusinessPhone(
            business
          ),

        website:
          getBusinessWebsite(
            business
          ),

        brandColor:
          getBusinessBrandColor(
            business
          ),
      }),
      [business]
    );

  /* -----------------------------------------------------------------------
     LOADING
     ----------------------------------------------------------------------- */

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="flex flex-col items-center gap-2">
          <Loader2
            size={28}
            className="animate-spin text-blue-600"
          />

          <p className="text-[10px] text-slate-500 sm:text-xs">
            Loading BrandPost...
          </p>
        </div>
      </main>
    );
  }

  /* -----------------------------------------------------------------------
     PAGE
     ----------------------------------------------------------------------- */

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      {/* Success */}

      {message && (
        <div className="fixed right-2 top-2 z-[100] max-w-[330px] rounded-xl border border-emerald-200 bg-white px-3 py-2.5 shadow-xl sm:right-5 sm:top-5">
          <div className="flex items-start gap-2">
            <CheckCircle2
              size={15}
              className="mt-0.5 shrink-0 text-emerald-600"
            />

            <span className="flex-1 text-[10px] font-semibold text-emerald-700 sm:text-xs">
              {message}
            </span>

            <button
              type="button"
              onClick={() =>
                setMessage("")
              }
              className="text-slate-400"
            >
              <X size={13} />
            </button>
          </div>
        </div>
      )}

      {/* Error */}

      {error && (
        <div className="fixed right-2 top-2 z-[100] max-w-[350px] rounded-xl border border-red-200 bg-white px-3 py-2.5 shadow-xl sm:right-5 sm:top-5">
          <div className="flex items-start gap-2">
            <span className="flex-1 text-[10px] font-semibold text-red-700 sm:text-xs">
              {error}
            </span>

            <button
              type="button"
              onClick={() =>
                setError("")
              }
              className="text-slate-400"
            >
              <X size={13} />
            </button>
          </div>
        </div>
      )}

      {!selectedTemplate ||
      !showCustomizer ? (
        <TemplateLibrary
          templates={
            templates
          }
          businessInfo={
            businessInfo
          }
          loading={
            templateLoading
          }
          search={search}
          setSearch={setSearch}
          category={
            category
          }
          setCategory={
            handleCategoryChange
          }
          page={page}
          totalPages={
            totalPages
          }
          totalTemplates={
            totalTemplates
          }
          onSearchSubmit={
            handleSearchSubmit
          }
          onRefresh={() =>
            fetchTemplates({
              page: 1,
              search,
              category,
            })
          }
          onNext={() => {
            if (
              page <
              totalPages
            ) {
              fetchTemplates({
                page:
                  page + 1,
                search,
                category,
              });
            }
          }}
          onPrevious={() => {
            if (page > 1) {
              fetchTemplates({
                page:
                  page - 1,
                search,
                category,
              });
            }
          }}
          onSelect={
            selectTemplate
          }
        />
      ) : (
        <Customizer
          businessInfo={
            businessInfo
          }
          template={
            selectedTemplate
          }
          content={content}
          branding={branding}
          updateContent={
            updateContent
          }
          toggleBrandingField={
            toggleBrandingField
          }
          updateBranding={
            updateBranding
          }
          posterRef={
            posterRef
          }
          onBack={() => {
            setShowCustomizer(
              false
            );

            setSelectedTemplate(
              null
            );
          }}
          exporting={
            exporting
          }
          onDownload={
            downloadPng
          }
          onShare={
            sharePost
          }
        />
      )}
    </main>
  );
}

/* ==========================================================================
   TEMPLATE LIBRARY
   ========================================================================== */

function TemplateLibrary({
  templates,
  businessInfo,
  loading,
  search,
  setSearch,
  category,
  setCategory,
  page,
  totalPages,
  totalTemplates,
  onSearchSubmit,
  onRefresh,
  onNext,
  onPrevious,
  onSelect,
}) {
  return (
    <section className="mx-auto max-w-[1600px] px-2.5 py-3 sm:px-5 sm:py-5 lg:px-8">
      {/* Heading */}

      <div className="mb-3 sm:mb-5">
        <div className="mb-3 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-blue-600 sm:text-[10px]">
              BrandPost Studio
            </p>

            <h1 className="mt-0.5 text-base font-bold tracking-tight text-slate-900 sm:text-2xl lg:text-3xl">
              Choose a Template
            </h1>

            <p className="mt-0.5 text-[9px] text-slate-500 sm:text-xs lg:text-sm">
              Create your branded
              social media post.
            </p>
          </div>

          <div className="shrink-0 text-[8px] font-semibold text-slate-400 sm:text-xs">
            {totalTemplates}{" "}
            templates
          </div>
        </div>

        {/* Business */}

        <div className="mb-2.5 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm sm:mb-4 sm:rounded-2xl sm:p-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 sm:h-12 sm:w-12 sm:rounded-xl">
            {businessInfo.logo ? (
              <img
                src={
                  businessInfo.logo
                }
                alt=""
                crossOrigin="anonymous"
                className="h-full w-full object-contain"
              />
            ) : (
              <Building2
                size={17}
                className="text-slate-300"
              />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[7px] font-bold uppercase tracking-wider text-slate-400 sm:text-[9px]">
              Your Business
            </p>

            <p className="truncate text-[10px] font-bold text-slate-900 sm:text-sm">
              {businessInfo.name ||
                "Business"}
            </p>

            <div className="mt-0.5 flex flex-wrap gap-x-2.5 gap-y-0.5 text-[7px] text-slate-500 sm:text-[10px]">
              {businessInfo.phone && (
                <span className="inline-flex items-center gap-1">
                  <Phone size={8} />

                  {
                    businessInfo.phone
                  }
                </span>
              )}

              {businessInfo.website && (
                <span className="inline-flex items-center gap-1">
                  <Globe size={8} />

                  {normalizeWebsite(
                    businessInfo.website
                  )}
                </span>
              )}

              {businessInfo.brandColor && (
                <span className="inline-flex items-center gap-1">
                  <span
                    className="h-2 w-2 rounded-full border border-slate-200"
                    style={{
                      backgroundColor:
                        businessInfo.brandColor,
                    }}
                  />

                  Brand
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Search */}

        <form
          onSubmit={
            onSearchSubmit
          }
          className="flex gap-1.5 sm:gap-2"
        >
          <div className="relative min-w-0 flex-1">
            <Search
              size={12}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 sm:left-3 sm:size-[15px]"
            />

            <input
              value={search}
              onChange={(
                event
              ) =>
                setSearch(
                  event.target
                    .value
                )
              }
              placeholder="Search templates..."
              className="h-8 w-full rounded-lg border border-slate-200 bg-white pl-8 pr-2 text-[9px] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 sm:h-10 sm:rounded-xl sm:pl-9 sm:text-xs"
            />
          </div>

          <button
            type="submit"
            className="h-8 shrink-0 rounded-lg bg-slate-900 px-2.5 text-[8px] font-bold text-white sm:h-10 sm:rounded-xl sm:px-4 sm:text-xs"
          >
            Search
          </button>

          <button
            type="button"
            onClick={
              onRefresh
            }
            className="hidden h-8 shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[8px] font-semibold text-slate-600 sm:flex sm:h-10 sm:rounded-xl sm:px-3 sm:text-xs"
          >
            <RefreshCw
              size={11}
            />

            Refresh
          </button>
        </form>
      </div>

      {/* Categories */}

      <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1 sm:mb-5 sm:gap-2">
        {CATEGORIES.map(
          (item) => (
            <button
              key={
                item.value
              }
              type="button"
              onClick={() =>
                setCategory(
                  item.value
                )
              }
              className={`shrink-0 rounded-full px-2.5 py-1.5 text-[8px] font-bold transition sm:px-4 sm:py-2 sm:text-[10px] ${
                category ===
                item.value
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600"
              }`}
            >
              {item.label}
            </button>
          )
        )}
      </div>

      {/* Loading */}

      {loading ? (
        <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-slate-200 bg-white">
          <div className="flex flex-col items-center gap-2">
            <Loader2
              size={23}
              className="animate-spin text-blue-600"
            />

            <p className="text-[10px] text-slate-500 sm:text-xs">
              Loading templates...
            </p>
          </div>
        </div>
      ) : templates.length ===
        0 ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 text-center">
          <ImageIcon
            size={30}
            className="text-slate-300"
          />

          <h3 className="mt-3 text-sm font-bold text-slate-800">
            No templates found
          </h3>

          <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
            Try another category
            or search.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
            {templates.map(
              (template) => (
                <TemplateCard
                  key={
                    template.id
                  }
                  template={
                    template
                  }
                  onSelect={
                    onSelect
                  }
                />
              )
            )}
          </div>

          {/* Pagination */}

          <div className="mt-5 flex items-center justify-center gap-1.5 sm:gap-3">
            <button
              type="button"
              disabled={
                page <= 1 ||
                loading
              }
              onClick={
                onPrevious
              }
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[8px] font-bold text-slate-600 disabled:opacity-40 sm:px-3 sm:py-2 sm:text-[10px]"
            >
              <ChevronLeft
                size={11}
              />
              Previous
            </button>

            <span className="rounded-lg bg-slate-900 px-2 py-1.5 text-[8px] font-bold text-white sm:px-3 sm:py-2 sm:text-[10px]">
              {page} /{" "}
              {totalPages}
            </span>

            <button
              type="button"
              disabled={
                page >=
                  totalPages ||
                loading
              }
              onClick={
                onNext
              }
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[8px] font-bold text-slate-600 disabled:opacity-40 sm:px-3 sm:py-2 sm:text-[10px]"
            >
              Next
              <ChevronRight
                size={11}
              />
            </button>
          </div>
        </>
      )}
    </section>
  );
}

/* ==========================================================================
   TEMPLATE CARD
   ========================================================================== */

function TemplateCard({
  template,
  onSelect,
}) {
  const imageUrl =
    getTemplateImageUrl(
      template
    );

  return (
    <button
      type="button"
      onClick={() =>
        onSelect(template)
      }
      className="group min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md sm:rounded-2xl"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={
              template?.name ||
              "Template"
            }
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <ImageIcon
              size={20}
              className="text-slate-300"
            />
          </div>
        )}

        <div className="absolute inset-x-1.5 bottom-1.5 hidden justify-center sm:flex">
          <span className="inline-flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1.5 text-[9px] font-bold text-slate-800 opacity-0 shadow transition group-hover:opacity-100">
            <Eye size={11} />
            Use
          </span>
        </div>
      </div>

      <div className="p-1.5 sm:p-2.5">
        <h3 className="truncate text-[8px] font-bold leading-tight text-slate-900 sm:text-xs">
          {template?.name ||
            "Untitled"}
        </h3>

        <p className="mt-0.5 truncate text-[7px] leading-tight text-slate-400 sm:text-[10px]">
          {template?.festivalName ||
            template?.templateType ||
            "BrandPost"}
        </p>
      </div>
    </button>
  );
}

/* ==========================================================================
   CUSTOMIZER
   ========================================================================== */

function Customizer({
  businessInfo,
  template,
  content,
  branding,
  updateContent,
  toggleBrandingField,
  updateBranding,
  posterRef,
  messageTimerRef , 
  onBack,
  exporting,
  onDownload,
  onShare,
}) {
  const layout =
    template?.layout ||
    {};

  const fields =
    Array.isArray(
      layout.fields
    )
      ? layout.fields
      : [];

  return (
    <section className="mx-auto max-w-[1600px] px-2.5 py-2.5 sm:px-5 sm:py-5 lg:px-8">
      {/* Header */}

      <div className="mb-3 flex items-center justify-between gap-2 sm:mb-5">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 sm:h-10 sm:w-10 sm:rounded-xl"
          >
            <ChevronLeft
              size={15}
            />
          </button>

          <div className="min-w-0">
            <p className="text-[7px] font-bold uppercase tracking-[0.16em] text-blue-600 sm:text-[10px]">
              Selected Template
            </p>

            <h2 className="truncate text-xs font-bold text-slate-900 sm:text-lg">
              {template?.name ||
                "BrandPost"}
            </h2>
          </div>
        </div>

        <div className="flex shrink-0 gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={
              onShare
            }
            disabled={
              exporting
            }
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[8px] font-bold text-slate-700 disabled:opacity-50 sm:h-10 sm:rounded-xl sm:px-3.5 sm:text-xs"
          >
            <Share2 size={12} />

            <span className="hidden sm:inline">
              Share
            </span>
          </button>

          <button
            type="button"
            onClick={
              onDownload
            }
            disabled={
              exporting
            }
            className="inline-flex h-8 items-center gap-1 rounded-lg bg-slate-900 px-2.5 text-[8px] font-bold text-white disabled:opacity-50 sm:h-10 sm:rounded-xl sm:px-3.5 sm:text-xs"
          >
            {exporting ? (
              <Loader2
                size={12}
                className="animate-spin"
              />
            ) : (
              <Download
                size={12}
              />
            )}

            Download
          </button>
        </div>
      </div>

      {/* Workspace */}

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[285px_minmax(0,1fr)_285px] lg:gap-4 xl:grid-cols-[315px_minmax(450px,1fr)_315px]">
        {/* LEFT PANEL */}

        <aside className="order-2 rounded-xl border border-slate-200 bg-white shadow-sm lg:order-1 sm:rounded-2xl">
          <div className="p-2.5 sm:p-4 lg:p-5">
            {/* Content */}

            <div className="mb-3 flex items-center gap-2">
              <Type size={14} />

              <h3 className="text-[11px] font-bold sm:text-sm">
                Post Content
              </h3>
            </div>

            {fields.length ===
            0 ? (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
                <p className="text-[9px] font-bold text-amber-800 sm:text-xs">
                  No editable text
                </p>

                <p className="mt-1 text-[8px] leading-relaxed text-amber-700 sm:text-[11px]">
                  Admin has not
                  configured
                  editable text for
                  this template yet.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {fields.map(
                  (field) => (
                    <div
                      key={
                        field.id
                      }
                    >
                      <label className="mb-1 block text-[9px] font-bold text-slate-600 sm:text-xs">
                        {getFieldLabel(
                          field
                        )}
                      </label>

                      <textarea
                        value={
                          content[
                            field.id
                          ] || ""
                        }
                        onChange={(
                          event
                        ) =>
                          updateContent(
                            field.id,
                            event.target
                              .value
                          )
                        }
                        rows={
                          field.multiline
                            ? 3
                            : 2
                        }
                        maxLength={
                          field.maxLength ||
                          undefined
                        }
                        placeholder={
                          field.placeholder ||
                          field.defaultValue ||
                          getFieldLabel(
                            field
                          )
                        }
                        className="w-full resize-none rounded-lg border border-slate-200 px-2.5 py-2 text-[9px] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 sm:rounded-xl sm:text-xs"
                      />
                    </div>
                  )
                )}
              </div>
            )}

            {/* ==========================================================
                BUSINESS BRANDING
                ========================================================== */}

            <div className="mt-5 border-t border-slate-100 pt-4">
              <div className="mb-3 flex items-center gap-2">
                <Building2
                  size={14}
                />

                <h3 className="text-[11px] font-bold sm:text-sm">
                  Business Branding
                </h3>
              </div>

              <div className="space-y-1.5">
                <BrandingToggle
                  icon={
                    <ImageIcon
                      size={12}
                    />
                  }
                  label="Logo"
                  value={
                    branding?.logo
                      ?.enabled &&
                    Boolean(
                      businessInfo.logo
                    )
                  }
                  disabled={
                    !businessInfo.logo
                  }
                  onChange={(
                    value
                  ) =>
                    toggleBrandingField(
                      "logo",
                      value
                    )
                  }
                />

                <BrandingToggle
                  icon={
                    <Building2
                      size={12}
                    />
                  }
                  label="Business Name"
                  value={
                    branding?.businessName
                      ?.enabled &&
                    Boolean(
                      businessInfo.name
                    )
                  }
                  disabled={
                    !businessInfo.name
                  }
                  onChange={(
                    value
                  ) =>
                    toggleBrandingField(
                      "businessName",
                      value
                    )
                  }
                />

                <BrandingToggle
                  icon={
                    <Phone size={12} />
                  }
                  label="Mobile"
                  value={
                    branding?.phone
                      ?.enabled &&
                    Boolean(
                      businessInfo.phone
                    )
                  }
                  disabled={
                    !businessInfo.phone
                  }
                  onChange={(
                    value
                  ) =>
                    toggleBrandingField(
                      "phone",
                      value
                    )
                  }
                />

                <BrandingToggle
                  icon={
                    <Globe size={12} />
                  }
                  label="Website"
                  value={
                    branding?.website
                      ?.enabled &&
                    Boolean(
                      businessInfo.website
                    )
                  }
                  disabled={
                    !businessInfo.website
                  }
                  onChange={(
                    value
                  ) =>
                    toggleBrandingField(
                      "website",
                      value
                    )
                  }
                />
              </div>
            </div>

            {/* ==========================================================
                LOGO CONTROLS
                ========================================================== */}

            {businessInfo.logo && (
              <LogoControls
                branding={
                  branding
                }
                updateBranding={
                  updateBranding
                }
              />
            )}

            {/* ==========================================================
                COLOR WASH
                ========================================================== */}

            <ColorWashControls
              branding={
                branding
              }
              updateBranding={
                updateBranding
              }
            />

            {/* Business preview data */}

            <div className="mt-5 rounded-xl bg-slate-50 p-3">
              <p className="text-[7px] font-bold uppercase tracking-wider text-slate-400 sm:text-[9px]">
                Automatically Attached
              </p>

              <div className="mt-2.5 space-y-2">
                <BusinessDataRow
                  icon={
                    <Building2
                      size={11}
                    />
                  }
                  value={
                    businessInfo.name
                  }
                />

                <BusinessDataRow
                  icon={
                    <Phone size={11} />
                  }
                  value={
                    businessInfo.phone
                  }
                />

                <BusinessDataRow
                  icon={
                    <Globe size={11} />
                  }
                  value={normalizeWebsite(
                    businessInfo.website
                  )}
                />
              </div>
            </div>
          </div>
        </aside>

        {/* CENTER PREVIEW */}

        <section className="order-1 flex min-h-[430px] items-center justify-center rounded-xl border border-slate-200 bg-[#dfe3e8] p-2 lg:order-2 sm:min-h-[600px] sm:rounded-2xl sm:p-5 lg:min-h-[700px]">
          <div className="w-full max-w-[620px]">
            <div className="mb-2 flex items-center justify-between px-0.5 sm:mb-3">
              <div>
                <p className="text-[8px] font-bold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                  Live Preview
                </p>

                <p className="text-[8px] font-semibold text-slate-600 sm:text-xs">
                  1080 × 1350 px
                </p>
              </div>

              <div className="rounded-full bg-white px-2 py-1 text-[7px] font-bold text-slate-500 shadow sm:px-3 sm:py-1.5 sm:text-[9px]">
                Professional Post
              </div>
            </div>

            <PosterViewport
              template={
                template
              }
              businessInfo={
                businessInfo
              }
              content={
                content
              }
              branding={
                branding
              }
              posterRef={
                posterRef
              }
            />
          </div>
        </section>

        {/* RIGHT INFO */}

        <aside className="order-3 rounded-xl border border-slate-200 bg-white shadow-sm sm:rounded-2xl">
          <div className="p-2.5 sm:p-4 lg:p-5">
            <div className="mb-3 flex items-center gap-2">
              <LayoutTemplate
                size={14}
              />

              <h3 className="text-[11px] font-bold sm:text-sm">
                Template
              </h3>
            </div>


            <h4 className="mt-2 truncate text-[10px] font-bold sm:text-sm">
              {template?.name ||
                "BrandPost"}
            </h4>

            <p className="mt-0.5 text-[8px] capitalize text-slate-500 sm:text-[10px]">
              {template?.templateType ||
                "BrandPost"}
            </p>

            {template?.festivalName && (
              <div className="mt-2 rounded-lg bg-purple-50 px-2.5 py-2">
                <p className="text-[7px] font-bold uppercase tracking-wider text-purple-500 sm:text-[9px]">
                  Festival
                </p>

                <p className="mt-0.5 truncate text-[9px] font-semibold text-purple-800 sm:text-xs">
                  {
                    template.festivalName
                  }
                </p>
              </div>
            )}

            {/* Business data */}

            <div className="mt-4 border-t border-slate-100 pt-4">
              <p className="mb-2 text-[7px] font-bold uppercase tracking-wider text-slate-400 sm:text-[9px]">
                Business Profile
              </p>

              <div className="space-y-1.5">
                <BusinessDataRow
                  icon={
                    <Building2
                      size={11}
                    />
                  }
                  value={
                    businessInfo.name
                  }
                />

                <BusinessDataRow
                  icon={
                    <Phone
                      size={11}
                    />
                  }
                  value={
                    businessInfo.phone
                  }
                />

                <BusinessDataRow
                  icon={
                    <Globe
                      size={11}
                    />
                  }
                  value={normalizeWebsite(
                    businessInfo.website
                  )}
                />
              </div>
            </div>

            {/* Attached */}

            <div className="mt-4 border-t border-slate-100 pt-4">
              <p className="mb-2 text-[7px] font-bold uppercase tracking-wider text-slate-400 sm:text-[9px]">
                Post Branding
              </p>

              <div className="space-y-1.5">
                <BrandStatus
                  label="Logo"
                  enabled={
                    branding?.logo
                      ?.enabled &&
                    Boolean(
                      businessInfo.logo
                    )
                  }
                />

                <BrandStatus
                  label="Business Name"
                  enabled={
                    branding?.businessName
                      ?.enabled &&
                    Boolean(
                      businessInfo.name
                    )
                  }
                />

                <BrandStatus
                  label="Mobile"
                  enabled={
                    branding?.phone
                      ?.enabled &&
                    Boolean(
                      businessInfo.phone
                    )
                  }
                />

                <BrandStatus
                  label="Website"
                  enabled={
                    branding?.website
                      ?.enabled &&
                    Boolean(
                      businessInfo.website
                    )
                  }
                />

                <BrandStatus
                  label="Bottom Wash"
                  enabled={
                    true
                  }
                />
              </div>
            </div>

            {/* Actions */}

            <div className="mt-4 space-y-1.5">
              <button
                type="button"
                onClick={
                  onDownload
                }
                disabled={
                  exporting
                }
                className="flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 text-[9px] font-bold text-white disabled:opacity-50 sm:h-10 sm:rounded-xl sm:text-xs"
              >
                {exporting ? (
                  <Loader2
                    size={12}
                    className="animate-spin"
                  />
                ) : (
                  <Download
                    size={12}
                  />
                )}

                Download PNG
              </button>

              <button
                type="button"
                onClick={
                  onShare
                }
                disabled={
                  exporting
                }
                className="flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white text-[9px] font-bold text-slate-700 disabled:opacity-50 sm:h-10 sm:rounded-xl sm:text-xs"
              >
                <Share2
                  size={12}
                />

                Share Anywhere
              </button>
            </div>

            <p className="mt-3 text-[7px] leading-relaxed text-slate-400 sm:text-[9px]">
              Your original template artwork stays
              unchanged. Your logo and business
              information are layered on top.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

/* ==========================================================================
   LOGO CONTROLS
   ========================================================================== */

function LogoControls({
  branding,
  updateBranding,
}) {
  return (
    <div className="mt-5 border-t border-slate-100 pt-4">
      <div className="flex items-center gap-2">
        <ImageIcon size={13} />

        <h4 className="text-[10px] font-bold text-slate-900 sm:text-xs">
          Logo Placement
        </h4>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-1.5">
        {LOGO_POSITIONS.map(
          (item) => (
            <button
              key={
                item.value
              }
              type="button"
              onClick={() =>
                updateBranding(
                  "logo",
                  "position",
                  item.value
                )
              }
              className={`rounded-lg border px-2 py-2 text-[8px] font-bold sm:text-[10px] ${
                branding?.logo
                  ?.position ===
                item.value
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-slate-200 bg-white text-slate-600"
              }`}
            >
              {item.label}
            </button>
          )
        )}
      </div>

      <p className="mt-2 text-[8px] leading-relaxed text-slate-400 sm:text-[10px]">
        Logo is larger and uses no top or bottom
        padding.
      </p>
    </div>
  );
}

/* ==========================================================================
   COLOR WASH CONTROLS
   ========================================================================== */

function ColorWashControls({
  branding,
  updateBranding,
}) {
  const opacity = Math.round(
    Number(
      branding?.colorWash
        ?.opacity ?? 0.34
    ) * 100
  );

  return (
    <div className="mt-5 border-t border-slate-100 pt-4">
      <div className="flex items-center gap-2">
        <Sparkles size={13} />

        <h4 className="text-[10px] font-bold text-slate-900 sm:text-xs">
          Bottom Color Wash
        </h4>
      </div>

      <p className="mt-1 text-[8px] leading-relaxed text-slate-400 sm:text-[10px]">
        Always enabled. The wash stays fixed at
        the bottom of the design.
      </p>

      <ColorInput
        label="Wash Color"
        value={
          branding?.colorWash
            ?.color ||
          "#000000"
        }
        onChange={(value) =>
          updateBranding(
            "colorWash",
            "color",
            value
          )
        }
      />

      <RangeControl
        label="Wash Opacity"
        value={opacity}
        min={10}
        max={70}
        onChange={(value) =>
          updateBranding(
            "colorWash",
            "opacity",
            Number(value) /
              100
          )
        }
      />
    </div>
  );
}

/* ==========================================================================
   POSTER VIEWPORT
   ========================================================================== */

function PosterViewport({
  template,
  businessInfo,
  content,
  branding,
  posterRef,
}) {
  const containerRef =
    useRef(null);

  const [width, setWidth] =
    useState(460);

  useEffect(() => {
    const element =
      containerRef.current;

    if (!element) {
      return;
    }

    function updateWidth() {
      const available =
        element.clientWidth;

      if (!available) {
        return;
      }

      setWidth(
        Math.min(
          available,
          620
        )
      );
    }

    updateWidth();

    const observer =
      new ResizeObserver(
        updateWidth
      );

    observer.observe(
      element
    );

    return () =>
      observer.disconnect();
  }, []);

  const scale =
    width / CANVAS_WIDTH;

  const height =
    width *
    (CANVAS_HEIGHT /
      CANVAS_WIDTH);

  return (
    <div
      ref={containerRef}
      className="flex w-full justify-center"
    >
      <div
        className="relative overflow-hidden rounded-lg bg-white shadow-2xl"
        style={{
          width,
          height,
        }}
      >
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{
            width:
              CANVAS_WIDTH,
            height:
              CANVAS_HEIGHT,
            transform:
              `scale(${scale})`,
          }}
        >
          <TemplatePoster
            ref={
              posterRef
            }
            template={
              template
            }
            businessInfo={
              businessInfo
            }
            content={
              content
            }
            branding={
              branding
            }
          />
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   TEMPLATE POSTER
   ========================================================================== */

const TemplatePoster =
  forwardRef(
    function TemplatePoster(
      {
        template,
        businessInfo,
        content,
        branding,
      },
      ref
    ) {
      const layout =
        template?.layout ||
        {};

      const fields =
        Array.isArray(
          layout.fields
        )
          ? layout.fields
          : [];

      const templateUrl =
        getTemplateImageUrl(
          template
        );

      const businessName =
        businessInfo.name;

      const phone =
        businessInfo.phone;

      const website =
        normalizeWebsite(
          businessInfo.website
        );

      const brandColor =
        businessInfo.brandColor ||
        "#3182ce";

      /* ================================================================
         ALWAYS-ON BOTTOM WASH
         ================================================================ */

      const washColor =
        branding?.colorWash
          ?.color ||
        "#000000";

      const washOpacity =
        branding?.colorWash
          ?.opacity ??
        0.34;

      const washTextColor =
        getTextColorForWash(
          washColor
        );

      /*
       * Strong bottom wash.
       *
       * It starts fading around the lower half
       * of the poster, while remaining strongest
       * exactly where the business information sits.
       */
      const colorWashBackground = `
        linear-gradient(
          to top,
          ${hexToRgba(
            washColor,
            washOpacity
          )} 0%,
          ${hexToRgba(
            washColor,
            washOpacity * 0.90
          )} 12%,
          ${hexToRgba(
            washColor,
            washOpacity * 0.62
          )} 28%,
          ${hexToRgba(
            washColor,
            washOpacity * 0.30
          )} 43%,
          transparent 62%
        )
      `;

      /* ================================================================
         LOGO
         ================================================================ */

      const logoPosition =
        branding?.logo
          ?.position ||
        "top-right";

      const logoStyles =
        logoPosition ===
        "top-left"
          ? {
              top: 28,
              left: 28,
            }
          : {
              top: 28,
              right: 28,
            };

      const logoWidth =
        clampNumber(
          branding?.logo
            ?.width,
          160
        );

      const logoHeight =
        clampNumber(
          branding?.logo
            ?.height,
          160
        );

      const logoShape =
        branding?.logo
          ?.style ||
        "rounded";

      let logoRadius =
        clampNumber(
          branding?.logo
            ?.borderRadius,
          20
        );

      if (
        logoShape ===
        "circle"
      ) {
        logoRadius = 999;
      }

      if (
        logoShape ===
        "square"
      ) {
        logoRadius = 8;
      }

      if (
        logoShape ===
        "original"
      ) {
        logoRadius = 0;
      }

      /* ================================================================
         BUSINESS TEXT COLORS
         ================================================================ */

      const nameColor =
        branding
          ?.businessName
          ?.color === "brand"
          ? brandColor
          : branding
                ?.businessName
                ?.color ===
            "auto"
          ? washTextColor
          : branding?.businessName
              ?.color ||
            washTextColor;

      const phoneColor =
        branding?.phone
          ?.color === "brand"
          ? brandColor
          : branding?.phone
                ?.color ===
            "auto"
          ? washTextColor
          : branding?.phone
              ?.color ||
            washTextColor;

      const websiteColor =
        branding?.website
          ?.color === "brand"
          ? brandColor
          : branding?.website
                ?.color ===
            "auto"
          ? washTextColor
          : branding?.website
              ?.color ||
            washTextColor;

      /* ================================================================
         RETURN
         ================================================================ */

      return (
        <div
          ref={ref}
          className="relative overflow-hidden bg-white"
          style={{
            width:
              CANVAS_WIDTH,
            height:
              CANVAS_HEIGHT,
          }}
        >
          {/* ============================================================
              TEMPLATE ARTWORK
              ============================================================ */}

          {templateUrl ? (
            <img
              src={
                templateUrl
              }
              alt=""
              crossOrigin="anonymous"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
              <ImageIcon
                size={70}
                className="text-slate-300"
              />
            </div>
          )}

          {/* ============================================================
              ALWAYS-ON BOTTOM COLOR WASH
              ============================================================ */}

          <div
            className="pointer-events-none absolute inset-0 z-[2]"
            style={{
              background:
                colorWashBackground,
            }}
          />

          {/* ============================================================
              ADMIN EDITABLE TEXT
              ============================================================ */}

          {fields.map(
            (field) => {
              const value =
                content?.[
                  field.id
                ] ??
                field.defaultValue ??
                "";

              if (
                !String(
                  value
                ).trim()
              ) {
                return null;
              }

              const align =
                field.align ||
                field.textAlign ||
                "center";

              return (
                <div
                  key={
                    field.id
                  }
                  className="absolute z-20 overflow-hidden"
                  style={{
                    left:
                      clampNumber(
                        field.x,
                        0
                      ),

                    top:
                      clampNumber(
                        field.y,
                        0
                      ),

                    width:
                      clampNumber(
                        field.width,
                        500
                      ),

                    height:
                      clampNumber(
                        field.height,
                        100
                      ),

                    display:
                      "flex",

                    alignItems:
                      field.verticalAlign ===
                      "top"
                        ? "flex-start"
                        : field.verticalAlign ===
                          "bottom"
                        ? "flex-end"
                        : "center",

                    justifyContent:
                      align === "left"
                        ? "flex-start"
                        : align === "right"
                        ? "flex-end"
                        : "center",

                    textAlign:
                      align,

                    fontFamily:
                      field.fontFamily ||
                      "Arial, sans-serif",

                    fontSize:
                      clampNumber(
                        field.fontSize,
                        40
                      ),

                    fontWeight:
                      clampNumber(
                        field.fontWeight,
                        500
                      ),

                    lineHeight:
                      field.lineHeight ||
                      1.15,

                    color:
                      field.color ||
                      "#111827",

                    letterSpacing:
                      field.letterSpacing
                        ? `${field.letterSpacing}px`
                        : undefined,

                    padding:
                      clampNumber(
                        field.padding,
                        0
                      ),

                    whiteSpace:
                      field.maxLines ===
                      1
                        ? "nowrap"
                        : "normal",

                    wordBreak:
                      "break-word",

                    textShadow:
                      field.textShadow ||
                      "0 1px 5px rgba(0,0,0,0.18)",
                  }}
                >
                  {value}
                </div>
              );
            }
          )}

          {/* ============================================================
              LOGO
              ============================================================ */}

          {branding?.logo
            ?.enabled &&
            businessInfo.logo && (
              <div
                className="absolute z-40 flex items-center justify-center overflow-hidden"
                style={{
                  ...logoStyles,

                  width:
                    logoWidth,

                  height:
                    logoHeight,

                  /*
                   * No top/bottom padding.
                   *
                   * Only optional horizontal padding,
                   * defaulting to zero as requested.
                   */
                  paddingLeft:
                    branding?.logo
                      ?.paddingLeft ??
                    0,

                  paddingRight:
                    branding?.logo
                      ?.paddingRight ??
                    0,

                  paddingTop: 0,

                  paddingBottom: 0,

                  

                  borderRadius:
                    logoRadius,

                 
                }}
              >
                <img
                  src={
                    businessInfo.logo
                  }
                  alt=""
                  crossOrigin="anonymous"
                  draggable={
                    false
                  }
                  style={{
                    width:
                      "100%",
                    height:
                      "100%",
                    objectFit:
                      "contain",
                    display:
                      "block",
                  }}
                />
              </div>
            )}

          {/* ============================================================
              BOTTOM BUSINESS BRANDING
              ============================================================ */}

          {(
            businessName ||
            phone ||
            website
          ) && (
            <div
              className="absolute bottom-0 left-0 right-0 z-30"
              style={{
                padding:
                  "0 42px 42px 42px",
              }}
            >
              <div
                style={{
                  display:
                    "flex",

                  alignItems:
                    "flex-end",

                  justifyContent:
                    "space-between",

                  gap: 40,

                  width:
                    "100%",
                }}
              >
                {/* =====================================================
                    LEFT SIDE
                    BUSINESS NAME
                    ===================================================== */}

                <div
                  style={{
                    flex: "1 1 0%",
                    minWidth: 0,
                    maxWidth: 560,
                  }}
                >
                  {branding
                    ?.businessName
                    ?.enabled &&
                    businessName && (
                      <div
                        style={{
                          color:
                            nameColor,

                          fontFamily:
                            "Poppins, Arial, sans-serif",

                          fontSize:
                            branding
                              ?.businessName
                              ?.fontSize ||
                            31,

                          fontWeight:
                            branding
                              ?.businessName
                              ?.fontWeight ||
                            700,

                          lineHeight:
                            1.08,

                          letterSpacing:
                            "-0.4px",

                          whiteSpace:
                            "nowrap",

                          overflow:
                            "hidden",

                          textOverflow:
                            "ellipsis",

                          textShadow:
                            "0 3px 12px rgba(0,0,0,0.45)",
                        }}
                      >
                        {
                          businessName
                        }
                      </div>
                    )}
                </div>

                {/* =====================================================
                    RIGHT SIDE
                    CONTACT DETAILS
                    ===================================================== */}

                <div
                  style={{
                    flex:
                      "0 1 430px",

                    minWidth:
                      0,

                    display:
                      "flex",

                    flexDirection:
                      "column",

                    alignItems:
                      "flex-end",

                    justifyContent:
                      "flex-end",

                    gap: 7,
                  }}
                >
                  {branding
                    ?.phone
                    ?.enabled &&
                    phone && (
                      <BrandDetailItem
                        icon={
                          branding
                            ?.phone
                            ?.icon !==
                          false ? (
                            <Phone
                              size={
                                21
                              }
                            />
                          ) : null
                        }
                        value={
                          phone
                        }
                        color={
                          phoneColor
                        }
                        fontSize={
                          branding
                            ?.phone
                            ?.fontSize ||
                          21
                        }
                        fontWeight={
                          branding
                            ?.phone
                            ?.fontWeight ||
                          600
                        }
                      />
                    )}

                  {branding
                    ?.website
                    ?.enabled &&
                    website && (
                      <BrandDetailItem
                        icon={
                          branding
                            ?.website
                            ?.icon !==
                          false ? (
                            <Globe
                              size={
                                19
                              }
                            />
                          ) : null
                        }
                        value={
                          website
                        }
                        color={
                          websiteColor
                        }
                        fontSize={
                          branding
                            ?.website
                            ?.fontSize ||
                          18
                        }
                        fontWeight={
                          branding
                            ?.website
                            ?.fontWeight ||
                          500
                        }
                      />
                    )}
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }
  );

/* ==========================================================================
   BRAND DETAIL ITEM
   ========================================================================== */

function BrandDetailItem({
  icon,
  value,
  color,
  fontSize,
  fontWeight,
}) {
  return (
    <div
      style={{
        display:
          "flex",

        alignItems:
          "center",

        justifyContent:
          "flex-end",

        gap: 7,

        minWidth: 0,

        maxWidth:
          "100%",
      }}
    >
      {icon && (
        <span
          style={{
            display:
              "inline-flex",

            alignItems:
              "center",

            justifyContent:
              "center",

            flexShrink: 0,

            color,
          }}
        >
          {icon}
        </span>
      )}

      <span
        style={{
          color,

          fontFamily:
            "Poppins, Arial, sans-serif",

          fontSize,

          fontWeight,

          lineHeight:
            1.15,

          whiteSpace:
            "nowrap",

          overflow:
            "hidden",

          textOverflow:
            "ellipsis",

          textAlign:
            "right",

          textShadow:
            "0 2px 9px rgba(0,0,0,0.45)",
        }}
      >
        {value}
      </span>
    </div>
  );
}

/* ==========================================================================
   FORM CONTROLS
   ========================================================================== */

function ControlHeading({
  icon,
  title,
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-slate-600">
        {icon}
      </span>

      <h4 className="text-[10px] font-bold text-slate-900 sm:text-xs">
        {title}
      </h4>
    </div>
  );
}

function ColorInput({
  label,
  value,
  onChange,
}) {
  const safeColor =
    /^#[0-9A-Fa-f]{6}$/.test(
      value || ""
    )
      ? value
      : "#000000";

  return (
    <label className="mt-2 block">
      <span className="mb-1 block text-[8px] font-semibold text-slate-500 sm:text-[10px]">
        {label}
      </span>

      <div className="flex gap-2">
        <input
          type="color"
          value={
            safeColor
          }
          onChange={(
            event
          ) =>
            onChange(
              event.target.value
            )
          }
          className="h-9 w-10 rounded-lg border border-slate-200 bg-white p-1"
        />

        <input
          value={
            value || ""
          }
          onChange={(
            event
          ) =>
            onChange(
              event.target.value
            )
          }
          className="h-9 min-w-0 flex-1 rounded-lg border border-slate-200 px-2.5 text-[9px] uppercase outline-none focus:border-blue-500 sm:text-xs"
        />
      </div>
    </label>
  );
}

function RangeControl({
  label,
  value,
  min,
  max,
  onChange,
}) {
  return (
    <label className="mt-2 block">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-[8px] font-semibold text-slate-500 sm:text-[10px]">
          {label}
        </span>

        <span className="text-[8px] font-bold text-slate-700 sm:text-[10px]">
          {value}%
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(
          event
        ) =>
          onChange(
            Number(
              event.target
                .value
            )
          )
        }
        className="h-1.5 w-full accent-blue-600"
      />
    </label>
  );
}

/* ==========================================================================
   BRANDING TOGGLE
   ========================================================================== */

function BrandingToggle({
  icon,
  label,
  value,
  disabled = false,
  onChange,
}) {
  return (
    <label
      className={`flex items-center justify-between rounded-lg border px-2.5 py-2 ${
        disabled
          ? "cursor-not-allowed border-slate-100 bg-slate-50 opacity-50"
          : "cursor-pointer border-slate-200 bg-white hover:bg-slate-50"
      }`}
    >
      <span className="flex items-center gap-1.5 text-[9px] font-semibold text-slate-700 sm:text-[10px]">
        {icon && (
          <span className="text-slate-500">
            {icon}
          </span>
        )}

        {label}
      </span>

      <input
        type="checkbox"
        checked={Boolean(
          value
        )}
        disabled={
          disabled
        }
        onChange={(
          event
        ) =>
          onChange?.(
            event.target
              .checked
          )
        }
        className="h-3.5 w-3.5 accent-blue-600"
      />
    </label>
  );
}

/* ==========================================================================
   BUSINESS ROW
   ========================================================================== */

function BusinessDataRow({
  icon,
  value,
}) {
  return (
    <div className="flex min-w-0 items-center gap-1.5">
      <span className="shrink-0 text-slate-400">
        {icon}
      </span>

      <span className="truncate text-[8px] font-medium text-slate-600 sm:text-[10px]">
        {value ||
          "Not available"}
      </span>
    </div>
  );
}

/* ==========================================================================
   BRAND STATUS
   ========================================================================== */

function BrandStatus({
  label,
  enabled,
}) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5">
      <span className="text-[8px] font-medium text-slate-600 sm:text-[10px]">
        {label}
      </span>

      <span
        className={`rounded-full px-1.5 py-0.5 text-[6px] font-bold sm:px-2 sm:text-[8px] ${
          enabled
            ? "bg-emerald-100 text-emerald-700"
            : "bg-slate-200 text-slate-500"
        }`}
      >
        {enabled
          ? "Attached"
          : "Off"}
      </span>
    </div>
  );
}