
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

  // Ensure the registry is always treated as an array.
  const themes = useMemo(() => {
    return Array.isArray(THEMES_REGISTRY)
      ? THEMES_REGISTRY.filter((theme) => theme && theme.id)
      : [];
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
