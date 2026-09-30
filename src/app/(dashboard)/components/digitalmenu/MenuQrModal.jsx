"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Image as ImageIcon,
  Layers3,
  Link2,
  Loader2,
  Palette,
  Play,
  Plus,
  Printer,
  QrCode,
  ScanLine,
  Share2,
  Sparkles,
  Store,
  Table2,
  Trash2,
  Wand2,
  X,
} from "lucide-react";

/* ============================================================
   HELPERS
============================================================ */

function getMenuUrl(slug) {
  if (!slug) {
    return "";
  }

  if (
    typeof window ===
    "undefined"
  ) {
    return `/menu/${encodeURIComponent(
      slug,
    )}`;
  }

  return `${window.location.origin}/menu/${encodeURIComponent(
    slug,
  )}`;
}

function getTableMenuUrl(
  slug,
  tableNumber,
) {
  const baseUrl =
    getMenuUrl(slug);

  if (
    !baseUrl ||
    !tableNumber
  ) {
    return "";
  }

  return `${baseUrl}?table=${encodeURIComponent(
    String(tableNumber).trim(),
  )}`;
}

function getTableStorageKey(
  slug,
) {
  return `digital-menu-tables:${String(
    slug || "unknown",
  )}`;
}

function normalizeTableNumber(
  value,
) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ");
}

function sanitizeFileName(
  value,
) {
  return (
    String(
      value ||
        "Digital-Menu",
    )
      .trim()
      .replace(/\s+/g, "-")
      .replace(
        /[^a-zA-Z0-9-_]/g,
        "",
      )
      .replace(/-+/g, "-")
      .replace(
        /^-|-$/g,
        "",
      ) ||
    "Digital-Menu"
  );
}

function triggerDownload(
  blob,
  fileName,
) {
  if (!blob) {
    return;
  }

  const url =
    URL.createObjectURL(
      blob,
    );

  const anchor =
    document.createElement(
      "a",
    );

  anchor.href = url;
  anchor.download = fileName;

  document.body.appendChild(
    anchor,
  );

  anchor.click();

  anchor.remove();

  setTimeout(() => {
    URL.revokeObjectURL(
      url,
    );
  }, 1000);
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll(
      "&",
      "&amp;",
    )
    .replaceAll(
      "<",
      "&lt;",
    )
    .replaceAll(
      ">",
      "&gt;",
    )
    .replaceAll(
      '"',
      "&quot;",
    )
    .replaceAll(
      "'",
      "&#039;",
    );
}

/* ============================================================
   MAIN COMPONENT
============================================================ */

