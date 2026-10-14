
"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  THEMES_REGISTRY,
  normalizeTheme,
  isValidTheme,
} from "../themes/themeRegistry";

import ThemeCard from "./ThemeCard";
import ThemePreviewModal from "./ThemePreviewModal";

// Fixed, manually curated theme order to ensure visual balance:
// Alternates between dark, light, colorful, and neutral themes, avoiding
// consecutive dark themes, similar dominant colors, or adjacent categories.
const CURATED_THEME_ORDER = [

  "creative-agency",
  "modern-retail",
  "hospitality-luxury",
  "salon-spa",
  "fashion-boutique",
  "construction-architecture",
  "education-institute",
  "wedding-events",
  "real-estate",
  "portfolio-creator",
  "restaurant-cafe",
  "professional-services",
  "medical-healthcare",
  "fitness-gym",
];

export default function ThemeGallery({
  selectedTheme = "",
  onSelectTheme,
  onConfirmTheme,
  previewData = {},
}) {
  // Normalize the theme received from the parent.
  const canonicalSelectedId = useMemo(() => {
    if (!selectedTheme || !isValidTheme(selectedTheme)) {
      return "";
    }

    return normalizeTheme(selectedTheme);
  }, [selectedTheme]);

  const [activeThemeId, setActiveThemeId] = useState(
    canonicalSelectedId
  );

  const [previewModalThemeId, setPreviewModalThemeId] =
    useState(null);

  // Sync local selection whenever the parent changes the theme.
  useEffect(() => {
    setActiveThemeId(canonicalSelectedId);
  }, [canonicalSelectedId]);

  // Use the fixed curated order for a visually balanced gallery display.
  const themes = useMemo(() => {
    if (!Array.isArray(THEMES_REGISTRY)) {
      return [];
    }

    const themeMap = new Map(
      THEMES_REGISTRY.filter((theme) => theme && theme.id).map((theme) => [
        theme.id,
        theme,
      ])
    );

    const orderedThemes = CURATED_THEME_ORDER.map((id) =>
      themeMap.get(id)
    ).filter(Boolean);

    // Safeguard: include any registry themes not present in CURATED_THEME_ORDER
    THEMES_REGISTRY.forEach((theme) => {
      if (theme && theme.id && !CURATED_THEME_ORDER.includes(theme.id)) {
        orderedThemes.push(theme);
      }
    });

    return orderedThemes;
  }, []);

  // Select a theme.
  const handleSelectTheme = useCallback(
    (themeId) => {
      const normalizedId = normalizeTheme(themeId);

      if (!isValidTheme(normalizedId)) {
        return;
      }

      setActiveThemeId(normalizedId);
      onSelectTheme?.(normalizedId);
    },
    [onSelectTheme]
  );

  // Confirm selection and continue to the next setup step.
  const handleConfirmTheme = useCallback(
    (themeId, event) => {
      event?.preventDefault?.();
      event?.stopPropagation?.();

      const normalizedId = normalizeTheme(
        themeId || activeThemeId
      );

      if (!isValidTheme(normalizedId)) {
        return;
      }

      setActiveThemeId(normalizedId);
      onSelectTheme?.(normalizedId);
      onConfirmTheme?.(normalizedId);
    },
    [activeThemeId, onSelectTheme, onConfirmTheme]
  );

  // Open the existing theme preview modal.
  const handleOpenPreview = useCallback((themeId) => {
    const normalizedId = normalizeTheme(themeId);

    if (!isValidTheme(normalizedId)) {
      return;
    }

    setPreviewModalThemeId(normalizedId);
  }, []);

  const handleClosePreview = useCallback(() => {
    setPreviewModalThemeId(null);
  }, []);

  // Confirm from inside the preview modal.
  const handlePreviewSelect = useCallback(
    (themeId) => {
      handleConfirmTheme(themeId);
      setPreviewModalThemeId(null);
    },
    [handleConfirmTheme]
  );

  return (
    <section
      className="w-full min-w-0"
      aria-label="Choose a website theme"
    >
      {/* Responsive theme gallery */}
      {themes.length > 0 ? (
        <div
          className="
            grid
            w-full
            min-w-0
            grid-cols-2
            items-stretch
            gap-3
            sm:grid-cols-3
            sm:gap-4
            lg:gap-5
            xl:grid-cols-4
          "
        >
          {themes.map((themeItem, index) => (
            <div
              key={themeItem.id}
              className="
                min-w-0
                [&>article]:h-full
                [&>article]:w-full
              "
            >
              <ThemeCard
                theme={themeItem}
                instanceKey={`theme-gallery-${themeItem.id}`}
                isSelected={
                  activeThemeId === themeItem.id
                }
                onSelect={handleSelectTheme}
                onConfirm={handleConfirmTheme}
                onOpenPreview={handleOpenPreview}
                hasDragged={false}
                priority={index < 4}
              />
            </div>
          ))}
        </div>
      ) : (
        // Empty state
        <div className="
          flex min-h-48 flex-col
          items-center justify-center
          rounded-xl border border-dashed
          border-slate-300 bg-white
          px-5 py-10 text-center
        ">
          <p className="text-sm font-semibold text-slate-800">
            No themes available
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Website themes will appear here when available.
          </p>
        </div>
      )}

      {/* Theme preview modal */}
      {previewModalThemeId && (
        <ThemePreviewModal
          themeId={previewModalThemeId}
          currentSelectedTheme={activeThemeId}
          onSelectTheme={handlePreviewSelect}
          onClose={handleClosePreview}
          previewData={previewData}
        />
      )}
    </section>
  );
}
