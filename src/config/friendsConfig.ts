import type { FriendLink, FriendsPageConfig } from "../types/friendsConfig";

// You can write custom content to appear below the links section in `src/content/spec/friends.md`

// Friends page configuration
export const friendsPageConfig: FriendsPageConfig = {
  // Page title; if left blank, the translation from i18n will be used
  title: "",

  // Page description text; if left blank, the translation from i18n will be used
  description: "",

  // Whether to display custom content at the bottom (content from `friends.mdx`)
  showCustomContent: true,

  // Whether to display the comments section (requires enabling the comment system in `commentConfig.ts` first)
  showComment: false,

  // Whether to enable random sorting; if enabled, weights will be ignored, and items will be randomly sorted during the build process
  randomizeSort: true,
};

// Friends (links) configuration
export const friendsConfig: FriendLink[] = [
  {
    title: "Fireflies in a Summer Night",
    imgurl:
      "https://weavatar.com/avatar/d252655d40d6874417a720bad0a6c5f77f8f6a1fd2f882f8f338402dc37e4190?s=640",
    desc: "The glow of fireflies emerges from a dreamless night, blossoming into the ultimate tomorrow.",
    siteurl: "https://blog.cuteleaf.cn",
    tags: ["Blog"],
    weight: 10, // Weight: higher numbers appear earlier in the list
    enabled: true, // Whether to enable this link
  },
  {
    title: "Firefly Docs",
    imgurl: "https://docs-firefly.cuteleaf.cn/logo.png",
    desc: "Documentation for the Firefly theme template",
    siteurl: "https://docs-firefly.cuteleaf.cn",
    tags: ["Docs"],
    weight: 9,
    enabled: true,
  },
  {
    title: "Astro",
    imgurl: "https://avatars.githubusercontent.com/u/44914786?v=4&s=640",
    desc: "The web framework for content-driven websites. ⭐️ Star to support our work!",
    siteurl: "https://github.com/withastro/astro",
    tags: ["Framework"],
    weight: 8,
    enabled: true,
  },
];

// Retrieve enabled links and sort them
export const getEnabledFriends = (): FriendLink[] => {
  const friends = friendsConfig.filter((friend) => friend.enabled);

  if (friendsPageConfig.randomizeSort) {
    return friends.sort(() => Math.random() - 0.5);
  }

  return friends.sort((a, b) => b.weight - a.weight);
};
