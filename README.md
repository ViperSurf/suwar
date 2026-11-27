# Suwar

A dynamic, respectful web studio for memorizing the 114 Surahs of the Noble Quran—designed around Islamic etiquette for sacred text.

## Walkthrough Demo

<video src="docs/assets/demo.webm" controls muted playsinline width="100%"></video>

*(If your Markdown viewer does not play `<video>` tags inline, open [`docs/assets/demo.webm`](docs/assets/demo.webm) directly.)*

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
<summary>Mobile Responsive Studio Preview</summary>

<p align="center">
  <img src="docs/assets/mobile-studio.png" width="320" alt="Mobile Responsive Studio">
</p>

</details>

> Optimized `.webp` versions of all screenshots are also included in [`docs/assets/`](docs/assets/) for web/portfolio use.

## Features
- **Respectful Naming Modes**: Switch instantly between **Standard**, **Altered (Safe)** (replaces Divine Names, Prophet names, and honored titles with neutral thematic mnemonics), **English**, and **4-Letter Codes**, with an editable **Name Audit** table.
- **Script & Numbering**: **Latin Only**, **Arabic Only** (proper RTL alignment), or **Both**, with **English (`1, 2, 3`)**, **Padded (`001`)**, **Arabic-Indic (`١, ٢, ٣`)**, or **No Numbers**.
- **Ayah / Du'a Wallpaper & Concealed Card (`v1.1.0`)**: Curated study & memorization Du'as/verses plus custom Arabic, translation, and reference inputs with smart Arabic line-wrapping and a physical-print etiquette reminder.
- **Bundled Riwayah & Calligraphic Fonts**: Includes Uthmanic Hafs, Warsh, Qaloun, Douri, Shuba, Sousi, Hafs Nastaleeq, and IndoPak Naskh-Nastaleeq, plus a local `.ttf`/`.otf`/`.woff2` font loader.
- **Dynamic Screen & Print Sizing**:
  - **Phone / Screen (px)**: Auto-detect resolution, device presets, or custom pixels with **Lock Screen** / **Home Screen** safe-zone guides.
  - **Wallet / Print (mm)**: CR80 Wallet Card, **Bi-Fold Concealed Wallet Card** (plain geometric cover), Index Card, Bookmark, and **MagSafe Ring / Disc** with bleed, safe margins, and crop marks.
- **Grid & Circle (MagSafe) Layouts**: Configurable columns/rows or concentric rings with **Juz Range Filtering** (including Last 3 Juz, Last 5 Juz, or custom `1–30`), **Juz Boundary Dots**, and **Blind Recall Mode**.
- **Custom Palette**: 5 preset palettes + 5 live color pickers.
- **Exports & Practice**: Download **SVG**, **PNG** (native px or 300 DPI print), **Print / PDF**, **Anki / Notes TSV**, plus an interactive **Memorize & Quiz** tab.

## Running Locally
```sh
python -m http.server 4173
```
Then open `http://localhost:4173`.
