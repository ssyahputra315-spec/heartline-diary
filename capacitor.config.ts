import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.heartlinediary.app",
  appName: "My Love Diary",
  webDir: "dist/client",
  server: {
    androidScheme: "https",
  },
};

export default config;