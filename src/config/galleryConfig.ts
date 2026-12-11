import type { GalleryConfig } from "@/types/galleryConfig";

// Album configuration
export const galleryConfig: GalleryConfig = {
  // Album List
  albums: [
    // Supports jpg/png/webp/avif/gif formats
    // id: Unique identifier for the album (used for directory naming and URL paths). For example, setting id: "firefly-2026" corresponds to the public/gallery/firefly-2026/ directory.
    // cover: Manually specify a cover image (optional; if left blank, the system will look for a file named "cover.*". If no such file exists, the first image in the album will be used as the cover).
    // name: Album name
    // description: Album description
    // location: Location where the photos were taken
    // date: Album date (format: YYYY-MM-DD), used for sorting and display
    // tags: Album tags, used for categorization and filtering
    // password: Access password (optional; if set, a password is required to view the album contents)
    // passwordHint: A hint displayed if an incorrect password is entered (optional; requires the 'password' field to be set)
    // Each entry in the array represents an album. Remember to create a corresponding subdirectory in the public/gallery/ directory and add your images there.
    // {
    //   id: "firefly-2026",
    //   name: "Adorable Firefly",
    //   description:
    //     "The firefly's glow ignites from a dreamless, endless night, blossoming into a final, definitive tomorrow.",
    //   location: "Honkai: Star Rail",
    //   date: "2026-01-01",
    //   tags: ["Honkai: Star Rail", "Firefly"],
    // },
    // {
    //   id: "encrypted-test",
    //   name: "Encrypted Album Example",
    //   description:
    //     "This is an example of an encrypted album. A password has been set; you must enter the correct password to view its contents.",
    //   location: "Honkai: Star Rail",
    //   date: "2026-02-01",
    //   tags: ["Encrypted Album", "Example"],
    //   password: "123456",
    //   passwordHint: "Example password: 123456",
    // },
  ],

  // Minimum column width of waterfall flow (px), the browser automatically calculates the number of columns based on the width of the container, the default is 240
  // The smaller the value, the more columns. The larger the value, the fewer columns.
  columnWidth: 240,
};
