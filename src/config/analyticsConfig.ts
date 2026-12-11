import type { AnalyticsConfig } from "../types/analyticsConfig";

export const analyticsConfig: AnalyticsConfig = {
  // Google Analytics ID
  googleAnalyticsId: "",
  // Microsoft Clarity ID
  microsoftClarityId: "",
  // Umami Statistics Configuration
  umamiAnalytics: {
    // Umami Website ID
    websiteId: "",
    // Umami JS URL; supports self-hosted instances.
    scriptUrl: "https://cloud.umami.is/script.js",
    // Umami session replay script URL; supports the use of a self-hosted instance.
    replaysScriptUrl: "https://cloud.umami.is/recorder.js",
    // Whether to track outbound links
    trackOutboundLinks: true,
    // Whether to collect browser performance metrics
    collectWebVitals: false,
    // Session Replay Configuration
    replays: {
      // Enable session replay?
      enabled: false,
      // Recording session sampling rate, ranging from 0 to 1; for example, 0.15 means that 15% of sessions are recorded.
      sampleRate: 0.15,
      // Privacy masking level: "moderate" masks all input fields; "strict" additionally masks all text on the page.
      maskLevel: "moderate",
      // Maximum duration for a single recording (milliseconds)
      maxDuration: 300000,
      // You need to exclude recorded elements using CSS selectors, such as ".sensitive-widget"
      blockSelector: "",
    },
  },
  // 51la Statistics Configuration
  la51Analytics: {
    // 51la Statistics ID
    Id: "",
    // Customize the SDK JS URL to prevent DNS pollution; leave blank to use the default URL.
    sdkUrl: "",
    // Data separation identifier for multiple statistical IDs; if left blank, the 'Id' will be used.
    ck: "",
    // Enable event analysis?
    autoTrack: false,
    //  Hash routing mode; the project uses the History API for routing, so there is no need to enable it (it is disabled by default).
    hashMode: false,
    // Enable website screen recording?
    screenRecord: true,
  },
};