export default function MenuQrModal({
  isOpen,
  onClose,
  businessName = "",
  logoUrl = "",
  slug = "",
}) {
  /* ==========================================================
     REFS
  ========================================================== */

  const standeeRef =
    useRef(null);

  /* ==========================================================
     UI STATE
  ========================================================== */

  const [activeTab, setActiveTab] =
    useState("setup");

  const [standeeMode, setStandeeMode] =
    useState("table");

  /* ==========================================================
     TABLE STATE
  ========================================================== */

  const [tables, setTables] =
    useState([]);

  const [tableInput, setTableInput] =
    useState("");

  const [selectedTable, setSelectedTable] =
    useState(null);

  const [tableError, setTableError] =
    useState("");

  /* ==========================================================
     QR STATE
  ========================================================== */

  const [qrSize, setQrSize] =
    useState(720);

  const [qrDataUrl, setQrDataUrl] =
    useState("");

  const [loadingQr, setLoadingQr] =
    useState(false);

  /* ==========================================================
     STANDEE ACTION STATE
  ========================================================== */

  const [
    downloadingStandee,
    setDownloadingStandee,
  ] = useState(false);

  const [sharing, setSharing] =
    useState(false);

  const [copied, setCopied] =
    useState(false);

  /* ==========================================================
     CUSTOMIZATION
  ========================================================== */

  const [customize, setCustomize] =
    useState(false);

  const [standeeTitle, setStandeeTitle] =
    useState("Scan to Order");

  const [
    standeeSubtitle,
    setStandeeSubtitle,
  ] = useState(
    "Scan with your phone camera to view the menu and place your order",
  );

  const [standeeCta, setStandeeCta] =
    useState("SCAN & ORDER");

  const [standeeBg, setStandeeBg] =
    useState("#0f172a");

  const [
    standeeAccent,
    setStandeeAccent,
  ] = useState("#2563eb");

  /* ==========================================================
     URLS
  ========================================================== */

const generalMenuUrl = useMemo(() => {
  return getMenuUrl(slug);
}, [slug]);

const standeeUrl = useMemo(() => {
  if (standeeMode === "table") {
    if (!selectedTable) {
      return "";
    }

    return getTableMenuUrl(
      slug,
      selectedTable.number
    );
  }

  return generalMenuUrl;
}, [
  standeeMode,
  selectedTable,
  slug,
  generalMenuUrl,
]);

  const baseName =
    useMemo(
      () =>
        sanitizeFileName(
          businessName,
        ),
      [businessName],
    );

  /* ==========================================================
     LOAD TABLES
  ========================================================== */

  useEffect(() => {
    if (
      !isOpen ||
      !slug
    ) {
      return;
    }

    try {
      const raw =
        window.localStorage.getItem(
          getTableStorageKey(
            slug,
          ),
        );

      if (!raw) {
        setTables([]);
        setSelectedTable(
          null,
        );
        return;
      }

      const parsed =
        JSON.parse(raw);

      if (
        !Array.isArray(
          parsed,
        )
      ) {
        setTables([]);
        setSelectedTable(
          null,
        );
        return;
      }

      const normalized =
        parsed
          .map(
            (
              table,
              index,
            ) => ({
              id:
                table?.id ||
                `table-${index}-${Date.now()}`,

              number:
                normalizeTableNumber(
                  table?.number,
                ),

              createdAt:
                table?.createdAt ||
                new Date().toISOString(),
            }),
          )
          .filter(
            (table) =>
              table.number,
          )
          .sort(
            (a, b) =>
              a.number.localeCompare(
                b.number,
                undefined,
                {
                  numeric: true,
                  sensitivity:
                    "base",
                },
              ),
          );

      setTables(
        normalized,
      );

      setSelectedTable(
        (current) => {
          if (!current) {
            return null;
          }

          return (
            normalized.find(
              (table) =>
                table.number ===
                current.number,
            ) || null
          );
        },
      );
    } catch (error) {
      console.error(
        "TABLE_LOAD_ERROR:",
        error,
      );

      setTables([]);
      setSelectedTable(
        null,
      );
    }
  }, [
    isOpen,
    slug,
  ]);

  /* ==========================================================
     LOCK PAGE SCROLL
  ========================================================== */

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const originalOverflow =
      document.body.style
        .overflow;

    document.body.style.overflow =
      "hidden";

    const handleEscape =
      (event) => {
        if (
          event.key ===
          "Escape"
        ) {
          onClose();
        }
      };

    document.addEventListener(
      "keydown",
      handleEscape,
    );

    return () => {
      document.body.style.overflow =
        originalOverflow;

      document.removeEventListener(
        "keydown",
        handleEscape,
      );
    };
  }, [
    isOpen,
    onClose,
  ]);

  /* ==========================================================
     SAVE TABLES
  ========================================================== */

  const saveTables =
    (nextTables) => {
      setTables(
        nextTables,
      );

      if (
        typeof window ===
          "undefined" ||
        !slug
      ) {
        return;
      }

      try {
        window.localStorage.setItem(
          getTableStorageKey(
            slug,
          ),
          JSON.stringify(
            nextTables,
          ),
        );
      } catch (error) {
        console.error(
          "TABLE_SAVE_ERROR:",
          error,
        );
      }
    };

  /* ==========================================================
     ADD TABLE
  ========================================================== */

  const handleAddTable =
    () => {
      const number =
        normalizeTableNumber(
          tableInput,
        );

      if (!number) {
        setTableError(
          "Enter a table number to continue.",
        );
        return;
      }

      const alreadyExists =
        tables.some(
          (table) =>
            table.number.toLowerCase() ===
            number.toLowerCase(),
        );

      if (alreadyExists) {
        setTableError(
          `Table ${number} already exists.`,
        );
        return;
      }

      const newTable = {
        id: `table-${number}-${Date.now()}`,
        number,
        createdAt:
          new Date().toISOString(),
      };

      const nextTables =
        [
          ...tables,
          newTable,
        ].sort(
          (a, b) =>
            a.number.localeCompare(
              b.number,
              undefined,
              {
                numeric: true,
                sensitivity:
                  "base",
              },
            ),
        );

      saveTables(
        nextTables,
      );

      setSelectedTable(
        newTable,
      );

      setStandeeMode(
        "table",
      );

      setTableInput("");
      setTableError("");

      setActiveTab(
        "standee",
      );
    };

  /* ==========================================================
     SELECT TABLE
  ========================================================== */

  const handleSelectTable =
    (table) => {
      setSelectedTable(
        table,
      );

      setStandeeMode(
        "table",
      );

      setTableError("");
    };

  /* ==========================================================
     DELETE TABLE
  ========================================================== */

  const handleDeleteTable =
    (table) => {
      if (!table) {
        return;
      }

      const confirmed =
        window.confirm(
          `Remove Table ${table.number}?`,
        );

      if (!confirmed) {
        return;
      }

      const nextTables =
        tables.filter(
          (item) =>
            item.id !==
            table.id,
        );

      saveTables(
        nextTables,
      );

      if (
        selectedTable?.id ===
        table.id
      ) {
        setSelectedTable(
          null,
        );

        setStandeeMode(
          "table",
        );
      }
    };

  /* ==========================================================
     CREATE TABLE STANDEE
  ========================================================== */

  const handleCreateTableStandee =
    (table) => {
      if (!table) {
        return;
      }

      setSelectedTable(
        table,
      );

      setStandeeMode(
        "table",
      );

      setCustomize(
        false,
      );

      setActiveTab(
        "standee",
      );
    };

  /* ==========================================================
     CREATE COUNTER STANDEE
  ========================================================== */

  const handleCreateCounterStandee =
    () => {
      if (!generalMenuUrl) {
        window.alert(
          "Your public menu link is not ready yet.",
        );
        return;
      }

      setSelectedTable(
        null,
      );

      setStandeeMode(
        "counter",
      );

      setCustomize(
        false,
      );

      setActiveTab(
        "standee",
      );
    };

  /* ==========================================================
     IMAGE LOADER
  ========================================================== */

  const loadImage =
    (src) =>
      new Promise(
        (
          resolve,
          reject,
        ) => {
          const image =
            new Image();

          image.crossOrigin =
            "anonymous";

          image.onload = () =>
            resolve(image);

          image.onerror =
            reject;

          image.src = src;
        },
      );

  /* ==========================================================
     GENERATE INTERNAL QR
  ========================================================== */

  const generateInternalQr =
    async () => {
      if (!standeeUrl) {
        setQrDataUrl("");
        return;
      }

      try {
        setLoadingQr(true);

        const QRCode =
          await import(
            "qrcode"
          );

        const dataUrl =
          await QRCode.toDataURL(
            standeeUrl,
            {
              width: qrSize,
              margin: 2,
              errorCorrectionLevel:
                "H",
              color: {
                dark: "#111827",
                light: "#ffffff",
              },
            },
          );

        setQrDataUrl(
          dataUrl,
        );
      } catch (error) {
        console.error(
          "QR_GENERATION_ERROR:",
          error,
        );

        setQrDataUrl("");
      } finally {
        setLoadingQr(
          false,
        );
      }
    };

  /* ==========================================================
     AUTO GENERATE QR
  ========================================================== */

  useEffect(() => {
    if (
      !isOpen ||
      !standeeUrl
    ) {
      setQrDataUrl("");
      return;
    }

    generateInternalQr();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isOpen,
    standeeUrl,
    qrSize,
  ]);

  /* ==========================================================
     COPY LINK
  ========================================================== */

  const handleCopyLink =
    async () => {
      if (!standeeUrl) {
        return;
      }

      try {
        if (
          navigator.clipboard &&
          window.isSecureContext
        ) {
          await navigator.clipboard.writeText(
            standeeUrl,
          );
        } else {
          const textarea =
            document.createElement(
              "textarea",
            );

          textarea.value =
            standeeUrl;

          textarea.style.position =
            "fixed";

          textarea.style.left =
            "-999999px";

          document.body.appendChild(
            textarea,
          );

          textarea.focus();
          textarea.select();

          document.execCommand(
            "copy",
          );

          textarea.remove();
        }

        setCopied(
          true,
        );

        setTimeout(() => {
          setCopied(
            false,
          );
        }, 2200);
      } catch (error) {
        console.error(
          "COPY_LINK_ERROR:",
          error,
        );

        window.alert(
          "Unable to copy the menu link.",
        );
      }
    };

  /* ==========================================================
     SHARE LINK
  ========================================================== */

  const handleShare =
    async () => {
      if (!standeeUrl) {
        return;
      }

      try {
        setSharing(
          true,
        );

        if (
          typeof navigator !==
            "undefined" &&
          typeof navigator.share ===
            "function"
        ) {
          await navigator.share({
            title:
              businessName ||
              "Digital Menu",

            text:
              standeeMode ===
              "table"
                ? `Order from ${
                    businessName ||
                    "our menu"
                  } at Table ${
                    selectedTable?.number ||
                    ""
                  }`
                : `Order from ${
                    businessName ||
                    "our menu"
                  }`,

            url: standeeUrl,
          });
        } else {
          await handleCopyLink();
        }
      } catch (error) {
        if (
          error?.name !==
          "AbortError"
        ) {
          console.error(
            "SHARE_LINK_ERROR:",
            error,
          );
        }
      } finally {
        setSharing(
          false,
        );
      }
    };

  /* ==========================================================
     OPEN LINK
  ========================================================== */

  const handleOpenLink =
    () => {
      if (!standeeUrl) {
        return;
      }

      window.open(
        standeeUrl,
        "_blank",
        "noopener,noreferrer",
      );
    };

  /* ==========================================================
     BUILD STANDEE
  ========================================================== */

  const buildStandee =
    async () => {
      if (!standeeUrl) {
        throw new Error(
          "Menu link is not available.",
        );
      }

      if (!qrDataUrl) {
        throw new Error(
          "Standee QR code is not ready.",
        );
      }

      if (
        standeeMode ===
          "table" &&
        !selectedTable
      ) {
        throw new Error(
          "Please select a table first.",
        );
      }

      const width = 1000;
      const height = 1500;

      const canvas =
        document.createElement(
          "canvas",
        );

      canvas.width =
        width;

      canvas.height =
        height;

      const context =
        canvas.getContext(
          "2d",
        );

      if (!context) {
        throw new Error(
          "Canvas is not supported.",
        );
      }

      /* ======================================================
         BACKGROUND
      ====================================================== */

      context.fillStyle =
        standeeBg;

      context.fillRect(
        0,
        0,
        width,
        height,
      );

      /* ======================================================
         TOP ACCENT
      ====================================================== */

      context.fillStyle =
        standeeAccent;

      context.fillRect(
        0,
        0,
        width,
        18,
      );

      /* ======================================================
         LOGO
      ====================================================== */

      if (logoUrl) {
        try {
          const logo =
            await loadImage(
              logoUrl,
            );

          const maxWidth =
            190;

          const maxHeight =
            145;

          const scale =
            Math.min(
              maxWidth /
                logo.width,

              maxHeight /
                logo.height,

              1,
            );

          const logoWidth =
            logo.width *
            scale;

          const logoHeight =
            logo.height *
            scale;

          const logoX =
            (width -
              logoWidth) /
            2;

          const logoY =
            75;

          context.fillStyle =
            "#ffffff";

          drawRoundedRect(
            context,
            logoX - 25,
            logoY - 25,
            logoWidth + 50,
            logoHeight + 50,
            22,
          );

          context.fill();

          context.drawImage(
            logo,
            logoX,
            logoY,
            logoWidth,
            logoHeight,
          );
        } catch (
          error
        ) {
          console.warn(
            "LOGO_LOAD_ERROR:",
            error,
          );
        }
      }

      /* ======================================================
         BUSINESS NAME
      ====================================================== */

      context.textAlign =
        "center";

      context.textBaseline =
        "alphabetic";

      context.fillStyle =
        "#ffffff";

      context.font =
        "700 55px Arial, sans-serif";

      const businessLines =
        wrapCanvasText(
          context,
          businessName ||
            "Your Business",
          800,
        );

      drawCenteredLines(
        context,
        businessLines,
        335,
        66,
      );

      /* ======================================================
         MODE LABEL
      ====================================================== */

      context.fillStyle =
        standeeAccent;

      context.font =
        "700 24px Arial, sans-serif";

      context.textBaseline =
        "middle";

      if (
        standeeMode ===
        "table"
      ) {
        context.fillText(
          `TABLE ${selectedTable.number}`,
          width / 2,
          410,
        );
      } else {
        context.fillText(
          "ORDER ONLINE",
          width / 2,
          410,
        );
      }

      /* ======================================================
         MAIN TITLE
      ====================================================== */

      context.fillStyle =
        "#ffffff";

      context.font =
        "700 43px Arial, sans-serif";

      const title =
        standeeMode ===
        "table"
          ? `${standeeTitle || "Scan to Order"} at Table ${selectedTable.number}`
          : standeeTitle ||
            "Scan to Order";

      const titleLines =
        wrapCanvasText(
          context,
          title,
          820,
        );

      drawCenteredLines(
        context,
        titleLines,
        485,
        55,
      );

      /* ======================================================
         SUBTITLE
      ====================================================== */

      context.fillStyle =
        "rgba(255,255,255,.75)";

      context.font =
        "400 24px Arial, sans-serif";

      const subtitleLines =
        wrapCanvasText(
          context,
          standeeSubtitle,
          780,
        );

      drawCenteredLines(
        context,
        subtitleLines,
        600,
        35,
      );

      /* ======================================================
         QR LABEL
      ====================================================== */

      context.fillStyle =
        "rgba(255,255,255,.85)";

      context.font =
        "700 21px Arial, sans-serif";

      context.textBaseline =
        "alphabetic";

      context.fillText(
        standeeMode ===
          "table"
          ? `SCAN TABLE ${selectedTable.number}`
          : "SCAN TO VIEW MENU",
        width / 2,
        650,
      );

      /* ======================================================
         QR CARD
      ====================================================== */

      const codeCardSize =
        560;

      const codeCardX =
        (width -
          codeCardSize) /
        2;

      const codeCardY =
        680;

      context.fillStyle =
        "#ffffff";

      drawRoundedRect(
        context,
        codeCardX,
        codeCardY,
        codeCardSize,
        codeCardSize,
        34,
      );

      context.fill();

      /* ======================================================
         QR IMAGE
      ====================================================== */

      const qrImage =
        await loadImage(
          qrDataUrl,
        );

      const qrPadding =
        42;

      context.drawImage(
        qrImage,
        codeCardX +
          qrPadding,
        codeCardY +
          qrPadding,
        codeCardSize -
          qrPadding * 2,
        codeCardSize -
          qrPadding * 2,
      );

      /* ======================================================
         CTA
      ====================================================== */

      const ctaWidth =
        430;

      const ctaHeight =
        76;

      const ctaX =
        (width -
          ctaWidth) /
        2;

      const ctaY =
        1305;

      context.fillStyle =
        standeeAccent;

      drawRoundedRect(
        context,
        ctaX,
        ctaY,
        ctaWidth,
        ctaHeight,
        20,
      );

      context.fill();

      context.fillStyle =
        "#ffffff";

      context.font =
        "700 30px Arial, sans-serif";

      context.textBaseline =
        "middle";

      context.fillText(
        String(
          standeeCta ||
            "SCAN & ORDER",
        ).toUpperCase(),
        width / 2,
        ctaY +
          ctaHeight / 2,
      );

      /* ======================================================
         FOOTER
      ====================================================== */

      context.fillStyle =
        "rgba(255,255,255,.82)";

      context.font =
        "700 21px Arial, sans-serif";

      context.textBaseline =
        "alphabetic";

      if (
        standeeMode ===
        "table"
      ) {
        context.fillText(
          `TABLE ${String(
            selectedTable.number,
          ).toUpperCase()}`,
          width / 2,
          1428,
        );
      } else {
        context.fillText(
          "SCAN • VIEW MENU • ORDER",
          width / 2,
          1428,
        );
      }

      return canvas;
    };

  /* ==========================================================
     DOWNLOAD STANDEE
  ========================================================== */

  const handleDownloadStandee =
    async () => {
      try {
        setDownloadingStandee(
          true,
        );

        const canvas =
          await buildStandee();

        const blob =
          await new Promise(
            (resolve) => {
              canvas.toBlob(
                resolve,
                "image/png",
              );
            },
          );

        if (!blob) {
          throw new Error(
            "Unable to create standee.",
          );
        }

        const suffix =
          standeeMode ===
          "table"
            ? `Table-${selectedTable.number}`
            : "Counter";

        triggerDownload(
          blob,
          `${baseName}-${suffix}-Standee.png`,
        );
      } catch (error) {
        console.error(
          "DOWNLOAD_STANDEE_ERROR:",
          error,
        );

        window.alert(
          error?.message ||
            "Unable to download standee.",
        );
      } finally {
        setDownloadingStandee(
          false,
        );
      }
    };

  /* ==========================================================
     PRINT STANDEE
  ========================================================== */

  const handlePrintStandee =
    async () => {
      try {
        const canvas =
          await buildStandee();

        const dataUrl =
          canvas.toDataURL(
            "image/png",
          );

        const popup =
          window.open(
            "",
            "_blank",
            "width=900,height=1200",
          );

        if (!popup) {
          throw new Error(
            "Please allow popups to print.",
          );
        }

        const title =
          standeeMode ===
          "table"
            ? `${businessName || "Business"} - Table ${selectedTable.number} Standee`
            : `${businessName || "Business"} - Counter Standee`;

        popup.document.write(`
          <!doctype html>
          <html>
            <head>
              <meta charset="utf-8" />
              <title>${escapeHtml(
                title,
              )}</title>

              <style>
                @page {
                  size: A4 portrait;
                  margin: 0;
                }

                * {
                  box-sizing: border-box;
                }

                html,
                body {
                  margin: 0;
                  padding: 0;
                  background: #ffffff;
                }

                body {
                  width: 210mm;
                  min-height: 297mm;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }

                img {
                  width: 100%;
                  max-width: 210mm;
                  height: auto;
                  display: block;
                }
              </style>
            </head>

            <body>
              <img
                src="${dataUrl}"
                alt="${escapeHtml(
                  title,
                )}"
              />

              <script>
                window.onload = function () {
                  setTimeout(function () {
                    window.print();
                  }, 300);
                };
              <\/script>
            </body>
          </html>
        `);

        popup.document.close();
      } catch (error) {
        console.error(
          "PRINT_STANDEE_ERROR:",
          error,
        );

        window.alert(
          error?.message ||
            "Unable to print standee.",
        );
      }
    };

  /* ==========================================================
     LIVE STANDEE PREVIEW
  ========================================================== */

  useEffect(() => {
    if (
      !isOpen ||
      activeTab !==
        "standee" ||
      !standeeUrl ||
      !qrDataUrl
    ) {
      return;
    }

    let cancelled =
      false;

    buildStandee()
      .then((canvas) => {
        if (
          cancelled ||
          !standeeRef.current
        ) {
          return;
        }

        const context =
          standeeRef.current.getContext(
            "2d",
          );

        if (!context) {
          return;
        }

        standeeRef.current.width =
          canvas.width;

        standeeRef.current.height =
          canvas.height;

        context.clearRect(
          0,
          0,
          canvas.width,
          canvas.height,
        );

        context.drawImage(
          canvas,
          0,
          0,
        );
      })
      .catch((error) => {
        console.error(
          "STANDEE_PREVIEW_ERROR:",
          error,
        );
      });

    return () => {
      cancelled = true;
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isOpen,
    activeTab,
    standeeUrl,
    qrDataUrl,
    businessName,
    logoUrl,
    standeeMode,
    selectedTable?.number,
    standeeTitle,
    standeeSubtitle,
    standeeCta,
    standeeBg,
    standeeAccent,
  ]);

  /* ==========================================================
     CLOSED
  ========================================================== */

  if (!isOpen) {
    return null;
  }

  /* ==========================================================
     MISSING SLUG
  ========================================================== */

  if (!slug) {
    return (
      <ModalShell
        onClose={onClose}
        businessName={businessName}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      >
        <div className="flex min-h-[360px] items-center justify-center p-6">
          <div className="w-full max-w-md rounded-3xl border border-amber-200 bg-amber-50 p-6 text-center sm:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-amber-500 shadow-sm">
              <AlertCircle
                size={26}
              />
            </div>

            <h3 className="mt-5 text-base font-black text-slate-900">
              Menu link is not ready
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-600">
              Your business slug is required before you can create a QR standee.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 min-h-11 rounded-xl bg-slate-900 px-5 text-xs font-black text-white transition hover:bg-slate-800"
            >
              Close
            </button>
          </div>
        </div>
      </ModalShell>
    );
  }

  /* ==========================================================
     MAIN
  ========================================================== */

  

  return (
    <ModalShell
      onClose={onClose}
      businessName={businessName}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {activeTab ===
        "setup" && (
        <SetupTab
          businessName={
            businessName
          }
          tables={tables}
          tableInput={
            tableInput
          }
          setTableInput={
            setTableInput
          }
          tableError={
            tableError
          }
          selectedTable={
            selectedTable
          }
          onAddTable={
            handleAddTable
          }
          onSelectTable={
            handleSelectTable
          }
          onDeleteTable={
            handleDeleteTable
          }
          onCreateTableStandee={
            handleCreateTableStandee
          }
          onCreateCounterStandee={
            handleCreateCounterStandee
          }
        />
      )}

      {activeTab ===
        "standee" && (
        <StandeeTab
  canvasRef={standeeRef}
  mode={standeeMode}
  standeeUrl={standeeUrl}
  qrDataUrl={qrDataUrl}
  businessName={businessName}
  selectedTable={selectedTable}
  customize={customize}
  setCustomize={setCustomize}
  standeeTitle={standeeTitle}
  setStandeeTitle={setStandeeTitle}
  standeeSubtitle={standeeSubtitle}
  setStandeeSubtitle={setStandeeSubtitle}
  standeeCta={standeeCta}
  setStandeeCta={setStandeeCta}
  standeeBg={standeeBg}
  setStandeeBg={setStandeeBg}
  standeeAccent={standeeAccent}
  setStandeeAccent={setStandeeAccent}
  loadingQr={loadingQr}
  downloadingStandee={downloadingStandee}
  qrSize={qrSize}
  setQrSize={setQrSize}
  copied={copied}
  sharing={sharing}
  onDownload={handleDownloadStandee}
  onPrint={handlePrintStandee}
  onCopyLink={handleCopyLink}
  onShare={handleShare}
  onOpenLink={handleOpenLink}
  onBack={() => setActiveTab("setup")}
/>
      )}

      {/* ======================================================
          BOTTOM INFO
      ====================================================== */}

      <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 sm:px-6">
        <div className="flex items-start gap-2.5">
          <QrCode
            size={14}
            className="mt-0.5 shrink-0 text-slate-400"
          />

          <p className="text-[10px] leading-5 text-slate-500">
            Create table-specific
            standees for businesses
            with seating, or use a
            general counter standee
            for businesses without
            tables.
          </p>
        </div>
      </div>
    </ModalShell>
  );
}

