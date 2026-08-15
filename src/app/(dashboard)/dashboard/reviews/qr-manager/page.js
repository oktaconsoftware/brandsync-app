
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  forwardRef,
} from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { toPng } from "html-to-image";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clipboard,
  Download,
  FileImage,
  Gift,
  Globe2,
  LayoutTemplate,
  Link as LinkIcon,
  Loader2,
  MapPin,
  Palette,
  Printer,
  QrCode,
  RefreshCw,
  ScanLine,
  Settings2,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Type,
  Wand2,
  Zap,
} from "lucide-react";

/* =========================================================
   DESIGN TOKENS
========================================================= */

const BRAND = "#3956BC";

const SIZES = {
  tent: {
    label: "Table Tent",
    short: "A6",
    w: 420,
    h: 594,
  },
  a5: {
    label: "Standee",
    short: "A5",
    w: 500,
    h: 707,
  },
  a4: {
    label: "Poster",
    short: "A4",
    w: 595,
    h: 842,
  },
};

const THEMES = {
  light: {
    label: "Clean White",
    bg: "#FFFFFF",
    text: "#0F172A",
    sub: "#64748B",
    line: "#E2E8F0",
    panel: "#F8FAFC",
    qrFrame: "#FFFFFF",
  },
  brand: {
    label: "Brand Tint",
    bg: "#F5F8FF",
    text: "#0F172A",
    sub: "#64748B",
    line: "#DCE6FF",
    panel: "#FFFFFF",
    qrFrame: "#FFFFFF",
  },
  midnight: {
    label: "Midnight",
    bg: "#0B1220",
    text: "#FFFFFF",
    sub: "#A8B4C7",
    line: "#2B3850",
    panel: "#111C2E",
    qrFrame: "#FFFFFF",
  },
};

const QR_COLORS = [
  "#0F172A",
  BRAND,
  "#4285F4",
  "#16834D",
];

const ACCENTS = [
  {
    hex: "#3956BC",
    label: "Brand Blue",
  },
  {
    hex: "#4285F4",
    label: "Google Blue",
  },
  {
    hex: "#0F172A",
    label: "Ink Black",
  },
  {
    hex: "#34A853",
    label: "Google Green",
  },
  {
    hex: "#EA4335",
    label: "Signal Red",
  },
];

const QR_STYLES = [
  {
    id: "soft",
    label: "Soft",
    description: "Rounded modules",
  },
  {
    id: "classic",
    label: "Classic",
    description: "Crisp square modules",
  },
  {
    id: "dot",
    label: "Dot",
    description: "Rounded dot modules",
  },
];

const GOOGLE_DOTS = [
  "#4285F4",
  "#EA4335",
  "#FBBC04",
  "#34A853",
];

const HEADLINES = [
  "Review us on Google",
  "Loved your visit?",
  "Rate us in 10 seconds",
  "Your feedback makes a difference",
];

const CATEGORY_COPY = {
  restaurant:
    "Tell us what you loved about your visit.",
  cafe:
    "Share your coffee and cafe experience.",
  salon:
    "Tell us about your experience with our team.",
  hotel:
    "Share your stay experience with us.",
  clinic:
    "Tell us about your experience with our care.",
  hospital:
    "Your feedback helps us improve our care.",
  shop:
    "Tell us how your shopping experience was.",
  retail:
    "Share your experience with our store.",
  gym:
    "Tell us about your fitness experience.",
  school:
    "Share your experience with our team.",
  default:
    "Your feedback helps our business grow.",
};

/* =========================================================
   SMALL HELPERS
========================================================= */

function cleanSourceTag(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9_-]/g, "")
    .slice(0, 50);
}

function safeBusinessCategory(business) {
  const raw =
    business?.category ||
    business?.businessCategory ||
    "";

  return String(raw)
    .trim()
    .toLowerCase();
}

function smartCopyForCategory(category) {
  const key = String(category || "").toLowerCase();

  const match = Object.keys(CATEGORY_COPY).find(
    (item) =>
      item !== "default" && key.includes(item)
  );

  return CATEGORY_COPY[match || "default"];
}

function shortName(value) {
  const text = String(value || "").trim();
  if (text.length <= 26) return text;
  return `${text.slice(0, 23)}...`;
}

/* =========================================================
   QR SVG/CANVAS GENERATOR
========================================================= */

