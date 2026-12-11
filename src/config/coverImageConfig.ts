import type { CoverImageConfig } from "../types/coverImageConfig";

/**
 * Article Cover Image Configuration
 *
 * enableInPost - Whether to display the cover image on the article detail page
 * enableInPostOverlay - Whether to use a layout with the title and metadata overlaid on the cover image
 * showLoading - Whether to display a loading animation for the cover image
 *
 * Instructions for using random cover images:
 * 1. Add `image: "api"` to the article's Frontmatter to enable the random image feature.
 * 2. The system will attempt to use the configured APIs in sequence; if all fail, it will retain the LQIP (Low-Quality Image Placeholder) and display an error message.
 *
 * // Example of article Frontmatter:
 * ---
 * title: Article Title
 * image: "api"
 * ---
 */
export const coverImageConfig: CoverImageConfig = {
  // Whether to display the cover image on the post detail page.
  enableInPost: true,

  // Whether to use a layout with the title and metadata overlaid on the cover image.
  enableInPostOverlay: false,

  // Whether to show a spinning loading animation. (replaces LQIP)
  showLoading: false,

  randomCoverImage: {
    // Toggle for the random cover image feature.
    enable: false,
    // List of cover image APIs.
    apis: [
      "https://t.alcy.cc/pc",
      "https://www.dmoe.cc/random.php",
      "https://uapis.cn/api/v1/random/image?category=acg&type=pc",
    ],
  },
};
