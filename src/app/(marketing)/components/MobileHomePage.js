"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Sparkles,
} from "lucide-react";

const slides = [
  {
    id: 1,
    eyebrow: "Google + Brand Posts",
    title: "Get Discovered.",
    highlight: "Get Remembered.",
    description:
      "Improve your Google presence and create professional branded posts with AI.",
  },
  {
    id: 2,
    eyebrow: "Digital Card + Website",
    title: "Your Business.",
    highlight: "Always Online.",
    description:
      "Share your digital card, catalog, payments and website from one simple place.",
  },
  {
    id: 3,
    eyebrow: "AI + WhatsApp",
    title: "Automate More.",
    highlight: "Grow Faster.",
    description:
      "Get AI-powered marketing assistance and automate customer conversations with WhatsApp.",
  },
];

export default function MobileHomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const touchStartX = useRef(0);

  // =========================================================
  // AUTO SLIDE
  // =========================================================
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) =>
        current === slides.length - 1
          ? 0
          : current + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // =========================================================
  // TOUCH SWIPE
  // =========================================================
  const handleTouchStart = (event) => {
    touchStartX.current =
      event.changedTouches[0].screenX;
  };

  const handleTouchEnd = (event) => {
    const touchEndX =
      event.changedTouches[0].screenX;

    const difference =
      touchStartX.current - touchEndX;

    if (Math.abs(difference) < 50) {
      return;
    }

    if (difference > 0) {
      setActiveSlide((current) =>
        current === slides.length - 1
          ? 0
          : current + 1
      );
    } else {
      setActiveSlide((current) =>
        current === 0
          ? slides.length - 1
          : current - 1
      );
    }
  };

  const slide = slides[activeSlide];

  return (
    <main
      className="
        h-[100dvh]
        w-full
        overflow-hidden
        bg-[#EEF3F9]
        font-['Poppins',sans-serif]
      "
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* =====================================================
          FULL MOBILE SCREEN
      ===================================================== */}
      <div
        className="
          grid
          h-full
          min-h-0
          grid-rows-[minmax(0,1fr)_auto]
        "
      >

        {/* ===================================================
            IMAGE AREA
        =================================================== */}
        <section className="relative min-h-0 overflow-hidden ">

          <img
            src="/brandsync-mobile-hero.png"
            alt="BrandSync - Grow your business with AI"
            className="
              absolute
              inset-0
              h-full
              w-full
              
              object-cover
              object-center
            "
          />

          {/* Image overlay */}
          <div
            className="
              absolute
              inset-0
              bg-gradient-to-b
              from-black/35
              via-black/5
              to-black/20
            "
          />

          {/* Bottom fade */}
          <div
            className="
              absolute
              inset-x-0
              bottom-0
              h-24
              bg-gradient-to-t
              from-[#EEF3F9]
              to-transparent
            "
          />

    
       

        </section>

        {/* ===================================================
            BOTTOM CONTENT PANEL
        =================================================== */}
        <section
          className="
            relative
            z-30
            bg-white
            px-4
            pb-[calc(env(safe-area-inset-bottom)+42px)]
            pt-4
            shadow-[0_-12px_35px_rgba(15,23,42,.10)]
          "
        >
          <div
            className="
              mx-auto
              w-full
              max-w-[430px]
            "
          >

          
<div className="mb-4 flex items-center justify-center gap-2">
  <span className="h-px w-7 bg-blue-200" />

  <span
    className="
      text-[9px]
      font-medium
      tracking-[0.18em]
      text-blue-600
    "
  >
    {slide.eyebrow}
  </span>

  <span className="h-px w-7 bg-blue-200" />
</div>

            {/* =================================================
                TITLE
            ================================================= */}
            <h1
              className="
                mx-auto
                mt-1.5
                max-w-[380px]
                text-center
                text-[clamp(24px,7.5vw,31px)]
                font-extrabold
                leading-[1.06]
                tracking-[-0.9px]
                text-slate-950
              "
            >
              {slide.title}

              <span className="block text-blue-600">
                {slide.highlight}
              </span>
            </h1>

            {/* =================================================
                DESCRIPTION
            ================================================= */}
            <p
              className="
                mx-auto
                mt-2
                max-w-[355px]
                text-center
                text-[clamp(10px,3vw,12px)]
                leading-[1.5]
                text-slate-500
              "
            >
              {slide.description}
            </p>

            {/* =================================================
                SLIDE DOTS
            ================================================= */}
            <div className="mt-3 flex items-center justify-center gap-1.5">
              {slides.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setActiveSlide(index)
                  }
                  aria-label={`Go to slide ${index + 1}`}
                  className={`
                    h-1.5
                    rounded-full
                    transition-all
                    duration-300
                    ${
                      activeSlide === index
                        ? "w-7 bg-blue-600"
                        : "w-1.5 bg-slate-200"
                    }
                  `}
                />
              ))}
            </div>

            {/* =================================================
                GET STARTED
            ================================================= */}
            <Link
              href="/auth"
              className="
                mt-3
                flex
                h-[48px]
                w-full
                items-center
                justify-center
                gap-2
                rounded-[16px]
                bg-blue-600
                text-[13px]
                font-bold
                text-white
                shadow-[0_9px_22px_rgba(37,99,235,.22)]
                transition-transform
                active:scale-[0.985]
              "
            >
              <span>
                Get Started
              </span>

              <span
                className="
                  flex
                  h-6
                  w-6
                  items-center
                  justify-center
                  rounded-full
                  bg-white/15
                "
              >
                <ArrowRight size={14} />
              </span>
            </Link>

            {/* =================================================
                LOGIN
            ================================================= */}
            <Link
              href="/auth?mode=login"
              className="
                mt-2
                flex
                h-[42px]
                w-full
                items-center
                justify-center
                rounded-[16px]
                border
                border-slate-200
                bg-white
                text-[11.5px]
                font-semibold
                text-slate-800
              "
            >
              Already have an account?

              <span className="ml-1 text-blue-600">
                Login
              </span>
            </Link>

            {/* =================================================
                TRUST
            ================================================= */}
            <div
              className="
                mt-2.5
                flex
                items-center
                justify-center
                gap-1.5
              "
            >
              <div
                className="
                  flex
                  h-4
                  w-4
                  items-center
                  justify-center
                  rounded-full
                  bg-green-50
                  text-green-600
                "
              >
                <Check
                  size={10}
                  strokeWidth={2.5}
                />
              </div>

              <span
                className="
                  text-[9px]
                  font-medium
                  text-slate-400
                "
              >
                Simple · Secure · Built for business growth
              </span>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}