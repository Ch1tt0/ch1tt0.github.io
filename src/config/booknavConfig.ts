import type { BooknavGroup, BooknavPageConfig } from "../types/booknavConfig";

// Bookmark navigation page configuration
export const booknavPageConfig: BooknavPageConfig = {
  // Page title; if left blank, the translation from i18n will be used
  title: "",

  // Page description text; if left blank, the translation from i18n will be used
  description: "",

  // Configuration for automatic favicon retrieval
  favicon: {
    // Whether to automatically fetch the target site's favicon if none is specified for a bookmark
    enabled: true,

    // Favicon API URL; {domain} is a placeholder that will be replaced by the target site's domain name
    // To use a different API, simply ensure the URL contains {domain}, for example:
    //   https://a.favicon.im/{domain}
    //   https://favicon.im/{domain}
    api: "https://a.favicon.im/{domain}",
  },
};

// Bookmark navigation configuration
// Each array item represents a category group; the 'items' within each group are the bookmarks belonging to that category.
export const booknavConfig: BooknavGroup[] = [
  {
    id: "dev",
    name: "Development",
    icon: "material-symbols:code-rounded",
    desc: "A sites indispensable for coding.",
    weight: 100,
    items: [
      {
        title: "GitHub",
        url: "https://github.com",
        desc: "The world's largest code hosting platform.",
        // The 'icon' field accepts icon names from the 'astro-icon' library,
        // as well as image URLs or local file paths.
        // If left blank, the favicon for the target site will be automatically fetched (requires configuration above).
        icon: "fa7-brands:github",
        weight: 10,
      },
      {
        title: "MDN Web Docs",
        url: "https://developer.mozilla.org",
        desc: "The web documentation.",
        weight: 9,
      },
      {
        title: "Astro",
        url: "https://astro.build",
        desc: "A web framework for content-driven websites.",
        weight: 8,
      },
      {
        title: "Svelte",
        url: "https://svelte.dev",
        desc: "A framework that compiles components into efficient, native JS.",
        weight: 7,
      },
      {
        title: "Tailwind CSS",
        url: "https://tailwindcss.com",
        desc: "A powerful and flexible CSS framework",
        weight: 6,
      },
    ],
  },
  {
    id: "opensource",
    name: "项目",
    icon: "material-symbols:code-rounded",
    desc: "Useful open-source projects.",
    weight: 90,
    items: [
      {
        title: "Firefly",
        url: "https://github.com/CuteLeaf/Firefly",
        desc: "A clean and attractive personal blog theme template for Astro.",
        icon: "/favicon/firefly-32.png",
        weight: 10,
      },
    ],
  },
  {
    id: "design",
    name: "Design",
    icon: "material-symbols:palette-outline-rounded",
    desc: "Color schemes, icons, and sources of inspiration.",
    weight: 90,
    items: [
      {
        title: "Iconify",
        url: "https://icon-sets.iconify.design",
        desc: "A vast collection of open-source icons.",
        weight: 10,
      },
      {
        title: "iconfont",
        url: "https://www.iconfont.cn",
        desc: "Alibaba Vector Icon Library",
        weight: 9,
      },
    ],
  },
  {
    id: "tools",
    name: "Tools",
    icon: "material-symbols:build-outline-rounded",
    desc: "Handy online tools!",
    weight: 80,
    items: [
      {
        title: "TinyPNG",
        url: "https://tinypng.com",
        desc: "Compress PNG / JPEG images online!",
        weight: 10,
      },
      {
        title: "Squoosh",
        url: "https://squoosh.app",
        desc: "Image compression and format conversion by Google!",
        weight: 9,
      },
      {
        title: "Carbon",
        url: "https://carbon.now.sh",
        desc: "Generate beautiful images from code snippets!",
        weight: 8,
      },
    ],
  },
  {
    id: "resources",
    name: "Resources",
    icon: "material-symbols:auto-stories-outline-rounded",
    desc: "Documentation, Tutorials, and Reading.",
    weight: 70,
    items: [
      {
        title: "Firefly Docs",
        url: "https://docs-firefly.cuteleaf.cn",
        desc: "Firefly theme template documentation.",
        icon: "https://docs-firefly.cuteleaf.cn/logo.png",
        weight: 10,
      },
      {
        title: "Fireflies on a Summer Night",
        url: "https://blog.cuteleaf.cn",
        desc: "The light of fireflies ignites within a night devoid of dreams",
        weight: 9,
      },
    ],
  },
];
