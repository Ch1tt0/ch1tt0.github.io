import type { LicenseConfig } from "../types/licenseConfig";

export const licenseConfig: LicenseConfig = {
  // Whether to enable the display of license information at the top of articles.
  enable: true,

  // License name and URL.
  name: "CC BY 4.0",
  url: "https://creativecommons.org/licenses/by/4.0/",

  // Optional: Custom license icon (Iconify icon name)
  // If left blank, it will be automatically matched based on the license name, following these rules:
  //   CC series (e.g., CC BY, CC BY-SA, CC BY-NC, CC BY-NC-SA, CC BY-ND, CC BY-NC-ND)
  //   → fa7-brands:creative-commons
  //   CC0 1.0
  //   → fa7-brands:creative-commons-zero
  //   Public Domain
  //   → fa7-brands:creative-commons-pd
  //   MIT, Apache, BSD, ISC, MPL, GPL, LGPL, AGPL, MulanPSL, Unlicense
  //   → fa7-brands:osi
  //   Other unmatched licenses (e.g., All Rights Reserved, WTFPL, etc.)
  //   → fa7-regular:copyright
  icon: "fa7-brands:creative-commons",
};
