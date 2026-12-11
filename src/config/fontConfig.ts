/**
 * Font Configuration (Unified Entry Point)
 *
 * All font-related configurations are defined in this file:
 *   For detailed usage, please refer to the official Astro documentation: https://docs.astro.build/en/guides/fonts
 * - fonts: Font definitions using the Astro Font API (handles automatic downloading, caching, and loading optimization)
 * - fontConfig: Font selection and locale-specific overrides
 *
 * To add a new font, simply edit this file:
 * 1. Add the font definition to the `fonts` array below.
 * 2. Reference the corresponding `cssVariable` within `fontConfig.selected` or the relevant locale-specific field.
 *
 * Supported providers: https://docs.astro.build/en/reference/font-provider-reference/#built-in-providers
 *   "google"     - Google Fonts
 *   "fontsource" - Fontsource
 *   "local"      - Local font files
 *   "bunny"      - Bunny Fonts
 *   "fontshare"  - Fontshare
 *   "npm"        - NPM packages (e.g., @fontsource/*)
 *
 * Subsetting local fonts: Add a configuration for the corresponding `cssVariable` under `fontConfig.subsetFonts`.
 * During the build process, a script will automatically scan the characters used on your pages and generate lightweight WOFF2 subsets.
 */
import type { FontDefinition, FontSelectionConfig } from "@/types/fontConfig";

// ─── Astro Font API Font Definitions ───────────────────────────────
// Font configuration for the Astro Font API, supporting automatic downloading, caching, and optimized loading.
// During local development, any changes require a restart of the development server to take effect.
export const fontsList: FontDefinition[] = [
  {
    name: "Zen Maru Gothic",
    cssVariable: "--font-zen-maru-gothic",
    provider: "fontsource",
    weights: ["300", "400", "500", "600", "700"],
    styles: ["normal"],
    subsets: ["latin", "cyrillic"],
    fallbacks: ["sans-serif"],
  },
  {
    name: "Inter",
    cssVariable: "--font-inter",
    provider: "fontsource",
    weights: ["300", "400", "500", "600", "700"],
    styles: ["normal"],
    subsets: ["latin", "cyrillic"],
    fallbacks: ["sans-serif"],
  },
  {
    name: "JetBrains Mono",
    cssVariable: "--font-jetbrains-mono",
    provider: "fontsource",
    weights: ["400", "700"],
    styles: ["normal"],
    subsets: ["latin", "cyrillic"],
    fallbacks: [
      "ui-monospace",
      "SFMono-Regular",
      "Menlo",
      "Monaco",
      "Consolas",
      "Liberation Mono",
      "Courier New",
      "monospace",
    ],
  },
  // ─── Local Font Example ───
  // Steps to use:
  // 1. Place your TTF/OTF/WOFF2 font files in the public/assets/fonts/ directory
  // 2. Provide the correct font details based on the configuration below
  // 3. Reference the `cssVariable` within `fontConfig.selected` or the relevant section fields
  {
    name: "GreatVibes Regular 2",
    cssVariable: "--font-greatvibes",
    provider: "local",
    options: {
      variants: [
        {
          src: ["./public/assets/fonts/GreatVibes-Regular-2.otf"],
        },
      ],
    },
    fallbacks: ["sans-serif"],
  },
  {
    name: "MapleMono",
    cssVariable: "--font-maple-mono",
    provider: "local",
    weights: ["100", "200", "300", "400", "500", "600", "700", "800"],
    styles: ["normal", "italic"],
    options: {
      variants: [
        {
          src: ["./public/assets/fonts/MapleMono-NF-Regular.ttf"],
        },
        {
          src: ["./public/assets/fonts/MapleMono-NF-Bold.ttf"],
        },
        {
          src: ["./public/assets/fonts/MapleMono-NF-BoldItalic.ttf"],
        },
        {
          src: ["./public/assets/fonts/MapleMono-NF-ExtraBold.ttf"],
        },
        {
          src: ["./public/assets/fonts/MapleMono-NF-ExtraBoldItalic.ttf"],
        },
        {
          src: ["./public/assets/fonts/MapleMono-NF-ExtraLight.ttf"],
        },
        {
          src: ["./public/assets/fonts/MapleMono-NF-ExtraLightItalic.ttf"],
        },
        {
          src: ["./public/assets/fonts/MapleMono-NF-Italic.ttf"],
        },
        {
          src: ["./public/assets/fonts/MapleMono-NF-Light.ttf"],
        },
        {
          src: ["./public/assets/fonts/MapleMono-NF-LightItalic.ttf"],
        },
        {
          src: ["./public/assets/fonts/MapleMono-NF-Medium.ttf"],
        },
        {
          src: ["./public/assets/fonts/MapleMono-NF-MediumItalic.ttf"],
        },
        {
          src: ["./public/assets/fonts/MapleMono-NF-SemiBold.ttf"],
        },
        {
          src: ["./public/assets/fonts/MapleMono-NF-SemiBoldItalic.ttf"],
        },
        {
          src: ["./public/assets/fonts/MapleMono-NF-Thin.ttf"],
        },
        {
          src: ["./public/assets/fonts/MapleMono-NF-ThinItalic.ttf"],
        },
      ],
    },
    fallbacks: ["sans-serif"],
  },
];

// ─── Font Selection and Scope Coverage ─────────────────────────────────────
export const fontConfig: FontSelectionConfig = {
  // Whether to enable custom font functionality
  enable: true,
  // The CSS variable name of the currently selected font(s) (corresponds to 'cssVariable' in the 'fonts' configuration above)
  // Use "system" to specify system fonts (no custom fonts will be loaded)
  selected: ["system"],

  // Independent font settings for specific areas (use the 'cssVariable' defined in 'fonts' above; leave blank to fall back to the global 'selected' font)
  // Example: bannerTitleFont: "--font-inter" sets the Inter font for the main banner title
  // Font for the main banner title
  bannerTitleFont: "--font-maple-mono",
  // Font for the banner subtitle
  bannerSubtitleFont: "--font-maple-mono",
  // Font for the navigation bar title
  navbarTitleFont: "--font-maple-mono",
  // Font for code blocks (used for syntax highlighting and monospaced text)
  codeFont: "--font-maple-mono",

  // Configuration for local font subsetting (processed during the build phase by 'scripts/subset-fonts.ts')
  // The key corresponds to the 'cssVariable' in the 'fonts' array; the value defines the subsetting options
  subsetFonts: {
    "--font-maple-mono": {
      // Additional characters to include
      extraChars: "",
    },
  },
};
