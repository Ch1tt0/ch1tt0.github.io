import {
  type NavBarConfig,
  type NavBarLink,
  type NavBarSearchConfig,
  NavBarSearchMethod,
} from "../types/navBarConfig";

// ============================================================================
// NavBar Configuration - Dynamically generate navigation bar links based on order
// ============================================================================
const getDynamicNavBarConfig = (): NavBarConfig => {
  // Basic navigation bar links
  const links: NavBarLink[] = [];

  // Home page
  links.push(LinkPresets.Home);

  // Articles and their submenus
  links.push({
    name: "Articles",
    url: "#",
    icon: "material-symbols:article",
    children: [
      // Archives
      LinkPresets.Archive,

      // Categories
      LinkPresets.Categories,

      // Tags
      LinkPresets.Tags,

      // Series
      LinkPresets.Series,
    ],
  });

  // Social and its submenus
  links.push({
    name: "Social",
    url: "#",
    icon: "material-symbols:group",
    children: [
      // Friends/Links
      LinkPresets.Friends,

      // Guestbook
      LinkPresets.Guestbook,
    ],
  });

  // "My" section and its submenus
  links.push({
    name: "My",
    url: "#",
    icon: "material-symbols:person",
    children: [
      // Activity/Feed
      LinkPresets.Dynamic,

      // Projects
      LinkPresets.Projects,

      // Gallery
      LinkPresets.Gallery,

      // Bookmarks/Navigation
      LinkPresets.Booknav,

      // Bilibili (Followed Series)
      LinkPresets.Bilibili,

      // Bangumi
      LinkPresets.Bangumi,

      // VNDB
      LinkPresets.VNDB,

      // MyAnimeList
      LinkPresets.MAL,
    ],
  });

  // "About" and its submenus
  links.push({
    name: "About",
    url: "#",
    icon: "material-symbols:info",
    children: [
      // Sponsor
      LinkPresets.Sponsor,

      // About page
      LinkPresets.About,
    ],
  });

  // Custom navigation bar links
  links.push({
    name: "Links",
    url: "#",
    icon: "material-symbols:link",
    // Submenu
    children: [
      {
        name: "GitHub",
        url: "https://github.com/CuteLeaf/Firefly",
        external: true,
        icon: "fa7-brands:github",
      },
      {
        name: "Gitee",
        url: "https://gitee.com/CuteLeaf/Firefly",
        external: true,
        icon: "fa7-brands:gitee",
      },
      {
        name: "Firefly Documentation",
        url: "https://docs-firefly.cuteleaf.cn",
        external: true,
        icon: "material-symbols:docs",
      },
    ],
  });

  // Documentation link
  // links.push({
  // 	name: "Documentation",
  // 	url: "https://docs-firefly.cuteleaf.cn",
  // 	external: true,
  // 	icon: "material-symbols:docs",
  // });

  return { links } as NavBarConfig;
};

// 导航搜索配置
export const navBarSearchConfig: NavBarSearchConfig = {
  method: NavBarSearchMethod.PageFind,
};

// ============================================================================
// Link Presets – Customize the name, icon, and URL for navigation bar links as you wish
// ============================================================================
export const LinkPresets: Record<string, NavBarLink> = {
  Home: {
    name: "Homepage",
    url: "/",
    icon: "material-symbols:home",
  },
  Archive: {
    name: "Archive",
    url: "/archive/",
    icon: "material-symbols:archive",
  },
  Categories: {
    name: "category",
    url: "/categories/",
    icon: "material-symbols:folder-open-rounded",
  },
  Tags: {
    name: "label",
    url: "/tags/",
    icon: "material-symbols:tag-rounded",
  },
  Series: {
    name: "Series",
    url: "/series/",
    icon: "material-symbols:layers",
  },
  Friends: {
    name: "Friendly Link",
    url: "/friends/",
    icon: "material-symbols:link-2-rounded",
    pageKey: "friends",
  },
  Guestbook: {
    name: "Message",
    url: "/guestbook/",
    icon: "material-symbols:chat",
    pageKey: "guestbook",
  },
  Dynamic: {
    name: "dynamic",
    url: "/dynamic/",
    icon: "material-symbols:forum-rounded",
    pageKey: "dynamic",
  },
  Projects: {
    name: "project",
    url: "/projects/",
    icon: "material-symbols:rocket-launch",
    pageKey: "projects",
  },
  Gallery: {
    name: "Album",
    url: "/gallery/",
    icon: "material-symbols:photo-library",
    pageKey: "gallery",
  },
  Booknav: {
    name: "Bookmark Navigation",
    url: "/booknav/",
    icon: "material-symbols:bookmarks",
    pageKey: "booknav",
  },
  Bilibili: {
    name: "Bilibili",
    url: "/bilibili/",
    icon: "fa7-brands:bilibili",
    pageKey: "bilibili",
  },
  Bangumi: {
    name: "Bangumi",
    url: "/bangumi/",
    icon: "material-symbols:movie",
    pageKey: "bangumi",
  },
  VNDB: {
    name: "VNDB",
    url: "/vndb/",
    icon: "material-symbols:chrome-reader-mode-rounded",
    pageKey: "vndb",
  },
  MAL: {
    name: "AnimeList",
    url: "/myanimelist/",
    icon: "material-symbols:menu-book",
    pageKey: "mal",
  },
  Sponsor: {
    name: "Sponsor",
    url: "/sponsor/",
    icon: "material-symbols:favorite",
    pageKey: "sponsor",
  },
  About: {
    name: "About Me",
    url: "/about/",
    icon: "material-symbols:person",
  },
};

export const navBarConfig: NavBarConfig = getDynamicNavBarConfig();
