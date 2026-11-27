/**
 * Device screen presets, physical card/print presets, and color palettes.
 */

export const DEVICE_PRESETS = [
  { id: "auto", label: "Auto-Detect This Screen", width: 1179, height: 2556, category: "screen" },
  { id: "iphone-16-pro-max", label: "iPhone 16 Pro Max (1320 × 2868)", width: 1320, height: 2868, category: "screen" },
  { id: "iphone-15-pro-max", label: "iPhone 15 / 14 Pro Max (1290 × 2796)", width: 1290, height: 2796, category: "screen" },
  { id: "iphone-16-pro", label: "iPhone 16 / 15 / 14 Pro (1179 × 2556)", width: 1179, height: 2556, category: "screen" },
  { id: "iphone-13-mini", label: "iPhone 13 / 12 mini (1080 × 2340)", width: 1080, height: 2340, category: "screen" },
  { id: "iphone-se", label: "iPhone SE / Classic (750 × 1334)", width: 750, height: 1334, category: "screen" },
  { id: "galaxy-s24-ultra", label: "Samsung S24 Ultra (1440 × 3120)", width: 1440, height: 3120, category: "screen" },
  { id: "galaxy-s24", label: "Samsung S24 / S23 (1080 × 2340)", width: 1080, height: 2340, category: "screen" },
  { id: "galaxy-z-fold", label: "Samsung Z Fold Inner (1812 × 2176)", width: 1812, height: 2176, category: "screen" },
  { id: "pixel-9-pro", label: "Google Pixel 9 Pro XL (1344 × 2992)", width: 1344, height: 2992, category: "screen" },
  { id: "pixel-9", label: "Google Pixel 9 / 8 (1080 × 2424)", width: 1080, height: 2424, category: "screen" },
  { id: "oneplus-12", label: "OnePlus 12 (1440 × 3168)", width: 1440, height: 3168, category: "screen" },
  { id: "ipad-pro-13", label: "iPad Pro 13\" (2064 × 2752)", width: 2064, height: 2752, category: "screen" },
  { id: "ipad-pro-11", label: "iPad Pro 11\" (1668 × 2388)", width: 1668, height: 2388, category: "screen" },
  { id: "desktop-1080p", label: "Desktop 1080p (1920 × 1080)", width: 1920, height: 1080, category: "screen" },
  { id: "desktop-1440p", label: "Desktop 1440p (2560 × 1440)", width: 2560, height: 1440, category: "screen" },
  { id: "desktop-4k", label: "Desktop 4K (3840 × 2160)", width: 3840, height: 2160, category: "screen" },
  { id: "custom-px", label: "Custom Pixel Resolution", width: 1080, height: 1920, category: "screen" },
];

export const PRINT_PRESETS = [
  {
    id: "wallet-cr80",
    label: "Wallet Card CR80 (85.6 × 54 mm)",
    widthMm: 85.6,
    heightMm: 54,
    bleedMm: 3,
    safeMm: 4,
    cols: 6,
    bifold: false,
  },
  {
    id: "wallet-bifold",
    label: "Bi-Fold Concealed Wallet Card (85.6 × 108 mm)",
    widthMm: 85.6,
    heightMm: 108,
    bleedMm: 3,
    safeMm: 4,
    cols: 4,
    bifold: true,
  },
  {
    id: "index-3x5",
    label: "Pocket Index Card 3×5 in (76.2 × 127 mm)",
    widthMm: 76.2,
    heightMm: 127,
    bleedMm: 3,
    safeMm: 5,
    cols: 3,
    bifold: false,
  },
  {
    id: "bookmark",
    label: "Quran Bookmark (50 × 150 mm)",
    widthMm: 50,
    heightMm: 150,
    bleedMm: 3,
    safeMm: 4,
    cols: 2,
    bifold: false,
  },
  {
    id: "magsafe-disc",
    label: "MagSafe Ring / Disc (58 × 58 mm)",
    widthMm: 58,
    heightMm: 58,
    bleedMm: 2,
    safeMm: 3,
    cols: 1,
    bifold: false,
    forceCircle: true,
  },
  {
    id: "custom-mm",
    label: "Custom Physical Size (mm)",
    widthMm: 90,
    heightMm: 140,
    bleedMm: 3,
    safeMm: 5,
    cols: 3,
    bifold: false,
  },
];

export const SAFE_ZONE_PRESETS = {
  lockscreen: { topPct: 26, bottomPct: 12, leftPct: 5, rightPct: 5, label: "Lock Screen (Clock + Bottom Controls)" },
  homescreen: { topPct: 7, bottomPct: 14, leftPct: 5, rightPct: 5, label: "Home Screen (Status Bar + Dock)" },
  fullbleed: { topPct: 4, bottomPct: 4, leftPct: 4, rightPct: 4, label: "Minimal Margins" },
};

export const COLOR_THEMES = [
  { id: "midnight", label: "Midnight Slate", bg: "#0d1321", surface: "#162033", text: "#e8eef7", muted: "#8da2c0", accent: "#64dfdf", alteredTint: "#f6bd60" },
  { id: "emerald", label: "Deep Emerald", bg: "#071e18", surface: "#0e2f26", text: "#ecf6f2", muted: "#7fb3a2", accent: "#52b788", alteredTint: "#e9c46a" },
  { id: "parchment", label: "Warm Parchment", bg: "#f7f3e9", surface: "#ede6d6", text: "#262118", muted: "#756a56", accent: "#8c5a2b", alteredTint: "#2a6f68" },
  { id: "pure-white", label: "Pure White", bg: "#ffffff", surface: "#f8fafc", text: "#000000", muted: "#52525b", accent: "#000000", alteredTint: "#0f766e" },
  { id: "mono-light", label: "Crisp Paper", bg: "#f8fafc", surface: "#e2e8f0", text: "#111827", muted: "#64748b", accent: "#1f2937", alteredTint: "#0369a1" },
  { id: "oled-black", label: "Pure OLED Black", bg: "#000000", surface: "#111111", text: "#f1f5f9", muted: "#64748b", accent: "#38bdf8", alteredTint: "#fbbf24" },
];
