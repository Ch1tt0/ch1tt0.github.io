import type { CommentConfig } from "../types/commentConfig";

export const commentConfig: CommentConfig = {
  // Comment system type: none, twikoo, waline, giscus, disqus, or artalk. Defaults to "none" (i.e., no comment system enabled).
  type: "none",

  // Twikoo comment system configuration
  twikoo: {
    envId: "https://twikoo.vercel.app",
    // Set the language for the Twikoo comment system
    lang: "zh-CN",
    // Whether to enable article view count tracking
    visitorCount: true,
    // URL for the Twikoo JS file (CDN links supported)
    // Recommended for China (Option 1): https://registry.npmmirror.com/twikoo/1.7.14/files/dist/twikoo.min.js
    // Recommended for China (Option 2): https://s4.zstatic.net/npm/twikoo@1.7.14/dist/twikoo.min.js
    // Recommended for international use: https://cdn.jsdelivr.net/npm/twikoo@1.7.14/dist/twikoo.min.js
    jsUrl: "https://cdn.jsdelivr.net/npm/twikoo@1.7.14/dist/twikoo.min.js",
    // URL for a custom Twikoo CSS file; leave empty if no custom CSS is required
    cssUrl: "/assets/css/twikoo-custom.css",
  },

  // Waline comment system configuration
  waline: {
    // URL of the Waline backend service
    serverURL: "https://waline.vercel.app",
    // Language for the Waline comment system
    lang: "zh-CN",
    // Emoji sets for the Waline comment system
    emoji: [
      "https://unpkg.com/@waline/emojis@1.4.0/weibo",
      "https://unpkg.com/@waline/emojis@1.4.0/bilibili",
      "https://unpkg.com/@waline/emojis@1.4.0/bmoji",
    ],
    // Login mode for comments. Options include:
    //   'enable'   —— Default; allows anonymous comments as well as logins via third-party OAuth. Offers the best compatibility.
    //   'force'    —— Requires users to log in before commenting; suitable for strictly moderated communities. Anonymous comments are disabled.
    //   'disable'  —— Disables all logins and OAuth; only anonymous comments (by providing a nickname/email) are allowed. Suitable for minimalist guestbooks.
    login: "enable",
    // Whether to enable page view (visitor count) statistics
    visitorCount: true,
  },

  // Artalk comment system configuration
  artalk: {
    // API URL for the Artalk backend
    server: "https://artalk.example.com/",
    // Set the Artalk language
    locale: "zh-CN",
    // Whether to enable page view count statistics
    visitorCount: true,
  },

  // Giscus comment system configuration
  giscus: {
    // Set the Giscus repository
    repo: "Ch1tt0/ch1tt0.github.io",
    // Set the Giscus repository ID
    repoId: "undefined",
    // Set the Giscus discussion category
    category: "General",
    // Set the Giscus discussion category ID
    categoryId: "undefined",
    // Set the Giscus mapping method
    mapping: "title",
    // Set the Giscus strict mode
    strict: "0",
    // Enable Giscus reactions
    reactionsEnabled: "1",
    // Enable Giscus metadata emission
    emitMetadata: "1",
    // Set the Giscus input box position
    inputPosition: "top",
    // Set the Giscus language
    lang: "en",
    // Set the Giscus loading method
    loading: "lazy",
  },

  // Disqus comment system configuration.
  disqus: {
    // Get Disqus comment system.
    shortname: "firefly",
  },
};