/* ============================================================
   MODAL SHELL
============================================================ */

function ModalShell({
  onClose,
  businessName,
  activeTab,
  setActiveTab,
  children,
}) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/65 p-0 backdrop-blur-md sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="QR Standee Manager"
      onMouseDown={(
        event,
      ) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }
      }}
    >
      <div className="flex h-[100dvh] max-h-[100dvh] w-full flex-col overflow-hidden bg-white shadow-2xl sm:h-auto sm:max-h-[94dvh] sm:max-w-6xl sm:rounded-[28px]">

        {/* ====================================================
            TOP HEADER
        ==================================================== */}

        <div className="shrink-0 border-b border-slate-200 bg-white">

          <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4">

            <div className="flex min-w-0 items-center gap-3">

              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white sm:h-11 sm:w-11">
                <QrCode
                  size={19}
                  strokeWidth={2}
                />

                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
              </div>

              <div className="min-w-0">

                <div className="flex items-center gap-2">

                  <h2 className="truncate text-sm font-black tracking-tight text-slate-900 sm:text-base">
                    QR Standee Manager
                  </h2>

                  <span className="hidden rounded-full bg-emerald-50 px-2 py-1 text-[8px] font-black text-emerald-700 sm:inline-flex">
                    ACTIVE
                  </span>

                </div>

                <p className="mt-0.5 truncate text-[10px] font-medium text-slate-500 sm:text-[11px]">
                  {businessName ||
                    "Digital Menu"}
                </p>

              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 active:scale-95"
              aria-label="Close QR manager"
            >
              <X
                size={18}
              />
            </button>
          </div>

          {/* ==================================================
              TAB BAR
          ================================================== */}

          <div className="px-3 pb-3 sm:px-5">

            <div className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1">

              <TabButton
                active={
                  activeTab ===
                  "setup"
                }
                onClick={() =>
                  setActiveTab(
                    "setup",
                  )
                }
                icon={
                  <Layers3
                    size={14}
                  />
                }
              >
                Setup
              </TabButton>

              <TabButton
                active={
                  activeTab ===
                  "standee"
                }
                onClick={() =>
                  setActiveTab(
                    "standee",
                  )
                }
                icon={
                  <QrCode
                    size={14}
                  />
                }
              >
                QR Standee
              </TabButton>

            </div>
          </div>
        </div>

        {/* ====================================================
            CONTENT
        ==================================================== */}

        <div className="min-h-0 flex-1 overflow-y-auto bg-slate-50">
          {children}
        </div>

      </div>
    </div>
  );
}