function drawStyledQr(
  canvas,
  value,
  {
    color = "#0F172A",
    background = "#FFFFFF",
    style = "soft",
  } = {}
) {
  if (!canvas || !value) return;

  const qr = QRCode.create(value, {
    errorCorrectionLevel: "H",
  });

  const modules = qr.modules;
  const count = modules.size;

  const size = 1000;
  const quiet = 56;
  const usable = size - quiet * 2;
  const cell = usable / count;

  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, size, size);

  const finderPositions = [
    [0, 0],
    [count - 7, 0],
    [0, count - 7],
  ];

  const inFinder = (row, col) =>
    finderPositions.some(
      ([fx, fy]) =>
        col >= fx &&
        col < fx + 7 &&
        row >= fy &&
        row < fy + 7
    );

  ctx.fillStyle = color;

  for (let row = 0; row < count; row += 1) {
    for (let col = 0; col < count; col += 1) {
      if (!modules.get(row, col) || inFinder(row, col)) {
        continue;
      }

      const x = quiet + col * cell;
      const y = quiet + row * cell;

      const pad =
        style === "dot"
          ? cell * 0.22
          : style === "soft"
            ? cell * 0.08
            : 0;

      const w = cell - pad * 2;

      let radius = 0;

      if (style === "dot") {
        radius = w / 2;
      } else if (style === "soft") {
        radius = Math.min(4, w * 0.22);
      }

      ctx.beginPath();

      if (typeof ctx.roundRect === "function") {
        ctx.roundRect(
          x + pad,
          y + pad,
          w,
          w,
          radius
        );
      } else {
        ctx.rect(
          x + pad,
          y + pad,
          w,
          w
        );
      }

      ctx.fill();
    }
  }

  const drawFinder = (fx, fy) => {
    const x = quiet + fx * cell;
    const y = quiet + fy * cell;
    const outer = cell * 7;

    ctx.fillStyle = color;
    ctx.beginPath();

    if (typeof ctx.roundRect === "function") {
      ctx.roundRect(
        x,
        y,
        outer,
        outer,
        cell * 1.0
      );
    } else {
      ctx.rect(x, y, outer, outer);
    }

    ctx.fill();

    ctx.fillStyle = background;

    const middle = cell * 1.12;

    ctx.beginPath();

    if (typeof ctx.roundRect === "function") {
      ctx.roundRect(
        x + middle,
        y + middle,
        outer - middle * 2,
        outer - middle * 2,
        cell * 0.65
      );
    } else {
      ctx.rect(
        x + middle,
        y + middle,
        outer - middle * 2,
        outer - middle * 2
      );
    }

    ctx.fill();

    ctx.fillStyle = color;

    const center = cell * 2.28;

    ctx.beginPath();

    if (typeof ctx.roundRect === "function") {
      ctx.roundRect(
        x + center,
        y + center,
        outer - center * 2,
        outer - center * 2,
        cell * 0.48
      );
    } else {
      ctx.rect(
        x + center,
        y + center,
        outer - center * 2,
        outer - center * 2
      );
    }

    ctx.fill();
  };

  finderPositions.forEach(([x, y]) =>
    drawFinder(x, y)
  );
}

/* =========================================================
   QR PREVIEW
========================================================= */

