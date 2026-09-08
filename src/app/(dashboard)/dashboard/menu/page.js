"use client";

import React, { useState, useEffect, useRef } from "react";
import { Plus, Trash2, Download, CheckCircle2, AlertCircle, QrCode, Folder, Info, ChevronLeft, ChevronRight, Loader2, Check } from "lucide-react";
import MenuThemeSelector from "@/app/(dashboard)/components/digitalmenu/MenuThemeSelector";
import MenuPreview from "@/app/(dashboard)/components/digitalmenu/MenuPreview";
import MenuQrModal from "@/app/(dashboard)/components/digitalmenu/MenuQrModal";
import { getNormalizedThemeId } from "@/app/(dashboard)/components/digitalmenu/themes/themeConfig";

// Continuous watermark category suggestions
const CATEGORY_PLACEHOLDERS = [
  "e.g. Starters & Appetizers",
  "e.g. Specialty Coffee & Teas",
  "e.g. Main Course & Curries",
  "e.g. Wood-Fired Pizzas",
  "e.g. Cold Drinks & Mocktails",
  "e.g. Burgers & Sandwiches",
  "e.g. Desserts & Pastries",
  "e.g. Breakfast & Brunch",
];

// Clean typewriter hook
function useTypewriter(words = CATEGORY_PLACEHOLDERS, typeSpeed = 70, deleteSpeed = 35, pauseTime = 1400) {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    let timeout;
    const currentWord = words[wordIndex % words.length];

    if (!isDeleting && text === currentWord) {
      // Pause at the end of the word before erasing
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && text === "") {
      // Advance to the next category after clearing
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
      timeout = setTimeout(() => {}, 250);
    } else {
      // Character-by-character typing or erasing
      timeout = setTimeout(() => {
        setText((prev) =>
          isDeleting
            ? currentWord.substring(0, prev.length - 1)
            : currentWord.substring(0, prev.length + 1)
        );
      }, isDeleting ? deleteSpeed : typeSpeed);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, pauseTime]);

  return text;
}

