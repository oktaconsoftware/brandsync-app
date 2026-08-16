import { NextResponse } from "next/server";
import sharp from "sharp";
import QRCode from "qrcode";
import fs from "node:fs";
import path from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STANDEE = {
  width: 600,
  height: 840,
  exportWidth: 1500,
  exportHeight: 2100,
};

/* =========================================================
   THEMES
========================================================= */

const THEMES = {
  clean: {
    bg: "#FFFFFF",
    text: "#111827",
    sub: "#64748B",
    line: "#E2E8F0",
    accent: "#3956BC",
    googleBar: true,
  },

  brand: {
    bg: "#F3F7FF",
    text: "#0F172A",
    sub: "#5B6B83",
    line: "#D7E3FF",
    accent: "#3956BC",
    googleBar: true,
  },

  google: {
    bg: "#FFFFFF",
    text: "#202124",
    sub: "#5F6368",
    line: "#E8EAED",
    accent: "#4285F4",
    googleBar: true,
  },

  emerald: {
    bg: "#F3FBF6",
    text: "#103421",
    sub: "#587565",
    line: "#D6EADB",
    accent: "#16834D",
    googleBar: false,
  },

  royal: {
    bg: "#F7F5FF",
    text: "#211A45",
    sub: "#6F678A",
    line: "#E3DDF8",
    accent: "#6D4AFF",
    googleBar: false,
  },

  warm: {
    bg: "#FFF9F3",
    text: "#3B2517",
    sub: "#7D6655",
    line: "#F1DED0",
    accent: "#C66B2E",
    googleBar: false,
  },

  midnight: {
    bg: "#0B1220",
    text: "#FFFFFF",
    sub: "#A9B6C8",
    line: "#2A3951",
    accent: "#5D8BFF",
    googleBar: true,
  },
};

/* =========================================================
   HELPERS
========================================================= */

function escapeXml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function getPublicFile(fileName) {
  return path.join(
    process.cwd(),
    "public",
    fileName
  );
}

function fileToDataUri(fileName) {
  const filePath =
    getPublicFile(fileName);

  if (!fs.existsSync(filePath)) {
    throw new Error(
      `Public asset not found: ${fileName}`
    );
  }

  const buffer =
    fs.readFileSync(filePath);

  const ext =
    path.extname(fileName)
      .toLowerCase();

  let mime = "application/octet-stream";

  if (ext === ".png") {
    mime = "image/png";
  } else if (
    ext === ".jpg" ||
    ext === ".jpeg"
  ) {
    mime = "image/jpeg";
  } else if (ext === ".webp") {
    mime = "image/webp";
  }

  return `data:${mime};base64,${buffer.toString(
    "base64"
  )}`;
}

function xmlText(value) {
  return escapeXml(value);
}

/* =========================================================
   SERVER STANDEE SVG
   Mirrors StandeeCanvas
========================================================= */

