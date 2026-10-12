"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { THEMES_REGISTRY, normalizeTheme, isValidTheme } from "../themes/themeRegistry";
import ThemeCard from "./ThemeCard";
import ThemePreviewModal from "./ThemePreviewModal";

/**
 * ThemeGallery
 * Open, Unboxed Two-Row Floating Theme Selector:
 * 1. Theme cards float directly on the page background without boxed panel wrappers
 * 2. Exactly TWO horizontal rows moving continuously in opposite directions (Row 1 Left, Row 2 Right)
 * 3. All 13 canonical themes distributed evenly across both rows
 * 4. Immediate freeze of BOTH rows on any theme card click with zero-jump hold
 * 5. Selected card stays stationary and displays the "Select Theme" confirmation button
 * 6. Smooth confirmation continuing through the existing Theme -> Next -> Header flow
 * 7. Gesture drag handling with accidental-swipe protection and reduced-motion support
 */
export default function ThemeGallery({
  selectedTheme = "",
  onSelectTheme,
  onConfirmTheme,
  previewData = {},
  isSetupMode = false,
}) {
  // Clean canonical normalized ID
  const canonicalSelectedId = useMemo(() => {
    if (!selectedTheme || !isValidTheme(selectedTheme)) return "";
    return normalizeTheme(selectedTheme);
  }, [selectedTheme]);

  // Current active/focused theme ID
  const [activeThemeId, setActiveThemeId] = useState(canonicalSelectedId);
  const [activeInstanceKey, setActiveInstanceKey] = useState("");

  // Pause state for both rows
  const [isPaused, setIsPaused] = useState(false);
  const [previewModalThemeId, setPreviewModalThemeId] = useState(null);

  // Sync external selectedTheme if changed from parent
  useEffect(() => {
    if (canonicalSelectedId && canonicalSelectedId !== activeThemeId) {
      setActiveThemeId(canonicalSelectedId);
    }
  }, [canonicalSelectedId]);

  // MANDATORY: Divide themes into EXACTLY TWO groups distributed evenly
  const { row1Themes, row2Themes } = useMemo(() => {
    const r1 = THEMES_REGISTRY.filter((_, idx) => idx % 2 === 0);
    const r2 = THEMES_REGISTRY.filter((_, idx) => idx % 2 !== 0);
    return { row1Themes: r1, row2Themes: r2 };
  }, []);

  // Repetition counts for infinite seamless loop across ultra-wide displays
  const repeatCount1 = 3;
  const repeatCount2 = 3;

  // Animation & gesture references for both rows
  const track1Ref = useRef(null);
  const track2Ref = useRef(null);
  const set0Row1Ref = useRef(null);
  const set0Row2Ref = useRef(null);

  const offset1Ref = useRef(0);
  const offset2Ref = useRef(0);

  const isPausedRef = useRef(isPaused);
  const singleSetWidth1Ref = useRef(0);
  const singleSetWidth2Ref = useRef(0);

  const animationFrameIdRef = useRef(null);
  const lastTimestampRef = useRef(null);

  // Gesture handling refs
  const isDragging1Ref = useRef(false);
  const isDragging2Ref = useRef(false);
  const pointerStartX1Ref = useRef(0);
  const pointerStartX2Ref = useRef(0);
  const lastPointerX1Ref = useRef(0);
  const lastPointerX2Ref = useRef(0);
  const hasDraggedRef = useRef(false);

  // Calibrated smooth floating speed (pixels per second)
  const SPEED = 34;

  // Sync isPausedRef with isPaused state
  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // Measure single set width for both rows
  const measureSetWidths = useCallback(() => {
    if (set0Row1Ref.current) {
      const w1 = set0Row1Ref.current.offsetWidth + 14; // 14px corresponds to gap-3.5
      if (w1 > 0) singleSetWidth1Ref.current = w1;
    }
    if (set0Row2Ref.current) {
      const w2 = set0Row2Ref.current.offsetWidth + 14;
      if (w2 > 0) singleSetWidth2Ref.current = w2;
    }
  }, []);

  // Main Dual-Row Opposite-Direction Animation Loop
  useEffect(() => {
    measureSetWidths();

    // Respect prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setIsPaused(true);
      isPausedRef.current = true;
      return;
    }

    const handleResize = () => {
      measureSetWidths();
    };

    window.addEventListener("resize", handleResize);

    const tick = (timestamp) => {
      if (!lastTimestampRef.current) {
        lastTimestampRef.current = timestamp;
      }
      const deltaTime = Math.min((timestamp - lastTimestampRef.current) / 1000, 0.1);
      lastTimestampRef.current = timestamp;

      if (!isPausedRef.current) {
        // ROW 1: Floats Leftward
        if (!isDragging1Ref.current && singleSetWidth1Ref.current > 0) {
          offset1Ref.current += SPEED * deltaTime;
          if (offset1Ref.current >= singleSetWidth1Ref.current) {
            offset1Ref.current -= singleSetWidth1Ref.current;
          } else if (offset1Ref.current < 0) {
            offset1Ref.current += singleSetWidth1Ref.current;
          }

          if (track1Ref.current) {
            track1Ref.current.style.transform = `translate3d(-${offset1Ref.current}px, 0, 0)`;
          }
        }

        // ROW 2: Floats in the OPPOSITE Direction (Rightward)
        if (!isDragging2Ref.current && singleSetWidth2Ref.current > 0) {
          offset2Ref.current += SPEED * deltaTime;
          if (offset2Ref.current >= singleSetWidth2Ref.current) {
            offset2Ref.current -= singleSetWidth2Ref.current;
          } else if (offset2Ref.current < 0) {
            offset2Ref.current += singleSetWidth2Ref.current;
          }

          const xPos2 = offset2Ref.current - singleSetWidth2Ref.current;
          if (track2Ref.current) {
            track2Ref.current.style.transform = `translate3d(${xPos2}px, 0, 0)`;
          }
        }
      }

      animationFrameIdRef.current = requestAnimationFrame(tick);
    };

    animationFrameIdRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      lastTimestampRef.current = null;
    };
  }, [measureSetWidths]);

  // CRITICAL REQUIREMENT: Stop BOTH rows immediately on theme card click
  const handleSelectThemeCard = useCallback(
    (themeId, instanceKey) => {
      setIsPaused(true);
      isPausedRef.current = true;

      const cleanId = normalizeTheme(themeId);
      setActiveThemeId(cleanId);
      setActiveInstanceKey(instanceKey);

      if (onSelectTheme) {
        onSelectTheme(cleanId);
      }
    },
    [onSelectTheme]
  );

  // CRITICAL REQUIREMENT: Confirm theme selection and proceed to Header settings
  const handleConfirmTheme = useCallback(
    (themeId, e) => {
      if (e) {
        e.stopPropagation();
        e.preventDefault();
      }
      const targetTheme = normalizeTheme(themeId || activeThemeId);
      if (!isValidTheme(targetTheme)) return;

      if (onSelectTheme) {
        onSelectTheme(targetTheme);
      }

      if (onConfirmTheme) {
        onConfirmTheme(targetTheme);
      }
    },
    [activeThemeId, onConfirmTheme, onSelectTheme]
  );

  // Gesture handling for Row 1
  const handlePointerDownRow1 = (e) => {
    if (e.target.closest("button") || e.target.closest("input")) return;
    isDragging1Ref.current = true;
    pointerStartX1Ref.current = e.clientX;
    lastPointerX1Ref.current = e.clientX;
    hasDraggedRef.current = false;
  };

  const handlePointerMoveRow1 = (e) => {
    if (!isDragging1Ref.current) return;
    const totalDeltaX = e.clientX - pointerStartX1Ref.current;
    if (Math.abs(totalDeltaX) > 6) {
      hasDraggedRef.current = true;
    }

    if (hasDraggedRef.current) {
      const stepDiff = e.clientX - lastPointerX1Ref.current;
      lastPointerX1Ref.current = e.clientX;
      offset1Ref.current -= stepDiff;

      if (singleSetWidth1Ref.current > 0) {
        if (offset1Ref.current >= singleSetWidth1Ref.current) {
          offset1Ref.current -= singleSetWidth1Ref.current;
        } else if (offset1Ref.current < 0) {
          offset1Ref.current += singleSetWidth1Ref.current;
        }
      }

      if (track1Ref.current) {
        track1Ref.current.style.transform = `translate3d(-${offset1Ref.current}px, 0, 0)`;
      }
    }
  };

  const handlePointerUpRow1 = () => {
    isDragging1Ref.current = false;
    setTimeout(() => {
      hasDraggedRef.current = false;
    }, 60);
  };

  // Gesture handling for Row 2
  const handlePointerDownRow2 = (e) => {
    if (e.target.closest("button") || e.target.closest("input")) return;
    isDragging2Ref.current = true;
    pointerStartX2Ref.current = e.clientX;
    lastPointerX2Ref.current = e.clientX;
    hasDraggedRef.current = false;
  };

  const handlePointerMoveRow2 = (e) => {
    if (!isDragging2Ref.current) return;
    const totalDeltaX = e.clientX - pointerStartX2Ref.current;
    if (Math.abs(totalDeltaX) > 6) {
      hasDraggedRef.current = true;
    }

    if (hasDraggedRef.current) {
      const stepDiff = e.clientX - lastPointerX2Ref.current;
      lastPointerX2Ref.current = e.clientX;
      offset2Ref.current -= stepDiff;

      if (singleSetWidth2Ref.current > 0) {
        if (offset2Ref.current >= singleSetWidth2Ref.current) {
          offset2Ref.current -= singleSetWidth2Ref.current;
        } else if (offset2Ref.current < 0) {
          offset2Ref.current += singleSetWidth2Ref.current;
        }
      }

      if (track2Ref.current) {
        const xPos2 = offset2Ref.current - singleSetWidth2Ref.current;
        track2Ref.current.style.transform = `translate3d(${xPos2}px, 0, 0)`;
      }
    }
  };

  const handlePointerUpRow2 = () => {
    isDragging2Ref.current = false;
    setTimeout(() => {
      hasDraggedRef.current = false;
    }, 60);
  };

  return (
    <div className="w-full space-y-3 sm:space-y-3.5 py-1 select-none relative">
      {/* Subtle edge fade masks for seamless floating exit/entrance on page edges */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-slate-50/90 via-slate-50/40 to-transparent z-15" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-slate-50/90 via-slate-50/40 to-transparent z-15" />

      {/* ==========================================
          ROW 1: FLOATS LEFTWARD (Direction 1)
         ========================================== */}
      <div
        className="overflow-hidden w-full cursor-grab active:cursor-grabbing"
        onPointerDown={handlePointerDownRow1}
        onPointerMove={handlePointerMoveRow1}
        onPointerUp={handlePointerUpRow1}
        onPointerCancel={handlePointerUpRow1}
        style={{ touchAction: "pan-y" }}
      >
        <div
          ref={track1Ref}
          className="flex gap-3 sm:gap-3.5 shrink-0 will-change-transform"
          style={{ transform: "translate3d(0, 0, 0)" }}
        >
          {/* Row 1 Set 0 (Measured for wrap length) */}
          <div ref={set0Row1Ref} className="flex gap-3 sm:gap-3.5 shrink-0">
            {row1Themes.map((themeItem) => {
              const instanceKey = `r1-s0-${themeItem.id}`;
              const isCardSelected =
                activeThemeId === themeItem.id ||
                (activeInstanceKey && activeInstanceKey === instanceKey);

              return (
                <ThemeCard
                  key={instanceKey}
                  theme={themeItem}
                  instanceKey={instanceKey}
                  isSelected={isCardSelected}
                  onSelect={handleSelectThemeCard}
                  onConfirm={handleConfirmTheme}
                  onOpenPreview={(tId) => setPreviewModalThemeId(tId)}
                  hasDragged={hasDraggedRef.current}
                />
              );
            })}
          </div>

          {/* Row 1 Duplicate Sets for Infinite Wrap */}
          {Array.from({ length: repeatCount1 - 1 }).map((_, setIdx) => {
            const currentSetIndex = setIdx + 1;
            return (
              <div
                key={`r1-set-${currentSetIndex}`}
                className="flex gap-3 sm:gap-3.5 shrink-0"
                aria-hidden={currentSetIndex > 1 ? "true" : undefined}
              >
                {row1Themes.map((themeItem) => {
                  const instanceKey = `r1-s${currentSetIndex}-${themeItem.id}`;
                  const isCardSelected =
                    activeThemeId === themeItem.id &&
                    (activeInstanceKey ? activeInstanceKey === instanceKey : currentSetIndex === 1);

                  return (
                    <ThemeCard
                      key={instanceKey}
                      theme={themeItem}
                      instanceKey={instanceKey}
                      isSelected={isCardSelected}
                      onSelect={handleSelectThemeCard}
                      onConfirm={handleConfirmTheme}
                      onOpenPreview={(tId) => setPreviewModalThemeId(tId)}
                      hasDragged={hasDraggedRef.current}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* ==========================================
          ROW 2: FLOATS RIGHTWARD (Direction 2)
         ========================================== */}
      <div
        className="overflow-hidden w-full cursor-grab active:cursor-grabbing"
        onPointerDown={handlePointerDownRow2}
        onPointerMove={handlePointerMoveRow2}
        onPointerUp={handlePointerUpRow2}
        onPointerCancel={handlePointerUpRow2}
        style={{ touchAction: "pan-y" }}
      >
        <div
          ref={track2Ref}
          className="flex gap-3 sm:gap-3.5 shrink-0 will-change-transform"
          style={{ transform: "translate3d(0, 0, 0)" }}
        >
          {/* Row 2 Set 0 (Measured for wrap length) */}
          <div ref={set0Row2Ref} className="flex gap-3 sm:gap-3.5 shrink-0">
            {row2Themes.map((themeItem) => {
              const instanceKey = `r2-s0-${themeItem.id}`;
              const isCardSelected =
                activeThemeId === themeItem.id ||
                (activeInstanceKey && activeInstanceKey === instanceKey);

              return (
                <ThemeCard
                  key={instanceKey}
                  theme={themeItem}
                  instanceKey={instanceKey}
                  isSelected={isCardSelected}
                  onSelect={handleSelectThemeCard}
                  onConfirm={handleConfirmTheme}
                  onOpenPreview={(tId) => setPreviewModalThemeId(tId)}
                  hasDragged={hasDraggedRef.current}
                />
              );
            })}
          </div>

          {/* Row 2 Duplicate Sets for Infinite Wrap */}
          {Array.from({ length: repeatCount2 - 1 }).map((_, setIdx) => {
            const currentSetIndex = setIdx + 1;
            return (
              <div
                key={`r2-set-${currentSetIndex}`}
                className="flex gap-3 sm:gap-3.5 shrink-0"
                aria-hidden={currentSetIndex > 1 ? "true" : undefined}
              >
                {row2Themes.map((themeItem) => {
                  const instanceKey = `r2-s${currentSetIndex}-${themeItem.id}`;
                  const isCardSelected =
                    activeThemeId === themeItem.id &&
                    (activeInstanceKey ? activeInstanceKey === instanceKey : currentSetIndex === 1);

                  return (
                    <ThemeCard
                      key={instanceKey}
                      theme={themeItem}
                      instanceKey={instanceKey}
                      isSelected={isCardSelected}
                      onSelect={handleSelectThemeCard}
                      onConfirm={handleConfirmTheme}
                      onOpenPreview={(tId) => setPreviewModalThemeId(tId)}
                      hasDragged={hasDraggedRef.current}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* THEME PREVIEW MODAL */}
      {previewModalThemeId && (
        <ThemePreviewModal
          themeId={previewModalThemeId}
          currentSelectedTheme={activeThemeId}
          onSelectTheme={(themeId) => {
            handleConfirmTheme(themeId);
            setPreviewModalThemeId(null);
          }}
          onClose={() => setPreviewModalThemeId(null)}
          previewData={previewData}
        />
      )}
    </div>
  );
}
