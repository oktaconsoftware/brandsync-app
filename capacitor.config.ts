import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.oktacon.brandsync",
  appName: "BrandSync",
  webDir: "public",

  server: {
    url: "https://brandsync.oktacon.com",
    errorPath: "offline.html",
    cleartext: false,
  },
  plugins: {
  SplashScreen: {
    launchAutoHide: true,
    launchShowDuration: 1800,
    launchFadeOutDuration: 250,
    backgroundColor: "#F5F8FF",
    showSpinner: false,
  },
},
};

export default config;