/* ============================================================
   TAB BUTTON
============================================================ */

function TabButton({
  active,
  onClick,
  icon,
  children,
}) {

  
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-10 items-center justify-center gap-2 rounded-xl px-3 text-[10px] font-black transition-all sm:text-xs ${
        active
          ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
          : "text-slate-500 hover:text-slate-700"
      }`}
    >
      {icon}

      {children}
    </button>
  );
}

/* ============================================================
   SETUP TAB
============================================================ */

function SetupTab({
  businessName,
  tables,
  tableInput,
  setTableInput,
  tableError,
  selectedTable,
  onAddTable,
  onSelectTable,
  onDeleteTable,
  onCreateTableStandee,
  onCreateCounterStandee,
}) {
  return (
    <div className="p-4 sm:p-6">

      <div className="mx-auto max-w-5xl space-y-4 sm:space-y-5">

        {/* ==================================================
            HERO
        ================================================== */}

        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="min-w-0">

              <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-[8px] font-black uppercase tracking-[0.14em] text-blue-700 sm:text-[9px]">
                <Sparkles
                  size={11}
                />
                QR Setup
              </div>

              <h3 className="mt-3 text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
                Connect your physical space to your digital menu.
              </h3>

              <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-500 sm:text-sm">
                Create table QR standees for seating businesses or one general QR standee for counters, reception areas, packaging, and other customer touchpoints.
              </p>

            </div>

            <div className="hidden shrink-0 sm:flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 text-white">
              <ScanLine
                size={28}
                strokeWidth={1.8}
              />
            </div>

          </div>

        </div>

        {/* ==================================================
            TWO MODES
        ================================================== */}

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">

          {/* TABLE STANDEE */}

          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

            <div className="flex items-start justify-between gap-3">

              <div className="flex min-w-0 items-start gap-3">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Table2
                    size={20}
                  />
                </div>

                <div className="min-w-0">
                  <p className="text-[8px] font-black uppercase tracking-[0.14em] text-blue-600">
                    For seating businesses
                  </p>

                  <h4 className="mt-1 text-sm font-black text-slate-900">
                    Table QR Standees
                  </h4>

                  <p className="mt-1 text-[10px] leading-5 text-slate-500">
                    Give every table its own QR code so the table number travels with the order.
                  </p>
                </div>

              </div>

              <span className="shrink-0 rounded-full border border-blue-100 bg-blue-50 px-2 py-1 text-[8px] font-black text-blue-700">
                {tables.length}{" "}
                {tables.length ===
                1
                  ? "TABLE"
                  : "TABLES"}
              </span>

            </div>

            {/* ADD TABLE */}

            <div className="mt-5">

              <label className="block">

                <span className="mb-1.5 block text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
                  Add table
                </span>

                <div className="flex gap-2">

                  <input
                    type="text"
                    inputMode="text"
                    value={
                      tableInput
                    }
                    onChange={(
                      event,
                    ) =>
                      setTableInput(
                        event.target
                          .value,
                      )
                    }
                    onKeyDown={(
                      event,
                    ) => {
                      if (
                        event.key ===
                        "Enter"
                      ) {
                        event.preventDefault();
                        onAddTable();
                      }
                    }}
                    placeholder="Example: 1"
                    className="h-11 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
                  />

                  <button
                    type="button"
                    onClick={
                      onAddTable
                    }
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 text-[10px] font-black text-white transition hover:bg-blue-700 active:scale-[0.98]"
                  >
                    <Plus
                      size={14}
                    />
                    Add
                  </button>

                </div>

              </label>

              {tableError && (
                <div className="mt-2 flex items-start gap-2 rounded-xl bg-red-50 px-3 py-2 text-[9px] font-semibold text-red-700">
                  <AlertCircle
                    size={12}
                    className="mt-0.5 shrink-0"
                  />
                  <span>
                    {tableError}
                  </span>
                </div>
              )}

            </div>

            {/* TABLE LIST */}

            <div className="mt-5">

              <div className="flex items-center justify-between gap-3">

                <p className="text-[10px] font-black text-slate-800">
                  Your tables
                </p>

                <span className="text-[9px] font-semibold text-slate-400">
                  Select a table to manage its QR
                </span>

              </div>

              {tables.length ===
              0 ? (
                <div className="mt-3 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center">

                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-300 shadow-sm">
                    <Table2
                      size={20}
                    />
                  </div>

                  <p className="mt-3 text-xs font-black text-slate-700">
                    No tables yet
                  </p>

                  <p className="mt-1 text-[10px] text-slate-400">
                    Add your first table above.
                  </p>

                </div>
              ) : (
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">

                  {tables.map(
                    (table) => {
                      const selected =
                        selectedTable?.id ===
                        table.id;

                      return (
                        <div
                          key={
                            table.id
                          }
                          className={`group rounded-2xl border p-3 transition-all ${
                            selected
                              ? "border-blue-400 bg-blue-50 shadow-sm ring-2 ring-blue-100"
                              : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
                          }`}
                        >

                          <button
                            type="button"
                            onClick={() =>
                              onSelectTable(
                                table,
                              )
                            }
                            className="w-full text-left"
                          >
                            <div className="flex items-center justify-between gap-2">

                              <div
                                className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                                  selected
                                    ? "bg-white text-blue-600"
                                    : "bg-slate-100 text-slate-600"
                                }`}
                              >
                                <Table2
                                  size={14}
                                />
                              </div>

                              {selected && (
                                <CheckCircle2
                                  size={
                                    15
                                  }
                                  className="text-blue-600"
                                />
                              )}

                            </div>

                            <p className="mt-2.5 text-sm font-black text-slate-900">
                              Table{" "}
                              {
                                table.number
                              }
                            </p>

                            <p className="mt-1 text-[9px] font-semibold text-emerald-600">
                              Ready for QR
                            </p>
                          </button>

                          <div className="mt-3 flex gap-1.5">

                            <button
                              type="button"
                              onClick={() =>
                                onCreateTableStandee(
                                  table,
                                )
                              }
                              className="flex h-8 min-w-0 flex-1 items-center justify-center gap-1 rounded-lg bg-blue-600 text-[8px] font-black text-white transition hover:bg-blue-700"
                            >
                              <QrCode
                                size={
                                  11
                                }
                              />
                              Create
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                onDeleteTable(
                                  table,
                                )
                              }
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-slate-400 transition hover:border-red-100 hover:bg-red-50 hover:text-red-600"
                              aria-label={`Delete table ${table.number}`}
                            >
                              <Trash2
                                size={
                                  12
                                }
                              />
                            </button>

                          </div>

                        </div>
                      );
                    },
                  )}

                </div>
              )}

            </div>

          </div>

          {/* COUNTER STANDEE */}

          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

            <div className="flex items-start gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Store
                  size={20}
                />
              </div>

              <div className="min-w-0">
                <p className="text-[8px] font-black uppercase tracking-[0.14em] text-emerald-600">
                  For any business
                </p>

                <h4 className="mt-1 text-sm font-black text-slate-900">
                  General QR Standee
                </h4>

                <p className="mt-1 text-[10px] leading-5 text-slate-500">
                  Perfect for counters, entrances, reception desks, packaging, storefronts, and social campaigns.
                </p>
              </div>

            </div>

            <div className="mt-5 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">

              <div className="flex items-start gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
                  <ScanLine
                    size={16}
                  />
                </div>

                <div>
                  <p className="text-[10px] font-black text-emerald-900">
                    One QR. One public menu.
                  </p>

                  <p className="mt-1 text-[9px] leading-5 text-emerald-800">
                    Customers scan the code and go directly to your live digital menu.
                  </p>
                </div>

              </div>

            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">

              {[
                "Counter",
                "Reception",
                "Packaging",
                "Entrance",
              ].map(
                (placement) => (
                  <div
                    key={
                      placement
                    }
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-center text-[9px] font-black text-slate-600"
                  >
                    {placement}
                  </div>
                ),
              )}

            </div>

            <button
              type="button"
              onClick={
                onCreateCounterStandee
              }
              className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 text-xs font-black text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.99]"
            >
              <QrCode
                size={16}
              />
              Create General QR
            </button>

          </div>
        </div>

        {/* ==================================================
            HOW IT WORKS
        ================================================== */}

      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
  <div className="flex items-center gap-2">
    <Sparkles size={15} className="text-blue-600" />
    <p className="text-xs font-black text-slate-900">
      How it works
    </p>
  </div>

  <div className="mt-4 flex snap-x snap-mandatory overflow-x-auto pb-4 gap-2.5 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0">
    
    <div className="w-[85%] shrink-0 snap-center sm:w-auto">
      <StepBox
        number="01"
        title="Create"
        text="Choose a table QR or general business QR."
      />
    </div>

    <div className="w-[85%] shrink-0 snap-center sm:w-auto">
      <StepBox
        number="02"
        title="Print"
        text="Download your branded standee or send it to print."
      />
    </div>

    <div className="w-[85%] shrink-0 snap-center sm:w-auto">
      <StepBox
        number="03"
        title="Customers scan"
        text="The QR opens your live digital menu and ordering flow."
      />
    </div>

  </div>
