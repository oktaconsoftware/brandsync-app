import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.oktacon.brandsync",
  appName: "BrandSync",
  webDir: "public",

  server: {
    url: "https://brandsync.oktacon.com",
    cleartext: false,
  },
};

export default config;