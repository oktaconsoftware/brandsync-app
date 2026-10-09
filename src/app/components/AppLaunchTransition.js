"use client";

import { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { SplashScreen } from "@capacitor/splash-screen";

export default function AppLaunchTransition() {
  const [phase, setPhase] = useState("hidden");

  useEffect(() => {
    // Only run inside the installed Android/iOS app.
    if (!Capacitor.isNativePlatform()) {
      return;
    }

    let handoffTimer;
    let fadeTimer;
    let removeTimer;

    // Display the animated overlay over the loaded page.
    setPhase("visible");

    // Give React time to paint the overlay before hiding
    // the native splash screen.
    handoffTimer = window.setTimeout(() => {
      SplashScreen.hide({
        fadeOutDuration: 250,
      }).catch((error) => {
        console.warn(
          "Native splash handoff failed:",
          error
        );
      });
    }, 120);

    // Let the brand animation finish.
    fadeTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, 1000);

    // Remove the overlay, revealing the actual route.
    removeTimer = window.setTimeout(() => {
      setPhase("hidden");
    }, 1450);

    return () => {
      window.clearTimeout(handoffTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (phase === "hidden") {
    return null;
  }

  return (
    <div
      role="status"
      aria-label="Opening BrandSync"
      className={`brandsync-launch fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-[#F5F8FF] ${
        phase === "exiting"
          ? "brandsync-launch-exit"
          : ""
      }`}
    >
      {/* Background lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(59,130,246,0.16),transparent_52%)]" />

      <div className="relative flex flex-col items-center">

        {/* Animated logo container */}
        <div className="brandsync-logo relative flex h-24 w-24 items-center justify-center rounded-[28px] border border-white bg-white p-4 shadow-[0_15px_50px_rgba(37,99,235,0.16)]">
          <div className="brandsync-ring absolute inset-[-9px] rounded-[33px] border border-blue-200/80" />

          <img
            src="/whitebglogo.png"
            alt="BrandSync"
            className="relative z-10 h-auto w-full object-contain"
          />
        </div>

        {/* Brand name */}
        <h1 className="brandsync-title mt-7 text-[28px] font-extrabold tracking-[-1px] text-slate-950">
          Brand<span className="text-blue-600">Sync</span>
        </h1>

        <p className="brandsync-tagline mt-2 text-center text-[10px] font-medium tracking-[0.08em] text-slate-500">
          Your Business Stronger Online
        </p>

        {/* Loading dots */}
        <div className="mt-8 flex items-center gap-1.5">
          <span className="brandsync-dot" />
          <span className="brandsync-dot brandsync-dot-2" />
          <span className="brandsync-dot brandsync-dot-3" />
        </div>

      </div>

      <style jsx>{`
        .brandsync-launch {
          opacity: 1;
          transition: opacity 400ms ease;
        }

        .brandsync-launch-exit {
          opacity: 0;
          pointer-events: none;
        }

        .brandsync-logo {
          animation: brandsync-logo-enter 650ms
            cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        .brandsync-ring {
          animation: brandsync-ring-pulse 1.6s ease-out infinite;
        }

        .brandsync-title {
          animation: brandsync-text-enter 500ms 120ms ease-out both;
        }

        .brandsync-tagline {
          animation: brandsync-text-enter 500ms 220ms ease-out both;
        }

        .brandsync-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: #2563eb;
          animation: brandsync-dot-pulse 850ms ease-in-out infinite;
        }

        .brandsync-dot-2 {
          animation-delay: 150ms;
        }

        .brandsync-dot-3 {
          animation-delay: 300ms;
        }

        @keyframes brandsync-logo-enter {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.84);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes brandsync-ring-pulse {
          0% {
            opacity: 0.8;
            transform: scale(0.88);
          }
          100% {
            opacity: 0;
            transform: scale(1.35);
          }
        }

        @keyframes brandsync-text-enter {
          from {
            opacity: 0;
            transform: translateY(7px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes brandsync-dot-pulse {
          0%,
          100% {
            opacity: 0.35;
            transform: translateY(0);
          }
          50% {
            opacity: 1;
            transform: translateY(-3px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .brandsync-logo,
          .brandsync-ring,
          .brandsync-title,
          .brandsync-tagline,
          .brandsync-dot {
            animation: none;
          }

          .brandsync-launch {
            transition-duration: 0ms;
          }
        }
      `}</style>
    </div>
  );
}