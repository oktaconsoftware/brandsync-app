"use client";

import { forwardRef } from "react";
import FooterDesigns from "./FooterDesigns.jsx";
import { FOOTER_CONFIG } from "./footerConfig";

const POST_WIDTH = 1080;
const POST_HEIGHT = 1350;

const BrandPostFrame = forwardRef(function BrandPostFrame(
  {
    backgroundUrl,
    business,
    headline = "",
    subtitle = "",
    cta = "",
    design = {},
    brandColor = "#3182ce",
    footerStyle = "classic",
    onBackgroundError,
    onBackgroundLoad,
  },
  ref
) {
  const footerHeight = Number(FOOTER_CONFIG?.height) || 100;
  const imageHeight = POST_HEIGHT - footerHeight;

  /* =====================================================
     DESIGN VALUES
  ====================================================== */
  const headlineColor = design?.headlineColor || "#FFFFFF";
  const subtitleColor = design?.subtitleColor || "#F8FAFC";
  const accentColor = design?.accentColor || brandColor || "#3182ce";
  
  // A slightly stronger default overlay ensures elegant thin fonts are readable
  const overlayOpacity = Number(design?.overlayOpacity) || 45; 
  const overlayAlpha = Math.min(100, Math.max(0, overlayOpacity)) / 100;

  const businessName = business?.businessName || business?.name || "";

  return (
    <div
      ref={ref}
      className="relative flex flex-col bg-slate-900 overflow-hidden"
      style={{
        width: `${POST_WIDTH}px`,
        height: `${POST_HEIGHT}px`,
      }}
    >
      {/* =================================================
          TEMPLATE AREA (IMAGE + CONTENT)
      ================================================= */}
      <div
        className="relative flex flex-col justify-center items-center overflow-hidden"
        style={{
          width: `${POST_WIDTH}px`,
          height: `${imageHeight}px`,
        }}
      >
        {/* BACKGROUND IMAGE */}
        {backgroundUrl ? (
          <img
            src={backgroundUrl}
            alt="BrandSync template"
            crossOrigin="anonymous"
            onLoad={onBackgroundLoad}
            onError={onBackgroundError}
            draggable="false"
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
        ) : (
          <div className="absolute inset-0 w-full h-full bg-slate-800 z-0" />
        )}

        {/* SMOOTH DARK OVERLAY */}
        {overlayAlpha > 0 && (
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background: `linear-gradient(to bottom, rgba(0,0,0,${overlayAlpha - 0.1}), rgba(0,0,0,${overlayAlpha + 0.15}))`,
            }}
          />
        )}

        {/* CANVA-STYLE BUSINESS BADGE (Clean & Subtle) */}
        {businessName && (
          <div className="absolute top-12 left-12 z-20 px-6 py-2.5 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full">
            <span 
              className="text-white text-xl font-medium tracking-wide drop-shadow-sm"
            >
              {businessName}
            </span>
          </div>
        )}

        {/* =================================================
            CANVA-STYLE POST CONTENT
        ================================================= */}
        <div className="relative z-20 flex flex-col items-center text-center px-20 w-full max-w-[900px]">
          
          {/* Decorative Canva-style Quote Icon */}
          <div className="mb-8 opacity-80" style={{ color: accentColor }}>
            <svg width="54" height="40" viewBox="0 0 54 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.6364 40C20.5909 40 24.3636 34.6154 24.3636 27.6923C24.3636 21.3462 20.3182 17.6923 15.1818 17.6923C14.0909 17.6923 13.5455 17.8846 12.4545 18.2692C12.7273 12.3077 16.5455 6.15385 24.1818 2.30769L20.6364 0C10.5455 5.57692 3.72727 15.1923 3.72727 27.3077C3.72727 34.6154 8.09091 40 14.6364 40ZM43.8182 40C49.7727 40 53.5455 34.6154 53.5455 27.6923C53.5455 21.3462 49.5 17.6923 44.3636 17.6923C43.2727 17.6923 42.7273 17.8846 41.6364 18.2692C41.9091 12.3077 45.7273 6.15385 53.3636 2.30769L49.8182 0C39.7273 5.57692 32.9091 15.1923 32.9091 27.3077C32.9091 34.6154 37.2727 40 43.8182 40Z" />
            </svg>
          </div>

          {headline && (
            <h1
              className="font-semibold" // Changed from font-black
              style={{
                color: headlineColor,
                fontSize: "56px", // Much cleaner size
                lineHeight: "1.25",
                textShadow: "0 4px 15px rgba(0,0,0,0.15)", // Soft, natural shadow
                wordBreak: "break-word",
              }}
            >
              {headline}
            </h1>
          )}

          {/* Elegant Canva Divider Line */}
          {(headline || subtitle) && (
            <div 
              className="w-24 h-[3px] rounded-full my-8" 
              style={{ backgroundColor: accentColor, opacity: 0.8 }} 
            />
          )}

          {subtitle && (
            <p
              className="font-medium" // Clean, readable weight
              style={{
                color: subtitleColor,
                fontSize: "28px", // Elegant base reading size
                lineHeight: "1.6",
                textShadow: "0 2px 10px rgba(0,0,0,0.15)",
                whiteSpace: "pre-line",
              }}
            >
              {subtitle}
            </p>
          )}

          {cta && (
            <div
              className="mt-12 px-10 py-4 rounded-xl inline-flex items-center justify-center font-semibold transition-transform"
              style={{
                backgroundColor: accentColor,
                color: "#FFFFFF",
                fontSize: "22px",
                letterSpacing: "0.2px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.2)", // Softer floating shadow
              }}
            >
              {cta}
            </div>
          )}
        </div>
      </div>

      {/* =====================================================
          BRANDSYNC FOOTER
      ====================================================== */}
      <div
        className="relative z-30 w-full bg-white"
        style={{
          height: `${footerHeight}px`,
        }}
      >
        <FooterDesigns
          style={footerStyle}
          business={business}
          brandColor={brandColor}
        />
      </div>
    </div>
  );
});

BrandPostFrame.displayName = "BrandPostFrame";
export default BrandPostFrame;