function buildStandeeSvg({
  theme,
  accent,
  headline,
  subline,
  businessName,
  tagline,
  gatewayUrl,
  qrColor,
  showBadge,
  showSteps,
}) {
  const T =
    THEMES[theme] ||
    THEMES.brand;

  const dark =
    theme === "midnight";

  const footerLogo =
    fileToDataUri(
      dark
        ? "blackbglog.png"
        : "whitebglogo.png"
    );

  const googleLogo =
    fileToDataUri(
      "Google_review.png"
    );

  return QRCode.toDataURL(
    gatewayUrl,
    {
      errorCorrectionLevel: "H",

      /*
       * This is intentionally large
       * to match the 390px client QR.
       */
      width: 390,

      margin: 1,

      color: {
        dark:
          qrColor ||
          "#0F172A",

        light:
          "#FFFFFF",
      },
    }
  ).then((qrDataUri) => {
    const qrColorSafe =
      qrColor ||
      "#0F172A";

    /* ---------------------------------------------
       Exact client-style positions
    ---------------------------------------------- */

    const qrOuterX = 103;
    const qrOuterY = 310;

    const qrOuterSize = 394;

    const qrX = 105;
    const qrY = 312;

    const qrSize = 390;

    const googleBar =
      T.googleBar
        ? `
          <rect
            x="0"
            y="0"
            width="600"
            height="6"
            fill="url(#googleGradient)"
          />
        `
        : "";

    return `
<svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink"
  width="${STANDEE.width}"
  height="${STANDEE.height}"
  viewBox="0 0 ${STANDEE.width} ${STANDEE.height}"
>
  <defs>

    <!-- Exact client-style brand gradient -->
    <linearGradient
      id="brandBackground"
      x1="0"
      y1="0"
      x2="1"
      y2="1"
    >
      <stop
        offset="0%"
        stop-color="#F2F6FF"
      />
      <stop
        offset="74%"
        stop-color="#FFFFFF"
      />
    </linearGradient>

    <!-- Google top strip -->
    <linearGradient
      id="googleGradient"
      x1="0"
      y1="0"
      x2="1"
      y2="0"
    >
      <stop
        offset="0%"
        stop-color="#4285F4"
      />
      <stop
        offset="33%"
        stop-color="#EA4335"
      />
      <stop
        offset="66%"
        stop-color="#FBBC04"
      />
      <stop
        offset="100%"
        stop-color="#34A853"
      />
    </linearGradient>

    <!-- Accent glow -->
    <filter
      id="accentBlur"
      x="-100%"
      y="-100%"
      width="300%"
      height="300%"
    >
      <feGaussianBlur
        stdDeviation="42"
      />
    </filter>

    <!-- QR shadow -->
    <filter
      id="qrShadow"
      x="-30%"
      y="-30%"
      width="160%"
      height="160%"
    >
      <feDropShadow
        dx="0"
        dy="10"
        stdDeviation="12"
        flood-color="#0F172A"
        flood-opacity="${
          dark ? "0.30" : "0.08"
        }"
      />
    </filter>

    <!-- Soft text shadow -->
    <filter
      id="businessShadow"
      x="-20%"
      y="-30%"
      width="140%"
      height="160%"
    >
      <feDropShadow
        dx="0"
        dy="4"
        stdDeviation="6"
        flood-color="#000000"
        flood-opacity="0.08"
      />
    </filter>
  </defs>

  <!-- =================================================
       BACKGROUND
  ================================================== -->

  <rect
    x="0"
    y="0"
    width="600"
    height="840"
    fill="${
      theme === "brand"
        ? "url(#brandBackground)"
        : theme === "google"
          ? "#FFFFFF"
          : T.bg
    }"
  />

  ${googleBar}

  <!-- =================================================
       ACCENT GLOW
  ================================================== -->

  <circle
    cx="645"
    cy="120"
    r="85"
    fill="${accent || T.accent}"
    opacity="0.07"
    filter="url(#accentBlur)"
  />

  <!-- =================================================
       GOOGLE REVIEW LOGO
       Client:
       width: 190
       height: 120
  ================================================== -->

  <image
    href="${googleLogo}"
    x="205"
    y="6"
    width="190"
    height="120"
    preserveAspectRatio="xMidYMid meet"
  />

  <!-- =================================================
       BUSINESS NAME
       Client: 42px / 900
  ================================================== -->

  <text
    x="300"
    y="176"
    text-anchor="middle"
    dominant-baseline="middle"
    font-family="Manrope, Arial, Helvetica, sans-serif"
    font-size="42px"
    font-weight="900"
    letter-spacing="-1.68px"
    fill="${T.text}"
    filter="url(#businessShadow)"
  >
    ${xmlText(
      businessName ||
        "Your Business"
    )}
  </text>

  <!-- =================================================
       HEADLINE
       Client: 18px / 500
  ================================================== -->

  <text
    x="300"
    y="213"
    text-anchor="middle"
    dominant-baseline="middle"
    font-family="Manrope, Arial, Helvetica, sans-serif"
    font-size="18px"
    font-weight="500"
    letter-spacing="-0.18px"
    fill="${T.text}"
    opacity="0.9"
  >
    ${xmlText(
      headline ||
        "Review us on Google"
    )}
  </text>

  <!-- =================================================
       STARS
       Client: 26px
  ================================================== -->

  <text
    x="300"
    y="255"
    text-anchor="middle"
    dominant-baseline="middle"
    font-family="Arial, Helvetica, sans-serif"
    font-size="26px"
    letter-spacing="6px"
    fill="#FFB000"
  >
    ★★★★★
  </text>

  <!-- =================================================
       SUPPORTING TEXT
       Client: 15px / 400
  ================================================== -->

  ${
    subline
      ? `
        <text
          x="300"
          y="285"
          text-anchor="middle"
          dominant-baseline="middle"
          font-family="Manrope, Arial, Helvetica, sans-serif"
          font-size="15px"
          font-weight="400"
          fill="${T.sub}"
        >
          ${xmlText(subline)}
        </text>
      `
      : ""
  }

  <!-- =================================================
       QR CONTAINER
       Client:
       margin-top: 6px
       padding: 1px
       border radius 6px
  ================================================== -->

  <rect
    x="${qrOuterX}"
    y="${qrOuterY}"
    width="${qrOuterSize}"
    height="${qrOuterSize}"
    rx="6"
    fill="#FFFFFF"
    stroke="${T.line}"
    stroke-width="1"
    filter="url(#qrShadow)"
  />

  <!-- =================================================
       QR
  ================================================== -->

  <image
    href="${qrDataUri}"
    x="${qrX}"
    y="${qrY}"
    width="${qrSize}"
    height="${qrSize}"
    preserveAspectRatio="xMidYMid meet"
  />

  ${
    showBadge
      ? `
        <!-- Google badge -->
        <circle
          cx="300"
          cy="507"
          r="30"
          fill="#FFFFFF"
          stroke="${accent || T.accent}"
          stroke-width="5"
        />

        <image
          href="${googleLogo}"
          x="277"
          y="484"
          width="46"
          height="46"
          preserveAspectRatio="xMidYMid meet"
        />
      `
      : ""
  }

  <!-- =================================================
       CTA
       Client:
       margin-top 10
       170px min width
       15px
  ================================================== -->

  <rect
    x="205"
    y="716"
    width="190"
    height="42"
    rx="21"
    fill="${accent || T.accent}"
  />

  <text
    x="300"
    y="737"
    text-anchor="middle"
    dominant-baseline="middle"
    font-family="Manrope, Arial, Helvetica, sans-serif"
    font-size="15px"
    font-weight="600"
    fill="#FFFFFE"
  >
    ${xmlText(
      tagline ||
        "Scan to share your Review"
    )}
  </text>

  ${
    showSteps
      ? `
        <text
          x="300"
          y="780"
          text-anchor="middle"
          dominant-baseline="middle"
          font-family="Manrope, Arial, Helvetica, sans-serif"
          font-size="11px"
          font-weight="500"
          fill="${T.sub}"
        >
          1. Scan • 2. Rate • 3. Share
        </text>
      `
      : ""
  }

  <!-- =================================================
       FIXED BRANDSYNC FOOTER
       Client:
       left 10
       right 10
       bottom 12
  ================================================== -->

  <line
    x1="10"
    y1="802"
    x2="590"
    y2="802"
    stroke="${T.line}"
    stroke-width="1"
  />

  <text
    x="269"
    y="820"
    text-anchor="end"
    dominant-baseline="middle"
    font-family="Manrope, Arial, Helvetica, sans-serif"
    font-size="8px"
    font-weight="400"
    fill="${T.sub}"
  >
    Powered by
  </text>

  <image
    href="${footerLogo}"
    x="272"
    y="811"
    width="105"
    height="18"
    preserveAspectRatio="xMidYMid meet"
  />

</svg>
`;
  });
}

