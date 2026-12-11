import type { DynamicConfig } from "@/types/dynamicConfig";

export const dynamicConfig: DynamicConfig = {
  // Page title; if left blank, the translation from i18n will be used
  title: "",

  // Page description text; if left blank, the translation from i18n will be used
  description: "",

  // URL for the avatar and name; supports internal paths or full URLs
  profileUrl: "/about/",

  // Whether to enable comments for each post (requires enabling the comment system in commentConfig.ts first)
  showComment: true,

  // Number of posts to display per page
  itemsPerPage: 20,

  // URL for the JSON data source; defaults to "/api/dynamic.json" for local files
  // Can be changed to a third-party API endpoint, e.g., "https://firefly.cuteleaf.cn/api/dynamic.json"
  // Refer to the link above for the expected data structure
  // This configuration is ignored when `memos.enable` is set to `true`
  apiUrl: "/api/dynamic.json",

  // ========== Memos Configuration ==========
  // When enabled, the client will fetch data in real-time directly from the Memos API; the `apiUrl` configuration will be ignored
  // Ensure CORS is configured for your Memos instance to avoid cross-origin issues
  memos: {
    // Whether to enable the Memos data source
    enable: false,

    // URL of your Memos instance
    apiUrl: "https://memos.example.com",

    // Memos user identifier (e.g., "users/your-memos-username"), used to filter posts by a specific user
    // Note: Must match the `creator` field returned by the Memos API exactly (case-sensitive).
    // For example, if the username is "admin", it should be "users/admin" rather than "users/Admin"
    parent: "users/xiaye",
  },
};