</div>
      </div>

    </div>
  );
}

/* ============================================================
   STANDEE TAB
============================================================ */

/* ============================================================
   STANDEE TAB
============================================================ */

function StandeeTab({
  canvasRef,
  mode,
  standeeUrl = "",
  qrDataUrl = "",
  businessName,
  selectedTable,
  customize,
  setCustomize,
  standeeTitle,
  setStandeeTitle,
  standeeSubtitle,
  setStandeeSubtitle,
  standeeCta,
  setStandeeCta,
  standeeBg,
  setStandeeBg,
  standeeAccent,
  setStandeeAccent,
  loadingQr,
  downloadingStandee,
  qrSize,
  setQrSize,
  copied,
  sharing,
  onDownload,
  onPrint,
  onCopyLink,
  onShare,
  onOpenLink,
  onBack,
})  {
  const isTable =
    mode === "table";

  const statusText =
    loadingQr
      ? "Preparing QR"
      : qrDataUrl
        ? "QR ready"
        : "Preparing preview";

  return (
    <div className="p-4 pb-28 sm:p-6 sm:pb-8">
      <div className="mx-auto max-w-5xl">

        {/* ==================================================
            TOP CONTEXT
        ================================================== */}

        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <div className="min-w-0">

            <button
              type="button"
              onClick={onBack}
              className="mb-3 inline-flex items-center gap-1.5 text-[10px] font-black text-slate-500 transition hover:text-slate-900"
            >
              <ChevronLeft size={14} />
              Back to setup
            </button>

            <div className="flex items-center gap-2">

              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  isTable
                    ? "bg-blue-50 text-blue-600"
                    : "bg-emerald-50 text-emerald-600"
                }`}
              >
                {isTable ? (
                  <Table2 size={16} />
                ) : (
                  <Store size={16} />
                )}
              </div>

              <div className="min-w-0">

                <p className="text-[8px] font-black uppercase tracking-[0.14em] text-slate-400">
                  {isTable
                    ? "Table QR"
                    : "General QR"}
                </p>

                <h3 className="truncate text-base font-black tracking-tight text-slate-900 sm:text-lg">
                  {isTable
                    ? `Table ${
                        selectedTable?.number || ""
                      }`
                    : "General Business QR"}
                </h3>

              </div>

            </div>
          </div>

          <div
            className={`inline-flex self-start items-center gap-2 rounded-full border px-3 py-2 text-[9px] font-black ${
              loadingQr
                ? "border-blue-100 bg-blue-50 text-blue-700"
                : "border-emerald-100 bg-emerald-50 text-emerald-700"
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span
                className={`absolute inline-flex h-full w-full rounded-full opacity-50 ${
                  loadingQr
                    ? "animate-ping bg-blue-400"
                    : "bg-emerald-400"
                }`}
              />

              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  loadingQr
                    ? "bg-blue-500"
                    : "bg-emerald-500"
                }`}
              />
            </span>

            {statusText}
          </div>

        </div>

        {/* ==================================================
            MAIN GRID
        ================================================== */}

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">

         {/* =================================================
    PREVIEW
================================================= */}

<div className="lg:sticky lg:top-4 lg:self-start">

  <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-3">

    {/* ==================================================
        PREVIEW HEADER
    ================================================== */}

    <div className="mb-2.5 flex items-center justify-between px-1">

      <div className="flex items-center gap-2">

        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
          <Sparkles
            size={12}
            strokeWidth={2.2}
          />
        </div>

        <div className="min-w-0">

          <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-800">
            Live Preview
          </p>

          <p className="text-[8px] font-medium text-slate-400">
            Standee preview
          </p>

        </div>

      </div>

      <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[8px] font-bold text-slate-400">
        1000 × 1500
      </span>

    </div>


    {/* ==================================================
        PREVIEW FRAME
    ================================================== */}

    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">

      {/* ==================================================
          CANVAS
      ================================================== */}

      <canvas
        ref={canvasRef}
        width={1000}
        height={1500}
        className="block h-auto w-full bg-white"
      />


      {/* ==================================================
          LOADING OVERLAY
      ================================================== */}

      {loadingQr && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/95 px-6 backdrop-blur-sm">

          <div className="text-center">

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-600 shadow-sm">

              <Loader2
                size={22}
                strokeWidth={2}
                className="animate-spin"
              />

            </div>

            <p className="mt-4 text-xs font-black text-slate-800">
              Preparing your standee
            </p>

            <p className="mx-auto mt-1 max-w-[220px] text-[9px] leading-5 text-slate-400">
              Generating your QR code and live standee preview...
            </p>

          </div>

        </div>
      )}


      {/* ==================================================
          NO MENU URL
      ================================================== */}

      {!loadingQr && !standeeUrl && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white px-6">

          <div className="max-w-[250px] text-center">

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-100 bg-amber-50 text-amber-500 shadow-sm">

              <AlertCircle
                size={22}
                strokeWidth={2}
              />

            </div>

            <p className="mt-4 text-xs font-black text-slate-800">
              Menu link not available
            </p>

            <p className="mt-1 text-[9px] leading-5 text-slate-400">
              Your public menu URL is required before the standee can be generated.
            </p>

          </div>

        </div>
      )}


      {/* ==================================================
          QR WAITING / GENERATING
      ================================================== */}

      {!loadingQr &&
        standeeUrl &&
        !qrDataUrl && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white px-6">

            <div className="max-w-[250px] text-center">

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-400 shadow-sm">

                <QrCode
                  size={22}
                  strokeWidth={2}
                />

              </div>

              <p className="mt-4 text-xs font-black text-slate-800">
                Preparing QR preview
              </p>

              <p className="mt-1 text-[9px] leading-5 text-slate-400">
                Your standee preview will appear automatically when the QR is ready.
              </p>

            </div>

          </div>
        )}

    </div>


    {/* ==================================================
        PREVIEW STATUS
    ================================================== */}

    <div className="flex items-center justify-between gap-3 px-1 pt-2.5">

      <div className="flex min-w-0 items-center gap-1.5">

        <span
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
            loadingQr
              ? "bg-blue-500"
              : qrDataUrl
                ? "bg-emerald-500"
                : standeeUrl
                  ? "bg-amber-400"
                  : "bg-slate-300"
          }`}
        />

        <span className="truncate text-[8px] font-semibold text-slate-400">

          {loadingQr
            ? "Generating QR..."
            : qrDataUrl
              ? "Preview ready"
              : standeeUrl
                ? "Waiting for QR"
                : "Waiting for menu link"}

        </span>

      </div>


      <span className="shrink-0 text-[8px] font-medium text-slate-300">
        Print ready
      </span>

    </div>

  </div>

