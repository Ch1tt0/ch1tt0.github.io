import type { SiteConfig } from "@/types/siteConfig";
import { resolvePageToggles } from "../utils/page-toggle-utils";
import { resolveSiteLang } from "../utils/site-config-utils";

// Define site language
// Language code, for example: 'zh_CN', 'zh_TW', 'en', 'ja', 'ru', 'ko', 'es'。
const SITE_LANG = resolveSiteLang("en");

// Page Toggle Configuration – Controls access permissions for specific pages; setting this to `false` will return a 404 error and automatically hide the corresponding menu item in the navigation bar.
const pages = resolvePageToggles({
  // ── Social ──────────────────────────────────

  // Toggle for Links Page
  friends: true, // TODO: Customize friends page, add author of template.
  // Toggle for the guestbook page; requires configuration of a comment system.
  guestbook: false,

  // ── My ──────────────────────────────────

  // Dynamic Page Toggle
  dynamic: true,
  // Project Showcase Page Toggle
  projects: false,
  // Album Page Toggle
  gallery: false,
  // Bookmark Navigation Page Toggle
  booknav: false,
  // Toggle for Bilibili anime/series tracking page
  bilibili: false,
  // Toggle for the Program Schedule Page
  bangumi: false,
  // VNDB Page Toggle
  vndb: false,
  // MyAnimeList Page Toggle
  mal: false,

  // ── About ──────────────────────────────────

  // Toggle for tipping page
  sponsor: false,
});

