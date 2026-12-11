import type { SakuraConfig } from "../types/effectsConfig";

// Special Effects Configuration - Centralized management for all animation effects

export const sakuraConfig: SakuraConfig = {
  // Whether to enable the cherry blossom effect
  enable: false,

  // Number of cherry blossoms
  sakuraNum: 21,

  // Limit on the number of times a cherry blossom can cross the boundary; -1 for infinite loops
  limitTimes: -1,

  // Cherry blossom size
  size: {
    // Minimum size multiplier
    min: 0.5,
    // Maximum size multiplier
    max: 1.1,
  },

  // Cherry blossom opacity
  opacity: {
    // Minimum opacity
    min: 0.3,
    // Maximum opacity
    max: 0.9,
  },

  // Cherry blossom movement speed
  speed: {
    // Horizontal movement
    horizontal: {
      // Minimum horizontal speed
      min: -1.7,
      // Maximum horizontal speed
      max: -1.2,
    },
    // Vertical movement
    vertical: {
      // Minimum vertical speed
      min: 1.5,
      // Maximum vertical speed
      max: 2.2,
    },
    // Rotation speed
    rotation: 0.03,
    // Fade-out speed (should not exceed the minimum opacity value)
    fadeSpeed: 0.03,
  },

  // Z-index, ensuring cherry blossoms are displayed at the appropriate layer
  zIndex: 100,
};