</div>

          {/* =================================================
              CONTROLS
          ================================================= */}

          <div className="space-y-3">

            {/* DESTINATION */}

            <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

              <div className="flex items-start justify-between gap-3">

                <div className="min-w-0">

                  <p className="text-[8px] font-black uppercase tracking-[0.14em] text-slate-400">
                    Destination
                  </p>

                  <p className="mt-1 text-sm font-black text-slate-900">
                    {isTable
                      ? `Table ${
                          selectedTable?.number || ""
                        }`
                      : "General menu"}
                  </p>

                  <p className="mt-1 text-[10px] leading-5 text-slate-500">
                    {isTable
                      ? "This QR is tied to this table number."
                      : "This QR opens your general digital menu without a table number."}
                  </p>

                </div>

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    isTable
                      ? "bg-blue-50 text-blue-600"
                      : "bg-emerald-50 text-emerald-600"
                  }`}
                >
                  {isTable ? (
                    <Table2 size={17} />
                  ) : (
                    <Store size={17} />
                  )}
                </div>

              </div>

              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">

                <div className="flex items-center gap-2">

                  <Link2
                    size={13}
                    className="shrink-0 text-slate-400"
                  />

                  <span className="text-[8px] font-black uppercase tracking-[0.12em] text-slate-400">
                    QR Destination
                  </span>

                </div>

                <p className="mt-1.5 break-all text-[9px] font-semibold leading-5 text-slate-600">
                  {standeeUrl ||
                    "No menu URL available"}
                </p>

              </div>

            </div>

            {/* CUSTOMIZATION */}

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

              <button
                type="button"
                onClick={() =>
                  setCustomize(
                    (value) => !value,
                  )
                }
                className="flex min-h-16 w-full items-center justify-between gap-3 px-4 text-left transition hover:bg-slate-50 sm:px-5"
              >

                <div className="flex min-w-0 items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                    <Wand2 size={17} />
                  </div>

                  <div className="min-w-0">

                    <p className="text-xs font-black text-slate-900">
                      Customize standee
                    </p>

                    <p className="mt-0.5 truncate text-[9px] font-medium text-slate-400">
                      Text, colors and QR quality
                    </p>

                  </div>

                </div>

                <div
                  className={`flex h-6 w-11 shrink-0 rounded-full p-1 transition ${
                    customize
                      ? "bg-blue-600"
                      : "bg-slate-200"
                  }`}
                >
                  <span
                    className={`block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
                      customize
                        ? "translate-x-5"
                        : "translate-x-0"
                    }`}
                  />
                </div>

              </button>

              {customize && (
                <div className="border-t border-slate-100 p-4 sm:p-5">

                  <div className="space-y-3">

                    <TextField
                      label="Main title"
                      value={standeeTitle}
                      onChange={setStandeeTitle}
                    />

                    <TextField
                      label="Supporting text"
                      value={standeeSubtitle}
                      onChange={setStandeeSubtitle}
                    />

                    <TextField
                      label="Button text"
                      value={standeeCta}
                      onChange={setStandeeCta}
                    />

                    <div className="grid grid-cols-2 gap-2.5">

                      <ColorField
                        label="Background"
                        value={standeeBg}
                        onChange={setStandeeBg}
                      />

                      <ColorField
                        label="Accent"
                        value={standeeAccent}
                        onChange={setStandeeAccent}
                      />

                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">

                      <div className="flex items-center justify-between gap-3">

                        <div className="flex items-center gap-2">

                          <QrCode
                            size={13}
                            className="text-slate-500"
                          />

                          <span className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-500">
                            QR quality
                          </span>

                        </div>

                        <span className="rounded-full bg-white px-2 py-1 text-[9px] font-black text-slate-700 ring-1 ring-slate-200">
                          {qrSize}px
                        </span>

                      </div>

                      <input
                        type="range"
                        min="420"
                        max="1200"
                        step="60"
                        value={qrSize}
                        onChange={(event) =>
                          setQrSize(
                            Number(
                              event.target.value,
                            ),
                          )
                        }
                        className="mt-4 w-full accent-blue-600"
                      />

                      <div className="mt-1 flex justify-between text-[8px] font-semibold text-slate-400">
                        <span>Standard</span>
                        <span>High</span>
                      </div>

                    </div>

                  </div>

                </div>
              )}

            </div>

            {/* PLACEMENT */}

            <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

              <div className="flex items-start gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                  {isTable ? (
                    <Table2 size={17} />
                  ) : (
                    <Store size={17} />
                  )}
                </div>

                <div className="min-w-0">

                  <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
                    Recommended placement
                  </p>

                  <p className="mt-1 text-xs font-black text-slate-900">
                    {isTable
                      ? `Table ${
                          selectedTable?.number || ""
                        }`
                      : "Counter / reception / entrance"}
                  </p>

                  <p className="mt-1 text-[9px] leading-5 text-slate-500">
                    {isTable
                      ? "Keep this QR visible and easy to scan from the table."
                      : "Place this where customers naturally stop, wait or browse."}
                  </p>

                </div>

              </div>

            </div>

            {/* LINK ACTIONS */}

            <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

              <div className="flex items-center gap-2">

                <Link2
                  size={14}
                  className="text-slate-500"
                />

                <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
                  Share destination
                </p>

              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">

                <ActionButton
                  icon={
                    copied ? (
                      <CheckCircle2 size={14} />
                    ) : (
                      <Copy size={14} />
                    )
                  }
                  label={
                    copied
                      ? "Copied"
                      : "Copy Link"
                  }
                  onClick={onCopyLink}
                  variant="secondary"
                />

                <ActionButton
                  icon={
                    sharing ? (
                      <Loader2
                        size={14}
                        className="animate-spin"
                      />
                    ) : (
                      <Share2 size={14} />
                    )
                  }
                  label={
                    sharing
                      ? "Sharing"
                      : "Share"
                  }
                  onClick={onShare}
                  disabled={sharing}
                  variant="secondary"
                />

                <ActionButton
                  icon={
                    <ExternalLink size={14} />
                  }
                  label="Open Menu"
                  onClick={onOpenLink}
                  variant="dark"
                  className="col-span-2 sm:col-span-1"
                />

              </div>

            </div>

          </div>
        </div>

        {/* ==================================================
            BOTTOM ACTIONS
        ================================================== */}

        <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-slate-200 bg-white/95 p-3 backdrop-blur-xl sm:static sm:mt-4 sm:rounded-3xl sm:border sm:bg-white sm:p-4">

          <div className="mx-auto flex max-w-5xl gap-2">


            <button
              type="button"
              onClick={onDownload}
              disabled={
                downloadingStandee ||
                loadingQr ||
                !standeeUrl ||
                !qrDataUrl
              }
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 text-[10px] font-black text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 sm:h-12"
            >

              {downloadingStandee ? (
                <Loader2
                  size={17}
                  className="animate-spin"
                />
              ) : (
                <Download size={17} />
              )}

              <span>
                {downloadingStandee
                  ? "Generating..."
                  : "Download Standee"}
              </span>

              {!downloadingStandee && (
                <ChevronRight size={14} />
              )}

            </button>

          </div>

        </div>

        {/* ==================================================
            INFORMATION
        ================================================== */}

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">

          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

            <div className="flex items-center gap-2">

              <ImageIcon
                size={14}
                className="text-slate-500"
              />

              <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
                Standee details
              </p>

            </div>

            <div className="mt-4 space-y-3">

              <InfoRow
                label="Business"
                value={
                  businessName ||
                  "Your Business"
                }
              />

              <InfoRow
                label="Type"
                value={
                  isTable
                    ? `Table ${
                        selectedTable?.number || ""
                      }`
                    : "General QR"
                }
              />

              <InfoRow
                label="Resolution"
                value="1000 × 1500 PNG"
              />

              <InfoRow
                label="QR quality"
                value={`${qrSize}px`}
              />

            </div>

          </div>

          <div
            className={`rounded-3xl p-4 sm:p-5 ${
              isTable
                ? "border border-blue-100 bg-blue-50"
                : "border border-emerald-100 bg-emerald-50"
            }`}
          >

            <div className="flex items-center gap-2">

              <Play
                size={14}
                className={
                  isTable
                    ? "text-blue-600"
                    : "text-emerald-600"
                }
              />

              <p
                className={`text-[9px] font-black uppercase tracking-[0.12em] ${
                  isTable
                    ? "text-blue-700"
                    : "text-emerald-700"
                }`}
              >
                Customer flow
              </p>

            </div>

            <div
              className={`mt-4 space-y-2 text-[10px] leading-5 ${
                isTable
                  ? "text-blue-800"
                  : "text-emerald-800"
              }`}
            >

              {isTable ? (
                <>
                  <p>
                    <strong>1.</strong>{" "}
                    Customer scans the QR on the table.
                  </p>

                  <p>
                    <strong>2.</strong>{" "}
                    Menu opens with the table number.
                  </p>

                  <p>
                    <strong>3.</strong>{" "}
                    Customer selects items and places the order.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong>1.</strong>{" "}
                    Customer scans the QR.
                  </p>

                  <p>
                    <strong>2.</strong>{" "}
                    Your public menu opens.
                  </p>

                  <p>
                    <strong>3.</strong>{" "}
                    Customer browses and places the order.
                  </p>
                </>
              )}

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

/* ============================================================
   ACTION BUTTON
============================================================ */

function ActionButton({
  icon,
  label,
  onClick,
  disabled = false,
  variant = "secondary",
  className = "",
}) {
  const variantClass =
    variant === "dark"
      ? "border-slate-900 bg-slate-900 text-white hover:bg-slate-800"
      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border px-3 text-[9px] font-black transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${variantClass} ${className}`}
    >
      {icon}

      <span>
        {label}
      </span>
    </button>
  );
}