function StyledQr({
  value,
  color,
  style,
  size,
  showBadge,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !value) return;

    drawStyledQr(
      canvasRef.current,
      value,
      {
        color,
        background: "#FFFFFF",
        style,
      }
    );
  }, [value, color, style]);

  return (
    <div
      className="relative flex items-center justify-center rounded-2xl bg-white p-2"
      style={{
        width: size,
        height: size,
      }}
    >
      <canvas
        ref={canvasRef}
        width={1000}
        height={1000}
        className="block h-full w-full"
      />

      {showBadge && value && (
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[18%] border-[5px] border-white bg-white shadow-md"
          style={{
            width: Math.max(36, Math.round(size * 0.16)),
            height: Math.max(36, Math.round(size * 0.16)),
          }}
        >
          <div className="grid h-full w-full place-items-center overflow-hidden rounded-[14%] bg-white">
            <img
              src="/Google_review.png"
              alt=""
              className="h-[78%] w-[78%] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   POSTER
========================================================= */

const StandeeCanvas = forwardRef(
  function StandeeCanvas(
    {
      size,
      theme,
      accent,
      headline,
      subline,
      businessName,
      tagline,
      gatewayUrl,
      qrColor,
      qrStyle,
      showSteps,
      showIncentive,
      incentiveText,
      showBadge,
    },
    ref
  ) {
    // Gracefully fallback to A5 if no size is provided
    const S = SIZES[size] || SIZES.a5;
    const T = THEMES[theme] || THEMES.light;
    const isSquare = size === "sticker";

    // Base scale reference (370px wide)
    const k = S.w / 370;
    const px = (value) => `${Math.round(value * k)}px`;

    const contentWidth = S.w - Math.round(48 * k);
    const qrSize = Math.round(Math.min(S.w * 0.45, S.h * 0.25));

    const isDark = theme === "midnight";
    const footerLogo = isDark ? "/blackbglog.png" : "/whitebglogo.png";

    return (
      <div
        ref={ref}
        style={{
          width: `${S.w}px`,
          height: `${S.h}px`,
          boxSizing: "border-box",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: `${px(28)} ${px(24)} ${px(20)}`,
          background: theme === "brand" 
            ? `linear-gradient(145deg, ${T.bg} 0%, #FFFFFF 72%)` 
            : T.bg,
          color: T.text,
          fontFamily: "Manrope, Inter, system-ui, sans-serif",
        }}
      >
        {/* Top Google bar */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: px(6),
            background:
              "linear-gradient(90deg,#4285F4 0%,#EA4335 33%,#FBBC04 66%,#34A853 100%)",
          }}
        />

        {/* Ambient accent blur */}
        <div
          style={{
            position: "absolute",
            width: px(200),
            height: px(200),
            right: px(-100),
            top: px(20),
            borderRadius: "999px",
            background: `${accent}15`,
            filter: "blur(40px)",
            pointerEvents: "none",
          }}
        />

        {/* Main Content Wrapper */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            flex: 1, // Allows content to stretch and fill the A4/A5 height
            maxWidth: `${contentWidth}px`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
          }}
        >
          {/* Google logo */}
          <img
            src="/Google_review.png"
            alt="Google Review"
            style={{
              display: "block",
              width: px(180),
              height: px(40),
              objectFit: "contain",
              marginTop: px(10),
            }}
          />

          {/* Business name */}
          <div
            style={{
              marginTop: px(12),
              width: "100%",
              textAlign: "center",
              fontSize: px(24),
              lineHeight: 1.2,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: T.text,
            }}
          >
            {businessName}
          </div>

          {/* Headline */}
          <div
            style={{
              marginTop: px(8),
              maxWidth: "92%",
              textAlign: "center",
              fontSize: px(16),
              lineHeight: 1.3,
              fontWeight: 600,
              color: T.sub,
            }}
          >
            {headline}
          </div>

          {/* Stars */}
          <div
            style={{
              display: "flex",
              gap: px(4),
              marginTop: px(8),
              marginBottom: px(4),
            }}
          >
            {[0, 1, 2, 3, 4].map((index) => (
              <StarGlyph key={index} size={px(20)} color="#FBBC04" />
            ))}
          </div>

          {/* Subline */}
          {subline && !isSquare && (
            <div
              style={{
                marginTop: px(6),
                maxWidth: "86%",
                textAlign: "center",
                fontSize: px(11),
                lineHeight: 1.4,
                fontWeight: 500,
                color: T.sub,
              }}
            >
              {subline}
            </div>
          )}

          {/* QR Code Section (Pushed down slightly to balance the page) */}
          <div
            style={{
              position: "relative",
              marginTop: px(18),
              padding: px(10),
              background: T.qrFrame || "#FFFFFF",
              borderRadius: px(16),
              border: `1px solid ${T.line}`,
              boxShadow: isDark
                ? "0 12px 28px rgba(0,0,0,0.22)"
                : "0 12px 30px rgba(15,23,42,0.08)",
            }}
          >
            <StyledQr
              value={gatewayUrl}
              color={qrColor}
              style={qrStyle}
              size={qrSize}
              showBadge={showBadge}
            />

            {/* Four accent corners */}
            {["left-top", "right-top", "left-bottom", "right-bottom"].map((corner) => {
              const position = corner.split("-");
              const isLeft = position[0] === "left";
              const isTop = position[1] === "top";

              return (
                <span
                  key={corner}
                  style={{
                    position: "absolute",
                    width: px(14),
                    height: px(14),
                    [isLeft ? "left" : "right"]: px(6),
                    [isTop ? "top" : "bottom"]: px(6),
                    [isTop ? "borderTop" : "borderBottom"]: `2.5px solid ${accent}`,
                    [isLeft ? "borderLeft" : "borderRight"]: `2.5px solid ${accent}`,
                    borderRadius: px(4),
                  }}
                />
              );
            })}
          </div>

          {/* CTA Tagline */}
          <div
            style={{
              marginTop: px(14),
              maxWidth: "86%",
              padding: `${px(8)} ${px(16)}`,
              borderRadius: "999px",
              background: accent,
              color: "#FFFFFF",
              fontSize: px(10),
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              textAlign: "center",
              boxShadow: `0 8px 20px ${accent}33`,
            }}
          >
            {tagline}
          </div>

          {/* Steps */}
          {showSteps && !isSquare && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                gap: px(8),
                marginTop: px(18),
              }}
            >
              {[{ n: "1", text: "Scan" }, { n: "2", text: "Rate" }, { n: "3", text: "Post" }].map(
                (step, index) => (
                  <div
                    key={step.n}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: px(8),
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: px(4) }}>
                      <div
                        style={{
                          width: px(20),
                          height: px(20),
                          borderRadius: "999px",
                          background: isDark ? T.panel : "#F1F5FF",
                          border: `1px solid ${T.line}`,
                          color: accent,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: px(10),
                          fontWeight: 700,
                        }}
                      >
                        {step.n}
                      </div>
                      <span style={{ color: T.sub, fontSize: px(7), fontWeight: 600 }}>
                        {step.text}
                      </span>
                    </div>

                    {index < 2 && (
                      <span
                        style={{
                          width: px(18),
                          height: "1.5px",
                          background: T.line,
                          marginBottom: px(14),
                        }}
                      />
                    )}
                  </div>
                )
              )}
            </div>
          )}

         
        </div>

        {/* Footer (Pinned strictly to bottom) */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            marginTop: "auto", // This guarantees it sits at the bottom of an A4/A5
            display: "flex",
            paddingBottom:"80%",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              height: "1px",
              width: "100%",
              
              marginBottom: px(15),
            }}
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: px(6),
            }}
          >
            <span
              style={{
                color: T.sub,
                fontSize: px(6),
                fontWeight: 600,
              }}
            >
              Powered by
            </span>

            <img
              src={footerLogo}
              alt="BrandSync"
              style={{
                display: "block",
                height: px(12),
                objectFit: "contain",
                opacity: 0.9,
              }}
            />
          </div>
        </div>
      </div>
    );
  }
);


