import type { BackgroundWallpaperConfig } from "@/types/backgroundWallpaper";

export const backgroundWallpaper: BackgroundWallpaperConfig = {
  // Wallpaper mode: "banner" (banner wallpaper), "fullscreen" (full-screen wallpaper), "overlay" (transparent overlay), "none" (solid color background, no wallpaper)
  mode: "fullscreen",
  // Whether to enable background video playback; if configured, a video playback button will appear in the navigation bar
  playerEnable: true,
  /**
   * Background Image Configuration
   * Image paths support three formats:
   * 1. 'public' directory (starts with "/", no optimization): "/assets/images/banner.avif"
   * 2. 'src' directory (does not start with "/", automatically optimized—though this increases build time; recommended): "assets/images/banner.avif"
   * 3. Remote URL: "https://example.com/banner.jpg"
   * Note: Images from remote URLs or the 'public' directory are not optimized; please ensure their file sizes are small enough to avoid negatively impacting load times.
   *
   * It is advised not to replace the default example images (d1–d6, m1–m6), though you may delete them to save space.
   * Since these example images may be updated in the future, any custom images using these names could be overwritten.
   * Therefore, when adding your own images, please use different filenames—do not use names like d1–d6 or m1–m6.
   *
   * If you prefer to use a single image or a random image API, you can provide it as a simple string:
   * desktop: "https://t.alcy.cc/pc",   // Random image API
   * desktop: "assets/images/DesktopWallpaper/d1.avif", // Single image
   *
   * mobile: "https://t.alcy.cc/mp", // Random image API
   * mobile: "assets/images/MobileWallpaper/m1.avif", // Single image
   *
   * You can also configure multiple images (using an array); one will be selected at random each time the page is refreshed:
   * desktop: [
   * "assets/images/DesktopWallpaper/d1.avif",
   * "assets/images/DesktopWallpaper/d2.avif",
   * ],
   *
   * mobile:[
   *   "assets/images/MobileWallpaper/m1.avif",
   *   "assets/images/MobileWallpaper/m2.avif",
   * ],
   */
  src: {
    // desktop: "https://t.alcy.cc/pc", // Random image API
    // Desktop background image (supports a single image or random selection from multiple images)
    // desktop: "assets/images/DesktopWallpaper/d1.avif",
    desktop: [
      "assets/images/DesktopWallpaper/d1.avif",
      "assets/images/DesktopWallpaper/d2.avif",
      "assets/images/DesktopWallpaper/d3.avif",
      "assets/images/DesktopWallpaper/d4.avif",
      "assets/images/DesktopWallpaper/d5.avif",
      "assets/images/DesktopWallpaper/d6.avif",
    ],
    // Mobile background image (supports a single image or multiple images chosen at random)
    // mobile: "assets/images/MobileWallpaper/m1.avif",
    mobile: [
      "assets/images/MobileWallpaper/m1.avif",
      "assets/images/MobileWallpaper/m2.avif",
      "assets/images/MobileWallpaper/m3.avif",
      "assets/images/MobileWallpaper/m4.avif",
      "assets/images/MobileWallpaper/m5.avif",
      "assets/images/MobileWallpaper/m6.avif",
    ],
    // Background video playback URL
    // Supports a single video path (string) or a sequence of videos to loop (array; refer to the wallpaper configuration above)
    // Supports remote video URLs; for local videos, please place them in the public/assets/videos/ directory
    // playerUrl: "/assets/videos/firefly.mp4",
    playerUrl: "https://bed.twoleaf.cn/file/1785658612716_firefly.mp4", // TODO: Customize video
  },
  // Shared configuration for banner wallpapers and full-screen wallpapers
  common: {
    // Darkness level of the wallpaper overlay, making banner text clearer; range 0–1 (higher values ​​result in a darker overlay)
    dimOpacity: 0.2,
    // Playback mode for multiple videos: "order" (sequential loop) or "random" (switched randomly) — only applicable when playerUrl is an array
    playerMode: "random",
    // Homepage banner text
    homeText: {
      // Whether to enable homepage banner text
      enable: true,
      // Main title for the homepage banner
      title: "Lovely firefly!",
      // Font size for the main title
      titleSize: "4.5rem",
      // Subtitles for the homepage banner
      subtitle: ["Blog Templates, Those I steal."],
      // Font size for the subtitles
      subtitleSize: "1.5rem",
      typewriter: {
        // Whether to enable the typewriter effect
        // If enabled: cycles through all subtitles
        // If disabled: displays one random subtitle upon each page refresh
        enable: true,
        // Typing speed (in milliseconds)
        speed: 100,
        // Deletion speed (in milliseconds)
        deleteSpeed: 50,
        // Pause duration after the text is fully typed (in milliseconds)
        pauseTime: 2000,
      },
      // Whether to display link icons below the title
      linksEnable: true,
      // Link icons to display below the homepage banner title (optional; supports 'showName' to display text labels)
      // Icons support the Iconify format (e.g., fa7-brands:github, fa7-solid:envelope, mdi:rss, etc.)
      links: [
        {
          name: "GitHub",
          icon: "fa7-brands:github",
          url: "https://github.com/ch1tt0/",
          showName: false,
        },
        {
          name: "Email",
          icon: "fa7-solid:envelope",
          url: "mailto:jlast07@icloud.com",
        },
        // {
        //   name: "Sponsor",
        //   icon: "material-symbols:favorite",
        //   url: "https://blog.cuteleaf.cn/sponsor/",
        // },
        {
          name: "RSS",
          icon: "fa7-solid:rss",
          url: "/rss/",
        },
      ],
    },
    // Wallpaper carousel configuration; applies to both banner and full-screen wallpapers. Only takes effect when multiple images are configured.
    carousel: {
      // Whether to enable the wallpaper carousel; if disabled, a random wallpaper will be displayed upon each page refresh.
      enable: true,
      // Carousel transition interval (in milliseconds)
      interval: 5000,
      // Transition effect: 'fade', 'zoom', 'slide', or 'kenburns'
      transitionEffect: "zoom",
    },
    // Water ripple animation configuration. Enabling this may impact page performance and increase memory usage; please toggle according to your preference.
    waves: {
      enable: {
        // Whether to enable the water ripple animation on desktop
        desktop: true,
        // Whether to enable the water ripple animation on mobile
        mobile: true,
      },
    },
    // Gradient transition configuration. Automatically enabled when water ripples are turned off; provides a smooth transition from the bottom of the wallpaper to the background color.
    gradient: {
      enable: {
        // Whether to enable the gradient transition on desktop
        desktop: true,
        // Whether to enable the gradient transition on mobile
        mobile: true,
      },
      // Height of the gradient
      height: "10%",
    },
  },
  // Configuration specific to Banner mode
  banner: {
    // Image position
    // Supports all CSS 'object-position' values, e.g., 'top', 'center', 'bottom', 'left top', 'right bottom', '25% 75%', '10px 20px', etc.
    // If you are unsure how to use percentage-based or similar settings, recommended options include: 'center' (centered), 'top' (centered at the top), 'bottom' (centered at the bottom), 'left' (centered on the left), and 'right' (centered on the right).
    position: "0% 20%",
    // Post banner information: "description" displays the description; "meta" displays the date, word count, and reading time.
    postInfo: {
      mode: "description",
    },
    // Navigation bar configuration
    navbar: {
      // Navigation bar transparency mode: "semi" (semi-transparent), "semifull" (dynamically transparent), "none" (solid, opaque).
      transparentMode: "semi",
      // Frosted-glass blur intensity; set to 0 to disable the frosted-glass effect.
      // Note: Sub-menus and floating panels will always retain the frosted-glass effect; their blur intensity follows this setting (subject to a minimum value).
      blur: 12,
    },
  },
  // Configuration specific to the transparent overlay mode
  overlay: {
    // Z-index; ensures the wallpaper stays in the background layer
    zIndex: -1,
    // Wallpaper opacity
    opacity: 0.8,
    // Background blur intensity
    blur: 10,
    // Card opacity (range: 0–1; lower values ​​result in higher transparency)
    cardOpacity: 0.6,
  },
  // Configuration specific to full-screen wallpaper mode
  // Settings for wallpaper blur, card opacity, and z-index are inherited from the 'overlay' mode configuration above.
  // Background opacity does not apply here (as the full-screen wallpaper is opaque). The navigation bar's transparency mode is controlled via 'fullscreen.navbar.transparentMode', separate from the navigation bar configuration used for the banner.
  fullscreen: {
    // Layout mode: "classic" (full-screen wallpaper within the standard document flow) or "hero" (fixed full-screen wallpaper for the initial landing view).
    layout: "classic",
    // Image positioning
    position: "center",
    // Navigation bar configuration for full-screen wallpaper mode
    navbar: {
      // Navigation bar transparency mode: "semi" (semi-transparent) or "semifull" (dynamically transparent—transparent at the top of the homepage, transitioning to a "frosted glass" effect upon scrolling; on other pages, it matches the semi-transparent style of the cards).
      transparentMode: "semifull",
      // Blur intensity for the navigation bar's "frosted glass" effect; set to 0 to disable (applies when the frosted glass effect is active).
      blur: 12,
    },
    // Wallpaper blur gradient switch when the home page slides down (gradient from 0 to the maximum blur of overlay.blur)
    // After closing, the full-screen wallpaper on the device will remain clear (the homepage and non-homepage will not be blurry), and the blur slider of the settings panel will also be hidden.
    blurRamp: {
      enable: {
        // Whether to enable blur gradient on desktop
        desktop: true,
        // Whether to enable blur gradient on mobile terminal
        mobile: true,
      },
    },
  },
};
