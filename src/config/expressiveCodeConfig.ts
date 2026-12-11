import type { ExpressiveCodeConfig } from "../types/expressiveCodeConfig";

/**
 * Expressive Code configuration
 * @see https://expressive-code.com/
 * You must restart the Astro development server for changes to this configuration to take effect.
 */

export const expressiveCodeConfig: ExpressiveCodeConfig = {
  // Dark theme (for dark mode)
  darkTheme: "one-dark-pro",

  // Light theme (for light mode)
  lightTheme: "one-light",

  // For more styling options, please refer to the official Expressive Code documentation:
  // https://expressive-code.com/guides/themes/

  // Configuration for the code block collapsing plugin
  pluginCollapsible: {
    enable: true, // Enable the collapsing feature
    lineThreshold: 15, // Show the collapse button when a code block exceeds 15 lines
    previewLines: 8, // Display the first 8 lines when collapsed
    defaultCollapsed: true, // Collapse long code blocks by default
  },

  // Configuration for the language badge plugin (displays the language name in the top-right corner of the code block)
  pluginLanguageBadge: {
    // Whether to enable the language badge plugin
    enable: true,
  },

  // Configuration for the language logo plugin (displays the language icon in the bottom-right corner of the code block)
  pluginLanguageLogo: {
    // Whether to enable the language logo plugin
    enable: false,
    // Logo color mode:
    //   "mono"     - Monochrome mode; automatically adapts to light/dark themes (default)
    //   "original" - Uses the original brand colors for each language (e.g., yellow for JS, blue for TS, etc.)
    //   "theme"    - Uses the foreground color of the code block
    //   "#ff6600"  - A custom hexadecimal color value
    color: "mono",
    // List of languages ​​to exclude (logos will not be displayed for these languages)
    excludedLangs: [],
  },
};
