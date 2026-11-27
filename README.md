# Surah Index Studio

A dynamic, respectful web studio for memorizing the 114 Surahs of the Noble Quran—designed around Islamic etiquette for sacred text.

## Features
- **Respectful Naming Modes**: Switch instantly between **Standard**, **Altered (Safe)** (replaces Divine Names, Prophet names, and honored titles with neutral thematic mnemonics), **English**, and **4-Letter Codes**, with an editable **Name Audit** table.
- **Script & Numbering**: **Latin Only**, **Arabic Only** (proper RTL alignment), or **Both**, with **English (`1, 2, 3`)**, **Padded (`001`)**, **Arabic-Indic (`١, ٢, ٣`)**, or **No Numbers**.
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
