import type { DisplaySettingsConfig } from "../types/displaySettingsConfig";
import { resolveDisplaySettingsConfig } from "../utils/display-settings-utils";

// Configuration for settings panel toggles
// Centrally manages the on/off state of all switchable items within the settings panel
// Facilitates unified control over which settings are visible to users
// Also simplifies debugging and previewing of effects

export const displaySettingsConfig: DisplaySettingsConfig =
  resolveDisplaySettingsConfig({
    // ── Master Switch ────────────────────────────

    // Master switch for the display settings panel. When disabled, all settings below are ignored, and the panel will not be rendered in the frontend.
    // Enabling this includes the settings panel component and its dependencies (logic for individual settings, icons, etc.) in the client-side build.
    // This increases the build size and adds extra JavaScript to the initial page load, which can impact performance. Disabling it prevents the panel from being rendered at all, resulting in a smaller build size.
    // The "Wallpaper Mode" switcher is a major contributor to the build size.
    // If set to `false`, the wallpaper mode switcher will not be displayed, and the default mode (defined by `backgroundWallpaper`) will always be used.
    // If set to `true`, the assets required for all wallpaper modes must be included in the build to allow for runtime switching. This significantly increases the build size (by approximately +33 KB per page), extends the initial load time, and degrades performance.

    // In addition to modifying this file, you can also enable this feature by setting an environment variable on your deployment platform (e.g., Vercel, Cloudflare):
    // PUBLIC_DISPLAY_SETTINGS=true
    // Environment variables take precedence; the value defined here is used only if the environment variable is unset or contains an unrecognized value.
    // It is recommended to keep this disabled in production and only enable it during development or debugging to preview the settings.
    enable: false,

    // ── Appearance ──────────────────────────────────

    // Toggle for theme color selection
    themeColorSwitchable: true,

    // Toggle for switching article list layouts
    layoutSwitchable: true,

    // Toggle for card borders and shadows
    cardBorderSwitchable: true,

    // Toggle for aligning card styles with the theme color
    cardFollowThemeSwitchable: true,

    // ── Wallpaper ──────────────────────────────────────────

    // Toggle for wallpaper mode
    wallpaperModeSwitchable: true,

    // Toggle for full-screen wallpaper layout (classic / hero)
    fullscreenLayoutSwitchable: true,

    // Toggle for ripple animation
    wavesSwitchable: true,

    // Toggle for gradient transition effects
    gradientSwitchable: true,

    // Toggle for banner title display
    bannerTitleSwitchable: true,

    // Toggle for banner carousel
    bannerCarouselSwitchable: true,

    // Toggle for parameter adjustments in full-screen wallpaper/transparent overlay mode
    // Set to false to disable all sliders, or use an object to control each slider individually
    overlaySwitchable: {
      opacity: true,
      blur: true,
      cardOpacity: true,
    },

    // ── Effects ──────────────────────────────────────────

    // Toggle for cherry blossom (sakura) effect
    sakuraSwitchable: true,
  });