/* ============================================================
   TEXT FIELD
============================================================ */

function TextField({
  label,
  value,
  onChange,
}) {
  return (
    <label className="block">

      <span className="mb-1.5 block text-[8px] font-black uppercase tracking-[0.12em] text-slate-400">
        {label}
      </span>

      <input
        type="text"
        value={value}
        onChange={(event) =>
          onChange(
            event.target
              .value,
          )
        }
        className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
      />

    </label>
  );
}

/* ============================================================
   COLOR FIELD
============================================================ */

function ColorField({
  label,
  value,
  onChange,
}) {
  return (
    <label className="block">

      <span className="mb-1.5 block text-[8px] font-black uppercase tracking-[0.12em] text-slate-400">
        {label}
      </span>

      <div className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-2">

        <input
          type="color"
          value={
            value
          }
          onChange={(event) =>
            onChange(
              event.target
                .value,
            )
          }
          className="h-8 w-8 cursor-pointer rounded-lg border-0 bg-transparent p-0"
        />

        <span className="truncate text-[10px] font-black uppercase text-slate-700">
          {value}
        </span>

      </div>

    </label>
  );
}

/* ============================================================
   INFO ROW
============================================================ */

function InfoRow({
  label,
  value,
}) {
  return (
    <div className="flex items-start justify-between gap-4">

      <span className="text-[9px] font-medium text-slate-400">
        {label}
      </span>

      <span className="max-w-[65%] break-words text-right text-[9px] font-black text-slate-700">
        {value}
      </span>

    </div>
  );
}

