"use client";

import { forwardRef } from "react";

import FooterDesigns from "./FooterDesigns.jsx";
import { FOOTER_CONFIG } from "./footerConfig";

const POST_WIDTH = 1080;
const POST_HEIGHT = 1350;

const BrandPostFrame = forwardRef(
  function BrandPostFrame(
    {
      backgroundUrl,
      business,
      brandColor = "#3182ce",
      footerStyle = "classic",
      onBackgroundError,
      onBackgroundLoad,
    },
    ref
  ) {
    const footerHeight =
      Number(FOOTER_CONFIG?.height) || 100;

    const imageHeight =
      POST_HEIGHT - footerHeight;

    return (
      <div
        ref={ref}
        className="relative overflow-hidden bg-white"
        style={{
          width: `${POST_WIDTH}px`,
          height: `${POST_HEIGHT}px`,
        }}
      >
        {/* =====================================================
            TEMPLATE AREA
        ====================================================== */}

        <div
          className="relative overflow-hidden bg-slate-100"
          style={{
            width: `${POST_WIDTH}px`,
            height: `${imageHeight}px`,
          }}
        >
          {backgroundUrl ? (
           <img
  src={backgroundUrl}
  alt="BrandSync template"
  crossOrigin="anonymous"
  onLoad={onBackgroundLoad}
  onError={onBackgroundError}
  draggable="false"
  style={{
    display: "block",
    width: "1080px",
    height: "1350px",
    maxWidth: "none",
    objectFit: "fill",
    objectPosition: "top left",
  }}
/>
          ) : (
            <div className="w-full h-full bg-slate-100" />
          )}
        </div>

        {/* =====================================================
            BRANDSYNC FOOTER
        ====================================================== */}

        <div
          className="absolute left-0 bottom-0"
          style={{
            width: `${POST_WIDTH}px`,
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
  }
);

BrandPostFrame.displayName =
  "BrandPostFrame";

export default BrandPostFrame;