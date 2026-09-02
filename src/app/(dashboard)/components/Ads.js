"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Ads() {
  const [ads, setAds] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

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

  // Auto-rotate ads if there is more than 1 advertisement
  useEffect(() => {
    if (ads.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ads.length);
    }, 4500); // Rotates every 4.5 seconds
    return () => clearInterval(timer);
  }, [ads.length]);

  if (loading || ads.length === 0) {
    return null;
  }

  const currentAd = ads[currentIndex];

  const renderImage = () => (
    <img
      src={currentAd.imageUrl}
      alt={currentAd.title || "Advertisement"}
      className="w-full h-full select-none"
    />
  );

  return (
    <div className="w-full mb-6">
      {/* Reduced height banner container with premium styling */}
      <div className="w-full relative overflow-hidden rounded-2xl border border-slate-200/60 shadow-xs bg-slate-50 aspect-[900/400] md:hidden sm:block">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentAd.id || currentIndex}
            initial={{ opacity: 0, x: 100, skewX: -4 }}
            animate={{ opacity: 1, x: 0, skewX: 0 }}
            exit={{ opacity: 0, x: -100, skewX: 4 }}
            transition={{
              duration: 0.5,
              ease: [0.25, 1, 0.5, 1],
            }}
            className="w-full h-full absolute inset-0"
          >
            {currentAd.href ? (
              <a
                href={currentAd.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full h-full"
              >
                {renderImage()}
              </a>
            ) : (
              renderImage()
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