export default function MenuBuilder() {
  const [theme, setTheme] = useState("theme11");
  const [businessName, setBusinessName] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [slug, setSlug] = useState("");
  const [flatItems, setFlatItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);
  const [deleteCategoryTarget, setDeleteCategoryTarget] = useState(null);
  const [showQrModal, setShowQrModal] = useState(false);
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);

  const categories = Object.values(
    flatItems.reduce((acc, item) => {
      if (!acc[item.menuId]) {
        acc[item.menuId] = {
          menuId: item.menuId,
          menuName: item.menuName,
          items: [],
        };
      }

      acc[item.menuId].items.push(item);

      return acc;
    }, {}),
  );

  // Animated typing watermark
  const typingCategoryPlaceholder = useTypewriter(CATEGORY_PLACEHOLDERS);

  // Ensure currentCategoryIndex stays within valid bounds when categories change
  useEffect(() => {
    if (categories.length > 0 && currentCategoryIndex >= categories.length) {
      setCurrentCategoryIndex(categories.length - 1);
    }
  }, [categories.length, currentCategoryIndex]);

  useEffect(() => {
    fetch("/api/business/menu")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load menu");
        }
        return res.json();
      })
      .then((data) => {
        setTheme(getNormalizedThemeId(data.theme));
        setBusinessName(data.businessName || "");
        setLogoUrl(data.logoUrl || "");
        setSlug(data.slug || "");
        setFlatItems(data.menus || []);
        setLoading(false);
        // Mark initial load completed after state has been set
        setTimeout(() => {
          initialLoadDoneRef.current = true;
        }, 300);
      })
      .catch((error) => {
        console.error("Error loading menu:", error);
        setLoading(false);
      });
  }, []);

  const initialLoadDoneRef = useRef(false);
  const saveTimeoutRef = useRef(null);

  // Autosave whenever theme or flatItems change
  useEffect(() => {
    if (!initialLoadDoneRef.current || loading) return;

    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    setSaving(true);

    saveTimeoutRef.current = setTimeout(async () => {
      try {
        const res = await fetch("/api/business/menu", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            theme,
            items: flatItems,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Autosave failed");
        }

        setSaveStatus({ type: "success", message: "All changes saved" });
        setTimeout(() => setSaveStatus(null), 2500);
      } catch (error) {
        console.error("Autosave error:", error);
        setSaveStatus({
          type: "error",
          message: error.message || "Autosave failed",
        });
        setTimeout(() => setSaveStatus(null), 4000);
      } finally {
        setSaving(false);
      }
    }, 800); // 800ms debounce

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [theme, flatItems, loading]);



  const handleAddMenu = () => {
    const newMenuId =
      flatItems.length > 0
        ? Math.max(...flatItems.map((item) => item.menuId)) + 1
        : 1;

    // Set menuName as empty string so typing watermark appears immediately
    const newItem = {
      menuId: newMenuId,
      submenuId: 1,
      menuName: "",
      submenuName: "New Item",
      price: "100.00",
      description: "",
      isAvailable: true,
      isActive: true,
    };

    setFlatItems((prev) => [...prev, newItem]);
    setCurrentCategoryIndex(categories.length);
  };

  const handleAddSubmenu = (menuId, menuName) => {
    const menuItems = flatItems.filter((item) => item.menuId === menuId);

    const newSubId =
      menuItems.length > 0
        ? Math.max(...menuItems.map((item) => item.submenuId)) + 1
        : 1;

    const newItem = {
      menuId,
      submenuId: newSubId,
      menuName: menuName || "Category",
      submenuName: "New Item",
      price: "150.00",
      description: "",
      isAvailable: true,
      isActive: true,
    };

    setFlatItems((prev) => [...prev, newItem]);
  };

  const handleUpdateItem = (menuId, submenuId, field, value) => {
    setFlatItems((prev) =>
      prev.map((item) =>
        item.menuId === menuId && item.submenuId === submenuId
          ? {
              ...item,
              [field]: value,
            }
          : item,
      ),
    );
  };

  const handleUpdateMenuName = (menuId, value) => {
    setFlatItems((prev) =>
      prev.map((item) =>
        item.menuId === menuId
          ? {
              ...item,
              menuName: value,
            }
          : item,
      ),
    );
  };

  const handleDeleteItem = (menuId, submenuId) => {
    setFlatItems((prev) =>
      prev.filter(
        (item) => !(item.menuId === menuId && item.submenuId === submenuId),
      ),
    );
  };

  const handleDeleteCategoryClick = (category) => {
    setDeleteCategoryTarget(category);
  };

  const handleConfirmDeleteCategory = () => {
    if (!deleteCategoryTarget) return;
    setFlatItems((prev) =>
      prev.filter((item) => item.menuId !== deleteCategoryTarget.menuId),
    );
    setDeleteCategoryTarget(null);
    setCurrentCategoryIndex((prev) => Math.max(0, prev - 1));
  };

  const [downloading, setDownloading] = useState(false);

  const handleDownloadPdf = async () => {
    try {
      const printElements = document.querySelectorAll(".a4-page");
      if (!printElements || printElements.length === 0) {
        window.print();
        return;
      }

      setDownloading(true);
      setSaveStatus({ type: "success", message: "Generating PDF Menu..." });

      const { jsPDF } = await import("jspdf");
      const htmlToImage = await import("html-to-image");

      // Pre-convert all background and logo images to Base64 data URLs
      // Fixes iOS Safari / WebKit issue where multi-page background images fail to render
      const allImgs = Array.from(document.querySelectorAll(".a4-page img"));
      const originalSrcs = allImgs.map((img) => ({ img, src: img.src }));

      for (const item of originalSrcs) {
        const { img, src } = item;
        if (src && !src.startsWith("data:")) {
          try {
            const res = await fetch(src, { mode: "cors", cache: "force-cache" });
            const blob = await res.blob();
            const base64Data = await new Promise((resolve) => {
              const reader = new FileReader();
              reader.onloadend = () => resolve(reader.result);
              reader.onerror = () => resolve(null);
              reader.readAsDataURL(blob);
            });
            if (base64Data) {
              img.src = base64Data;
              if (img.decode) {
                await img.decode().catch(() => {});
              }
            }
          } catch (e) {
            console.warn("Could not pre-convert image to Base64:", src, e);
          }
        }
      }

      // Small pause to let Safari WebKit render Base64 bitmap data
      await new Promise((resolve) => setTimeout(resolve, 150));

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      for (let i = 0; i < printElements.length; i++) {
        const el = printElements[i];
        const wrapper = el.parentElement;

        const prevTransform = el.style.transform;
        const prevTransformOrigin = el.style.transformOrigin;
        const prevBoxShadow = el.style.boxShadow;
        const prevBorderRadius = el.style.borderRadius;
        const prevBorder = el.style.border;

        const prevWrapperWidth = wrapper ? wrapper.style.width : "";
        const prevWrapperHeight = wrapper ? wrapper.style.height : "";
        const prevWrapperOverflow = wrapper ? wrapper.style.overflow : "";

        let imgData;
        try {
          el.style.transform = "none";
          el.style.transformOrigin = "top left";
          el.style.boxShadow = "none";
          el.style.borderRadius = "0px";
          el.style.border = "none";

          if (wrapper) {
            wrapper.style.width = "680px";
            wrapper.style.height = "962px";
            wrapper.style.overflow = "visible";
          }

          await new Promise((resolve) => setTimeout(resolve, 100));

          imgData = await htmlToImage.toJpeg(el, {
            backgroundColor: "#ffffff",
            pixelRatio: 1.5,
            quality: 0.85,
            width: 680,
            height: 962,
            cacheBust: false,
          });
        } finally {
          el.style.transform = prevTransform;
          el.style.transformOrigin = prevTransformOrigin;
          el.style.boxShadow = prevBoxShadow;
          el.style.borderRadius = prevBorderRadius;
          el.style.border = prevBorder;

          if (wrapper) {
            wrapper.style.width = prevWrapperWidth;
            wrapper.style.height = prevWrapperHeight;
            wrapper.style.overflow = prevWrapperOverflow;
          }
        }

        if (i > 0) {
          pdf.addPage("a4", "portrait");
        }

        pdf.addImage(imgData, "JPEG", 0, 0, 210, 297, undefined, "FAST");
      }

      // Restore original img sources
      for (const item of originalSrcs) {
        if (item.img && item.src) {
          item.img.src = item.src;
        }
      }

      const cleanName = (businessName || "Menu").replace(/\s+/g, "-");
      const fileName = `${cleanName}-Menu.pdf`;

      // On iOS / Mobile devices, use Web Share API if supported for seamless PDF saving/sharing
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      if (isMobile) {
        try {
          const blob = pdf.output("blob");
          const file = new File([blob], fileName, { type: "application/pdf" });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              files: [file],
              title: fileName,
            });
            setSaveStatus({ type: "success", message: "PDF menu ready!" });
            setTimeout(() => setSaveStatus(null), 3500);
            return;
          }
        } catch (shareErr) {
          // User dismissed native share modal or share API unsupported, fall back to pdf.save()
        }
      }

      pdf.save(fileName);
      setSaveStatus({ type: "success", message: "PDF downloaded successfully!" });
      setTimeout(() => setSaveStatus(null), 3500);
    } catch (err) {
      console.error("PDF generation error, triggering window print fallback", err);
      window.print();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* PRINT STYLES */}
      <style>{`
        @media print {
          @page {
            size: 210mm 297mm;
            margin: 0 !important;
          }
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            width: 210mm !important;
            height: 297mm !important;
            overflow: hidden !important;
            background: #ffffff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          body * {
            visibility: hidden !important;
          }
          .no-print, .no-print * {
            display: none !important;
          }
          .print-area, .print-area * {
            visibility: visible !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .print-area {
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            right: 0 !important;
            bottom: 0 !important;
            width: 210mm !important;
            height: 297mm !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border: none !important;
            background: transparent !important;
            z-index: 999999 !important;
          }
          .a4-page {
            box-sizing: border-box !important;
            position: relative !important;
            width: 210mm !important;
            height: 297mm !important;
            max-height: 297mm !important;
            page-break-after: always !important;
            break-after: page !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            overflow: hidden !important;
          }
          .a4-page:last-child {
            page-break-after: auto !important;
            break-after: auto !important;
          }
        }
      `}</style>

      {/* DASHBOARD HEADER */}
      <div className="flex flex-col sm:flex-row justify-between gap-3 items-start sm:items-center border-b border-slate-200 pb-4 no-print">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 tracking-tight">
            Digital Menu Builder
          </h1>
          {businessName && (
            <p className="text-xs text-slate-500 font-normal mt-0.5">
              {businessName}
            </p>
          )}
        </div>

        <div className="w-full sm:w-auto grid grid-cols-3 sm:flex items-center gap-2 sm:gap-2.5">
          {/* AUTOSAVE LIVE STATUS BADGE */}
          <div className="flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-xl sm:rounded-lg text-xs font-medium bg-slate-50 border border-slate-200 min-w-0">
            {saving ? (
              <>
                <Loader2 size={13} className="animate-spin text-blue-600 shrink-0" />
                <span className="text-slate-600 truncate">Saving...</span>
              </>
            ) : (
              <>
                <Check size={13} className="text-emerald-600 shrink-0" strokeWidth={2.5} />
                <span className="text-slate-600 truncate">
                  <span className="sm:hidden">Saved</span>
                  <span className="hidden sm:inline">Autosaved</span>
                </span>
              </>
            )}
          </div>

          {/* QR CODE & STANDEE BUTTON */}
          <button
            onClick={() => setShowQrModal(true)}
            className="flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-2.5 sm:px-3.5 py-2 rounded-xl sm:rounded-lg transition shadow-xs cursor-pointer active:scale-95 min-w-0"
          >
            <QrCode size={15} className="shrink-0" />
            <span className="truncate">
              <span className="sm:hidden">QR Standee</span>
              <span className="hidden sm:inline">QR Code &amp; Standee</span>
            </span>
          </button>

          {/* DOWNLOAD PDF BUTTON */}
          <button
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="flex items-center justify-center gap-1.5 border border-slate-200 text-slate-700 bg-white text-xs font-medium px-2.5 sm:px-3.5 py-2 rounded-xl sm:rounded-lg hover:bg-slate-50 transition disabled:opacity-50 cursor-pointer active:scale-95 min-w-0"
          >
            <Download size={15} className="shrink-0" />
            <span className="truncate">
              {downloading ? (
                <span>Generating...</span>
              ) : (
                <>
                  <span className="sm:hidden">PDF</span>
                  <span className="hidden sm:inline">Download PDF</span>
                </>
              )}
            </span>
          </button>
        </div>
      </div>

      {/* THEME SELECTOR */}
      <div className="no-print">
        <MenuThemeSelector selectedTheme={theme} onSelectTheme={setTheme} />
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* COMPACT EDITOR */}
        <div className="space-y-4 bg-white p-5 rounded-xl border border-slate-200 shadow-2xs no-print">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100">
            <div>
              <h2 className="font-bold text-base text-slate-900">
                Menu Categories &amp; Items
              </h2>
              <p className="text-xs text-slate-500 font-normal">
                Organize menu items under category headers.
              </p>
            </div>

            <button
              onClick={handleAddMenu}
              className="flex items-center gap-1.5 text-xs font-semibold bg-slate-900 text-white px-3.5 py-2 rounded-lg hover:bg-slate-800 transition cursor-pointer shadow-2xs"
            >
              <Plus size={14} />
              Add Category
            </button>
          </div>

          {/* UX HELP GUIDANCE BANNER */}
          <div className="bg-blue-50/90 border border-blue-200/80 rounded-xl p-3 text-xs text-blue-950 flex items-start gap-2.5">
            <Info size={16} className="text-blue-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-bold text-blue-900">How to create your menu:</p>
              <p className="text-blue-800/90 leading-relaxed">
                1. Type a <strong>Category Header Title</strong> below (e.g. <em>Starters</em>, <em>Cold Drinks</em>, <em>Desserts</em>).<br />
                2. Click <strong>+ Add Item</strong> to add dishes, prices, and descriptions under that category.
              </p>
            </div>
          </div>

          {/* EMPTY STATE */}
          {categories.length === 0 && (
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center bg-slate-50/50 space-y-3">
              <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
                <Folder size={20} />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-800">
                  No Categories Added Yet
                </h3>
                <p className="text-xs text-slate-500 mt-1 font-normal">
                  Start by adding your first category (e.g. Starters, Main Course, Drinks).
                </p>
              </div>
              <button
                onClick={handleAddMenu}
                className="inline-flex items-center gap-1.5 bg-slate-900 text-white text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer"
              >
                <Plus size={15} />
                Add First Category
              </button>
            </div>
          )}

          {/* STEPPER NAVIGATION BAR (DESKTOP & MOBILE) */}
          {categories.length > 1 && (
            <div className="bg-slate-900 text-white p-3 rounded-xl shadow-md flex items-center justify-between gap-2 border border-slate-800 my-2">
              <button
                type="button"
                onClick={() => setCurrentCategoryIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentCategoryIndex === 0}
                className="flex items-center gap-1 text-xs font-bold px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition"
              >
                <ChevronLeft size={16} /> Prev Category
              </button>

              <div className="text-center min-w-0 flex-1 px-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                  Category {currentCategoryIndex + 1} of {categories.length}
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-white truncate block">
                  {categories[currentCategoryIndex]?.menuName || "Category"}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setCurrentCategoryIndex((prev) => Math.min(categories.length - 1, prev + 1))}
                disabled={currentCategoryIndex >= categories.length - 1}
                className="flex items-center gap-1 text-xs font-bold px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition shadow-xs"
              >
                Next Category <ChevronRight size={16} />
              </button>
            </div>
          )}

          {/* QUICK CATEGORY PILL TABS FOR DESKTOP & MOBILE */}
          {categories.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {categories.map((cat, idx) => (
                <button
                  key={cat.menuId}
                  type="button"
                  onClick={() => setCurrentCategoryIndex(idx)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer shrink-0 ${
                    idx === currentCategoryIndex
                      ? "bg-slate-900 text-white shadow-2xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200"
                  }`}
                >
                  {idx + 1}. {cat.menuName || "Category"}
                </button>
              ))}
            </div>
          )}

          {/* CATEGORIES LIST */}
          <div className="space-y-5">
            {categories.map((category, index) => {
              const isVisible = index === currentCategoryIndex;

              return (
                <div
                  key={category.menuId}
                  className={`border-2 border-slate-200 hover:border-slate-300 rounded-xl p-4 space-y-3.5 bg-slate-50/50 shadow-2xs transition-all ${
                    isVisible ? "block" : "hidden"
                  }`}
                >
                  {/* CATEGORY HEADER INPUT BOX */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-slate-200">
                    <div className="flex-1 space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                        <Folder size={12} className="text-slate-700" />
                        Category Header Title
                      </label>
                      <input
                        type="text"
                        value={category.menuName}
                        onChange={(e) =>
                          handleUpdateMenuName(category.menuId, e.target.value)
                        }
                        className="w-full font-bold text-slate-900 text-sm bg-white border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 shadow-2xs placeholder:text-slate-400 placeholder:font-normal"
                        placeholder={
                          typingCategoryPlaceholder
                            ? `${typingCategoryPlaceholder}|`
                            : "e.g. Starters"
                        }
                      />
                    </div>

                    <div className="flex items-center gap-2 pt-1 sm:pt-4">
                      <button
                        onClick={() =>
                          handleAddSubmenu(category.menuId, category.menuName)
                        }
                        className="text-xs font-semibold flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg shadow-2xs transition cursor-pointer"
                      >
                        <Plus size={14} />
                        Add Item
                      </button>

                      <button
                        onClick={() => handleDeleteCategoryClick(category)}
                        className="text-slate-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 border border-slate-200 transition cursor-pointer"
                        title="Delete Category"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  {/* ITEMS */}
                  <div className="space-y-2.5 pl-1 sm:pl-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      Menu Items under "{category.menuName || "Category"}"
                    </label>
                    {category.items.map((item) => (
                      <div
                        key={item.submenuId}
                        className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs space-y-2 hover:border-slate-300 transition"
                      >
                        <div className="flex items-center gap-2">
                          {/* ITEM NAME INPUT */}
                          <div className="flex-1">
                            <input
                              type="text"
                              value={item.submenuName}
                              onChange={(e) =>
                                handleUpdateItem(
                                  category.menuId,
                                  item.submenuId,
                                  "submenuName",
                                  e.target.value,
                                )
                              }
                              className="w-full text-xs font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1.5 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-900 placeholder:text-slate-400"
                              placeholder="Item Name (e.g. Classic Latte)"
                            />
                          </div>

                          {/* PRICE INPUT */}
                          <div className="w-28 shrink-0">
                            <input
                              type="text"
                              value={item.price}
                              onChange={(e) =>
                                handleUpdateItem(
                                  category.menuId,
                                  item.submenuId,
                                  "price",
                                  e.target.value,
                                )
                              }
                              className="w-full text-xs font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1.5 text-right focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-900 placeholder:text-slate-400"
                              placeholder="Price (e.g. 150)"
                            />
                          </div>

                          {/* DELETE ITEM */}
                          <button
                            onClick={() =>
                              handleDeleteItem(category.menuId, item.submenuId)
                            }
                            className="text-slate-400 hover:text-red-600 p-1.5 rounded-md hover:bg-red-50 transition cursor-pointer shrink-0"
                            title="Delete item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        {/* ITEM DESCRIPTION */}
                        <input
                          type="text"
                          value={item.description || ""}
                          onChange={(e) =>
                            handleUpdateItem(
                              category.menuId,
                              item.submenuId,
                              "description",
                              e.target.value,
                            )
                          }
                          className="w-full text-xs text-slate-600 bg-slate-50/50 border border-slate-200/80 rounded-md px-2.5 py-1 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-900 placeholder:text-slate-400 font-normal"
                          placeholder="Description (e.g. Double shot espresso with steamed milk)"
                        />
                      </div>
                    ))}
                  </div>

                  {/* BOTTOM STEPPER BUTTONS FOR THIS CATEGORY (DESKTOP & MOBILE) */}
                  {categories.length > 1 && (
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() => setCurrentCategoryIndex((prev) => Math.max(0, prev - 1))}
                        disabled={currentCategoryIndex === 0}
                        className="flex items-center gap-1 text-xs font-bold px-3.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-30 border border-slate-200 cursor-pointer transition"
                      >
                        <ChevronLeft size={15} /> Prev Category
                      </button>

                      <span className="text-[11px] font-bold text-slate-500">
                        {currentCategoryIndex + 1} of {categories.length}
                      </span>

                      <button
                        type="button"
                        onClick={() => setCurrentCategoryIndex((prev) => Math.min(categories.length - 1, prev + 1))}
                        disabled={currentCategoryIndex >= categories.length - 1}
                        className="flex items-center gap-1 text-xs font-bold px-3.5 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-30 cursor-pointer transition"
                      >
                        Next Category <ChevronRight size={15} />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* MINIMAL PREVIEW CONTAINER (STICKY ON DESKTOP) */}
        <div className="w-full lg:sticky lg:top-6 lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto pr-1">
          <MenuPreview
            themeId={theme}
            businessName={businessName}
            logoUrl={logoUrl}
            categories={categories}
          />
        </div>
      </div>

      {/* CONFIRMATION DIALOG FOR CATEGORY DELETION */}
      {deleteCategoryTarget && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 no-print">
          <div className="bg-white rounded-lg max-w-sm w-full p-5 space-y-3 shadow-lg border border-slate-200">
            <h3 className="font-semibold text-base text-slate-900">
              Delete Category?
            </h3>
            <p className="text-xs text-slate-600 font-normal leading-relaxed">
              Are you sure you want to delete{" "}
              <strong className="font-semibold text-slate-800">
                "{deleteCategoryTarget.menuName || "Unnamed Category"}"
              </strong>
              ? This will also remove all items inside this category.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setDeleteCategoryTarget(null)}
                className="px-3.5 py-1.5 text-xs font-medium border border-slate-200 rounded-md text-slate-700 hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDeleteCategory}
                className="px-3.5 py-1.5 text-xs font-medium bg-red-600 text-white rounded-md hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MENU QR CODE & STANDEE MODAL */}
      <MenuQrModal
        isOpen={showQrModal}
        onClose={() => setShowQrModal(false)}
        businessName={businessName}
        logoUrl={logoUrl}
        slug={slug}
      />

      {/* NOTIFICATION TOAST FOR SAVE FEEDBACK */}
      {saveStatus && (
        <div className="fixed bottom-6 right-6 z-50 no-print">
          <div
            className={`px-4 py-3 rounded-lg shadow-xl text-xs font-medium flex items-center gap-2.5 border ${
              saveStatus.type === "success"
                ? "bg-slate-900 text-white border-slate-800"
                : "bg-red-600 text-white border-red-700"
            }`}
          >
            {saveStatus.type === "success" ? (
              <CheckCircle2 size={16} className="text-emerald-400" />
            ) : (
              <AlertCircle size={16} className="text-white" />
            )}
            <span>{saveStatus.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}