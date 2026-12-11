// Configuration index file - exports all configurations in one place
// This allows components to import multiple related configurations at once, reducing redundant import statements

import type { NavbarMode } from "../types/siteConfig";
import { siteConfig } from "./siteConfig"; // Base site configuration (used to derive navbarMode)

/** Resolves the navigation bar mode: `navbarMode` takes precedence; otherwise, it falls back to a mapping based on the legacy `stickyNavbar` property (`true` → `fixed`, `false` → `static`) */
export function resolveNavbarMode(navbar: {
  navbarMode?: NavbarMode;
  stickyNavbar?: boolean;
}): NavbarMode {
  if (navbar.navbarMode) return navbar.navbarMode;
  return navbar.stickyNavbar === false ? "static" : "fixed";
}

/** Current navigation bar mode (parsed from `navbarMode` / legacy `stickyNavbar`), provided for consistent access by various consumers */
export const navbarMode: NavbarMode = resolveNavbarMode(siteConfig.navbar);

// Type exports
export type {
  AdConfig,
  AnalyticsConfig,
  AnnouncementConfig,
  BackgroundWallpaperConfig,
  BooknavFaviconConfig,
  BooknavGroup,
  BooknavItem,
  BooknavPageConfig,
  CommentConfig,
  CoverImageConfig,
  DisplaySettingsConfig,
  DynamicConfig,
  ExpressiveCodeConfig,
  GalleryAlbum,
  GalleryConfig,
  LicenseConfig,
  MermaidConfig,
  MusicPlayerConfig,
  NavBarConfig,
  PlantUMLConfig,
  ProfileConfig,
  SakuraConfig,
  SidebarLayoutConfig,
  SiteConfig,
  SponsorConfig,
  SponsorItem,
  SponsorMethod,
  WidgetComponentConfig,
  WidgetComponentType,
  WidgetSpecificConfig,
} from "../types/config";
export type {
  BuiltinFontProvider,
  CustomFontProvider,
  FontDefinition,
  FontSelectionConfig,
} from "../types/fontConfig"; // Font type definitions
export { analyticsConfig } from "./analyticsConfig"; // Analytics configuration
export { announcementConfig } from "./announcementConfig"; // Announcement configuration
// Style configuration
export { backgroundWallpaper } from "./backgroundWallpaper"; // Background wallpaper configuration
export { booknavConfig, booknavPageConfig } from "./booknavConfig"; // Book navigation configuration
// Feature configuration
export { commentConfig } from "./commentConfig"; // Comment system configuration
export { coverImageConfig } from "./coverImageConfig"; // Cover image configuration
export { displaySettingsConfig } from "./displaySettingsConfig"; // Display settings panel configuration
export { dynamicConfig } from "./dynamicConfig"; // Dynamic page configuration
export { sakuraConfig } from "./effectsConfig"; // Animation effects configuration (e.g., cherry blossoms)
export { expressiveCodeConfig } from "./expressiveCodeConfig"; // Code highlighting configuration
export { fontConfig, fontsList } from "./fontConfig"; // Font configuration
export { friendsPageConfig, getEnabledFriends } from "./friendsConfig"; // Friends/links configuration
export { galleryConfig } from "./galleryConfig"; // Gallery configuration
export { licenseConfig } from "./licenseConfig"; // License configuration
// Component configuration
export { mermaidConfig } from "./mermaidConfig"; // Mermaid diagram configuration
export { musicPlayerConfig } from "./musicConfig"; // Music player configuration
export { navBarConfig, navBarSearchConfig } from "./navBarConfig"; // Navigation bar and search configuration
export { live2dWidgetConfig, spineModelConfig } from "./pioConfig"; // Mascot/character widget configuration
export { plantumlConfig } from "./plantumlConfig"; // PlantUML diagram configuration
export { profileConfig } from "./profileConfig"; // User profile configuration
// Layout configuration
export { sidebarLayoutConfig } from "./sidebarConfig"; // Sidebar layout configuration Sidebar Layout Configuration
// Core configuration
export { siteConfig } from "./siteConfig"; // Basic site configuration
export { sponsorConfig } from "./sponsorConfig"; // Sponsorship configuration
