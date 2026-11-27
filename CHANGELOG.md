# Changelog

All notable changes to **Suwar** will be documented in this file.

## [1.2.0] - 2026-11-26

### Added
- **Pure White** palette (`#ffffff` background with `#000000` ink).
- **Solid MagSafe / Disc Support**: `Inner Cutout (%)` now goes down to `0%` (removes center hole and `"114"` emblem for compact solid discs).
- **Juz Highlighting in Circle / MagSafe Mode**: Surahs in the selected Juz now highlight with an accent circle and tint in concentric ring layouts.
- **Shared Typography & Script Font**: `Arabic Font / Script` (Uthmanic, Nastaleeq, IndoPak), local font loader, and `Font Scale` (`0.40×–4.00×`) now apply to both **114 Surah Index** and **Ayah / Du'a Card** modes, with a full-width font selector.
- **Reset All** button in Quick Start Presets, **Codes (Safe)** altered highlighting, quicktips on controls, and **Ayah Count** auto-disable notice when `Script Display` is `Both`.
- **Sticky Mobile Preview**: On narrow screens (`<= 920px`), the live preview stays pinned at the top (`40vh`) so settings update in view without scrolling back and forth.

## [1.1.0] - 2026-11-26

### Added
- **Ayah / Du'a Wallpaper & Concealed Card Mode**:
  - Added a secondary **Studio Content** switch (`114 Surah Index` | `Ayah / Du'a Card`) in the Designer.
  - Added curated study & memorization Du'as and verses in `src/duas.js` (e.g., *Du'a for Knowledge 20:114*, *20:25–26*, *Tirmidhi 3599*, *Ibn Majah 925*, *Ayat al-Kursi*), plus custom Arabic, Translation, and Reference fields.
  - Reuses all screen/print dimensions, Lock Screen safe zones, bundled Uthmanic/Nastaleeq/IndoPak fonts, custom palettes, and SVG/PNG/Print exports.
  - Added a built-in etiquette reminder when switching to physical Print mode without **Bi-Fold Concealed Cover**.
- **Quick Start Presets & Expanded Devices**:
  - Added one-click **Quick Start Presets** (`Phone Lock`, `Safe Arabic`, `MagSafe Disc`, `Bi-Fold Wallet`, `Du'a Card`).
  - Expanded device presets (iPhone 15/14 Pro Max, 13/12 mini, Samsung S24/S23, Z Fold, Pixel 9 Pro XL, OnePlus 12, iPad Pro 13", Desktop 1440p & 4K).

### Fixed
- Fixed Latin + Arabic text overlap in **Both** script display mode by tightening horizontal width divisors in `src/renderer.js`.

## [1.0.0] - 2026-11-26

### Added
- **Respectful Naming & Script Modes**:
  - Switchable **Standard**, **Altered (Safe)** (replaces Divine Names, Prophet names, and honored titles with neutral thematic mnemonics), **English**, and **4-Letter Codes** modes.
  - **Script Display** options: **Latin Only**, **Arabic Only** (RTL-aligned), and **Both**, including **Altered Arabic** mnemonics.
  - **Name Audit** tab to inspect altered Surahs and customize both Latin and Arabic mnemonics (`localStorage`-persisted).
  - **Numbering Options**: English (`1, 2, 3`), Padded (`001, 002`), Arabic-Indic (`١, ٢, ٣`), or No Numbers.
- **Bundled Script Fonts & Local Font Loader**:
  - Included Uthmanic Hafs, Warsh, Qaloun, Douri, Shuba, Sousi, Hafs Nastaleeq, and IndoPak Naskh-Nastaleeq fonts, plus a local `.ttf`/`.otf`/`.woff2` font loader.
- **Dynamic Screen & Print Studio**:
  - **Phone / Screen (px)** mode with auto-detection, device presets, custom dimensions, and **Lock Screen** / **Home Screen** safe-zone overlays.
  - **Wallet / Print (mm)** mode with CR80 Wallet Card, **Bi-Fold Concealed Wallet Card**, Index Card, Bookmark, and **MagSafe Ring / Disc** presets, plus configurable bleed, safe margins, and crop marks.
  - **Grid / List** and **Circle / MagSafe** layouts with custom columns/rows, concentric rings, inner cutout %, **Juz Range Filtering** (Last 3 Juz, Last 5 Juz, or custom `1–30`), **Juz Boundary Dots**, and **Blind Recall Mode**.
  - **Custom Palette** with 5 presets and 5 live color pickers.
- **Exports & Practice**:
  - **Download SVG**, **Download PNG** (native pixels or 300 DPI print), **Print / PDF**, and **Copy Anki / Notes TSV**.
  - **Memorize & Quiz** tab with multiple-choice sequence/Juz quizzes and a clickable 114-card hide/reveal grid.
  - **Etiquette Guide** tab summarizing practical solutions for sacred text reverence.