export const siteConfig: SiteConfig = {
  // Site Title
  title: "Ch1tt0",

  // Site Subtitle
  subtitle: "Ch1tt0 Blog",

  // Site URL
  site_url: "https://chitto.blog/",

  // Site Description
  description:
    "Firefly is a fresh, aesthetically pleasing, and modern personal blog theme built on the Astro framework and the Fuwari template, designed specifically for tech enthusiasts and content creators. Incorporating a modern web technology stack, it offers a wealth of functional modules and a highly customizable interface, enabling you to effortlessly create a professional and visually appealing personal blog.",

  // Site Keywords
  keywords: ["Ch1tt0", "Dev", "C", "C++", "Blog", "Windows", "Linux"],

  // Theme color
  themeColor: {
    // The default hue for the theme color, ranging from 0 to 360. For example: red: 0, cyan: 200, teal: 250, pink: 345.
    hue: 346,
    // Default mode: "light" (light theme), "dark" (dark theme), "system" (follows system settings)
    defaultMode: "system",
  },

  // Overall page width (unit: rem)
  // A larger value allows for a wider page content area.
  // When using a single sidebar, it is recommended to reduce the width for a better visual effect.
  pageWidth: 100,

  // Website card style configuration
  card: {
    // Whether to enable borders and shadows for cards; enabling them adds a three-dimensional effect
    border: false,
    // Whether the card style should follow the theme color
    followTheme: false,
  },

  // Favicon configuration
  // If the OpenGraph image feature is enabled, the array must include a favicon in PNG format
  favicon: [
    {
      // Icon file path
      src: "/favicon/firefly-32.png",
      // Optional, specify theme: 'light' | 'dark'
      // theme: "light",
      // Optional, icon size
      sizes: "32x32",
    },
  ],

  // Navigation bar configuration
  navbar: {
    // Navbar Logo
    // Supports four types:
    // 1. Astro icon library: { type: "icon", value: "material-symbols:home-pin-outline" }
    // 2. Local image (from the 'public' directory; no optimization): { type: "image", value: "/assets/images/logo.webp", alt: "Logo" }
    // 3. Local image (from the 'src' directory; automatically optimized, but increases build time): { type: "image", value: "assets/images/logo.webp", alt: "Logo" }
    // 4. Remote image (URL): { type: "url", value: "https://example.com/logo.png", alt: "Logo" }
    // For 'image' and 'url' types, you can optionally provide 'valueDark' to display a different image in dark mode; if omitted, the 'value' image will be used for both light and dark modes.
    // Example: { type: "image", value: "assets/images/logo.png", valueDark: "assets/images/logo-dark.png", alt: "Logo" }
    // When using the Astro icon library, 'valueDark' is not required, as icons will automatically adapt to the current theme (light/dark).
    logo: {
      type: "image",
      value: "assets/images/logo/firefly-light.png",
      valueDark: "assets/images/logo/firefly-dark.png",
      alt: "🍀",
    },
    // Navigation bar title
    title: "Ch1tt0",
    // Full-width navigation bar (whether it spans the entire screen width)
    widthFull: false,
    // Navigation menu alignment: "left" for left-aligned, "center" for centered
    menuAlign: "center",
    // Whether the navigation bar icons and title should follow the theme color
    followTheme: true,
    // Navigation bar mode (navbarMode):
    // "static": Not fixed; disappears as the page scrolls
    // "fixed": Fixed at the top; always visible
    // "dynamic": Fixed at the top; hides when scrolling down, reappears when scrolling up slightly
    navbarMode: "dynamic",
  },

  // Site start date, used to calculate the number of days in operation.
  siteStartDate: "2026-12-12",

  // Site time zone (IANA time zone string), used for formatting build date/time in Bangumi, RSS feeds, etc.
  // Examples: "Asia/Shanghai", "UTC". If left empty, the time zone of the build server will be used for conversion.
  timezone: "Europe/Prague",

  // Page toggle configuration - Controls access permissions for specific pages; setting to 'false' returns a 404 error and automatically hides the corresponding navigation menu item.

  // Category navigation bar toggle - Displays a quick-access category navigation menu at the top of the home page and the archives page.
  categoryBar: true,

  // Category navigation bar button styles
  // "pill": Capsule-shaped, featuring a light-colored background (in the theme color) and rounded corners.
  // "rectangle": Rectangular, with the same color scheme as the "pill" style, but with smaller corner radii.
  categoryStyle: "rectangle",

  // Tag styles, applied to tags at the bottom of article lists, on tag pages, and in the sidebar
  // "pill": Capsule-shaped, with rounded corners and a theme-colored background
  // "pill-gray": Capsule-shaped, with rounded corners and a neutral gray background
  // "rectangle": Rectangular, with slightly rounded corners and a theme-colored background
  tagStyle: "rectangle",

  // Whether to collapse articles from years other than the most recent on the archive page; if disabled, all years will be expanded by default.
  foldArticle: true,

  // ── Post List Layout Configuration ──────────────────────────────────
  postListLayout: {
    // Default layout mode: "list" (single-column) or "grid" (multi-column)
    defaultMode: "list",
    // Default layout mode for mobile devices; falls back to `defaultMode` if not specified
    mobileDefaultMode: "grid",
    // Position of the cover image in "list" mode: "right" or "left"
    // In "grid" mode, the cover image is fixed at the top of the card and is unaffected by this setting
    coverPosition: "right",
    // Number of lines to display for the post excerpt; set to 0 to disable truncation
    descriptionLines: 2,
    // Whether to display icons for statistics and publication date at the bottom of the post card
    showStatsIcons: true,
    // Position for displaying tags:
    // "meta": Displays tags within the metadata section below the post title
    // "bottom": Displays tags at the bottom, replacing the statistics section
    tagsPosition: "bottom",
    // Style for tags at the bottom (only applicable when `tagsPosition` is set to "bottom"):
    // "chip": Button-like style (shape determined by the `tagStyle` configuration above)
    // "text": Text-only style (no background color)
    tagsBottomStyle: "chip",
    // Configuration for post metadata (PostMeta)
    meta: {
      // Whether to display the publication date
      showPublished: true,
      // Whether to display the category
      showCategory: true,
      // Whether to display tags
      showTags: true,
      // Maximum number of tags to display; set to 0 for no limit
      tagCount: 3,
      // Whether to display the word count
      showWords: false,
      // Whether to display the estimated reading time
      showReadingTime: false,
    },
    // Configuration for post statistics (PostStats) at the bottom
    // Note: If `tagsPosition` is set to "bottom", the statistics section will not be displayed
    stats: {
      // Whether to display the publication date
      showPublished: true,
      // Whether to display the word count
      showWords: true,
      // Whether to display the estimated reading time
      showReadingTime: true,
    },
    // Grid layout configuration (only applicable when `defaultMode` is set to "grid") // Can also take effect when switching layouts
    grid: {
      // Whether to enable a masonry (waterfall) layout; recommended when displaying a mix of posts—some with cover images and some without
      masonry: false,
      // Minimum width (in px) for cards in grid mode; the number of columns is calculated automatically based on the container width
      columnWidth: 320,
      // Whether the cover image should extend to the very edges of the card
      // true: The cover image reaches the top, left, and right edges of the card, with rounded corners only at the top
      // false: The cover image is inset based on the card's padding, leaving space around the top, left, and right sides, with rounded corners on all four sides
      coverFullWidth: false,
    },
  },

  // Pagination configuration
  pagination: {
    // Number of articles to display per page
    postsPerPage: 10,
  },

  // ── Article Page Configuration ──────────────────────────────────
  post: {
    // Admonition configuration (requires a development server restart to take effect)
    // Themes: 'github' | 'obsidian' | 'vitepress' | 'docusaurus' — each has a distinct style and syntax; choose according to your preference.
    rehypeCallouts: {
      theme: "github",
      // Whether to enable Python-Markdown-style admonition syntax (using '!!!' and '???')
      // Note: This is primarily supported when the theme is set to 'obsidian'; other themes may exhibit styling issues or incompatibilities.
      enablePythonMarkdownAdmonitions: false,
    },
    // Toggle for the "Last Modified" card at the bottom of the article page
    showLastModified: true,
    // Threshold (in days) for marking an article as outdated; the "Last Modified" card appears only after this period
    outdatedThreshold: 30,
    // Whether to display the share button on the article page
    share: true,
    // Whether to display navigation for the previous/next article
    postNavigation: true,
    // Whether to display related article recommendations
    relatedPosts: true,
    // Whether to display random article recommendations
    randomPosts: true,
    // OpenGraph image generation (note: this significantly increases build/render time; not recommended for local debugging)
    generateOgImages: true,
    // Immersive Reading configuration: a button in the bottom-right corner of the article page (desktop)
    // that isolates the article content and the table of contents (TOC).
    immersiveReading: {
      // Master switch: set to 'false' to hide the button
      enable: true,
      // Whether to enable Immersive Reading by default upon entering an article page
      defaultOn: false,
      // Whether to display the table of contents (TOC) during Immersive Reading
      tocEnabled: true,
      // Position of the table of contents: "left" | "right"
      tocPosition: "left",
    },
  },

  // ── Bilibili Configuration ──────────────────────────
  bilibili: {
    // Your Bilibili user UID
    uid: "undefined",
  },

  // ── Bangumi Configuration ──────────────────────────────────
  bangumi: {
    // Bangumi User ID
    userId: "undefined",
    // Data mode: "static" = fetched at build time; "dynamic" = fetched in real-time on the client side
    // "static" mode fetches data during the build process for static rendering; data will not update after deployment.
    // "dynamic" mode requests data from the API in real-time within the browser, ensuring the latest information is always displayed.
    mode: "dynamic",
    // Bangumi API URL
    apiUrl: "https://api.bangumi.pro",
    // Base URL for item detail pages
    subjectBaseUrl: "https://api.bangumi.pro/subject/",
    // Sort order for item categories; items will be displayed according to the sequence in this array
    // Options: "anime" | "book" | "music" | "game" | "real" ("real" is currently not supported)
    // Categories not listed here will appear afterward in the default order
    categoryOrder: ["anime", "book", "music", "game"],
    // Control the enabled status (true/false) for each category; categories not specified here are enabled by default
    // categories: {
    // 	game: false, // Disable the display of the "game" category
    // },
    // NSFW handling: "off" = no filtering | "blur" = blur covers only | "hide" = hide items entirely
    nsfw: "hide",
  },

  // ── VNDB Configuration ──────────────────────────
  vndb: {
    // VNDB User ID
    userId: "undefined",
    // Data mode: "static" = fetched at build time; "dynamic" = fetched in real-time on the client side
    // "static" mode fetches data during the build process for static rendering; data will not update after deployment
    // "dynamic" mode requests data from the API in real-time within the browser, ensuring the latest information is always displayed
    mode: "static",
    // If true, covers are downloaded and compressed during the build process and saved to 'public/vndb-covers'; images are then served from this site's server
    downloadCovers: false,
    // VNDB API endpoint
    apiUrl: "https://api.vndb.org/kana",
    // Base URL for entry detail pages (must end with a '/')
    vnBaseUrl: "https://vndb.org/",
    // Access token for private lists (used only in "static" mode); do not commit your actual token to a public repository!
    apiToken: "",
    // NSFW handling: "off" = no filtering | "blur" = blur covers only | "hide" = hide entries
    nsfw: "hide",
  },

  // ── MyAnimeList Configuration ──────────────────────────
  mal: {
    // MyAnimeList username (your list must be set to public; private lists cannot be accessed)
    username: "undefined",
    // MyAnimeList Client ID (obtain this by registering a free application at https://myanimelist.net/apiconfig)
    clientId: "undefined",
    // MAL API URL
    apiUrl: "https://api.myanimelist.net/v2",
    // Base URL for anime detail pages (must end with a /)
    animeBaseUrl: "https://myanimelist.net/anime/",
    // Base URL for manga detail pages (must end with a /)
    mangaBaseUrl: "https://myanimelist.net/manga/",
    // NSFW handling: "off" (no filtering) | "blur" (blur covers only) | "hide" (hide the entry entirely)
    nsfw: "hide",
  },

  // ── Image Optimization Configuration ──────────────────────────────────
  // Image optimization/compression supports AVIF and/or WebP formats.
  // Responsive images are optimized for better performance across various devices. They can be resized to fit their containers and served in different dimensions based on the visitor's screen size and resolution.
  // Astro can only optimize images located within the `src` directory; note that a larger number of images in `src` will increase build times.
  // Astro Image Documentation: https://docs.astro.build/en/guides/images/
  imageOptimization: {
    // Output image formats:
    // - "avif": Outputs only in AVIF format (cutting-edge technology, smallest file size; currently has lower compatibility and longer build times).
    // - "webp": Outputs only in WebP format (moderate file size, good compatibility, shorter build times).
    // - "both": Outputs both AVIF and WebP (the browser will automatically select the optimal format).
    formats: "both",
    // Image compression quality (1–100): lower values ​​result in smaller file sizes but reduced quality (recommended range: 70–85).
    quality: 85,
    // Adds the `referrerpolicy="no-referrer"` attribute to images from specified domains.
    // Supports wildcards (`*`); for example: `["i0.hdslb.com", "*.bilibili.com"]`.
    // Useful for resolving 403 errors when loading images from certain domains (e.g., sites with anti-hotlinking measures).
    noReferrerDomains: [
      "*.hdslb.com",
      "*.bilibili.com",
      "*.myanimelist.net",
      "*.vndb.org",
    ],
  },

  // ── Subscription (RSS / Atom) Configuration ──────────────────────────────────
  feed: {
    // Content mode for subscription entries:
    // - "full": Includes the full text of the article (default)
    // - "summary": Includes only the article summary/description, excluding the full text (results in a smaller file size)
    contentMode: "full",
  },

  // Site language, defined as SITE_LANG at the top of this configuration file
  lang: SITE_LANG,

  // Page toggle configuration; defined in the 'pages' section at the top of this configuration file
  pages,
};
