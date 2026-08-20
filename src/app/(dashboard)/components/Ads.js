"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function Ads() {
  const [ads, setAds] = useState([]);
  const [virtualIndex, setVirtualIndex] = useState(1); // virtual slide index
  const [loading, setLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);
  const [isJumping, setIsJumping] = useState(false);

  const containerRef = useRef(null);
  const timerRef = useRef(null);
  const isDraggingRef = useRef(false);

  // Fetch active ads
  useEffect(() => {
    async function fetchAds() {
      try {
        const res = await fetch("/api/ads");
        const data = await res.json();
        if (data.success && Array.isArray(data.ads)) {
          setAds(data.ads);
        }
      } catch (error) {
        console.error("Error loading ads:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchAds();
  }, []);

  // Set mounted state and measure width
  useEffect(() => {
    setIsMounted(true);
    if (!containerRef.current) return;

    const updateWidth = () => {
      setContainerWidth(containerRef.current.offsetWidth);
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [loading, ads]);

  // Auto scroll logic
  const startTimer = () => {
    stopTimer();
    if (ads.length <= 1) return;
    timerRef.current = setInterval(() => {
      setVirtualIndex((prev) => prev + 1);
    }, 3000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [ads]);

  // Jump transitions without animation
  useEffect(() => {
    if (isJumping) {
      // Clear jumping state in the next render tick
      setIsJumping(false);
    }
  }, [virtualIndex, isJumping]);

  if (loading || ads.length === 0) {
    return null;
  }

  // Skeleton loader until width is measured
  if (!isMounted || containerWidth === 0) {
    return (
      <div
        ref={containerRef}
        className="w-full aspect-[851/315] bg-slate-100/50 border border-slate-200/60 rounded-2xl animate-pulse"
      />
    );
  }

  // If only 1 advertisement is active, display static centered
  if (ads.length === 1) {
    const singleAd = ads[0];
    const renderSingleImage = () => (
      <img
        src={singleAd.imageUrl}
        alt=""
        className="w-full h-full object-cover"
      />
    );

    return (
      <div className="w-full flex justify-center">
        <div className="w-full sm:max-w-[80%] lg:max-w-[70%] aspect-[851/315] overflow-hidden rounded-2xl border border-slate-200/60 shadow-xs bg-slate-50">
          {singleAd.href ? (
            <a
              href={singleAd.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full h-full"
            >
              {renderSingleImage()}
            </a>
          ) : (
            renderSingleImage()
          )}
        </div>
      </div>
    );
  }

  // Virtualized list for infinite scrolling
  const virtualAds = [ads[ads.length - 1], ...ads, ads[0]];

  // Calculate slide sizes in pixels
  let slideWidth = containerWidth;
  let offset = 0;

  if (containerWidth >= 1024) {
    // Desktop / Laptop: 58% width, 21% offset (centering active ad)
    slideWidth = containerWidth * 0.58;
    offset = containerWidth * 0.21;
  } else if (containerWidth >= 640) {
    // Tablet: 70% width, 15% offset
    slideWidth = containerWidth * 0.7;
    offset = containerWidth * 0.15;
  }

  const handleNext = () => {
    if (isJumping) return;
    setVirtualIndex((prev) => prev + 1);
    startTimer();
  };

  const handlePrev = () => {
    if (isJumping) return;
    setVirtualIndex((prev) => prev - 1);
    startTimer();
  };

  const handleDotClick = (index) => {
    if (isJumping) return;
    setVirtualIndex(index + 1);
    startTimer();
  };

  const handleDragStart = () => {
    stopTimer();
    isDraggingRef.current = true;
  };

  const handleDragEnd = (event, info) => {
    const velocityX = info.velocity.x;
    const offsetX = info.offset.x;
    let targetIndex = virtualIndex;

    // Fast swipe detection
    if (offsetX < -30 && velocityX < -150) {
      targetIndex = virtualIndex + 1;
    } else if (offsetX > 30 && velocityX > 150) {
      targetIndex = virtualIndex - 1;
    } else {
      // Slow drag snapping
      const currentX = -virtualIndex * slideWidth + offset + offsetX;
      targetIndex = Math.round(-(currentX - offset) / slideWidth);
    }

    // Clamp between boundaries
    targetIndex = Math.max(0, Math.min(targetIndex, ads.length + 1));
    setVirtualIndex(targetIndex);
    startTimer();

    setTimeout(() => {
      isDraggingRef.current = false;
    }, 100);
  };

  const handleAnimationComplete = () => {
    if (virtualIndex === 0) {
      setIsJumping(true);
      setVirtualIndex(ads.length);
    } else if (virtualIndex === ads.length + 1) {
      setIsJumping(true);
      setVirtualIndex(1);
    }
  };

  const transition = isJumping
    ? { type: "tween", duration: 0 }
    : { type: "spring", stiffness: 220, damping: 28 };

  const renderImage = (ad) => (
    <img
      src={ad.imageUrl}
      alt=""
      draggable="false"
      className="w-full h-full object-cover select-none pointer-events-none"
    />
  );

  // Map the virtual index to get actual ad index for dot indicator highlighting
  const activeAdIndex = (virtualIndex - 1 + ads.length) % ads.length;

  return (
    <div className="w-full mb-6">
      {/* Aspect Ratio Container */}
      <div
        ref={containerRef}
        className="w-full relative overflow-hidden touch-pan-y select-none"
      >
        <motion.div
          className="flex items-center"
          drag="x"
          dragConstraints={{
            left: -((ads.length + 1) * slideWidth - offset),
            right: offset,
          }}
          dragElastic={0.4}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          animate={{ x: -virtualIndex * slideWidth + offset }}
          transition={transition}
          onAnimationComplete={handleAnimationComplete}
        >
          {virtualAds.map((ad, idx) => (
            <div
              key={`${ad.id}-${idx}`}
              className="flex-shrink-0 w-full sm:w-[70%] lg:w-[58%] px-1.5 sm:px-2.5 lg:px-3.5 select-none"
            >
              <div className="w-full aspect-[851/315] overflow-hidden rounded-2xl border border-slate-200/60 shadow-xs bg-slate-50 relative">
                {ad.href ? (
                  <a
                    href={ad.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full h-full select-none"
                    onClick={(e) => {
                      if (isDraggingRef.current) {
                        e.preventDefault();
                      }
                    }}
                  >
                    {renderImage(ad)}
                  </a>
                ) : (
                  renderImage(ad)
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
