"use client";

import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";
import { createPortal } from "react-dom";
import { Check, Loader2, Monitor, Smartphone, Tablet, X } from "lucide-react";
import WebsitePreview from "./WebsitePreview";
import {
  getThemeById,
  normalizeTheme,
  THEME_RENDER_MAP,
} from "../themes/themeRegistry";

/**
 * Determines the initial device mode based on the actual browser viewport width:
 * - Below 640px: Mobile
 * - 640px to 1023px: Tablet
 * - 1024px and above: Desktop
 */
function getDeviceModeFromWindow() {
  if (typeof window === "undefined") return "desktop";
  const width = window.innerWidth;
  if (width < 640) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

/**
 * Copies and synchronizes all stylesheets, styles, fonts, and CSS variables
 * from the main document into the iframe document so Tailwind CSS v4 and
 * theme components render identically with full responsive media query isolation.
 *
 * In Mobile & Tablet modes, scrollbar gutters and borders are seamlessly eliminated
 * so the website content fills the true 375px/768px screen width with zero white lines.
 */
function syncStylesToIframe(doc, viewport = "desktop") {
  if (!doc || typeof document === "undefined") return;

  // 1. Ensure viewport meta tag exists
  if (!doc.querySelector('meta[name="viewport"]')) {
    const meta = doc.createElement("meta");
    meta.name = "viewport";
    meta.content = "width=device-width, initial-scale=1.0, maximum-scale=1.0";
    doc.head.appendChild(meta);
  }

  // 2. Base styles, font inheritance, seamless edge reset, and responsive scrollbars
  let baseStyle = doc.getElementById("preview-base-styles");
  if (!baseStyle) {
    baseStyle = doc.createElement("style");
    baseStyle.id = "preview-base-styles";
    doc.head.appendChild(baseStyle);
  }

  const isMobileOrTablet = viewport === "mobile" || viewport === "tablet";

  baseStyle.textContent = `
    :root {
      --font-body: 'Manrope', system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      --font-display: 'Sora', 'Manrope', system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    *, *::before, *::after {
      box-sizing: border-box;
    }
    html {
      width: 100%;
      min-height: 100%;
      margin: 0 !important;
      padding: 0 !important;
      scroll-behavior: smooth;
      -webkit-text-size-adjust: 100%;
      text-size-adjust: 100%;
      overflow-x: hidden;
      background-color: transparent !important;
    }
    body {
      width: 100%;
      min-height: 100%;
      margin: 0 !important;
      padding: 0 !important;
      overflow-x: hidden;
      overflow-y: auto;
      font-family: var(--font-body);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      background-color: transparent !important;
    }
    #preview-root {
      width: 100%;
      min-height: 100%;
      margin: 0 !important;
      padding: 0 !important;
      background-color: transparent !important;
    }
    .website-preview-root,
    .website-preview-content {
      width: 100% !important;
      max-width: 100% !important;
      margin: 0 !important;
      padding: 0 !important;
      background-color: transparent !important;
    }
    /* Ensure the theme root element fills the display flush to the device bezels without rogue borders */
    [data-theme] > div {
      border-left: 0 !important;
      border-right: 0 !important;
      border-radius: 0 !important;
    }
    ${
      isMobileOrTablet
        ? `
    /* Hide scrollbar gutter in mobile & tablet so content covers full 375px / 768px with no white edge strip */
    html {
      scrollbar-width: none !important;
      -ms-overflow-style: none !important;
    }
    html::-webkit-scrollbar {
      display: none !important;
      width: 0 !important;
      height: 0 !important;
    }
    body {
      scrollbar-width: none !important;
      -ms-overflow-style: none !important;
    }
    body::-webkit-scrollbar {
      display: none !important;
      width: 0 !important;
      height: 0 !important;
    }
    `
        : `
    /* Desktop custom sleek scrollbar */
    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    ::-webkit-scrollbar-track {
      background: transparent;
    }
    ::-webkit-scrollbar-thumb {
      background: rgba(148, 163, 184, 0.4);
      border-radius: 9999px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: rgba(148, 163, 184, 0.7);
    }
    * {
      scrollbar-width: thin;
      scrollbar-color: rgba(148, 163, 184, 0.4) transparent;
    }
    `
    }
    /* =========================================================
       RESPONSIVE HAMBURGER NAVIGATION (Preview Modal Only):
       Active on ALL screen sizes except Desktop and Laptop (below 1024px),
       including Tablet (768px) and Mobile (375px).
       Desktop and Laptop (1024px+) retain the full horizontal nav bar.
       Logo, business name, and hamburger menu remain properly aligned and visible.
       ========================================================= */
    @media (max-width: 1023.98px) {
      header .flex.md\\:hidden,
      [data-theme] header .flex.md\\:hidden {
        display: flex !important;
        position: relative;
        z-index: 50 !important;
      }
      header .hidden.md\\:block,
      [data-theme] header .hidden.md\\:block {
        display: none !important;
      }
      header div.md\\:hidden,
      [data-theme] header div.md\\:hidden {
        display: block !important;
        position: relative;
        z-index: 50 !important;
      }
      header button.fixed.md\\:hidden,
      [data-theme] header button.fixed.md\\:hidden {
        display: block !important;
        z-index: 40 !important;
      }
      header button[aria-label*="navigation menu"],
      [data-theme] header button[aria-label*="navigation menu"] {
        display: inline-flex !important;
        pointer-events: auto !important;
      }
    }
    ${
      viewport !== "desktop"
        ? `
    header .flex.md\\:hidden,
    [data-theme] header .flex.md\\:hidden {
      display: flex !important;
      position: relative;
      z-index: 50 !important;
    }
    header .hidden.md\\:block,
    [data-theme] header .hidden.md\\:block {
      display: none !important;
    }
    header div.md\\:hidden,
    [data-theme] header div.md\\:hidden {
      display: block !important;
      position: relative;
      z-index: 50 !important;
    }
    header button.fixed.md\\:hidden,
    [data-theme] header button.fixed.md\\:hidden {
      display: block !important;
      z-index: 40 !important;
    }
    header button[aria-label*="navigation menu"],
    [data-theme] header button[aria-label*="navigation menu"] {
      display: inline-flex !important;
      pointer-events: auto !important;
    }
    `
        : ""
    }

    /* =========================================================
       BACKGROUND INTERACTION LOCK (When Hamburger Menu Is Open):
       1. Lock page scrolling on html and body.
       2. Disable all background clicks, hover, and actions outside header.
       3. Keep only the header and open menu interactive.
       ========================================================= */
    html[data-menu-open="true"],
    body[data-menu-open="true"],
    html:has(header button[aria-expanded="true"]),
    body:has(header button[aria-expanded="true"]) {
      overflow: hidden !important;
      overscroll-behavior: none !important;
      touch-action: none !important;
      height: 100% !important;
      max-height: 100vh !important;
    }

    html[data-menu-open="true"] [data-theme] > :not(header),
    body[data-menu-open="true"] [data-theme] > :not(header),
    html:has(header button[aria-expanded="true"]) [data-theme] > :not(header),
    body:has(header button[aria-expanded="true"]) [data-theme] > :not(header),
    html[data-menu-open="true"] .website-preview-content > :not(header),
    body[data-menu-open="true"] .website-preview-content > :not(header),
    html:has(header button[aria-expanded="true"]) .website-preview-content > :not(header),
    body:has(header button[aria-expanded="true"]) .website-preview-content > :not(header) {
      pointer-events: none !important;
      user-select: none !important;
    }

    header,
    [data-theme] header {
      position: sticky;
      top: 0;
      z-index: 50 !important;
    }

    header .flex.md\\:hidden,
    [data-theme] header .flex.md\\:hidden {
      position: relative;
      z-index: 50 !important;
      pointer-events: auto !important;
    }

    header div.md\\:hidden,
    [data-theme] header div.md\\:hidden {
      position: relative;
      z-index: 50 !important;
      pointer-events: auto !important;
      max-height: calc(100vh - 64px);
      overflow-y: auto;
      overscroll-behavior: contain;
    }

    header button,
    [data-theme] header button,
    header a,
    [data-theme] header a {
      pointer-events: auto !important;
    }
  `;

  // 3. Ensure base tag for resolving any relative URLs
  if (!doc.querySelector("base")) {
    const base = doc.createElement("base");
    base.href = document.baseURI || window.location.href;
    doc.head.appendChild(base);
  }

  // 4. Sync <link> stylesheets (Google Fonts, Tailwind/Next.js chunk stylesheets)
  const links = document.head.querySelectorAll(
    'link[rel="stylesheet"], link[rel="preconnect"], link[rel="dns-prefetch"]'
  );
  links.forEach((link, idx) => {
    const href = link.getAttribute("href");
    const key = href || `link-${idx}`;
    const safeKey = key.replace(/["\\]/g, "\\$&");
    if (!doc.head.querySelector(`[data-synced-href="${safeKey}"]`)) {
      try {
        const clone = link.cloneNode(true);
        clone.setAttribute("data-synced-href", key);
        doc.head.appendChild(clone);
      } catch (_) {}
    }
  });

  // 5. Sync <style> tags (Tailwind CSS v4, emotion, dynamic styles)
  const styles = document.head.querySelectorAll("style");
  styles.forEach((styleNode, idx) => {
    const key = styleNode.id || `style-${idx}`;
    const safeKey = key.replace(/["\\]/g, "\\$&");
    const existing = doc.head.querySelector(`[data-synced-id="${safeKey}"]`);

    let cssText = styleNode.textContent;
    if (!cssText && styleNode.sheet) {
      try {
        const rules = Array.from(styleNode.sheet.cssRules || []);
        cssText = rules.map((r) => r.cssText).join("\n");
      } catch (_) {}
    }

    if (existing) {
      if (existing.textContent !== cssText) {
        existing.textContent = cssText || "";
      }
    } else {
      const newStyle = doc.createElement("style");
      newStyle.setAttribute("data-synced-id", key);
      newStyle.textContent = cssText || "";
      doc.head.appendChild(newStyle);
    }
  });

  // 6. Ensure baseStyle is at the end of doc.head for highest precedence
  if (baseStyle && doc.head.lastElementChild !== baseStyle) {
    doc.head.appendChild(baseStyle);
  }
}

export default function ThemePreviewModal({
  themeId,
  currentSelectedTheme,
  onSelectTheme,
  onClose,
  previewData = {},
}) {
  // 1. Initial preview mode selected based on the actual browser viewport width
  const [viewport, setViewport] = useState(getDeviceModeFromWindow);
  const [frameScale, setFrameScale] = useState(1);
  const [mountNode, setMountNode] = useState(null);

  const previewAreaRef = useRef(null);
  const iframeRef = useRef(null);
  const viewportRef = useRef(viewport);
  viewportRef.current = viewport;

  const themeMeta = getThemeById(themeId);
  const isCurrentlySelected =
    currentSelectedTheme === themeId ||
    normalizeTheme(currentSelectedTheme) === themeId ||
    THEME_RENDER_MAP[currentSelectedTheme] === themeId;

  // Re-detect default device selection for each new modal session / theme opening
  useEffect(() => {
    setViewport(getDeviceModeFromWindow());
  }, [themeId]);

  const handleApply = () => {
    onSelectTheme(themeId);
    onClose();
  };

  // Fixed unscaled device frame dimensions (outer bezel dimensions)
  const unscaledDimensions = useMemo(() => {
    if (viewport === "mobile") {
      return { width: 391, height: 776 }; // 375px viewport + 16px bezels
    }
    if (viewport === "tablet") {
      return { width: 784, height: 1004 }; // 768px viewport + 16px bezels
    }
    return { width: 0, height: 0 };
  }, [viewport]);

  // Calculate visual scale factor so the device frame fits inside the available preview area
  const calculateScale = useCallback(() => {
    if (!previewAreaRef.current) return;
    if (viewport === "desktop") {
      setFrameScale(1);
      return;
    }

    const area = previewAreaRef.current;
    const paddingX = window.innerWidth < 640 ? 16 : 32;
    const paddingY = window.innerWidth < 640 ? 16 : 32;
    const availW = Math.max(0, area.clientWidth - paddingX);
    const availH = Math.max(0, area.clientHeight - paddingY);

    if (availW <= 0 || availH <= 0) return;

    const targetW = viewport === "mobile" ? 391 : 784;
    const targetH = viewport === "mobile" ? 776 : 1004;

    const scale = Math.min(
      1,
      Math.max(0.2, Math.min(availW / targetW, availH / targetH))
    );

    setFrameScale((prev) => {
      if (Math.abs(prev - scale) < 0.002) return prev;
      return Number(scale.toFixed(4));
    });
  }, [viewport]);

  // Recalculate scale on viewport changes, modal container resize, or window resize
  useEffect(() => {
    calculateScale();

    const areaEl = previewAreaRef.current;
    if (!areaEl) return;

    let rafId = null;
    const observer = new ResizeObserver(() => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(calculateScale);
    });

    observer.observe(areaEl);
    window.addEventListener("resize", calculateScale);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", calculateScale);
    };
  }, [calculateScale]);

  // Initialize iframe document and portal mount node once when iframe mounts
  const initIframeDoc = useCallback((iframeEl) => {
    if (!iframeEl) {
      setMountNode(null);
      return;
    }
    try {
      const doc = iframeEl.contentDocument || iframeEl.contentWindow?.document;
      if (doc && doc.body) {
        syncStylesToIframe(doc, viewportRef.current);
        let root = doc.getElementById("preview-root");
        if (!root) {
          root = doc.createElement("div");
          root.id = "preview-root";
          root.style.width = "100%";
          root.style.minHeight = "100%";
          doc.body.appendChild(root);
        }
        setMountNode(root);
      }
    } catch (e) {
      console.warn("Iframe doc access error:", e);
    }
  }, []);

  const handleIframeRef = useCallback(
    (node) => {
      iframeRef.current = node;
      if (node) {
        initIframeDoc(node);
      } else {
        setMountNode(null);
      }
    },
    [initIframeDoc]
  );

  // Keep styles synchronized and manage background lock when menu is toggled
  useEffect(() => {
    if (!mountNode) return;
    const doc = mountNode.ownerDocument;
    if (!doc) return;

    syncStylesToIframe(doc, viewport);

    // 1. Manage background overlay element inside the iframe to block background clicks and close menu on outside click
    let backdrop = doc.getElementById("preview-menu-backdrop");
    if (!backdrop) {
      backdrop = doc.createElement("div");
      backdrop.id = "preview-menu-backdrop";
      backdrop.style.position = "fixed";
      backdrop.style.inset = "0";
      backdrop.style.backgroundColor = "rgba(0, 0, 0, 0.55)";
      backdrop.style.backdropFilter = "blur(3px)";
      backdrop.style.WebkitBackdropFilter = "blur(3px)";
      backdrop.style.zIndex = "35";
      backdrop.style.display = "none";
      backdrop.style.cursor = "pointer";
      backdrop.setAttribute("aria-hidden", "true");
      doc.body.appendChild(backdrop);
    }

    const handleBackdropClick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const openBtn = doc.querySelector('header button[aria-expanded="true"]');
      if (openBtn) {
        openBtn.click();
      }
    };
    backdrop.addEventListener("click", handleBackdropClick);

    // 2. Track menu open/closed state to lock/unlock background interactions
    const checkMenuState = () => {
      const openBtn = doc.querySelector('header button[aria-expanded="true"]');
      const isMenuOpen = Boolean(openBtn);

      if (isMenuOpen) {
        doc.documentElement.setAttribute("data-menu-open", "true");
        doc.body.setAttribute("data-menu-open", "true");
        doc.documentElement.style.overflow = "hidden";
        doc.body.style.overflow = "hidden";
        backdrop.style.display = "block";
      } else {
        doc.documentElement.removeAttribute("data-menu-open");
        doc.body.removeAttribute("data-menu-open");
        doc.documentElement.style.overflow = "";
        doc.body.style.overflow = "";
        backdrop.style.display = "none";
      }
    };

    checkMenuState();

    // 3. MutationObserver on iframe document to immediately detect menu opening/closing
    const menuObserver = new MutationObserver(() => {
      checkMenuState();
    });

    menuObserver.observe(doc.body, {
      attributes: true,
      attributeFilter: ["aria-expanded"],
      subtree: true,
      childList: true,
    });

    // 4. Keyboard handler to close menu on Escape and prevent scrolling keys on background
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        const openBtn = doc.querySelector('header button[aria-expanded="true"]');
        if (openBtn) {
          e.preventDefault();
          e.stopPropagation();
          openBtn.click();
        }
      } else if (doc.documentElement.getAttribute("data-menu-open") === "true") {
        if (
          ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key) &&
          !e.target.closest("header")
        ) {
          e.preventDefault();
        }
      }
    };
    doc.addEventListener("keydown", handleKeyDown);

    // 5. Wheel and touch prevention on background when menu is open
    const handleDocWheel = (e) => {
      if (doc.documentElement.getAttribute("data-menu-open") === "true") {
        if (!e.target.closest("header")) {
          e.preventDefault();
          e.stopPropagation();
        }
      }
    };
    doc.addEventListener("wheel", handleDocWheel, { passive: false });

    const handleDocTouch = (e) => {
      if (doc.documentElement.getAttribute("data-menu-open") === "true") {
        if (!e.target.closest("header")) {
          e.preventDefault();
          e.stopPropagation();
        }
      }
    };
    doc.addEventListener("touchmove", handleDocTouch, { passive: false });

    // 6. Prevent external link clicks from leaving the builder while preserving in-page anchor navigation
    const handleDocClick = (e) => {
      const anchor = e.target.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#" || href.startsWith("javascript:")) {
        e.preventDefault();
        return;
      }
      if (
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("//") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      ) {
        e.preventDefault();
      }
    };

    doc.addEventListener("click", handleDocClick);

    // Watch parent document head for any dynamically injected or updated styles
    const observer = new MutationObserver(() => {
      syncStylesToIframe(doc, viewport);
    });

    observer.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      doc.removeEventListener("click", handleDocClick);
      doc.removeEventListener("keydown", handleKeyDown);
      doc.removeEventListener("wheel", handleDocWheel);
      doc.removeEventListener("touchmove", handleDocTouch);
      backdrop.removeEventListener("click", handleBackdropClick);
      menuObserver.disconnect();
      observer.disconnect();
      doc.documentElement.removeAttribute("data-menu-open");
      doc.body.removeAttribute("data-menu-open");
      doc.documentElement.style.overflow = "";
      doc.body.style.overflow = "";
    };
  }, [mountNode, viewport]);

  // Forward wheel events from the device frame chrome to the iframe window (blocked when menu is open)
  const handleFrameWheel = useCallback((e) => {
    if (iframeRef.current?.contentWindow) {
      const iframeDoc = iframeRef.current.contentDocument;
      if (
        iframeDoc?.documentElement?.getAttribute("data-menu-open") === "true" ||
        iframeDoc?.querySelector('header button[aria-expanded="true"]')
      ) {
        return;
      }
      try {
        iframeRef.current.contentWindow.scrollBy({
          top: e.deltaY,
          left: e.deltaX,
          behavior: "auto",
        });
      } catch (_) {}
    }
  }, []);

  const unscaledWidth = unscaledDimensions.width;
  const unscaledHeight = unscaledDimensions.height;

  return (
    <div
      className="fixed inset-0 z-[600] bg-slate-950/80 backdrop-blur-md flex flex-col items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl h-[92vh] sm:h-[90vh] bg-slate-900 rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. TOP HEADER CONTROLS BAR */}
        <div className="bg-slate-950 border-b border-slate-800 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          {/* Theme Info */}
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: themeMeta.primaryColor }}
            />
            <div className="truncate">
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-sm text-white truncate">
                  {themeMeta.name} Theme Preview
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
                  {themeMeta.category}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate hidden sm:block">
                {themeMeta.tagline}
              </p>
            </div>
          </div>

          {/* VIEWPORT CONTROLS */}
          <div className="flex items-center bg-slate-900 border border-slate-800 p-1 rounded-xl shadow-xs">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                viewport === "desktop"
                  ? "bg-slate-800 text-white shadow-2xs"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Desktop View (Available Width)"
            >
              <Monitor size={14} />
              <span className="hidden sm:inline">Desktop</span>
            </button>

            <button
              type="button"
              onClick={() => setViewport("tablet")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                viewport === "tablet"
                  ? "bg-slate-800 text-white shadow-2xs"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Tablet View (768px)"
            >
              <Tablet size={14} />
              <span className="hidden sm:inline">Tablet</span>
            </button>

            <button
              type="button"
              onClick={() => setViewport("mobile")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                viewport === "mobile"
                  ? "bg-slate-800 text-white shadow-2xs"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Mobile View (375px)"
            >
              <Smartphone size={14} />
              <span className="hidden sm:inline">Mobile</span>
            </button>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleApply}
              className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition shadow-sm ${
                isCurrentlySelected
                  ? "bg-emerald-600 text-white"
                  : "bg-[#3956BC] hover:bg-blue-700 text-white"
              }`}
            >
              <Check size={14} className="stroke-[3]" />
              <span>{isCurrentlySelected ? "Current Theme" : "Use This Theme"}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
              aria-label="Close Preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* 2. PREVIEW AREA: FITS SCALED DEVICE WITHOUT CLIPPING OR PHANTOM SCROLLBARS */}
        <div
          ref={previewAreaRef}
          className="flex-1 w-full h-full bg-slate-950/60 p-2 sm:p-4 overflow-hidden flex items-center justify-center relative"
        >
          {/* LAYOUT WRAPPER ACCURATELY SIZED TO THE VISUALLY SCALED BOUNDS */}
          <div
            style={
              viewport === "desktop"
                ? {
                    width: "100%",
                    height: "100%",
                    maxWidth: "1152px",
                    display: "flex",
                    flexDirection: "column",
                  }
                : {
                    width: Math.round(unscaledWidth * frameScale),
                    height: Math.round(unscaledHeight * frameScale),
                    position: "relative",
                    flexShrink: 0,
                  }
            }
            className="transition-[width,height] duration-300 ease-out"
          >
            {/* DEVICE FRAME (VISUALLY SCALED WHILE MAINTAINING TRUE CSS VIEWPORT FOR IFRAME) */}
            <div
              style={
                viewport === "desktop"
                  ? { width: "100%", height: "100%" }
                  : {
                      width: unscaledWidth,
                      height: unscaledHeight,
                      transform: `translateZ(0) scale(${frameScale})`,
                      transformOrigin: "top left",
                      position: "absolute",
                      top: 0,
                      left: 0,
                      WebkitBackfaceVisibility: "hidden",
                      backfaceVisibility: "hidden",
                    }
              }
              onWheel={viewport !== "desktop" ? handleFrameWheel : undefined}
              className={`flex flex-col select-none shadow-2xl bg-slate-900 overflow-hidden transition-[transform] duration-300 ease-out ${
                viewport === "mobile"
                  ? "rounded-[44px] border-[8px] border-slate-800"
                  : viewport === "tablet"
                  ? "rounded-[32px] border-[8px] border-slate-800"
                  : "rounded-2xl border border-slate-800"
              }`}
            >
              {/* Device Header Bar */}
              {viewport === "mobile" ? (
                <div className="h-5 bg-slate-900 flex items-center justify-center shrink-0">
                  <div className="w-20 h-1.5 bg-slate-800 rounded-full" />
                </div>
              ) : viewport === "tablet" ? (
                <div className="h-4 bg-slate-900 flex items-center justify-center shrink-0">
                  <div className="w-2.5 h-2.5 bg-slate-800 rounded-full" />
                </div>
              ) : (
                <div className="h-8 bg-slate-950 border-b border-slate-800 px-3 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex-1 max-w-xs mx-auto">
                    <div className="bg-slate-900 border border-slate-800 rounded-md px-3 py-0.5 text-[10px] text-slate-400 font-mono text-center truncate">
                      preview.brandsync.local
                    </div>
                  </div>
                  <div className="w-12" />
                </div>
              )}

              {/* Screen Area (Background is dark slate-950, perfectly eliminating white seams) */}
              <div
                className="flex-1 w-full min-h-0 relative overflow-hidden bg-slate-950 flex items-center justify-center"
                style={{
                  width:
                    viewport === "mobile"
                      ? "375px"
                      : viewport === "tablet"
                      ? "768px"
                      : "100%",
                }}
              >
                {!mountNode && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-900 text-slate-400 gap-2.5">
                    <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
                    <span className="text-xs font-medium">
                      Loading {themeMeta?.name || "Theme"} Preview...
                    </span>
                  </div>
                )}
                <iframe
                  ref={handleIframeRef}
                  onLoad={() => {
                    if (iframeRef.current) {
                      initIframeDoc(iframeRef.current);
                    }
                  }}
                  title={`${themeMeta?.name || "Theme"} Preview`}
                  frameBorder="0"
                  className="w-full h-full border-0 block bg-transparent"
                  style={{
                    width: "100%",
                    height: "100%",
                  }}
                />
              </div>

              {/* Device Footer Bar */}
              {viewport === "mobile" ? (
                <div className="h-4 bg-slate-900 flex items-center justify-center shrink-0">
                  <div className="w-28 h-1 bg-slate-800 rounded-full" />
                </div>
              ) : viewport === "tablet" ? (
                <div className="h-3 bg-slate-900 shrink-0" />
              ) : null}
            </div>
          </div>
        </div>

        {/* Portal WebsitePreview into the isolated iframe document */}
        {mountNode &&
          createPortal(
            <WebsitePreview
              theme={themeId}
              showLogo={
                previewData.showLogo !== undefined && previewData.showLogo !== null
                  ? Boolean(previewData.showLogo)
                  : true
              }
              headerData={previewData.headerData}
              heroData={previewData.heroData}
              aboutData={previewData.aboutData}
              services={previewData.services}
              products={previewData.products}
              instagramData={previewData.instagramData}
              photosData={previewData.photosData}
              videosData={previewData.videosData}
              reviewsData={previewData.reviewsData}
              footerData={previewData.footerData}
              business={previewData.business}
            />,
            mountNode
          )}
      </div>
    </div>
  );
}
