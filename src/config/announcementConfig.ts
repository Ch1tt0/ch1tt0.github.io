import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
  // Announcement title; leave empty to use the default title from i18n
  title: "",

  // Announcement content
  content: "Welcome to my blog! This site is still being configured!",

  // Whether users are allowed to close the announcement
  closable: true,

  link: {
    // Enable the link
    enable: false,
    // Link text
    text: "Learn more",
    // Link URL
    url: "/about/",
    // Whether it is an external link
    external: false,
  },
};