/* =========================================================
   POST
========================================================= */

export async function POST(request) {
  try {
    const body =
      await request.json();

    const {
      gatewayUrl,
      businessName,
      headline,
      subline,
      tagline,
      theme = "brand",
      accent = "#3956BC",
      qrColor = "#0F172A",
      showBadge = true,
      showSteps = true,
    } = body;

    if (!gatewayUrl) {
      return NextResponse.json(
        {
          error:
            "Review link is required.",
        },
        {
          status: 400,
        }
      );
    }

    const svg =
      await buildStandeeSvg({
        theme,
        accent,
        headline,
        subline,
        businessName,
        tagline,
        gatewayUrl,
        qrColor,
        showBadge,
        showSteps,
      });

    const png =
      await sharp(
        Buffer.from(svg)
      )
        .resize(
          STANDEE.exportWidth,
          STANDEE.exportHeight,
          {
            fit: "fill",
          }
        )
        .png({
          compressionLevel: 9,
          adaptiveFiltering: true,
        })
        .toBuffer();

    const safeName =
      String(
        businessName ||
          "business"
      )
        .trim()
        .replace(
          /[^a-z0-9]+/gi,
          "_"
        )
        .replace(
          /^_+|_+$/g,
          "");

    return new NextResponse(
      png,
      {
        status: 200,

        headers: {
          "Content-Type":
            "image/png",

          "Content-Disposition":
            `attachment; filename="${safeName || "business"}_google_review_standee.png"`,

          "Cache-Control":
            "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error) {
    console.error(
      "[API /reviews/standee]",
      error
    );

    return NextResponse.json(
      {
        error:
          error?.message ||
          "Failed to generate standee.",
      },
      {
        status: 500,
      }
    );
  }
}