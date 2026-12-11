import type { MusicPlayerConfig } from "../types/musicConfig";

// Music player configuration
export const musicPlayerConfig: MusicPlayerConfig = {
  // Whether to display the music player entry in the navigation bar
  showInNavbar: true,

  // Whether to display the music player component in the sidebar
  showInSidebar: true,

  // Usage mode: "meting" for Meting API, "local" for a local music list
  mode: "local",

  // Default volume (0–1)
  volume: 0.7,

  // Playback mode: 'list' = loop through list, 'one' = repeat single track, 'random' = shuffle
  playMode: "list",

  // Whether to enable lyrics
  showLyrics: false,

  // Whether to enable floating lyrics at the bottom (three lines on desktop, one line on mobile; can be manually closed during playback, but will reappear when playback restarts)
  showFloatingLyrics: true,

  // Meting API Configuration
  meting: {
    // Meting API URL
    // Defaults to the official API; a custom API can also be used.
    api: "https://api.i-meto.com/meting/api?server=:server&type=:type&id=:id&r=:r",
    // Music platform: netease (NetEase Cloud Music), tencent (QQ Music), kugou (Kugou Music), xiami (Xiami Music), baidu (Baidu Music)
    server: "netease",
    // Type: song, playlist, album, search, artist
    type: "playlist",
    // ID of the playlist/album/song, or a search keyword
    id: "10046455237",
    // Authentication token (optional)
    auth: "",
    // Fallback API configurations (used if the primary API fails)
    fallbackApis: [
      "https://api.injahow.cn/meting/?server=:server&type=:type&id=:id",
      "https://api.moeyao.cn/meting/?server=:server&type=:type&id=:id",
    ],
  },

  // Local music configuration (used when mode is set to 'local')
  // 1. Supports providing the path to a lyrics file
  // lrc: "/assets/music/lrc/使一颗心免于哀伤-哼唱.lrc",
  // 2. Or, you can provide the lyrics content directly as a string
  // lrc: "[00:00.00]Lyrics content...",
  local: {
    playlist: [
      {
        name: "VICE | Drunken Goddess Reflux",
        artist: "Aiobahn +81",
        url: "assets/music/Drunken Goddess Reflux/VICE.mp3",
        cover: "/assets/music/Drunken Goddess Reflux/cover.gif",
        lrc: "",
      },
      {
        name: "WELCOME SHOT | Drunken Goddess Reflux",
        artist: "Aiobahn +81",
        url: "assets/music/Drunken Goddess Reflux/WELCOME SHOT.mp3",
        cover: "/assets/music/Drunken Goddess Reflux/cover.gif",
        lrc: "",
      },
      {
        name: "BLACK MASS | Drunken Goddess Reflux",
        artist: "Aiobahn +81",
        url: "assets/music/Drunken Goddess Reflux/BLACK MASS.mp3",
        cover: "/assets/music/Drunken Goddess Reflux/cover.gif",
        lrc: "",
      },
    ],
  },
};
