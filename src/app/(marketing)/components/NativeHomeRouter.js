"use client";

import { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";

import MobileHomePage from "./MobileHomePage";

export default function NativeHomeRouter({
  children,
}) {
  const [isNativeApp, setIsNativeApp] =
    useState(null);

  useEffect(() => {
    const native =
      Capacitor.isNativePlatform();

    setIsNativeApp(native);
  }, []);

  // Wait until Capacitor detection completes
  // This prevents desktop/mobile UI flashing.
  if (isNativeApp === null) {
    return (
      <div className="min-h-[100dvh] bg-white" />
    );
  }

  // Android / iOS Capacitor app
  if (isNativeApp) {
    return <MobileHomePage />;
  }

  // Normal website
  return children;
}