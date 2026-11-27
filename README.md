# Suwar

![Version](https://img.shields.io/badge/version-1.2.0-0f766e)
![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-0d9488)
![Output](https://img.shields.io/badge/export-SVG%20%7C%20300%20DPI%20PNG%20%7C%20Print%20%7C%20Anki-1e293b)

A dynamic, respectful web studio for memorizing the **114 Surahs of the Noble Quran**—designed around Islamic etiquette for sacred text.

## Walkthrough Demo

![Suwar Walkthrough Demo](docs/assets/demo.webp)

*(High-framerate video also available at [`docs/assets/demo.webm`](docs/assets/demo.webm).)*

---

## Why Suwar? (Islamic Etiquette & Practical Solutions)

Classical scholarship discourages carrying exposed physical text containing Allah's Divine Names, Prophet names, or Quranic verses into restrooms or placing them on surfaces prone to neglect (such as the exterior of a phone case). **Suwar** provides four practical ways to review and memorize Surah sequences every day:

| Solution | How Suwar Supports It |
| --- | --- |
| **1. Lock Screen Wallpaper** | Digital pixels disappear as soon as the screen turns off. Includes **Lock Screen** & **Home Screen** safe-zone guides for modern phones. |
| **2. Altered (Safe) Mode** | Replaces the 18 Surah titles containing Divine Names (*Ar-Rahman*, *An-Nur*, *Al-A'la*, *Fatir*, *Ghafir*), Prophet names (*Muhammad* → *Al-Qital*, *Yunus*, *Hud*, *Yusuf*, *Ibrahim*, *Nuh*), or honored titles with neutral thematic mnemonics in **Latin**, **Arabic**, or **4-letter Safe Codes**. |
| **3. Concealed Bi-Fold Wallet Card** | Generates a printable CR80 bi-fold card where the outer cover has only a geometric `114 INDEX` or `﷽ CONCEALED` emblem, keeping the list covered inside a wallet or pocket. |
| **4. Notes & Anki Flashcards** | One-click **Copy Anki / Notes** exports tab-separated cards (Number, Name, Meaning, Ayah count, Juz) plus an interactive **Memorize & Quiz** mode. |

---

## Screenshots

| Lock Screen Designer | Altered Arabic (Uthmanic Hafs) |
| --- | --- |
| ![Lock Screen Designer](docs/assets/designer-lockscreen.png) | ![Altered Arabic Mode](docs/assets/altered-arabic-uthmanic.png) |

| Ayah / Du'a Wallpaper | Memorize & Quiz Mode |
| --- | --- |
| ![Ayah and Du'a Wallpaper](docs/assets/ayah-dua-wallpaper.png) | ![Memorize and Quiz Mode](docs/assets/memorize-quiz.png) |

| MagSafe Ring / Circle Print | Bi-Fold Concealed Wallet Card |
| --- | --- |
| ![MagSafe Circle Print](docs/assets/magsafe-circle-print.png) | ![Bi-Fold Concealed Wallet Card](docs/assets/bifold-wallet-card.png) |

<details>
<summary>Mobile Responsive Studio (Sticky Live Preview)</summary>

<p align="center">
  <img src="docs/assets/mobile-studio.png" width="320" alt="Mobile Responsive Studio">
</p>

</details>

> Optimized `.webp` versions of all static screenshots are also included in [`docs/assets/`](docs/assets/) for web/portfolio use.

---

## Quick Start Presets

Use the one-click **Quick Start Presets** bar at the top of the Designer to jump straight to common setups:

- **Phone Lock**: 114 Surah Index · Standard Latin · Lock Screen safe zone · 3 columns · Midnight Slate
- **Safe Arabic**: 114 Surah Index · Altered (Safe) Arabic Only · Arabic-Indic numbers (`١, ٢, ٣`) · Deep Emerald
- **MagSafe Disc**: `58 × 58 mm` Print · Circle layout (3 concentric rings, `0%–70%` cutout) · Altered (Safe)
- **Bi-Fold Wallet**: `85.6 × 108 mm` Print · Concealed Bi-Fold cover + crop marks · 4 columns · Warm Parchment
- **Du'a Card**: Secondary **Ayah / Du'a Wallpaper** mode · Curated study du'as or custom Arabic/translation
- **Reset All**: Restores all studio settings to default values

---

## Features
- **Respectful Naming Modes**: Switch instantly between **Standard**, **Altered (Safe)**, **English**, and **Codes (Safe)**, with an editable **Name Audit** table persisted in `localStorage`.
- **Script & Numbering**: **Latin Only**, **Arabic Only** (proper RTL alignment), or **Both**, with **English (`1, 2, 3`)**, **Padded (`001`)**, **Arabic-Indic (`١, ٢, ٣`)**, or **No Numbers**.
- **Ayah / Du'a Wallpaper & Concealed Card (`v1.1.0+`)**: Curated study & memorization Du'as/verses plus custom Arabic, translation, and reference inputs with diacritic-aware Arabic line-wrapping and a physical-print etiquette reminder.
- **Bundled Riwayah & Calligraphic Fonts**: Includes **Uthmanic Hafs**, **Warsh**, **Qaloun**, **Douri**, **Shuba**, **Sousi**, **Hafs Nastaleeq**, and **IndoPak Naskh-Nastaleeq**, plus a local `.ttf`/`.otf`/`.woff2` font loader and `0.40×–4.00×` Font Scale.
- **Dynamic Screen & Print Sizing**:
  - **Phone / Screen (`px`)**: Auto-detect screen resolution, 18 device presets (iPhone, Galaxy, Pixel, OnePlus, iPad, 1080p/1440p/4K Desktop), or custom pixels with **Lock Screen** / **Home Screen** safe-zone guides.
  - **Wallet / Print (`mm`)**: CR80 Wallet Card, **Bi-Fold Concealed Wallet Card**, Index Card (`3×5 in`), Bookmark (`50 × 150 mm`), and **MagSafe Ring / Disc** (`58 × 58 mm`) with configurable bleed, safe margins, and crop marks.
- **Grid & Circle (MagSafe) Layouts**: Configurable columns/rows or concentric rings (`0%` solid disc to `70%` cutout) with **Juz Range Filtering** (Last 3 Juz, Last 5 Juz, or custom `1–30`), **Juz Highlighting** (Grid & Circle), **Juz Boundary Dots**, and **Blind Recall Mode**.
- **Custom Palette**: 6 preset palettes (including **Pure White** and **Pure OLED Black**) + 5 live color pickers.
- **Exports & Practice**: Download **SVG**, **PNG** (native pixels or 300 DPI print), **Print / PDF**, **Anki / Notes TSV**, plus an interactive **Memorize & Quiz** tab.

## Running Locally
```sh
python -m http.server 4173
```
Then open `http://localhost:4173`.
