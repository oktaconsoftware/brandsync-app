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
  return (
    <section className="mx-auto max-w-[1600px] px-2.5 py-3 sm:px-5 sm:py-5 lg:px-8">
      <div className="mb-4">
        <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-blue-600 sm:text-[10px]">
          BrandPost Studio
        </p>

        <div className="mt-1 flex items-end justify-between gap-2">
          <div>
            <h1 className="text-base font-bold sm:text-2xl lg:text-3xl">
              Choose a Template
            </h1>

            <p className="mt-0.5 text-[9px] text-slate-500 sm:text-xs">
              Create a professional branded post.
            </p>
          </div>

          <span className="text-[8px] font-semibold text-slate-400 sm:text-xs">
            {totalTemplates} templates
          </span>
        </div>
      </div>

      <div className="mb-3 flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-50">
          {businessInfo.logo ? (
            <img
              src={
                businessInfo.logo
              }
              alt=""
              className="h-full w-full object-contain"
              crossOrigin="anonymous"
            />
          ) : (
            <Building2
              size={18}
              className="text-slate-300"
            />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[8px] font-bold uppercase tracking-wider text-slate-400">
            Your Business
          </p>

          <p className="truncate text-xs font-bold sm:text-sm">
            {businessInfo.name ||
              "Business"}
          </p>

          {businessInfo.address && (
            <p className="truncate text-[8px] text-slate-500 sm:text-[10px]">
              {
                businessInfo.address
              }
            </p>
          )}

          <div className="mt-1 flex flex-wrap gap-2 text-[8px] text-slate-500 sm:text-[10px]">
            {businessInfo.phone && (
              <span>
                {businessInfo.phone}
              </span>
            )}

            {businessInfo.website && (
              <span>
                {normalizeWebsite(
                  businessInfo.website
                )}
              </span>
            )}
          </div>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearch();
        }}
        className="mb-3 flex gap-2"
      >
        <div className="relative min-w-0 flex-1">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            placeholder="Search templates..."
            className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-xs outline-none focus:border-blue-500"
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-slate-900 px-4 text-xs font-bold text-white"
        >
          Search
        </button>

        <button
          type="button"
          onClick={onRefresh}
          className="hidden items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold sm:flex"
        >
          <RefreshCw size={12} />
          Refresh
        </button>
      </form>

      

      <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1">
        {CATEGORIES.map(
          (item) => (
            <button
              key={
                item.value
              }
              type="button"
              onClick={() =>
                onCategory(
                  item.value
                )
              }
              className={`shrink-0 rounded-full px-3 py-1.5 text-[9px] font-bold ${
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

      {loading ? (
        <div className="flex min-h-[320px] items-center justify-center rounded-2xl bg-white">
          <Loader2
            size={26}
            className="animate-spin text-blue-600"
          />
        </div>
      ) : templates.length === 0 ? (
        <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white">
          <ImageIcon
            size={32}
            className="text-slate-300"
          />

          <p className="mt-2 text-sm font-bold">
            No templates found
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
            {templates.map(
              (template) => (
                <TemplateCard
                  key={template.id}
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

          <div className="mt-5 flex items-center justify-center gap-2">
            <button
              type="button"
              disabled={
                page <= 1
              }
              onClick={
                onPrevious
              }
              className="rounded-lg border bg-white px-3 py-2 text-xs font-bold disabled:opacity-40"
            >
              <ChevronLeft
                size={12}
                className="mr-1 inline"
              />
              Previous
            </button>

            <span className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-bold text-white">
              {page} /{" "}
              {totalPages}
            </span>

            <button
              type="button"
              disabled={
                page >=
                totalPages
              }
              onClick={
                onNext
              }
              className="rounded-lg border bg-white px-3 py-2 text-xs font-bold disabled:opacity-40"
            >
              Next
              <ChevronRight
                size={12}
                className="ml-1 inline"
              />
            </button>
          </div>
        </>
      )}
    </section>
  );
}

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
      className="group min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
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
              size={22}
              className="text-slate-300"
            />
          </div>
        )}

        <span className="absolute bottom-2 left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1.5 text-[9px] font-bold shadow sm:group-hover:flex">
          <Eye size={11} />
          Use
        </span>
      </div>

      <div className="p-2.5">
        <h3 className="truncate text-[9px] font-bold sm:text-xs">
          {template?.name ||
            "Untitled"}
        </h3>

        <p className="mt-0.5 truncate text-[7px] text-slate-400 sm:text-[10px]">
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
  updateBranding,
  toggleBrandingField,
  posterRef,
  exporting,
  onDownload,
  onShare,
  onBack,
}) {
  const fields =
    Array.isArray(
      template?.layout?.fields
    )
      ? template.layout.fields
      : [];

  return (
    <section className="mx-auto max-w-[1600px] px-2.5 py-2.5 sm:px-5 sm:py-5 lg:px-8">
      <div className="mb-3 flex items-center justify-between gap-2 sm:mb-5">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border bg-white"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="min-w-0">
            <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-blue-600">
              Selected Template
            </p>

            <h2 className="truncate text-xs font-bold sm:text-lg">
              {template?.name ||
                "BrandPost"}
            </h2>
          </div>
        </div>

        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={onShare}
            disabled={exporting}
            className="inline-flex h-9 items-center gap-1 rounded-lg border bg-white px-3 text-[9px] font-bold disabled:opacity-50 sm:text-xs"
          >
            <Share2 size={12} />
            Share
          </button>

          <button
            type="button"
            onClick={onDownload}
            disabled={exporting}
            className="inline-flex h-9 items-center gap-1 rounded-lg bg-slate-900 px-3 text-[9px] font-bold text-white disabled:opacity-50 sm:text-xs"
          >
            {exporting ? (
              <Loader2
                size={12}
                className="animate-spin"
              />
            ) : (
              <Download size={12} />
            )}
            Download
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[300px_minmax(0,1fr)_300px] lg:gap-4">
        {/* LEFT CONTROL PANEL */}
        <aside className="order-2 rounded-2xl border border-slate-200 bg-white shadow-sm lg:order-1">
          <div className="p-3 sm:p-4">
            <ControlHeading
              icon={
                <Type size={14} />
              }
              title="Post Content"
            />

            {fields.length ===
            0 ? (
              <div className="mt-3 rounded-xl bg-amber-50 p-3 text-[10px] text-amber-700">
                No editable text configured for this template.
              </div>
            ) : (
              <div className="mt-3 space-y-2.5">
                {fields.map(
                  (field) => (
                    <div
                      key={
                        field.id
                      }
                    >
                      <label className="mb-1 block text-[10px] font-bold text-slate-600">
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
                        onChange={(e) =>
                          updateContent(
                            field.id,
                            e.target.value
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
                        className="w-full resize-none rounded-xl border border-slate-200 px-2.5 py-2 text-xs outline-none focus:border-blue-500"
                      />
                    </div>
                  )
                )}
              </div>
            )}

            <div className="mt-5 border-t border-slate-100 pt-4">
              <ControlHeading
                icon={
                  <Building2 size={14} />
                }
                title="Business Branding"
              />

              <div className="mt-3 space-y-1.5">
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
                    !!businessInfo.logo
                  }
                  disabled={
                    !businessInfo.logo
                  }
                  onChange={(v) =>
                    toggleBrandingField(
                      "logo",
                      v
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
                    branding
                      ?.businessName
                      ?.enabled &&
                    !!businessInfo.name
                  }
                  disabled={
                    !businessInfo.name
                  }
                  onChange={(v) =>
                    toggleBrandingField(
                      "businessName",
                      v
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
                    !!businessInfo.phone
                  }
                  disabled={
                    !businessInfo.phone
                  }
                  onChange={(v) =>
                    toggleBrandingField(
                      "phone",
                      v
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
                    !!businessInfo.website
                  }
                  disabled={
                    !businessInfo.website
                  }
                  onChange={(v) =>
                    toggleBrandingField(
                      "website",
                      v
                    )
                  }
                />
              </div>
            </div>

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

            <ColorWashControls
              branding={
                branding
              }
              updateBranding={
                updateBranding
              }
            />

            <div className="mt-5 rounded-xl bg-slate-50 p-3">
              <p className="text-[8px] font-bold uppercase tracking-wider text-slate-400">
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

                {businessInfo.address && (
                  <BusinessDataRow
                    icon={
                      <Building2
                        size={11}
                      />
                    }
                    value={
                      businessInfo.address
                    }
                  />
                )}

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
        <section className="order-1 flex min-h-[500px] items-center justify-center rounded-2xl border border-slate-200 bg-[#dfe3e8] p-2 lg:order-2 sm:p-5">
          <div className="w-full max-w-[620px]">
            <div className="mb-2 flex items-center justify-between">
              <div>
                <p className="text-[8px] font-bold uppercase tracking-wider text-slate-400">
                  Live Preview
                </p>

                <p className="text-[8px] font-semibold text-slate-600">
                  1080 × 1350 px
                </p>
              </div>

              <span className="rounded-full bg-white px-3 py-1 text-[8px] font-bold text-slate-500 shadow">
                Professional Post
              </span>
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

        {/* RIGHT INFO PANEL */}
        <aside className="order-3 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="p-3 sm:p-4">
            <ControlHeading
              icon={
                <LayoutTemplate
                  size={14}
                />
              }
              title="Template"
            />

            <h4 className="mt-3 text-sm font-bold">
              {template?.name ||
                "BrandPost"}
            </h4>

            <p className="mt-0.5 text-[10px] capitalize text-slate-500">
              {template?.templateType ||
                "BrandPost"}
            </p>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <p className="mb-2 text-[8px] font-bold uppercase tracking-wider text-slate-400">
                Business Profile
              </p>

              <div className="space-y-2">
                <BusinessDataRow
                  icon={
                    <Building2 size={11} />
                  }
                  value={
                    businessInfo.name
                  }
                />

                {businessInfo.address && (
                  <BusinessDataRow
                    icon={
                      <Building2 size={11} />
                    }
                    value={
                      businessInfo.address
                    }
                  />
                )}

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

            <div className="mt-4 border-t border-slate-100 pt-4">
              <p className="mb-2 text-[8px] font-bold uppercase tracking-wider text-slate-400">
                Post Branding
              </p>

              <div className="space-y-1.5">
                <BrandStatus
                  label="Logo"
                  enabled={
                    !!branding?.logo
                      ?.enabled &&
                    !!businessInfo.logo
                  }
                />

                <BrandStatus
                  label="Business Name"
                  enabled={
                    !!branding
                      ?.businessName
                      ?.enabled &&
                    !!businessInfo.name
                  }
                />

                <BrandStatus
                  label="Mobile"
                  enabled={
                    !!branding?.phone
                      ?.enabled &&
                    !!businessInfo.phone
                  }
                />

                <BrandStatus
                  label="Website"
                  enabled={
                    !!branding?.website
                      ?.enabled &&
                    !!businessInfo.website
                  }
                />

                <BrandStatus
                  label="Bottom Wash"
                  enabled={true}
                />
              </div>
            </div>

            <div className="mt-4 space-y-1.5">
              <button
                type="button"
                onClick={onDownload}
                disabled={exporting}
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 text-xs font-bold text-white disabled:opacity-50"
              >
                <Download size={12} />
                Download PNG
              </button>

              <button
                type="button"
                onClick={onShare}
                disabled={exporting}
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold disabled:opacity-50"
              >
                <Share2 size={12} />
                Share Anywhere
              </button>
            </div>
          </div>
        </aside>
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