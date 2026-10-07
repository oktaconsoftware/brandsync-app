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

const TEMPLATE_API = "/api/brandpost/template_use";
const BUSINESS_API = "/api/brandpost/business_details";
const IMAGE_PROXY_API = "/api/brandpost/background";

const PAGE_SIZE = 24;

const CANVAS_WIDTH = 1080;
const CANVAS_HEIGHT = 1350;

/* ==========================================================================
   CATEGORIES
   ========================================================================== */

const CATEGORIES = [
  { value: "all", label: "All" },
  { value: "festival", label: "Festival" },
  { value: "business", label: "Business" },
  { value: "offer", label: "Offers" },
  { value: "product", label: "Product" },
  { value: "service", label: "Service" },
  { value: "greeting", label: "Greetings" },
  { value: "announcement", label: "Announcements" },
];

const LOGO_POSITIONS = [
  { value: "top-left", label: "Top Left" },
  { value: "top-right", label: "Top Right" },
];

/* ==========================================================================
   HELPERS
   ========================================================================== */

function safeString(value) {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

function clampNumber(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function getBusinessName(business) {
  return (
    safeString(business?.businessName) ||
    safeString(business?.name)
  );
}

function getBusinessPhone(business) {
  return (
    safeString(business?.businessPhone) ||
    safeString(business?.mobileNumber) ||
    safeString(business?.phone)
  );
}

function getBusinessWebsite(business) {
  return (
    safeString(business?.websiteUrl) ||
    safeString(business?.website)
  );
}

function getBusinessAddress(business) {
  return (
    safeString(business?.address) ||
    [
      safeString(
        business?.shippingAddress
      ),
      safeString(business?.city),
      safeString(business?.state),
      safeString(
        business?.shippingPincode
      ),
    ]
      .filter(Boolean)
      .join(", ")
  );
}

function getBusinessLogo(business) {
  return (
    safeString(business?.logoUrl) ||
    safeString(business?.logo)
  );
}

function getBusinessBrandColor(business) {
  return (
    safeString(business?.brandColor) ||
    "#3182ce"
  );
}

function normalizeWebsite(value) {
  return safeString(value).replace(
    /^https?:\/\//i,
    ""
  );
}

function getTemplateImageUrl(template) {
  if (!template) return "";

  if (template.r2ObjectKey) {
    return (
      `${IMAGE_PROXY_API}?key=` +
      encodeURIComponent(
        template.r2ObjectKey
      )
    );
  }

  return (
    safeString(template.imageUrl) ||
    safeString(template.previewUrl)
  );
}

function getInitialContent(template) {
  const content = {};

  const fields = Array.isArray(
    template?.layout?.fields
  )
    ? template.layout.fields
    : [];

  fields.forEach((field) => {
    if (!field?.id) return;

    content[field.id] =
      field.defaultValue || "";
  });

  return content;
}

function getFieldLabel(field) {
  return (
    field?.label ||
    field?.name ||
    field?.id ||
    "Text"
  );
}

function hexToRgba(hex, opacity) {
  const clean = safeString(hex).replace(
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
          .map((c) => c + c)
          .join("")
      : clean;

  const r = parseInt(
    full.slice(0, 2),
    16
  );

  const g = parseInt(
    full.slice(2, 4),
    16
  );

  const b = parseInt(
    full.slice(4, 6),
    16
  );

  return `rgba(${r},${g},${b},${opacity})`;
}

function getTextColorForWash(color) {
  const clean = safeString(color).replace(
    "#",
    ""
  );

  if (clean.length !== 6) {
    return "#FFFFFF";
  }

  const r = parseInt(
    clean.slice(0, 2),
    16
  );

  const g = parseInt(
    clean.slice(2, 4),
    16
  );

  const b = parseInt(
    clean.slice(4, 6),
    16
  );

  const brightness =
    (r * 299 +
      g * 587 +
      b * 114) /
    1000;

  return brightness > 165
    ? "#111827"
    : "#FFFFFF";
}

/* ==========================================================================
   DEFAULT BRANDING
   ========================================================================== */

function getDefaultBranding(layout = {}) {
  const saved =
    layout?.businessBranding || {};

  return {
    logo: {
      enabled:
        saved.logo?.enabled !== false,

      position:
        saved.logo?.position ||
        "top-right",

      width: clampNumber(
        saved.logo?.width,
        230
      ),

      height: clampNumber(
        saved.logo?.height,
        160
      ),

      paddingLeft: 0,
      paddingRight: 0,
      paddingTop: 0,
      paddingBottom: 0,

      /* No logo background / border / shadow */
      borderRadius: 0,
      style: "original",
      shadow: false,
    },

    businessName: {
      enabled:
        saved.businessName?.enabled !== false,

      fontSize: clampNumber(
        saved.businessName?.fontSize,
        31
      ),

      fontWeight: clampNumber(
        saved.businessName?.fontWeight,
        700
      ),

      color:
        saved.businessName?.color ||
        "auto",
    },

    phone: {
      enabled:
        saved.phone?.enabled !== false,

      fontSize: clampNumber(
        saved.phone?.fontSize,
        21
      ),

      fontWeight: clampNumber(
        saved.phone?.fontWeight,
        600
      ),

      color:
        saved.phone?.color ||
        "auto",

      icon:
        saved.phone?.icon !== false,
    },

    website: {
      enabled:
        saved.website?.enabled !== false,

      fontSize: clampNumber(
        saved.website?.fontSize,
        18
      ),

      fontWeight: clampNumber(
        saved.website?.fontWeight,
        500
      ),

      color:
        saved.website?.color ||
        "auto",

      icon:
        saved.website?.icon !== false,
    },

    /*
     * Bottom wash is ALWAYS ON.
     * User cannot disable it.
     */
    colorWash: {
      enabled: true,

      color:
        saved.colorWash?.color ||
        "#000000",

      opacity: 0.70,
    },
  };
}

/* ==========================================================================
   MAIN PAGE
   ========================================================================== */

export default function BrandPostPage() {
  const posterRef = useRef(null);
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

  useEffect(() => {
    initialize();

    return () => {
      if (messageTimerRef.current) {
        clearTimeout(
          messageTimerRef.current
        );
      }
    };
  }, []);

  async function initialize() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        BUSINESS_API,
        {
          method: "GET",
          credentials: "include",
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
          .catch(() => null);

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

  async function fetchTemplates({
    page: requestedPage = 1,
    search: requestedSearch = "",
    category: requestedCategory =
      "all",
  } = {}) {
    try {
      setTemplateLoading(true);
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
        safeString(
          requestedSearch
        )
      ) {
        params.set(
          "search",
          safeString(
            requestedSearch
          )
        );
      }

      if (
        requestedCategory &&
        requestedCategory !== "all"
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
            credentials: "include",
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
          .catch(() => null);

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
          data.pagination?.total || 0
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
      setTemplateLoading(false);
    }
  }

  function selectTemplate(template) {
    setSelectedTemplate(
      template
    );

    setContent(
      getInitialContent(
        template
      )
    );

    setBranding(
      getDefaultBranding(
        template?.layout || {}
      )
    );

    setShowCustomizer(true);
    setError("");

    if (messageTimerRef.current) {
      clearTimeout(
        messageTimerRef.current
      );
    }

    setMessage(
      `${template?.name || "Template"} selected.`
    );

    messageTimerRef.current =
      window.setTimeout(() => {
        setMessage("");
        messageTimerRef.current =
          null;
      }, 2500);
  }

  function updateContent(
    fieldId,
    value
  ) {
    setContent((prev) => ({
      ...prev,
      [fieldId]: value,
    }));
  }

  function updateBranding(
    section,
    property,
    value
  ) {
    setBranding((prev) => ({
      ...prev,

      [section]: {
        ...(prev?.[section] || {}),
        [property]: value,
      },
    }));
  }

  function toggleBrandingField(
    section,
    enabled
  ) {
    updateBranding(
      section,
      "enabled",
      enabled
    );
  }

  async function generatePostDataUrl() {
    if (!posterRef.current) {
      throw new Error(
        "Please select a template first."
      );
    }

    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    await new Promise(
      (resolve) =>
        requestAnimationFrame(
          resolve
        )
    );

    return await toPng(
      posterRef.current,
      {
        cacheBust: true,
        width: CANVAS_WIDTH,
        height: CANVAS_HEIGHT,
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
  }

  function getFileName() {
    const base =
      safeString(
        selectedTemplate?.name
      )
        .toLowerCase()
        .replace(
          /[^a-z0-9]+/g,
          "-"
        )
        .replace(
          /^-+|-+$/g,
          ""
        );

    return (
      base ||
      "brandpost"
    );
  }

  function buildShareText() {
    const values = [
      selectedTemplate?.name,
      businessInfo.name,
      businessInfo.address,
      ...Object.values(
        content || {}
      ),
      businessInfo.phone,
      businessInfo.website,
    ];

    return values
      .map(safeString)
      .filter(Boolean)
      .join("\n");
  }

  async function downloadPng() {
    try {
      setExporting(true);
      setError("");

      const dataUrl =
        await generatePostDataUrl();

      const link =
        document.createElement(
          "a"
        );

      link.download =
        `${getFileName()}-${Date.now()}.png`;

      link.href = dataUrl;

      document.body.appendChild(
        link
      );

      link.click();
      link.remove();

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
          "Unable to download BrandPost."
      );
    } finally {
      setExporting(false);
    }
  }

  async function sharePost() {
    try {
      setExporting(true);
      setError("");

      const dataUrl =
        await generatePostDataUrl();

      const response =
        await fetch(dataUrl);

      const blob =
        await response.blob();

      const file = new File(
        [blob],
        `${getFileName()}.png`,
        {
          type: "image/png",
        }
      );

      const shareText =
        buildShareText();

      if (
        navigator.share &&
        navigator.canShare?.({
          files: [file],
        })
      ) {
        await navigator.share({
          title:
            selectedTemplate?.name ||
            "BrandPost",
          text: shareText,
          files: [file],
        });

        setMessage(
          "BrandPost shared successfully."
        );

        return;
      }

      try {
        if (
          navigator.clipboard &&
          shareText
        ) {
          await navigator.clipboard.writeText(
            shareText
          );
        }
      } catch {}

      const link =
        document.createElement(
          "a"
        );

      link.download =
        `${getFileName()}.png`;

      link.href = dataUrl;

      document.body.appendChild(
        link
      );

      link.click();
      link.remove();

      setMessage(
        "Image downloaded and caption copied."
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

        address:
          getBusinessAddress(
            business
          ),

        brandColor:
          getBusinessBrandColor(
            business
          ),
      }),
      [business]
    );

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100">
        <Loader2
          size={30}
          className="animate-spin text-blue-600"
        />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      {message && (
        <Toast
          message={message}
          success
          onClose={() =>
            setMessage("")
          }
        />
      )}

      {error && (
        <Toast
          message={error}
          onClose={() =>
            setError("")
          }
        />
      )}

      {!selectedTemplate ||
      !showCustomizer ? (
        <TemplateLibrary
          templates={templates}
          businessInfo={
            businessInfo
          }
          loading={
            templateLoading
          }
          search={search}
          setSearch={setSearch}
          category={category}
          page={page}
          totalPages={
            totalPages
          }
          totalTemplates={
            totalTemplates
          }
          onSearch={() =>
            fetchTemplates({
              page: 1,
              search,
              category,
            })
          }
          onCategory={(next) => {
            setCategory(next);

            fetchTemplates({
              page: 1,
              search,
              category:
                next,
            });
          }}
          onRefresh={() =>
            fetchTemplates({
              page,
              search,
              category,
            })
          }
          onNext={() =>
            fetchTemplates({
              page:
                page + 1,
              search,
              category,
            })
          }
          onPrevious={() =>
            fetchTemplates({
              page:
                page - 1,
              search,
              category,
            })
          }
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
          branding={
            branding
          }
          updateContent={
            updateContent
          }
          updateBranding={
            updateBranding
          }
          toggleBrandingField={
            toggleBrandingField
          }
          posterRef={
            posterRef
          }
          exporting={
            exporting
          }
          onDownload={
            downloadPng
          }
          onShare={
            sharePost
          }
          onBack={() => {
            setShowCustomizer(
              false
            );

            setSelectedTemplate(
              null
            );
          }}
        />
      )}
    </main>
  );
}

/* ==========================================================================
   TOAST
   ========================================================================== */

function Toast({
  message,
  success = false,
  onClose,
}) {
  return (
    <div className="fixed right-3 top-3 z-[999] max-w-[360px] rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-xl">
      <div className="flex items-start gap-2">
        <span
          className={
            success
              ? "text-emerald-600"
              : "text-red-600"
          }
        >
          {success ? (
            <CheckCircle2 size={15} />
          ) : (
            <X size={15} />
          )}
        </span>

        <span
          className={`flex-1 text-[10px] font-semibold ${
            success
              ? "text-emerald-700"
              : "text-red-700"
          }`}
        >
          {message}
        </span>

        <button
          type="button"
          onClick={onClose}
          className="text-slate-400"
        >
          <X size={13} />
        </button>
      </div>
    </div>
  );
}

/* ==========================================================================
   TEMPLATE LIBRARY
   ========================================================================== */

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
  page,
  totalPages,
  totalTemplates,
  onSearch,
  onCategory,
  onRefresh,
  onNext,
  onPrevious,
  onSelect,
}) {
  const heroTemplates = templates.slice(0, 8);

  return (
    <section className="min-h-screen bg-white text-slate-950">
      {/* =========================================================
          HERO / DISCOVERY
      ========================================================== */}
      <div className="">
        {/* Decorative background */}
        <div className="pointer-events-none absolute -left-24 top-16 h-56 w-56 rounded-full bg-blue-200/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-20 h-64 w-64 rounded-full bg-indigo-200/20 blur-3xl" />

        <div className="relative mx-auto max-w-[1500px] px-4 pb-8 pt-7 sm:px-6 sm:pb-12 sm:pt-10 lg:px-8 lg:pt-14">
          <div className="mx-auto max-w-4xl text-center">
            {/* Brand label */}
            <div className="inline-flex items-center gap-2 rounded-full  bg-black/90 px-3 py-1.5 text-[10px] font-bold text-gray-200 shadow-sm backdrop-blur">
              <Sparkles size={12} className="text-blue-400" />
              BrandSync BrandPost Studio
            </div>

            {/* Main heading */}
            <h1 className="mt-5 text-[25px] font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-[48px] lg:text-[60px]">
              Create branded content
              <br className="hidden sm:block" />
              <span className="text-[#3182ce]">
                {" "}your customers will remember.
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
              Discover ready-to-use festival, offer, product, service and
              business designs. Your business branding is applied automatically.
            </p>

            {/* =====================================================
                SEARCH
            ====================================================== */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSearch();
              }}
              className="mx-auto mt-7 max-w-2xl"
            >
              <div className="relative flex items-center rounded-2xl border border-slate-200 bg-white p-1.5 shadow-[0_12px_40px_rgba(15,23,42,0.08)] transition focus-within:border-blue-300 focus-within:ring-4 focus-within:ring-blue-500/10">
                <Search
                  size={18}
                  className="ml-3 shrink-0 text-slate-400"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search festivals, offers, templates..."
                  className="h-11 min-w-0 flex-1 bg-transparent px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 sm:h-12"
                />

                {/* Desktop search */}
                <button
                  type="submit"
                  className="hidden h-11 shrink-0 rounded-xl bg-slate-950 px-5 text-xs font-bold text-white transition hover:bg-slate-800 active:scale-[0.98] sm:block"
                >
                  Search
                </button>

                {/* Mobile search icon */}
                <button
                  type="submit"
                  aria-label="Search"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white sm:hidden"
                >
                  <Search size={16} />
                </button>
              </div>
            </form>
          </div>

          {/* =====================================================
              BUSINESS PROFILE
          ====================================================== */}
          <div className="mx-auto mt-7 max-w-4xl rounded-2xl border border-slate-200/80 bg-white/90 p-3 shadow-sm backdrop-blur sm:mt-8 sm:p-4">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              {/* Logo */}
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 sm:h-14 sm:w-14">
                {businessInfo.logo ? (
                  <img
                    src={businessInfo.logo}
                    alt={businessInfo.name || "Business"}
                    className="h-full w-full object-contain p-1.5 sm:p-2"
                  />
                ) : (
                  <Building2
                    size={20}
                    className="text-slate-400"
                  />
                )}
              </div>

              {/* Info */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="truncate text-sm font-bold text-slate-950 sm:text-base">
                    {businessInfo.name || "Your Business"}
                  </p>

                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-semibold text-emerald-700">
                    <CheckCircle2 size={10} />
                    Brand ready
                  </span>
                </div>

                <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-500 sm:text-xs">
                  {businessInfo.address && (
                    <span className="max-w-full truncate">
                      {businessInfo.address}
                    </span>
                  )}

                  {businessInfo.phone && (
                    <span>{businessInfo.phone}</span>
                  )}

                  {businessInfo.website && (
                    <span>
                      {normalizeWebsite(businessInfo.website)}
                    </span>
                  )}
                </div>
              </div>

              {/* Count */}
              <div className="hidden shrink-0 text-right sm:block">
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  Library
                </p>

                <p className="mt-1 text-sm font-bold text-slate-900">
                  {totalTemplates} designs
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          MAIN CONTENT
      ========================================================== */}
      <div className="mx-auto max-w-[1500px] px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
        {/* =======================================================
            CATEGORIES
        ======================================================== */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((item) => {
            const active = category === item.value;

            return (
              <button
                key={item.value}
                type="button"
                onClick={() => onCategory(item.value)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition-all sm:px-5 ${
                  active
                    ? "bg-slate-950 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* =======================================================
            FEATURED / HORIZONTAL RAIL
        ======================================================== */}
        {!loading && heroTemplates.length > 0 && (
          <section className="mb-10">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
                  Explore
                </p>

                <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
                  Designs for your next post
                </h2>

                <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500 sm:text-sm">
                  Browse ready-to-use designs and start creating in one click.
                </p>
              </div>

              <div className="hidden shrink-0 items-center gap-2 text-[10px] font-semibold text-slate-400 md:flex">
                <ChevronLeft size={14} />
                Swipe to explore
                <ChevronRight size={14} />
              </div>
            </div>

            {/* Horizontal scrolling rail */}
            <div className="-mx-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
              <div className="flex w-max snap-x snap-mandatory gap-4">
                {heroTemplates.map((template) => (
                  <TemplateCard
                    key={`featured-${template.id}`}
                    template={template}
                    onSelect={onSelect}
                    horizontal
                  />
                ))}
              </div>
            </div>
          </section>
        )}

     
      </div>
    </section>
  );
}


/* ==========================================================================
   TEMPLATE CARD
   ========================================================================== */

function TemplateCard({
  template,
  onSelect,
  horizontal = false,
}) {
  const imageUrl = getTemplateImageUrl(template);

  const category =
    template?.festivalName ||
    template?.templateType ||
    "BrandPost";

  return (
    <button
      type="button"
      onClick={() => onSelect(template)}
      aria-label={`Use ${template?.name || "template"}`}
      className={`group relative min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 ${
        horizontal
          ? "w-[185px] shrink-0 snap-start sm:w-[220px]"
          : "w-full"
      }`}
    >
      {/* =========================================================
          IMAGE
      ========================================================== */}
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={template?.name || "BrandPost"}
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-slate-100">
            <ImageIcon
              size={30}
              className="text-slate-300"
            />
          </div>
        )}

        {/* Top hover gradient */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Bottom hover gradient */}
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* =====================================================
            CATEGORY PILL
        ====================================================== */}
        <div className="absolute left-3 top-3 max-w-[calc(100%-24px)]">
          <span className="block max-w-full truncate rounded-full border border-white/40 bg-white/90 px-2.5 py-1 text-[9px] font-bold text-slate-800 shadow-sm backdrop-blur-md">
            {category}
          </span>
        </div>

        {/* =====================================================
            HOVER ACTION
        ====================================================== */}
        <div className="absolute inset-x-3 bottom-3 flex translate-y-2 justify-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2.5 text-[10px] font-bold text-slate-950 shadow-xl sm:text-xs">
            <Eye size={13} />
            Use template
          </span>
        </div>
      </div>

      {/* =========================================================
          CARD DETAILS
      ========================================================== */}
      <div className="p-3.5 sm:p-4">
        <h3 className="truncate text-xs font-bold text-slate-950 sm:text-sm">
          {template?.name || "Untitled Template"}
        </h3>

        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="truncate text-[10px] font-medium text-slate-400 sm:text-xs">
            {category}
          </p>

          <span className="shrink-0 text-[10px] font-bold text-blue-600 sm:text-xs">
            Create
          </span>
        </div>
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
  updateBranding,
  toggleBrandingField,
  posterRef,
  exporting,
  onDownload,
  onShare,
  onBack,
}) {
  const fields = Array.isArray(template?.layout?.fields)
    ? template.layout.fields
    : [];

  const activeBrandItems = [
    branding?.logo?.enabled && !!businessInfo.logo,
    branding?.businessName?.enabled && !!businessInfo.name,
    branding?.phone?.enabled && !!businessInfo.phone,
    branding?.website?.enabled && !!businessInfo.website,
  ].filter(Boolean).length;

  return (
    <section className="min-h-screen bg-[#f7f8fa] text-slate-950">

      {/* =========================================================
          TOP NAVBAR
      ========================================================== */}
      <div className=" top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-3 sm:px-5 lg:px-8">

          {/* Back + Title */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 active:scale-95"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-blue-600">
                BrandPost Studio
              </p>

              <h1 className="truncate text-sm font-bold text-slate-950 sm:text-base">
                {template?.name || "BrandPost"}
              </h1>
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={onShare}
              disabled={exporting}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <Share2 size={15} />
              Share
            </button>

            <button
              type="button"
              onClick={onDownload}
              disabled={exporting}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-slate-950 px-4 text-xs font-bold text-white transition hover:bg-slate-800 disabled:opacity-50"
            >
              {exporting ? (
                <Loader2
                  size={15}
                  className="animate-spin"
                />
              ) : (
                <Download size={15} />
              )}

              Download
            </button>
          </div>

          {/* Mobile Share */}
          <button
            type="button"
            onClick={onShare}
            disabled={exporting}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 sm:hidden"
            aria-label="Share"
          >
            <Share2 size={17} />
          </button>
        </div>
      </div>

      {/* =========================================================
          MAIN
      ========================================================== */}
      <div className="mx-auto max-w-[1600px] px-3 pb-28 pt-3 sm:px-5 sm:pb-8 sm:pt-5 lg:px-8 lg:pt-7">

        {/* =======================================================
            MOBILE STATUS
        ======================================================== */}
        <div className="mb-3 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-3 shadow-sm sm:hidden">
          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
              Ready to customize
            </p>

            <p className="mt-1 truncate text-xs font-bold text-slate-900">
              {template?.name || "BrandPost"}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1.5 text-[9px] font-bold text-emerald-700">
            <CheckCircle2 size={11} />
            {activeBrandItems} active
          </div>
        </div>

        {/* =======================================================
            RESPONSIVE LAYOUT
        ======================================================== */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[320px_minmax(0,1fr)_320px] lg:gap-5 xl:grid-cols-[340px_minmax(0,1fr)_340px]">

          {/* =====================================================
              LEFT CONTROLS
          ====================================================== */}
          <aside className="order-2 lg:order-1">

            <div className="space-y-3">

         
              {/* =================================================
                  BRAND IDENTITY
              ================================================== */}
              <details
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between p-4 [&::-webkit-details-marker]:hidden">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                      <Building2 size={17} />
                    </div>

                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-slate-900">
                        Brand Identity
                      </h2>

                      <p className="mt-0.5 truncate text-[10px] text-slate-400">
                        Logo, business name and contact
                      </p>
                    </div>
                  </div>

                  <ChevronRight
                    size={17}
                    className="shrink-0 text-slate-400 transition-transform group-open:rotate-90"
                  />
                </summary>

                <div className="border-t border-slate-100 p-4">
                  <div className="space-y-2">

                    <BrandingToggle
                      icon={<ImageIcon size={14} />}
                      label="Business Logo"
                      value={
                        !!branding?.logo?.enabled &&
                        !!businessInfo.logo
                      }
                      disabled={!businessInfo.logo}
                      onChange={(value) =>
                        toggleBrandingField(
                          "logo",
                          value
                        )
                      }
                    />

                    <BrandingToggle
                      icon={<Building2 size={14} />}
                      label="Business Name"
                      value={
                        !!branding?.businessName?.enabled &&
                        !!businessInfo.name
                      }
                      disabled={!businessInfo.name}
                      onChange={(value) =>
                        toggleBrandingField(
                          "businessName",
                          value
                        )
                      }
                    />

                    <BrandingToggle
                      icon={<Phone size={14} />}
                      label="Phone Number"
                      value={
                        !!branding?.phone?.enabled &&
                        !!businessInfo.phone
                      }
                      disabled={!businessInfo.phone}
                      onChange={(value) =>
                        toggleBrandingField(
                          "phone",
                          value
                        )
                      }
                    />

                    <BrandingToggle
                      icon={<Globe size={14} />}
                      label="Website"
                      value={
                        !!branding?.website?.enabled &&
                        !!businessInfo.website
                      }
                      disabled={!businessInfo.website}
                      onChange={(value) =>
                        toggleBrandingField(
                          "website",
                          value
                        )
                      }
                    />
                  </div>

                  <div className="mt-4 rounded-xl bg-slate-50 p-3">
                    <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
                      Business Preview
                    </p>

                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white">
                        {businessInfo.logo ? (
                          <img
                            src={businessInfo.logo}
                            alt=""
                            className="h-full w-full object-contain p-1"
                          />
                        ) : (
                          <Building2
                            size={16}
                            className="text-slate-400"
                          />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-slate-900">
                          {businessInfo.name || "Your Business"}
                        </p>

                        {businessInfo.phone && (
                          <p className="mt-0.5 truncate text-[10px] text-slate-500">
                            {businessInfo.phone}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </details>

              {/* =================================================
                  LOGO CONTROLS
              ================================================== */}
              {businessInfo.logo && (
                <details className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between p-4 [&::-webkit-details-marker]:hidden">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                        <ImageIcon size={17} />
                      </div>

                      <div className="min-w-0">
                        <h2 className="text-sm font-bold text-slate-900">
                          Logo Placement
                        </h2>

                        <p className="mt-0.5 truncate text-[10px] text-slate-400">
                          Position and size
                        </p>
                      </div>
                    </div>

                    <ChevronRight
                      size={17}
                      className="shrink-0 text-slate-400 transition-transform group-open:rotate-90"
                    />
                  </summary>

                  <div className="border-t border-slate-100 p-4">
                    <LogoControls
                      branding={branding}
                      updateBranding={updateBranding}
                    />
                  </div>
                </details>
              )}

              {/* =================================================
                  READABILITY
              ================================================== */}
              <details className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between p-4 [&::-webkit-details-marker]:hidden">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <Sparkles size={17} />
                    </div>

                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-slate-900">
                        Readability
                      </h2>

                      <p className="mt-0.5 truncate text-[10px] text-slate-400">
                        Bottom color wash
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-emerald-50 px-2 py-1 text-[8px] font-bold text-emerald-700">
                      ON
                    </span>

                    <ChevronRight
                      size={17}
                      className="shrink-0 text-slate-400 transition-transform group-open:rotate-90"
                    />
                  </div>
                </summary>

                <div className="border-t border-slate-100 p-4">
                  <ColorWashControls
                    branding={branding}
                    updateBranding={updateBranding}
                  />
                </div>
              </details>

            </div>
          </aside>

          {/* =====================================================
              PREVIEW
          ====================================================== */}
          <main className="order-1 min-w-0 lg:order-2">
            <div className="lg:sticky lg:top-[82px]">

              <div className="overflow-hidden ">

                

                {/* Preview Area */}
                <div className=" p-2 sm:p-5">
                  <PosterViewport
                    template={template}
                    businessInfo={businessInfo}
                    content={content}
                    branding={branding}
                    posterRef={posterRef}
                  />
                </div>

                {/* Preview Hint */}
                <div className="hidden items-center justify-center border-t border-slate-100 px-4 py-3 sm:flex">
                  <p className="text-[10px] text-slate-400">
                    Changes are reflected instantly in the preview.
                  </p>
                </div>
              </div>
            </div>
          </main>

          {/* =====================================================
              RIGHT DESKTOP PANEL
          ====================================================== */}
          <aside className="order-3 hidden lg:block">
            <div className=" top-[52px] space-y-4">

              {/* Template */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <LayoutTemplate size={17} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      Selected Design
                    </p>

                    <h2 className="mt-1 truncate text-sm font-bold text-slate-950">
                      {template?.name || "BrandPost"}
                    </h2>

                    <p className="mt-1 text-[10px] text-slate-500">
                      {template?.templateType ||
                        "Professional BrandPost"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Brand summary */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      Brand Check
                    </p>

                    <h2 className="mt-1 text-sm font-bold text-slate-950">
                      Business branding
                    </h2>
                  </div>

                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-bold text-emerald-700">
                    {activeBrandItems} Active
                  </span>
                </div>

                <div className="space-y-1.5">
                  <BrandStatus
                    label="Logo"
                    enabled={
                      !!branding?.logo?.enabled &&
                      !!businessInfo.logo
                    }
                  />

                  <BrandStatus
                    label="Business Name"
                    enabled={
                      !!branding?.businessName?.enabled &&
                      !!businessInfo.name
                    }
                  />

                  <BrandStatus
                    label="Mobile"
                    enabled={
                      !!branding?.phone?.enabled &&
                      !!businessInfo.phone
                    }
                  />

                  <BrandStatus
                    label="Website"
                    enabled={
                      !!branding?.website?.enabled &&
                      !!businessInfo.website
                    }
                  />

                  <BrandStatus
                    label="Bottom Wash"
                    enabled={true}
                  />
                </div>
              </div>

              {/* Business profile */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white">
                    {businessInfo.logo ? (
                      <img
                        src={businessInfo.logo}
                        alt=""
                        className="h-full w-full object-contain p-1"
                      />
                    ) : (
                      <Building2
                        size={17}
                        className="text-slate-400"
                      />
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {businessInfo.name || "Your Business"}
                    </p>

                    <p className="mt-0.5 text-[10px] text-slate-400">
                      Automatically branded
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {businessInfo.address && (
                    <BusinessDataRow
                      icon={<Building2 size={13} />}
                      value={businessInfo.address}
                    />
                  )}

                  {businessInfo.phone && (
                    <BusinessDataRow
                      icon={<Phone size={13} />}
                      value={businessInfo.phone}
                    />
                  )}

                  {businessInfo.website && (
                    <BusinessDataRow
                      icon={<Globe size={13} />}
                      value={normalizeWebsite(
                        businessInfo.website
                      )}
                    />
                  )}
                </div>
              </div>

            </div>
          </aside>

        </div>
      </div>

      {/* =========================================================
          MOBILE STICKY ACTION BAR
      ========================================================== */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-10px_30px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onShare}
            disabled={exporting}
            className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 active:scale-[0.98] disabled:opacity-50"
          >
            <Share2 size={16} />
            Share
          </button>

          <button
            type="button"
            onClick={onDownload}
            disabled={exporting}
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 text-xs font-bold text-white active:scale-[0.98] disabled:opacity-50"
          >
            {exporting ? (
              <Loader2
                size={16}
                className="animate-spin"
              />
            ) : (
              <Download size={16} />
            )}
            Download
          </button>
        </div>

        <p className="mt-1.5 text-center text-[8px] text-slate-400">
          Your post is exported at 1080 × 1350 px
        </p>
      </div>
    </section>
  );
}

/* ==========================================================================
   PREVIEW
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

    if (!element) return;

    const update = () => {
      setWidth(
        Math.min(
          element.clientWidth ||
            460,
          620
        )
      );
    };

    update();

    const observer =
      new ResizeObserver(
        update
      );

    observer.observe(
      element
    );

    return () =>
      observer.disconnect();
  }, []);

  const scale =
    width /
    CANVAS_WIDTH;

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
            ref={posterRef}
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
   POSTER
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
      const fields =
        Array.isArray(
          template?.layout?.fields
        )
          ? template.layout.fields
          : [];

      const imageUrl =
        getTemplateImageUrl(
          template
        );

      const businessName =
        businessInfo.name;

      const address =
        businessInfo.address;

      const phone =
        businessInfo.phone;

      const website =
        normalizeWebsite(
          businessInfo.website
        );

      const brandColor =
        businessInfo.brandColor ||
        "#3182ce";

      const washColor =
        branding?.colorWash
          ?.color ||
        "#000000";

      const washOpacity =
        branding?.colorWash
          ?.opacity ??
        0.45;

      const washTextColor =
        getTextColorForWash(
          washColor
        );

      /*
       * Strong bottom-to-top gradient.
       * Always enabled.
       */
      const washBackground = `
        linear-gradient(
          to top,
          ${hexToRgba(
            washColor,
            washOpacity
          )} 0%,
          ${hexToRgba(
            washColor,
            washOpacity *
              0.92
          )} 12%,
          ${hexToRgba(
            washColor,
            washOpacity *
              0.70
          )} 25%,
          ${hexToRgba(
            washColor,
            washOpacity *
              0.48
          )} 38%,
          ${hexToRgba(
            washColor,
            washOpacity *
              0.22
          )} 50%,
          transparent 64%
        )
      `;

      const logoWidth =
        clampNumber(
          branding?.logo?.width,
          180
        );

      const logoHeight =
        clampNumber(
          branding?.logo?.height,
          160
        );

      const logoPosition =
        branding?.logo
          ?.position ||
        "top-right";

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
          : branding
              ?.businessName
              ?.color ||
            washTextColor;

      const phoneColor =
        branding?.phone
          ?.color === "brand"
          ? brandColor
          : branding?.phone
                ?.color === "auto"
          ? washTextColor
          : branding?.phone
              ?.color ||
            washTextColor;

      const websiteColor =
        branding?.website
          ?.color === "brand"
          ? brandColor
          : branding?.website
                ?.color === "auto"
          ? washTextColor
          : branding?.website
              ?.color ||
            washTextColor;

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
          {/* TEMPLATE ARTWORK */}
          {imageUrl ? (
            <img
              src={imageUrl}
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

          {/* ALWAYS-ON BOTTOM WASH */}
          <div
            className="pointer-events-none absolute inset-0 z-[2]"
            style={{
              background:
                washBackground,
            }}
          />

          {/* ADMIN CONFIGURED TEXT FIELDS */}
          {fields.map(
            (field) => {
              const value =
                content?.[
                  field.id
                ] ??
                field.defaultValue ??
                "";

              if (
                !safeString(
                  value
                )
              ) {
                return null;
              }

              const align =
                field.align ||
                field.textAlign ||
                "center";

              const justifyContent =
                align ===
                "left"
                  ? "flex-start"
                  : align ===
                    "right"
                  ? "flex-end"
                  : "center";

              const alignItems =
                field.verticalAlign ===
                "top"
                  ? "flex-start"
                  : field.verticalAlign ===
                    "bottom"
                  ? "flex-end"
                  : "center";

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

                    justifyContent,

                    alignItems,

                    textAlign:
                      align,

                    padding:
                      clampNumber(
                        field.padding,
                        0
                      ),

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

          {/* LOGO
              NO BACKGROUND
              NO BORDER
              NO SHADOW
          */}
          {branding?.logo
            ?.enabled &&
            businessInfo.logo && (
              <div
                className="absolute z-40 overflow-visible"
                style={{
                  ...(logoPosition ===
                  "top-left"
                    ? {
                        top: 28,
                        left: 28,
                      }
                    : {
                        top: 28,
                        right: 28,
                      }),

                  width:
                    logoWidth,

                  height:
                    logoHeight,

                  padding: 0,

                  margin: 0,

                  background:
                    "transparent",

                  border: "none",

                  borderRadius: 0,

                  boxShadow:
                    "none",
                }}
              >
                <img
                  src={
                    businessInfo.logo
                  }
                  alt=""
                  crossOrigin="anonymous"
                  draggable={false}
                  style={{
                    width:
                      "100%",

                    height:
                      "100%",

                    objectFit:
                      "contain",

                    display:
                      "block",

                    background:
                      "transparent",
                  }}
                />
              </div>
            )}

          {/* BOTTOM BUSINESS BRANDING */}
          {(businessName ||
            address ||
            phone ||
            website) && (
            <div
              className="absolute bottom-0 left-0 right-0 z-30"
              style={{
                padding:
                  "0 42px 34px",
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
                {/* LEFT */}
                <div
                  style={{
                    flex:
                      "1 1 0%",

                    minWidth: 0,

                    maxWidth: 600,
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

                  {/* ADDRESS DIRECTLY BELOW BUSINESS NAME */}
                  {address &&
                    branding
                      ?.businessName
                      ?.enabled && (
                      <div
                        style={{
                          marginTop: 7,

                          color:
                            nameColor,

                          fontFamily:
                            "Poppins, Arial, sans-serif",

                          fontSize: 17,

                          fontWeight: 500,

                          lineHeight: 1.22,

                          maxWidth: 560,

                          whiteSpace:
                            "normal",

                          overflow:
                            "hidden",

                          display:
                            "-webkit-box",

                          WebkitLineClamp: 2,

                          WebkitBoxOrient:
                            "vertical",

                          textOverflow:
                            "ellipsis",

                          textShadow:
                            "0 2px 8px rgba(0,0,0,0.42)",
                        }}
                      >
                        {address}
                      </div>
                    )}
                </div>

                {/* RIGHT */}
                <div
                  style={{
                    flex:
                      "0 1 430px",

                    minWidth: 0,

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
                  {branding?.phone
                    ?.enabled &&
                    phone && (
                      <BrandDetailItem
                        icon={
                          branding?.phone
                            ?.icon !==
                          false ? (
                            <Phone
                              size={21}
                            />
                          ) : null
                        }
                        value={phone}
                        color={
                          phoneColor
                        }
                        fontSize={
                          branding?.phone
                            ?.fontSize ||
                          21
                        }
                        fontWeight={
                          branding?.phone
                            ?.fontWeight ||
                          600
                        }
                      />
                    )}

                  {branding?.website
                    ?.enabled &&
                    website && (
                      <BrandDetailItem
                        icon={
                          branding?.website
                            ?.icon !==
                          false ? (
                            <Globe
                              size={19}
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
                          branding?.website
                            ?.fontSize ||
                          18
                        }
                        fontWeight={
                          branding?.website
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
   BRAND DETAIL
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
   LOGO CONTROLS
   ========================================================================== */

function LogoControls({
  branding,
  updateBranding,
}) {
  const width =
    clampNumber(
      branding?.logo?.width,
      180
    );

  const height =
    clampNumber(
      branding?.logo?.height,
      160
    );

  const presets = [
    {
      label: "Small",
      width: 120,
      height: 110,
    },
    {
      label: "Medium",
      width: 170,
      height: 150,
    },
    {
      label: "Large",
      width: 220,
      height: 195,
    },
    {
      label: "XL",
      width: 280,
      height: 250,
    },
  ];

  return (
    <div className="mt-5 border-t border-slate-100 pt-4">
      <ControlHeading
        icon={
          <ImageIcon size={13} />
        }
        title="Logo Controls"
      />

      <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-bold text-slate-500 sm:text-[10px]">
            Placement
          </span>

          <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[7px] font-bold text-blue-700">
            {branding?.logo
              ?.position ===
            "top-left"
              ? "Top Left"
              : "Top Right"}
          </span>
        </div>

        <div className="mt-2 grid grid-cols-2 gap-1.5">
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
                  branding
                    ?.logo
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

        <LogoRange
          label="Width"
          value={width}
          min={80}
          max={320}
          onChange={(value) =>
            updateBranding(
              "logo",
              "width",
              value
            )
          }
        />

        <LogoRange
          label="Height"
          value={height}
          min={80}
          max={320}
          onChange={(value) =>
            updateBranding(
              "logo",
              "height",
              value
            )
          }
        />

        <div className="mt-3">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[8px] font-bold text-slate-500 sm:text-[10px]">
              Quick Size
            </span>

            <button
              type="button"
              onClick={() => {
                updateBranding(
                  "logo",
                  "width",
                  180
                );

                updateBranding(
                  "logo",
                  "height",
                  160
                );
              }}
              className="text-[8px] font-bold text-blue-600"
            >
              Reset
            </button>
          </div>

          <div className="grid grid-cols-4 gap-1">
            {presets.map(
              (preset) => (
                <button
                  key={
                    preset.label
                  }
                  type="button"
                  onClick={() => {
                    updateBranding(
                      "logo",
                      "width",
                      preset.width
                    );

                    updateBranding(
                      "logo",
                      "height",
                      preset.height
                    );
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-1 py-1.5 text-[7px] font-bold text-slate-600 sm:text-[9px]"
                >
                  {preset.label}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function LogoRange({
  label,
  value,
  min,
  max,
  onChange,
}) {
  return (
    <div className="mt-3">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[8px] font-bold text-slate-500 sm:text-[10px]">
          {label}
        </span>

        <span className="text-[8px] font-bold text-slate-700 sm:text-[10px]">
          {Math.round(value)} px
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step="5"
        value={value}
        onChange={(e) =>
          onChange(
            Number(
              e.target.value
            )
          )
        }
        className="h-1.5 w-full accent-blue-600"
      />
    </div>
  );
}

/* ==========================================================================
   WASH CONTROLS
   ========================================================================== */

function ColorWashControls({
  branding,
  updateBranding,
}) {
  const opacity = Math.round(
    Number(
      branding?.colorWash
        ?.opacity ?? 0.45
    ) * 100
  );

  return (
    <div className="mt-5 border-t border-slate-100 pt-4">
      <div className="flex items-center justify-between">
        <ControlHeading
          icon={
            <Sparkles size={13} />
          }
          title="Bottom Color Wash"
        />

        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[7px] font-bold text-emerald-700">
          ON
        </span>
      </div>

      <p className="mt-1 text-[8px] leading-relaxed text-slate-400 sm:text-[10px]">
        The bottom wash is always enabled for professional readability.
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
            value / 100
          )
        }
      />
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
          value={safeColor}
          onChange={(e) =>
            onChange(
              e.target.value
            )
          }
          className="h-9 w-10 rounded-lg border border-slate-200 bg-white p-1"
        />

        <input
          value={value || ""}
          onChange={(e) =>
            onChange(
              e.target.value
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
        onChange={(e) =>
          onChange(
            Number(
              e.target.value
            )
          )
        }
        className="h-1.5 w-full accent-blue-600"
      />
    </label>
  );
}

/* ==========================================================================
   COMMON CONTROLS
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

      <h3 className="text-[10px] font-bold text-slate-900 sm:text-xs">
        {title}
      </h3>
    </div>
  );
}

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
        checked={Boolean(value)}
        disabled={disabled}
        onChange={(e) =>
          onChange?.(
            e.target.checked
          )
        }
        className="h-3.5 w-3.5 accent-blue-600"
      />
    </label>
  );
}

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