"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Loader2,
  Plus,
  Printer,
  QrCode,
  Share2,
  Store,
  Table2,
  Trash2,
  X,
} from "lucide-react";

/* ============================================================
   HELPERS
============================================================ */

function getMenuUrl(slug) {
  if (!slug) {
    return "";
  }

  const origin =
    typeof window !== "undefined"
      ? window.location.origin
      : "";

  return `${origin}/menu/${encodeURIComponent(slug)}`;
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
    URL.revokeObjectURL(url);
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
     ONE STANDEE CANVAS REF
  ========================================================== */

  const standeeRef =
    useRef(null);

  /* ==========================================================
     TABS
  ========================================================== */

  const [activeTab, setActiveTab] =
    useState("setup");

  /* ==========================================================
     STANDEE TYPE
     
     table   = table-specific standee
     counter = business without tables
  ========================================================== */

  const [standeeMode, setStandeeMode] =
    useState("table");

  /* ==========================================================
     TABLES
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
     INTERNAL QR
     
     This is NEVER displayed as a standalone QR.
     It is only used inside the standee image.
  ========================================================== */

  const [qrSize, setQrSize] =
    useState(720);

  const [qrDataUrl, setQrDataUrl] =
    useState("");

  const [loadingQr, setLoadingQr] =
    useState(false);

  /* ==========================================================
     STANDEE ACTIONS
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
     GENERAL MENU URL
  ========================================================== */

  const generalMenuUrl =
    useMemo(
      () =>
        getMenuUrl(slug),
      [slug],
    );

  /* ==========================================================
     CURRENT STANDEE URL
  ========================================================== */

  const standeeUrl =
    useMemo(() => {
      if (
        standeeMode ===
        "table"
      ) {
        if (!selectedTable) {
          return "";
        }

        return getTableMenuUrl(
          slug,
          selectedTable.number,
        );
      }

      return generalMenuUrl;
    }, [
      standeeMode,
      selectedTable,
      slug,
      generalMenuUrl,
    ]);

  /* ==========================================================
     FILE NAME
  ========================================================== */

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
      setSelectedTable(null);
    }
  }, [
    isOpen,
    slug,
  ]);

  /* ==========================================================
     BODY SCROLL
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
          "Please enter a table number.",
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
        id:
          `table-${number}-${Date.now()}`,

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

        setActiveTab(
          "setup",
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

      setCustomize(false);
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

      setCustomize(false);
      setActiveTab(
        "standee",
      );
    };

  /* ==========================================================
     LOAD IMAGE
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
     AUTO GENERATE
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

        setCopied(true);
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
        setSharing(true);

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
        setSharing(false);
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
          "Standee code is not ready.",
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

      canvas.width = width;
      canvas.height = height;

      const context =
        canvas.getContext(
          "2d",
        );

      if (!context) {
        throw new Error(
          "Canvas is not supported.",
        );
      }

      /* BACKGROUND */

      context.fillStyle =
        standeeBg;

      context.fillRect(
        0,
        0,
        width,
        height,
      );

      /* TOP ACCENT */

      context.fillStyle =
        standeeAccent;

      context.fillRect(
        0,
        0,
        width,
        18,
      );

      /* LOGO */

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

          const logoY = 75;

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
        } catch (error) {
          console.warn(
            "LOGO_LOAD_ERROR:",
            error,
          );
        }
      }

      /* BUSINESS NAME */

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

      /* TYPE LABEL */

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

      /* MAIN TITLE */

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

      /* SUBTITLE */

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

      /* CODE LABEL */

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

      /* CODE CARD */

      const codeCardSize =
        560;

      const codeCardX =
        (width -
          codeCardSize) /
        2;

      const codeCardY = 680;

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

      /* INTERNAL QR */

      const qrImage =
        await loadImage(
          qrDataUrl,
        );

      const qrPadding = 42;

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

      /* CTA */

      const ctaWidth = 430;
      const ctaHeight = 76;

      const ctaX =
        (width -
          ctaWidth) /
        2;

      const ctaY = 1305;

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

      /* FOOTER */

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
     LIVE PREVIEW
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
        <div className="p-10 text-center">
          <AlertCircle
            size={40}
            className="mx-auto text-amber-500"
          />

          <h3 className="mt-4 text-sm font-extrabold text-slate-800">
            Menu link is not ready
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-[10px] leading-relaxed text-slate-500">
            Your business slug is required before creating a standee.
          </p>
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
          businessName={businessName}
          tables={tables}
          tableInput={tableInput}
          setTableInput={setTableInput}
          tableError={tableError}
          selectedTable={selectedTable}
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
          businessName={businessName}
          selectedTable={selectedTable}
          customize={customize}
          setCustomize={setCustomize}
          standeeTitle={standeeTitle}
          setStandeeTitle={
            setStandeeTitle
          }
          standeeSubtitle={
            standeeSubtitle
          }
          setStandeeSubtitle={
            setStandeeSubtitle
          }
          standeeCta={standeeCta}
          setStandeeCta={
            setStandeeCta
          }
          standeeBg={standeeBg}
          setStandeeBg={
            setStandeeBg
          }
          standeeAccent={
            standeeAccent
          }
          setStandeeAccent={
            setStandeeAccent
          }
          loadingQr={loadingQr}
          downloadingStandee={
            downloadingStandee
          }
          qrSize={qrSize}
          setQrSize={setQrSize}
          copied={copied}
          sharing={sharing}
          onDownload={
            handleDownloadStandee
          }
          onPrint={
            handlePrintStandee
          }
          onCopyLink={
            handleCopyLink
          }
          onShare={
            handleShare
          }
          onOpenLink={
            handleOpenLink
          }
          onBack={() =>
            setActiveTab(
              "setup",
            )
          }
        />
      )}

      <div className="border-t border-slate-200 bg-slate-50 px-5 py-3 sm:px-6">
        <div className="flex items-start gap-2">
          <QrCode
            size={13}
            className="mt-0.5 shrink-0 text-slate-400"
          />

          <p className="text-[9px] leading-relaxed text-slate-500">
            Create table-specific standees for seating businesses, or one
            counter standee for businesses without tables.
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
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(event) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[95vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:max-w-5xl sm:rounded-2xl">
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
              <QrCode
                size={19}
              />
            </div>

            <div className="min-w-0">
              <h2 className="text-sm font-extrabold text-slate-900 sm:text-base">
                QR Standees
              </h2>

              <p className="mt-0.5 truncate text-[10px] text-slate-400">
                {businessName ||
                  "Digital Menu"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition hover:bg-slate-200"
            aria-label="Close"
          >
            <X size={17} />
          </button>
        </div>

        <div className="shrink-0 border-b border-slate-100 px-4 pt-3 sm:px-6">
          <div className="grid grid-cols-2 gap-1">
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
            >
              QR Standee
            </TabButton>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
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
  children,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-t-lg border-b-2 px-3 py-2.5 text-[10px] font-bold transition sm:px-4 sm:text-xs ${
        active
          ? "border-blue-600 text-blue-700"
          : "border-transparent text-slate-500 hover:text-slate-700"
      }`}
    >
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
      <div className="space-y-5">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-blue-600">
            Standee Setup
          </p>

          <h3 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900">
            Create a standee for your business
          </h3>

          <p className="mt-1 max-w-2xl text-[10px] leading-relaxed text-slate-500">
            Businesses with tables can create one standee per table. Businesses
            without tables can use one counter standee.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* TABLE BUSINESS */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Table2
                  size={20}
                />
              </div>

              <div>
                <p className="text-[9px] font-bold uppercase tracking-wider text-blue-600">
                  Businesses with tables
                </p>

                <h4 className="mt-1 text-sm font-extrabold text-slate-900">
                  Table Standees
                </h4>

                <p className="mt-1 text-[9px] leading-relaxed text-slate-500">
                  Every table can have its own standee.
                </p>
              </div>
            </div>

            <div className="mt-5">
              <label className="block">
                <span className="mb-1.5 block text-[9px] font-bold uppercase tracking-wider text-slate-400">
                  Table Number
                </span>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={tableInput}
                    onChange={(event) =>
                      setTableInput(
                        event.target.value,
                      )
                    }
                    onKeyDown={(event) => {
                      if (
                        event.key ===
                        "Enter"
                      ) {
                        event.preventDefault();
                        onAddTable();
                      }
                    }}
                    placeholder="Example: 1"
                    className="h-11 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-800 outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={onAddTable}
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-[10px] font-bold text-white transition hover:bg-blue-700"
                  >
                    <Plus
                      size={14}
                    />
                    Add
                  </button>
                </div>
              </label>

              {tableError && (
                <div className="mt-2 flex items-start gap-1.5 text-[9px] font-semibold text-red-600">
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

            <div className="mt-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-bold text-slate-800">
                  Your Tables
                </p>

                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[8px] font-bold text-slate-600">
                  {tables.length}{" "}
                  {tables.length ===
                  1
                    ? "table"
                    : "tables"}
                </span>
              </div>

              {tables.length ===
              0 ? (
                <div className="mt-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
                  <Table2
                    size={26}
                    className="mx-auto text-slate-300"
                  />

                  <p className="mt-2 text-[10px] font-bold text-slate-700">
                    No tables added
                  </p>

                  <p className="mt-1 text-[9px] text-slate-400">
                    Add a table number above.
                  </p>
                </div>
              ) : (
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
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
                          className={`rounded-xl border p-3 transition ${
                            selected
                              ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100"
                              : "border-slate-200 bg-white"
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
                            <div className="flex items-center justify-between">
                              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                                <Table2
                                  size={14}
                                />
                              </div>

                              {selected && (
                                <span className="rounded-full bg-white px-1.5 py-0.5 text-[7px] font-bold text-blue-700">
                                  Selected
                                </span>
                              )}
                            </div>

                            <p className="mt-2 text-sm font-extrabold text-slate-900">
                              Table{" "}
                              {table.number}
                            </p>

                            <div className="mt-1 flex items-center gap-1 text-[8px] font-semibold text-emerald-600">
                              <CheckCircle2
                                size={10}
                              />

                              Ready
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onCreateTableStandee(
                                table,
                              )
                            }
                            className="mt-3 flex h-8 w-full items-center justify-center gap-1 rounded-lg bg-blue-600 text-[8px] font-bold text-white hover:bg-blue-700"
                          >
                            <QrCode
                              size={11}
                            />

                            Create Standee
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onDeleteTable(
                                table,
                              )
                            }
                            className="mt-1.5 flex h-7 w-full items-center justify-center gap-1 rounded-lg text-[8px] font-bold text-red-500 hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2
                              size={10}
                            />

                            Remove
                          </button>
                        </div>
                      );
                    },
                  )}
                </div>
              )}
            </div>
          </div>

          {/* COUNTER / NO TABLE */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Store
                  size={20}
                />
              </div>

              <div>
                <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-600">
                  Businesses without tables
                </p>

                <h4 className="mt-1 text-sm font-extrabold text-slate-900">
                  Counter Standee
                </h4>

                <p className="mt-1 text-[9px] leading-relaxed text-slate-500">
                  Use one standee at your counter, reception, entrance or
                  takeaway area.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  size={17}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />

                <div>
                  <p className="text-[10px] font-bold text-emerald-800">
                    No table number needed
                  </p>

                  <p className="mt-1 text-[9px] leading-relaxed text-emerald-700">
                    Customers scan the standee and go directly to your digital
                    menu.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <PlacementBox text="Counter" />
              <PlacementBox text="Reception" />
              <PlacementBox text="Takeaway" />
              <PlacementBox text="Entrance" />
            </div>

            <button
              type="button"
              onClick={
                onCreateCounterStandee
              }
              className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 text-[10px] font-bold text-white hover:bg-emerald-700"
            >
              <QrCode
                size={14}
              />

              Create Counter Standee
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4 sm:p-5">
          <p className="text-[10px] font-bold text-blue-950">
            How it works
          </p>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StepBox
              number="1"
              title="Create"
              text="Choose a table standee or counter standee."
            />

            <StepBox
              number="2"
              title="Print"
              text="Download the branded standee or print it directly."
            />

            <StepBox
              number="3"
              title="Order"
              text="Customers scan, open the menu and place their order."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   STANDEE TAB
============================================================ */

function StandeeTab({
  canvasRef,
  mode,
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
}) {
  const isTable =
    mode === "table";

  return (
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[390px_minmax(0,1fr)]">
        {/* PREVIEW */}

        <div className="flex justify-center">
          <div className="w-full max-w-[350px] rounded-2xl border border-slate-200 bg-slate-100 p-3">
            <div className="overflow-hidden rounded-xl bg-white shadow-sm">
              {loadingQr ? (
                <div className="flex aspect-[2/3] items-center justify-center">
                  <div className="text-center">
                    <Loader2
                      size={28}
                      className="mx-auto animate-spin text-blue-600"
                    />

                    <p className="mt-2 text-[9px] font-semibold text-slate-500">
                      Preparing standee...
                    </p>
                  </div>
                </div>
              ) : (
                <canvas
                  ref={canvasRef}
                  className="block h-auto w-full"
                />
              )}
            </div>
          </div>
        </div>

        {/* CONTROLS */}

        <div className="space-y-4">
          <div
            className={`rounded-2xl border p-4 ${
              isTable
                ? "border-blue-100 bg-blue-50"
                : "border-emerald-100 bg-emerald-50"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p
                  className={`text-[9px] font-bold uppercase tracking-wider ${
                    isTable
                      ? "text-blue-600"
                      : "text-emerald-600"
                  }`}
                >
                  {isTable
                    ? "Table Standee"
                    : "Counter Standee"}
                </p>

                <h3 className="mt-1 text-base font-extrabold text-slate-900">
                  {isTable
                    ? `Table ${selectedTable?.number || ""}`
                    : "Counter / General"}
                </h3>

                <p className="mt-1 text-[9px] leading-relaxed text-slate-600">
                  {isTable
                    ? `This standee is linked to Table ${
                        selectedTable?.number ||
                        ""
                      }.`
                    : "This standee works without a table number."}
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[8px] font-bold text-emerald-700">
                {loadingQr ? (
                  <Loader2
                    size={10}
                    className="animate-spin"
                  />
                ) : (
                  <CheckCircle2
                    size={10}
                  />
                )}

                {loadingQr
                  ? "Preparing"
                  : "Ready"}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-[9px] font-bold text-slate-600 hover:bg-slate-50"
          >
            ← Back to Setup
          </button>

          {/* CUSTOMIZE */}

          <button
            type="button"
            onClick={() =>
              setCustomize(
                (value) =>
                  !value,
              )
            }
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3"
          >
            <div className="text-left">
              <p className="text-[10px] font-bold text-slate-800">
                Customize Standee
              </p>

              <p className="mt-0.5 text-[9px] text-slate-400">
                Change text, colors and resolution
              </p>
            </div>

            <span
              className={`h-[18px] w-8 rounded-full p-0.5 ${
                customize
                  ? "bg-blue-600"
                  : "bg-slate-300"
              }`}
            >
              <span
                className={`block h-[14px] w-[14px] rounded-full bg-white transition-transform ${
                  customize
                    ? "translate-x-[14px]"
                    : ""
                }`}
              />
            </span>
          </button>

          {customize && (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
              <TextField
                label="Main Title"
                value={
                  standeeTitle
                }
                onChange={
                  setStandeeTitle
                }
              />

              <TextField
                label="Supporting Text"
                value={
                  standeeSubtitle
                }
                onChange={
                  setStandeeSubtitle
                }
              />

              <TextField
                label="Button Text"
                value={
                  standeeCta
                }
                onChange={
                  setStandeeCta
                }
              />

              <div className="grid grid-cols-2 gap-3">
                <ColorField
                  label="Background"
                  value={
                    standeeBg
                  }
                  onChange={
                    setStandeeBg
                  }
                />

                <ColorField
                  label="Accent"
                  value={
                    standeeAccent
                  }
                  onChange={
                    setStandeeAccent
                  }
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    Code Resolution
                  </span>

                  <span className="text-[10px] font-extrabold text-slate-800">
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
                        event.target
                          .value,
                      ),
                    )
                  }
                  className="mt-3 w-full"
                />
              </div>
            </div>
          )}

          {/* PLACEMENT */}

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-start gap-3">
              {isTable ? (
                <Table2
                  size={16}
                  className="mt-0.5 shrink-0 text-blue-600"
                />
              ) : (
                <Store
                  size={16}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />
              )}

              <div>
                <p className="text-[10px] font-bold text-slate-800">
                  Where to place it
                </p>

                <p className="mt-1 text-[9px] leading-relaxed text-slate-500">
                  {isTable
                    ? `Place this standee on Table ${
                        selectedTable?.number ||
                        ""
                      }.`
                    : "Place this standee on your counter, reception, entrance or takeaway area."}
                </p>
              </div>
            </div>
          </div>

          {/* DOWNLOAD / PRINT */}

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={onDownload}
              disabled={
                downloadingStandee ||
                loadingQr
              }
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 text-[10px] font-bold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {downloadingStandee ? (
                <Loader2
                  size={14}
                  className="animate-spin"
                />
              ) : (
                <Download
                  size={14}
                />
              )}

              {downloadingStandee
                ? "Generating..."
                : "Download Standee"}
            </button>

            <button
              type="button"
              onClick={onPrint}
              disabled={loadingQr}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-[10px] font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              <Printer
                size={14}
              />

              Print Standee
            </button>
          </div>

          {/* LINK ACTIONS */}

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
              Menu Link
            </p>

            <p className="mt-1 text-[9px] leading-relaxed text-slate-500">
              Use the exact link connected to this standee.
            </p>

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
              <button
                type="button"
                onClick={
                  onCopyLink
                }
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white text-[9px] font-bold text-slate-700 hover:bg-slate-100"
              >
                <Copy
                  size={13}
                />

                {copied
                  ? "Copied"
                  : "Copy Link"}
              </button>

              <button
                type="button"
                onClick={
                  onShare
                }
                disabled={
                  sharing
                }
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white text-[9px] font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
              >
                {sharing ? (
                  <Loader2
                    size={13}
                    className="animate-spin"
                  />
                ) : (
                  <Share2
                    size={13}
                  />
                )}

                {sharing
                  ? "Sharing..."
                  : "Share"}
              </button>

              <button
                type="button"
                onClick={
                  onOpenLink
                }
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-slate-900 text-[9px] font-bold text-white hover:bg-slate-800"
              >
                <ExternalLink
                  size={13}
                />

                Open Link
              </button>
            </div>
          </div>

          {/* DETAILS */}

          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-[10px] font-bold text-slate-800">
              Standee Details
            </p>

            <div className="mt-3 space-y-2">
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
                        selectedTable?.number ||
                        ""
                      }`
                    : "Counter / General"
                }
              />

              <InfoRow
                label="Size"
                value="1000 × 1500 PNG"
              />

              <InfoRow
                label="Placement"
                value={
                  isTable
                    ? `Table ${
                        selectedTable?.number ||
                        ""
                      }`
                    : "Counter / Reception"
                }
              />
            </div>
          </div>

          {/* CUSTOMER FLOW */}

          <div
            className={`rounded-xl p-4 ${
              isTable
                ? "border border-blue-100 bg-blue-50"
                : "border border-emerald-100 bg-emerald-50"
            }`}
          >
            <p
              className={`text-[10px] font-bold ${
                isTable
                  ? "text-blue-950"
                  : "text-emerald-950"
              }`}
            >
              Customer flow
            </p>

            <div
              className={`mt-2 space-y-1 text-[9px] leading-relaxed ${
                isTable
                  ? "text-blue-800"
                  : "text-emerald-800"
              }`}
            >
              {isTable ? (
                <>
                  <p>
                    Scan Table{" "}
                    {
                      selectedTable?.number
                    } standee.
                  </p>

                  <p>
                    Open menu → Add items → Place order.
                  </p>

                  <p>
                    Table information can travel with the order.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Scan the counter standee.
                  </p>

                  <p>
                    Open menu → Add items → Place order.
                  </p>

                  <p>
                    No table number is required.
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
   TEXT FIELD
============================================================ */

function TextField({
  label,
  value,
  onChange,
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[9px] font-bold uppercase tracking-wider text-slate-400">
        {label}
      </span>

      <input
        type="text"
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value,
          )
        }
        className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-[10px] font-medium text-slate-800 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-100"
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
      <span className="mb-1.5 block text-[9px] font-bold uppercase tracking-wider text-slate-400">
        {label}
      </span>

      <div className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2">
        <input
          type="color"
          value={value}
          onChange={(event) =>
            onChange(
              event.target.value,
            )
          }
          className="h-7 w-7 cursor-pointer rounded-md border-0 bg-transparent p-0"
        />

        <span className="text-[10px] font-semibold text-slate-700">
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
    <div className="flex items-center justify-between gap-3">
      <span className="text-[9px] text-slate-400">
        {label}
      </span>

      <span className="text-right text-[9px] font-bold text-slate-700">
        {value}
      </span>
    </div>
  );
}

/* ============================================================
   PLACEMENT
============================================================ */

function PlacementBox({
  text,
}) {
  return (
    <div className="rounded-lg border border-emerald-100 bg-white px-3 py-2 text-center text-[9px] font-bold text-emerald-700">
      {text}
    </div>
  );
}

/* ============================================================
   STEP
============================================================ */

function StepBox({
  number,
  title,
  text,
}) {
  return (
    <div className="flex items-start gap-2.5 rounded-xl border border-blue-100 bg-white p-3">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[9px] font-extrabold text-white">
        {number}
      </div>

      <div>
        <p className="text-[9px] font-extrabold text-slate-800">
          {title}
        </p>

        <p className="mt-0.5 text-[8px] leading-relaxed text-slate-500">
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
        width > maxWidth &&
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