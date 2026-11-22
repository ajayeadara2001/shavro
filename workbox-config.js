/**
 * Shavro V1 — Production PWA Service Worker
 *
 * Precache only the static application shell.
 * Financial data and exported backups are not
 * included in this configuration.
 *
 * Updates must not take over an active
 * financial application session automatically.
 */

module.exports = {
  globDirectory: "dist",

  globPatterns: [
    "**/*.{js,css,html,json,png,jpg,jpeg,webp,svg,ico,woff,woff2,ttf,otf}",
  ],

  globIgnores: [
    "**/*.map",
    "**/*.bak",
    "**/*.backup",
    "**/*.sqlite",
    "**/*.db",
    "**/*.zip",
    "sw.js",
    "workbox-*.js",
  ],

  maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,

  swDest: "dist/sw.js",

  navigateFallback: "/index.html",

  navigateFallbackDenylist: [/^\/api(?:\/|$)/, /^\/sw\.js$/],

  cleanupOutdatedCaches: true,

  // Do not replace an active application session.
  skipWaiting: false,
  clientsClaim: false,

  ignoreURLParametersMatching: [/^utm_/, /^fbclid$/],

  runtimeCaching: [],

  mode: "production",
};