function StarGlyph({ size, color }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      style={{ display: "block" }}
      aria-hidden="true"
    >
      <path d="M12 17.27l5.18 3.13-1.37-5.89L20.36 9.6l-6.02-.52L12 3.5 9.66 9.08 3.64 9.6l4.55 4.91-1.37 5.89L12 17.27z" />
    </svg>
  );
}

/* =========================================================
   UI HELPERS
========================================================= */

function SectionHeading({
  icon,
  title,
  description,
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-50 text-slate-600">
        {icon}
      </div>

      <div className="min-w-0">
        <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
          {title}
        </h2>

        {description && (
          <p className="mt-0.5 text-[9px] font-normal leading-relaxed text-slate-400">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

function StudioLabel({
  icon,
  children,
}) {
  return (
    <div className="mb-2 flex items-center gap-1.5 text-[10px] font-medium text-slate-500">
      {icon}
      <span>{children}</span>
    </div>
  );
}

function Toggle({
  on,
  onClick,
  label,
  description,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-4 rounded-xl px-2 py-3 text-left transition-all hover:bg-slate-50 active:scale-[0.99]"
    >
      <span className="min-w-0">
        <span className="block text-xs font-semibold text-slate-700">
          {label}
        </span>

        {description && (
          <span className="mt-0.5 block text-[9px] font-normal leading-relaxed text-slate-400">
            {description}
          </span>
        )}
      </span>

      <span
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          on
            ? "bg-emerald-500"
            : "bg-slate-200"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
            on
              ? "translate-x-6"
              : "translate-x-1"
          }`}
        />
      </span>
    </button>
  );
}

function QRStyleCard({
  active,
  onClick,
  title,
  description,
  color,
  variant,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl border p-3 text-left transition-all hover:-translate-y-0.5 active:scale-[0.98] ${
        active
          ? "border-[#3956BC] bg-blue-50/50 shadow-sm"
          : "border-slate-200 bg-white hover:border-slate-300"
      }`}
    >
      <div className="flex h-14 items-center justify-center rounded-xl bg-slate-50">
        <MiniQr
          color={color}
          variant={variant}
        />
      </div>

      <p
        className={`mt-2 text-[10px] font-semibold ${
          active
            ? "text-[#3956BC]"
            : "text-slate-700"
        }`}
      >
        {title}
      </p>

      <p className="mt-0.5 text-[8px] font-normal leading-relaxed text-slate-400">
        {description}
      </p>
    </button>
  );
}

function MiniQr({
  color,
  variant,
}) {
  const pattern = [
    1,1,1,0,1,0,1,1,1,
    1,0,1,0,1,1,1,0,1,
    1,1,1,0,1,0,1,1,1,
    0,1,0,1,1,1,0,1,0,
    1,1,1,0,0,0,1,1,1,
    0,1,0,1,1,1,0,1,0,
    1,1,1,0,1,0,1,1,1,
    1,0,1,1,0,1,1,0,1,
    1,1,1,0,1,0,1,1,1,
  ];

  return (
    <div className="grid h-12 w-12 grid-cols-9 gap-[1px] rounded-lg bg-white p-1">
      {pattern.map(
        (active, index) => (
          <span
            key={index}
            className="block"
            style={{
              backgroundColor: active
                ? color
                : "transparent",
              borderRadius:
                variant === "dot"
                  ? 999
                  : variant === "soft"
                    ? 2
                    : 0,
            }}
          />
        )
      )}
    </div>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function StandeeStudioPage() {
  const [data, setData] =
    useState(null);

  const [loadError, setLoadError] =
    useState("");

  const [selectedLocId, setSelectedLocId] =
    useState("");

  const [qrDataUrl, setQrDataUrl] =
    useState("");

  const [copied, setCopied] =
    useState(false);

  const [isBusy, setIsBusy] =
    useState(false);

  const [accent, setAccent] =
    useState(BRAND);

  const [qrDark, setQrDark] =
    useState("#0F172A");

  const [theme, setTheme] =
    useState("brand");

  const [size, setSize] =
    useState("a5");

  const [qrStyle, setQrStyle] =
    useState("soft");

  const [sourceTag, setSourceTag] =
    useState("");

  const [customName, setCustomName] =
    useState("Our Business");

  const [headline, setHeadline] =
    useState("Review us on Google");

  const [subline, setSubline] =
    useState(
      "Your feedback helps our business grow."
    );

  const [tagline, setTagline] =
    useState(
      "Scan to share your experience"
    );

  const [showSteps, setShowSteps] =
    useState(true);

  const [showBadge, setShowBadge] =
    useState(true);

  const [showIncentive, setShowIncentive] =
    useState(false);

  const [incentiveText, setIncentiveText] =
    useState(
      "Ask our team about today's offer."
    );

  const standeeRef =
    useRef(null);

  /* =====================================================
     LOAD BUSINESS
  ====================================================== */

  const loadDashboard =
    useCallback(async () => {
      setLoadError("");

      try {
        const response =
          await fetch(
            "/api/dashboard",
            {
              cache: "no-store",
            }
          );

        if (
          response.status === 401
        ) {
          window.location.href =
            "/";
          return;
        }

        const contentType =
          response.headers.get(
            "content-type"
          ) || "";

        if (
          !contentType.includes(
            "application/json"
          )
        ) {
          throw new Error(
            response.status === 404
              ? "Missing /api/dashboard route."
              : `Server returned ${response.status}.`
          );
        }

        const json =
          await response.json();

        if (json.error) {
          throw new Error(
            json.error
          );
        }

        setData(json);

        const business =
          json.business;

        if (business) {
          setCustomName(
            business.businessName ||
              "Our Business"
          );

          if (
            business.brandColor
          ) {
            setAccent(
              business.brandColor
            );
          }

          if (
            business.standTagline
          ) {
            setTagline(
              business.standTagline
            );
          }

          const category =
            safeBusinessCategory(
              business
            );

          setSubline(
            smartCopyForCategory(
              category
            )
          );
        }

        const locations =
          Array.isArray(
            json.locations
          )
            ? json.locations
            : [];

        const params =
          new URLSearchParams(
            window.location.search
          );

        const requested =
          params.get(
            "location"
          );

        const matched =
          locations.find(
            (location) =>
              String(
                location.id
              ) === requested
          );

        setSelectedLocId(
          matched?.id ||
            locations[0]?.id ||
            ""
        );
      } catch (error) {
        setLoadError(
          error?.message ||
            "Unable to load QR Studio."
        );
      }
    }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const locations =
    Array.isArray(
      data?.locations
    )
      ? data.locations
      : [];

  const activeLocation =
    locations.find(
      (location) =>
        String(
          location.id
        ) === String(
          selectedLocId
        )
    ) ||
    locations[0];

  const baseUrl =
    data?.baseUrl || "";

  /* =====================================================
     TRACKED GATEWAY
  ====================================================== */

const gatewayUrl = useMemo(() => {
  if (!activeLocation?.id) {
    return "";
  }

  const source = cleanSourceTag(sourceTag);

  const origin =
    baseUrl?.trim().replace(/\/+$/, "") ||
    (typeof window !== "undefined"
      ? window.location.origin
      : "");

  if (!origin) {
    return "";
  }

  const query = source
    ? `?src=${encodeURIComponent(source)}`
    : "";

  return `${origin}/review/${activeLocation.id}${query}`;
}, [
  activeLocation?.id,
  baseUrl,
  sourceTag,
]);

  /* =====================================================
     SMART SUGGESTION
  ====================================================== */

  const applySmartSuggestion =
    () => {
      const category =
        safeBusinessCategory(
          data?.business
        );

      const copy =
        smartCopyForCategory(
          category
        );

      setSubline(copy);

      if (
        category.includes(
          "restaurant"
        ) ||
        category.includes(
          "cafe"
        )
      ) {
        setHeadline(
          "Loved your visit?"
        );
      } else if (
        category.includes(
          "salon"
        ) ||
        category.includes(
          "spa"
        )
      ) {
        setHeadline(
          "How was your experience?"
        );
      } else {
        setHeadline(
          "Review us on Google"
        );
      }
    };

  /* =====================================================
     QR GENERATION
  ====================================================== */

  useEffect(() => {
    if (!gatewayUrl) {
      setQrDataUrl("");
      return;
    }

    let cancelled = false;

    QRCode.toDataURL(
      gatewayUrl,
      {
        width: 1000,
        margin: 2,
        errorCorrectionLevel: "H",
        color: {
          dark: qrDark,
          light: "#FFFFFF",
        },
      }
    )
      .then((url) => {
        if (!cancelled) {
          setQrDataUrl(url);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setQrDataUrl("");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    gatewayUrl,
    qrDark,
  ]);

  /* =====================================================
     EXPORT
  ====================================================== */

  const renderPng =
    useCallback(async () => {
      const node =
        standeeRef.current;

      if (!node) {
        return null;
      }

      const options = {
        pixelRatio: 3,
        cacheBust: true,
        backgroundColor:
          THEMES[theme]?.bg ||
          "#FFFFFF",
      };

      try {
        return await toPng(
          node,
          {
            ...options,
            skipFonts: false,
          }
        );
      } catch {
        return await toPng(
          node,
          {
            ...options,
            skipFonts: true,
          }
        );
      }
    }, [theme]);

  const downloadStandee =
    async () => {
      setIsBusy(true);

      try {
        const image =
          await renderPng();

        if (!image) {
          throw new Error(
            "Preview is not ready yet."
          );
        }

        const link =
          document.createElement(
            "a"
          );

        const safeName =
          customName
            .trim()
            .replace(
              /[^a-z0-9]+/gi,
              "_"
            )
            .replace(
              /^_+|_+$/g,
              ""
            );

        link.href = image;

        link.download =
          `${safeName || "business"}_google_review_${size}.png`;

        document.body.appendChild(
          link
        );

        link.click();

        link.remove();
      } catch (error) {
        window.alert(
          error?.message ||
            "Could not export the poster."
        );
      } finally {
        setIsBusy(false);
      }
    };

  const printStandee =
    async () => {
      setIsBusy(true);

      try {
        const image =
          await renderPng();

        if (!image) {
          throw new Error(
            "Preview is not ready yet."
          );
        }

        const printWindow =
          window.open(
            "",
            "_blank"
          );

        if (!printWindow) {
          throw new Error(
            "Please allow popups to print."
          );
        }

        printWindow.document.write(`
          <!doctype html>
          <html>
            <head>
              <title>
                ${customName} - Google Review
              </title>
              <style>
                @page { margin: 10mm; }
                html, body {
                  margin: 0;
                  width: 100%;
                  height: 100%;
                  background: #fff;
                }
                body {
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }
                img {
                  max-width: 100%;
                  max-height: 100%;
                  object-fit: contain;
                }
              </style>
            </head>
            <body>
              <img
                src="${image}"
                onload="window.focus();window.print();"
              />
            </body>
          </html>
        `);

        printWindow.document.close();
      } catch (error) {
        window.alert(
          error?.message ||
            "Could not print the poster."
        );
      } finally {
        setIsBusy(false);
      }
    };

  const copyGateway =
    async () => {
      if (!gatewayUrl) return;

      try {
        await navigator.clipboard.writeText(
          gatewayUrl
        );

        setCopied(true);

        window.setTimeout(
          () => setCopied(false),
          2500
        );
      } catch {
        window.alert(
          "Could not copy the review link."
        );
      }
    };

  /* =====================================================
     STATES
  ====================================================== */

  if (loadError) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm sm:rounded-[2rem] sm:p-8">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-rose-50 text-rose-500">
            <QrCode size={19} />
          </div>

          <h1 className="mt-5 text-xl font-semibold tracking-tight text-slate-900">
            QR Studio could not load
          </h1>

          <p className="mt-2 text-sm font-normal leading-relaxed text-slate-500">
            {loadError}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={loadDashboard}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-slate-800 active:scale-[0.98]"
            >
              <RefreshCw size={14} />
              Try again
            </button>

            <Link
              href="/dashboard/reviews"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-medium text-slate-700 transition-all hover:bg-slate-50 active:scale-[0.98]"
            >
              <ArrowLeft size={14} />
              Back to reviews
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="animate-pulse space-y-5">
          <div className="h-32 rounded-[1.5rem] border border-slate-200 bg-white sm:rounded-[2rem]" />

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="h-[620px] rounded-[1.5rem] border border-slate-200 bg-white sm:rounded-[2rem] lg:col-span-5" />
            <div className="h-[620px] rounded-[1.5rem] border border-slate-200 bg-slate-100 sm:rounded-[2rem] lg:col-span-7" />
          </div>
        </div>
      </main>
    );
  }

  if (!data.business) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-center shadow-sm sm:rounded-[2rem] sm:p-8">
          <MapPin
            size={42}
            className="mx-auto text-slate-300"
          />

          <h2 className="mt-5 text-xl font-semibold text-slate-900">
            Business setup required
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm font-normal leading-relaxed text-slate-500">
            Complete your business setup before creating a review QR campaign.
          </p>

          <Link
            href="/dashboard/settings"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#3956BC] px-5 py-3 text-xs font-medium text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#3049a5] active:scale-[0.98]"
          >
            Open settings
            <ChevronRight size={15} />
          </Link>
        </div>
      </main>
    );
  }

  if (locations.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-center shadow-sm sm:rounded-[2rem] sm:p-8">
          <MapPin
            size={42}
            className="mx-auto text-slate-300"
          />

          <h2 className="mt-5 text-xl font-semibold text-slate-900">
            Add a location first
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm font-normal leading-relaxed text-slate-500">
            Each QR campaign is connected to a specific location so scans can be tracked separately.
          </p>

          <Link
            href="/dashboard/settings"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#3956BC] px-5 py-3 text-xs font-medium text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#3049a5] active:scale-[0.98]"
          >
            Add location
            <ChevronRight size={15} />
          </Link>
        </div>
      </main>
    );
  }

  const swatches = [
    {
      hex: accent,
      label: "Business",
    },
    ...ACCENTS,
  ].filter(
    (item, index, list) =>
      list.findIndex(
        (entry) =>
          entry.hex.toLowerCase() ===
          item.hex.toLowerCase()
      ) === index
  ).slice(0, 6);

  const previewSize =
    size === "a4"
      ? "a4"
      : size;


  return (
    <main className="mx-auto w-full max-w-[1480px] px-4 py-5 sm:px-6 sm:py-7 lg:px-8">

      {/* ===================================================
          HERO
      ==================================================== */}

      <section className="relative overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-400/10 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-violet-400/10 blur-[100px]" />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <Link
              href="/dashboard/reviews"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-all hover:text-[#3956BC]"
            >
              <ArrowLeft size={14} />
              Reviews
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-1 text-[9px] font-medium text-white">
                <QrCode size={12} />
                Smart QR Studio
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-1 text-[9px] font-medium text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live
              </span>
            </div>

            <h1 className="mt-4 max-w-3xl text-2xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Create your Google review QR campaign
            </h1>

            <p className="mt-3 max-w-2xl text-xs font-normal leading-relaxed text-slate-500 sm:text-sm">
              Build a location-specific, trackable QR standee,
              preview it instantly, and export the full poster
              at print resolution.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex">
            <div className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
              <p className="text-[9px] font-medium text-slate-400">
                Location
              </p>
              <p className="mt-1 max-w-[150px] truncate text-xs font-semibold text-slate-800">
                {activeLocation?.name || "—"}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
              <p className="text-[9px] font-medium text-slate-400">
                Format
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-800">
                {SIZES[previewSize]?.label}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================
          MAIN
      ==================================================== */}
<section className="relative overflow-hidden  pt-10">
        {/* LEFT */}
        <div className="space-y-5 lg:col-span-5">

       {/* Campaign */}
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6">
            <SectionHeading
              icon={<Target size={18} />}
              title="Campaign setup"
              description="Choose the location and placement you want to track."
            />

            {/* 2-Column Layout Grid */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              
              {/* Column 1: Location */}
              <div>
                <StudioLabel icon={<MapPin size={13} />}>
                  Location
                </StudioLabel>
                <div className="relative mt-2">
                  <select
                    value={activeLocation?.id || ""}
                    onChange={(event) => setSelectedLocId(event.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 text-[12px] sm:text-sm font-medium text-slate-700 outline-none transition-all focus:border-[#3956BC] focus:bg-white focus:ring-2 focus:ring-[#3956BC]/10"
                  >
                    {locations.map((location) => (
                      <option key={location.id} value={location.id}>
                        {location.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>
              </div>

              {/* Column 2: Placement Tag */}
              <div>
                <StudioLabel icon={<LinkIcon size={13} />}>
                  Placement tag
                </StudioLabel>
                <div className="mt-2">
                  <input
                    value={sourceTag}
                    onChange={(event) => setSourceTag(event.target.value)}
                    placeholder="e.g. counter, table-1"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[12px] sm:text-sm font-medium text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-[#3956BC] focus:bg-white focus:ring-2 focus:ring-[#3956BC]/10"
                  />
                </div>
              </div>

            </div>

            {/* Tracked URL Preview Box */}
            <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Globe2 size={14} className="text-slate-400" />
                  <span className="text-[10px] font-base text-slate-500">
                    Tracked review URL
                  </span>
                </div>
                <p className="hidden sm:block text-[10px] font-medium text-slate-400">
                  Unique link for this placement
                </p>
              </div>

              <div className="mt-3 flex items-center gap-2.5 sm:gap-3">
                <div className="min-w-0 flex-1 truncate rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-xs font-medium text-slate-500 shadow-sm">
                  {gatewayUrl || "Select a location to generate URL"}
                </div>

                <button
                  type="button"
                  onClick={copyGateway}
                  disabled={!gatewayUrl}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-900 text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#3956BC] active:scale-95 disabled:opacity-40"
                  title="Copy review URL"
                >
                  {copied ? <Check size={16} className="text-emerald-400" /> : <Clipboard size={16} />}
                </button>
              </div>
            </div>
                        <div className="mt-5">
              <StudioLabel icon={<LayoutTemplate size={13} />}>
                Theme
              </StudioLabel>

              <div className="grid grid-cols-3 gap-2">
                {Object.entries(
                  THEMES
                ).map(
                  ([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() =>
                        setTheme(key)
                      }
                      className={`rounded-xl border px-2 py-3 text-center transition-all hover:-translate-y-0.5 active:scale-[0.98] ${
                        theme === key
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      <span className="block text-[10px] font-semibold">
                        {item.label}
                      </span>
                    </button>
                  )
                )}
              </div>
            </div>

            

            <div className="mt-5">
              <StudioLabel icon={<Palette size={13} />}>
                Accent
              </StudioLabel>

              <div className="flex flex-wrap gap-2">
                {swatches.map(
                  (item) => (
                    <button
                      key={item.hex}
                      type="button"
                      onClick={() =>
                        setAccent(
                          item.hex
                        )
                      }
                      title={item.label}
                      className={`h-8 w-8 rounded-full border-2 border-white transition-all hover:scale-105 ${
                        accent.toLowerCase() ===
                        item.hex.toLowerCase()
                          ? "ring-2 ring-slate-400 ring-offset-1"
                          : ""
                      }`}
                      style={{
                        backgroundColor:
                          item.hex,
                      }}
                    />
                  )
                )}
              </div>
            </div>
          </div>

       

          {/* Copy */}
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SectionHeading
                icon={<Sparkles size={18} />}
                title="Smart content"
                description="Keep the message concise and location-friendly."
              />

              <button
                type="button"
                onClick={applySmartSuggestion}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50 px-3 py-2 text-[9px] font-medium text-violet-700 transition-all hover:-translate-y-0.5 hover:bg-violet-100 active:scale-[0.98]"
              >
                <Wand2 size={12} />
                Smart suggestion
              </button>
            </div>

            <div className="mt-5">
              <StudioLabel icon={<Type size={13} />}>
                Headline
              </StudioLabel>

              <input
                value={headline}
                onChange={(event) =>
                  setHeadline(
                    event.target.value
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs font-medium text-slate-700 outline-none transition-all focus:border-[#3956BC] focus:bg-white focus:ring-2 focus:ring-[#3956BC]/10"
              />

              <div className="mt-2 flex flex-wrap gap-1.5">
                {HEADLINES.map(
                  (item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        setHeadline(
                          item
                        )
                      }
                      className={`rounded-lg border px-2.5 py-1.5 text-[9px] font-medium transition-all active:scale-[0.98] ${
                        headline === item
                          ? "border-blue-200 bg-blue-50 text-[#3956BC]"
                          : "border-slate-200 bg-white text-slate-500 hover:border-slate-300"
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="mt-4">
              <StudioLabel icon={<Type size={13} />}>
                Supporting text
              </StudioLabel>

              <textarea
                rows={2}
                value={subline}
                onChange={(event) =>
                  setSubline(
                    event.target.value
                  )
                }
                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs font-medium text-slate-700 outline-none transition-all focus:border-[#3956BC] focus:bg-white focus:ring-2 focus:ring-[#3956BC]/10"
              />
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <StudioLabel icon={<Type size={13} />}>
                  Business name
                </StudioLabel>

                <input
                  value={customName}
                  onChange={(event) =>
                    setCustomName(
                      event.target.value
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs font-medium text-slate-700 outline-none transition-all focus:border-[#3956BC] focus:bg-white"
                />
              </div>

              <div>
                <StudioLabel icon={<QrCode size={13} />}>
                  Scan CTA
                </StudioLabel>

                <input
                  value={tagline}
                  onChange={(event) =>
                    setTagline(
                      event.target.value
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs font-medium text-slate-700 outline-none transition-all focus:border-[#3956BC] focus:bg-white"
                />
              </div>
            </div>

            <div className="mt-5 divide-y divide-slate-100 border-t border-slate-100 pt-2">
              <Toggle
                on={showSteps}
                onClick={() =>
                  setShowSteps(
                    !showSteps
                  )
                }
                label="Show review steps"
                description="Scan → Rate → Share"
              />

              <Toggle
                on={showBadge}
                onClick={() =>
                  setShowBadge(
                    !showBadge
                  )
                }
                label="Show Google badge"
                description="Uses the Google review logo in the QR center."
              />

          
            </div>

  
          </div>

        </div>

       {/* RIGHT: PREVIEW PANE */}
        <div className="sticky top-6 min-w-0 lg:col-span-7 flex flex-col 
        ">
          
          {/* Canvas Area (Subtle background to make the Standee pop) */}
          <div className="relative z-10 flex-1 flex w-full items-center justify-center overflow-auto bg-slate-50/50 p-6 sm:p-10">
            <StandeeCanvas
              ref={standeeRef}
              size={size}
              theme={theme}
              accent={accent}
              headline={headline}
              subline={subline}
              businessName={customName}
              tagline={tagline}
              gatewayUrl={gatewayUrl}
              qrColor={qrDark}
              qrStyle={qrStyle}
              showSteps={showSteps}
              showIncentive={showIncentive}
              incentiveText={incentiveText}
              showBadge={showBadge}
            />
          </div>

          {/* Action Buttons Footer */}
          <div className="shrink-0 border-t border-slate-100 bg-white p-5 sm:p-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              
              <button
                type="button"
                onClick={downloadStandee}
                disabled={isBusy}
                className="col-span-2 sm:col-span-2 flex items-center justify-center gap-2 rounded-xl bg-[#3956BC] px-4 py-3 text-xs font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#3049a5] hover:shadow-lg active:scale-[0.98] disabled:opacity-60 group"
              >
                {isBusy ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Download size={16} className="transition-transform group-hover:-translate-y-0.5" />
                )}
                {isBusy ? "Preparing..." : "Download PNG"}
              </button>

         
             
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

