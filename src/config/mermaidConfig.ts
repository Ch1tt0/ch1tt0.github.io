import type { MermaidConfig } from "../types/mermaidConfig";

/**
 * Mermaid Chart Rendering Configuration
 *
 * Uses 'merman' to render Mermaid code blocks into static SVGs during the build process.
 * Supports both light and dark themes, with automatic switching via CSS.
 *
 * @see https://github.com/Latias94/merman
 */
export const mermaidConfig: MermaidConfig = {
  /**
   * Theme for light mode (rendered with a light appearance).
   * Options: editor, gruvbox, ayu, brutalist, spotless, ghibli, paper-cut, carbon-copy, pop-art.
   */
  lightTheme: "editor",

  /**
   * Theme for dark mode (rendered with a dark appearance).
   * Options: editor, gruvbox, ayu, one-dark, cyberpunk.
   */
  darkTheme: "editor",
};