/* ============================================================
   STEP BOX
============================================================ */

function StepBox({
  number,
  title,
  text,
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">

      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-[8px] font-black text-white">
        {number}
      </div>

      <div className="min-w-0">

        <p className="text-[10px] font-black text-slate-900">
          {title}
        </p>

        <p className="mt-1 text-[9px] leading-5 text-slate-500">
          {text}
        </p>

      </div>

    </div>
  );
}

/* ============================================================
   CANVAS ROUNDED RECT
============================================================ */

function drawRoundedRect(
  context,
  x,
  y,
  width,
  height,
  radius,
) {
  const r =
    Math.min(
      radius,
      width / 2,
      height / 2,
    );

  context.beginPath();

  context.moveTo(
    x + r,
    y,
  );

  context.arcTo(
    x + width,
    y,
    x + width,
    y + height,
    r,
  );

  context.arcTo(
    x + width,
    y + height,
    x,
    y + height,
    r,
  );

  context.arcTo(
    x,
    y + height,
    x,
    y,
    r,
  );

  context.arcTo(
    x,
    y,
    x + width,
    y,
    r,
  );

  context.closePath();
}

/* ============================================================
   CANVAS TEXT WRAP
============================================================ */

function wrapCanvasText(
  context,
  text,
  maxWidth,
) {
  const words =
    String(
      text || "",
    ).split(/\s+/);

  const lines = [];

  let current =
    "";

  words.forEach(
    (word) => {
      const test =
        current
          ? `${current} ${word}`
          : word;

      const width =
        context.measureText(
          test,
        ).width;

      if (
        width >
          maxWidth &&
        current
      ) {
        lines.push(
          current,
        );

        current =
          word;
      } else {
        current =
          test;
      }
    },
  );

  if (current) {
    lines.push(
      current,
    );
  }

  return lines;
}

/* ============================================================
   CENTERED CANVAS TEXT
============================================================ */

function drawCenteredLines(
  context,
  lines,
  startY,
  lineHeight,
) {
  lines.forEach(
    (line, index) => {
      context.fillText(
        line,
        context.canvas
          .width / 2,
        startY +
          index *
            lineHeight,
      );
    },
  );
}