import { SURAHS, getSurahDisplayName, getSurahArabicName } from "./surahs.js";
import { DEVICE_PRESETS, PRINT_PRESETS, SAFE_ZONE_PRESETS, COLOR_THEMES } from "./presets.js";
import { VERSE_PRESETS } from "./duas.js";
import { renderSvg, computeGeometry, getFilteredSurahs } from "./renderer.js";

const CUSTOM_ALTERED_STORAGE_KEY = "quranic_custom_altered_names_v1";
const CUSTOM_ALTERED_AR_STORAGE_KEY = "quranic_custom_altered_arabic_v1";

const NAMING_HINTS = {
  standard:
    "<strong>Standard:</strong> Traditional transliterated names. Best for lock screens (turn screen off before entering restroom) or concealed pocket cards.",
  altered:
    "<strong>Altered (Safe):</strong> Replaces Divine Names, Prophet names, and honored titles with neutral thematic mnemonics so no sacred text is exposed.",
  english:
    "<strong>English:</strong> English chapter meanings. Items marked with * are from Surahs with sacred/Prophet titles.",
  initials:
    "<strong>Codes (Safe):</strong> Ultra-compact 4-letter codes derived from Altered (Safe) names—no sacred names exposed.",
};

const DEFAULT_STATE = {
  studioMode: "index",
  versePreset: VERSE_PRESETS[0].id,
  verseArabic: VERSE_PRESETS[0].arabic,
  verseTranslation: VERSE_PRESETS[0].translation,
  verseReference: VERSE_PRESETS[0].reference,
  showVerseTranslation: true,
  showVerseReference: true,
  namingMode: "standard",
  scriptDisplay: "latin",
  arabicFont: "'UthmanicHafs', serif",
  highlightAltered: true,
  targetType: "screen",
  devicePreset: "iphone-16-pro",
  widthPx: 1179,
  heightPx: 2556,
  safeZonePreset: "lockscreen",
  safeTopPct: 26,
  safeBottomPct: 12,
  safeLeftPct: 5,
  safeRightPct: 5,
  printPreset: "wallet-cr80",
  widthMm: 85.6,
  heightMm: 54,
  bleedMm: 3,
  safeMm: 4,
  bifold: false,
  showCropMarks: true,
  layoutMode: "grid",
  cols: 3,
  rows: 0,
  autoRows: true,
  flow: "col",
  cellStyle: "striped",
  rings: 3,
  innerCutoutPct: 32,
  circleTextDir: "radial",
  numberStyle: "plain",
  fontScale: 1,
  juzFrom: 1,
  juzTo: 30,
  highlightJuz: "",
  showJuzDots: true,
  showHeader: true,
  showAyahs: false,
  blindMode: false,
  showGuides: true,
  colorTheme: "midnight",
  customPalette: {
    bg: "#0d1321",
    surface: "#162033",
    text: "#e8eef7",
    muted: "#8da2c0",
    accent: "#64dfdf",
    alteredTint: "#f6bd60",
  },
};

const state = structuredClone(DEFAULT_STATE);

let customAlteredMap = loadStorageMap(CUSTOM_ALTERED_STORAGE_KEY);
let customAlteredArabicMap = loadStorageMap(CUSTOM_ALTERED_AR_STORAGE_KEY);
let quizScore = { correct: 0, total: 0 };
let currentQuiz = null;

function loadStorageMap(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}");
  } catch {
    return {};
  }
}

function saveStorageMap(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {}
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

/* ---------------- Theme Toggle (System / Light / Dark) ---------------- */
function initThemeToggle() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const buttons = document.querySelectorAll(".theme-btn");

  function getStoredTheme() {
    try {
      return localStorage.getItem("color-scheme") || "system";
    } catch {
      return "system";
    }
  }

  function applyTheme(mode) {
    meta.content = mode === "system" ? "light dark" : mode;
    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.theme === mode));
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.theme;
      try {
        if (mode === "system") {
          localStorage.removeItem("color-scheme");
        } else {
          localStorage.setItem("color-scheme", mode);
        }
      } catch {}
      applyTheme(mode);
    });
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      applyTheme(e.newValue || "system");
    }
  });

  applyTheme(getStoredTheme());
}

/* ---------------- Navigation ---------------- */
function initNavigation() {
  const tabs = document.querySelectorAll(".nav-tab");
  const views = document.querySelectorAll(".view");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.view;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-pressed", String(active));
      });
      views.forEach((v) => {
        const active = v.id === `view-${target}`;
        v.classList.toggle("is-active", active);
        v.hidden = !active;
      });
    });
  });
}

/* ---------------- Populate Selects & Palettes ---------------- */
function populateControls() {
  const verseSel = document.getElementById("versePreset");
  VERSE_PRESETS.forEach((v) => {
    const opt = document.createElement("option");
    opt.value = v.id;
    opt.textContent = v.label;
    verseSel.appendChild(opt);
  });
  verseSel.value = state.versePreset;
  document.getElementById("verseArabic").value = state.verseArabic;
  document.getElementById("verseTranslation").value = state.verseTranslation;
  document.getElementById("verseReference").value = state.verseReference;

  const deviceSel = document.getElementById("devicePreset");
  DEVICE_PRESETS.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.label;
    deviceSel.appendChild(opt);
  });
  deviceSel.value = state.devicePreset;

  const printSel = document.getElementById("printPreset");
  PRINT_PRESETS.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.label;
    printSel.appendChild(opt);
  });
  printSel.value = state.printPreset;

  const juzSel = document.getElementById("highlightJuz");
  const noneOpt = document.createElement("option");
  noneOpt.value = "";
  noneOpt.textContent = "None";
  juzSel.appendChild(noneOpt);
  for (let j = 1; j <= 30; j++) {
    const opt = document.createElement("option");
    opt.value = String(j);
    opt.textContent = `Juz ${j}`;
    juzSel.appendChild(opt);
  }

  const paletteRow = document.getElementById("paletteRow");
  function syncColorPickers(theme) {
    document.getElementById("palBg").value = theme.bg;
    document.getElementById("palSurface").value = theme.surface;
    document.getElementById("palText").value = theme.text;
    document.getElementById("palAccent").value = theme.accent;
    document.getElementById("palAltered").value = theme.alteredTint;
    state.customPalette = { ...theme };
  }

  COLOR_THEMES.forEach((theme) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "palette-chip" + (theme.id === state.colorTheme ? " is-active" : "");
    btn.dataset.themeId = theme.id;
    btn.innerHTML = `<span class="palette-swatch" style="background:${theme.bg}; border-color:${theme.accent}"></span>${theme.label}`;
    btn.addEventListener("click", () => {
      state.colorTheme = theme.id;
      syncColorPickers(theme);
      paletteRow.querySelectorAll(".palette-chip").forEach((c) => c.classList.toggle("is-active", c === btn));
      updatePreview();
    });
    paletteRow.appendChild(btn);
  });

  const pickerBindings = [
    ["palBg", "bg"],
    ["palSurface", "surface"],
    ["palText", "text"],
    ["palAccent", "accent"],
    ["palAltered", "alteredTint"],
  ];
  pickerBindings.forEach(([id, key]) => {
    document.getElementById(id).addEventListener("input", (e) => {
      state.colorTheme = "custom";
      state.customPalette[key] = e.target.value;
      paletteRow.querySelectorAll(".palette-chip").forEach((c) => c.classList.remove("is-active"));
      updatePreview();
    });
  });
}

/* ---------------- Bind Studio Controls ---------------- */
function bindStudioControls() {
  // One-click Quick Start Presets
  document.querySelectorAll(".quick-btn[data-quick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const q = btn.dataset.quick;
      if (q === "lockscreen") {
        applyQuickPreset({ studioMode: "index", namingMode: "standard", scriptDisplay: "latin", targetType: "screen", safeZonePreset: "lockscreen", layoutMode: "grid", cols: 3, numberStyle: "plain", colorTheme: "midnight" });
      } else if (q === "safe-arabic") {
        applyQuickPreset({ studioMode: "index", namingMode: "altered", scriptDisplay: "arabic", targetType: "screen", safeZonePreset: "lockscreen", layoutMode: "grid", cols: 3, numberStyle: "arabic", colorTheme: "emerald" });
      } else if (q === "magsafe") {
        applyQuickPreset({ studioMode: "index", namingMode: "altered", scriptDisplay: "latin", targetType: "print", printPreset: "magsafe-disc", layoutMode: "circle", rings: 3, innerCutoutPct: 32, numberStyle: "plain", colorTheme: "emerald" });
      } else if (q === "bifold") {
        applyQuickPreset({ studioMode: "index", namingMode: "altered", scriptDisplay: "latin", targetType: "print", printPreset: "wallet-bifold", layoutMode: "grid", cols: 4, bifold: true, numberStyle: "plain", colorTheme: "parchment" });
      } else if (q === "dua") {
        applyQuickPreset({ studioMode: "verse", targetType: "screen", safeZonePreset: "lockscreen", colorTheme: "emerald" });
      }
      showToast(`Applied "${btn.textContent}" preset`);
    });
  });

  document.getElementById("btnResetSettings").addEventListener("click", () => {
    applyQuickPreset(structuredClone(DEFAULT_STATE));
    document.getElementById("juzFrom").value = 1;
    document.getElementById("juzTo").value = 30;
    document.getElementById("juzFilter").value = "1-30";
    document.getElementById("highlightJuz").value = "";
    document.getElementById("fontScale").value = 1;
    document.getElementById("fontScaleOut").textContent = "1.00";
    document.getElementById("showAyahs").checked = false;
    document.getElementById("blindMode").checked = false;
    document.getElementById("showJuzDots").checked = true;
    document.getElementById("showHeader").checked = true;
    document.getElementById("showGuides").checked = true;
    showToast("All settings reset to defaults");
  });

  // Studio mode (114 Surah Index vs Ayah / Du'a Card)
  document.querySelectorAll('input[name="studioMode"]').forEach((r) => {
    r.addEventListener("change", () => {
      state.studioMode = r.value;
      const isVerse = state.studioMode === "verse";
      document.getElementById("verse-controls").hidden = !isVerse;
      document.getElementById("naming-controls").hidden = isVerse;
      document.getElementById("layout-controls").hidden = isVerse;
      updatePreview();
    });
  });

  // Ayah / Du'a controls
  document.getElementById("versePreset").addEventListener("change", (e) => {
    const preset = VERSE_PRESETS.find((v) => v.id === e.target.value);
    if (!preset) return;
    state.versePreset = preset.id;
    if (preset.id !== "custom") {
      state.verseArabic = preset.arabic;
      state.verseTranslation = preset.translation;
      state.verseReference = preset.reference;
      document.getElementById("verseArabic").value = state.verseArabic;
      document.getElementById("verseTranslation").value = state.verseTranslation;
      document.getElementById("verseReference").value = state.verseReference;
    }
    updatePreview();
  });

  [
    ["verseArabic", "verseArabic"],
    ["verseTranslation", "verseTranslation"],
    ["verseReference", "verseReference"],
  ].forEach(([elId, key]) => {
    document.getElementById(elId).addEventListener("input", (e) => {
      state[key] = e.target.value;
      state.versePreset = "custom";
      document.getElementById("versePreset").value = "custom";
      updatePreview();
    });
  });

  ["showVerseTranslation", "showVerseReference"].forEach((id) => {
    document.getElementById(id).addEventListener("change", (e) => {
      state[id] = e.target.checked;
      updatePreview();
    });
  });

  // Naming mode radios
  document.querySelectorAll('input[name="namingMode"]').forEach((r) => {
    r.addEventListener("change", () => {
      state.namingMode = r.value;
      document.getElementById("namingHint").innerHTML = NAMING_HINTS[state.namingMode];
      updatePreview();
    });
  });

  // Script display radios (Latin Only / Arabic Only / Both)
  document.querySelectorAll('input[name="scriptDisplay"]').forEach((r) => {
    r.addEventListener("change", () => {
      state.scriptDisplay = r.value;
      const ayahCb = document.getElementById("showAyahs");
      ayahCb.disabled = state.scriptDisplay === "both";
      if (state.scriptDisplay === "both" && state.showAyahs) {
        state.showAyahs = false;
        ayahCb.checked = false;
      }
      updatePreview();
    });
  });

  // Arabic font select & local font loader
  document.getElementById("arabicFont").addEventListener("change", (e) => {
    state.arabicFont = e.target.value;
    updatePreview();
  });

  document.getElementById("customFontFile").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fontName = file.name.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "_");
    try {
      const buf = await file.arrayBuffer();
      const face = new FontFace(fontName, buf);
      await face.load();
      document.fonts.add(face);
      const sel = document.getElementById("arabicFont");
      const opt = document.createElement("option");
      opt.value = `'${fontName}', serif`;
      opt.textContent = `Loaded: ${file.name}`;
      sel.appendChild(opt);
      sel.value = opt.value;
      state.arabicFont = opt.value;
      updatePreview();
      showToast(`Loaded font "${file.name}"!`);
    } catch {
      showToast("Could not load font file. Use .ttf, .otf, .woff, or .woff2.");
    }
  });

  // Target type radios
  document.querySelectorAll('input[name="targetType"]').forEach((r) => {
    r.addEventListener("change", () => {
      state.targetType = r.value;
      document.getElementById("screen-controls").hidden = state.targetType !== "screen";
      document.getElementById("print-controls").hidden = state.targetType !== "print";
      updatePreview();
    });
  });

  // Layout mode radios
  document.querySelectorAll('input[name="layoutMode"]').forEach((r) => {
    r.addEventListener("change", () => {
      state.layoutMode = r.value;
      document.getElementById("grid-controls").hidden = state.layoutMode !== "grid";
      document.getElementById("circle-controls").hidden = state.layoutMode !== "circle";
      updatePreview();
    });
  });

  // Device preset
  document.getElementById("devicePreset").addEventListener("change", (e) => {
    const id = e.target.value;
    state.devicePreset = id;
    if (id === "auto") {
      const dpr = window.devicePixelRatio || 1;
      state.widthPx = Math.round(window.screen.width * dpr);
      state.heightPx = Math.round(window.screen.height * dpr);
    } else {
      const preset = DEVICE_PRESETS.find((p) => p.id === id);
      if (preset) {
        state.widthPx = preset.width;
        state.heightPx = preset.height;
      }
    }
    document.getElementById("widthPx").value = state.widthPx;
    document.getElementById("heightPx").value = state.heightPx;
    updatePreview();
  });

  // Print preset
  document.getElementById("printPreset").addEventListener("change", (e) => {
    const preset = PRINT_PRESETS.find((p) => p.id === e.target.value);
    if (!preset) return;
    state.printPreset = preset.id;
    state.widthMm = preset.widthMm;
    state.heightMm = preset.heightMm;
    state.bleedMm = preset.bleedMm;
    state.safeMm = preset.safeMm;
    state.cols = preset.cols;
    state.bifold = Boolean(preset.bifold);

    document.getElementById("widthMm").value = state.widthMm;
    document.getElementById("heightMm").value = state.heightMm;
    document.getElementById("bleedMm").value = state.bleedMm;
    document.getElementById("safeMm").value = state.safeMm;
    document.getElementById("cols").value = state.cols;
    document.getElementById("bifold").checked = state.bifold;

    if (preset.forceCircle) {
      state.layoutMode = "circle";
      document.querySelector('input[name="layoutMode"][value="circle"]').checked = true;
      document.getElementById("grid-controls").hidden = true;
      document.getElementById("circle-controls").hidden = false;
    }
    updatePreview();
  });

  // Safe zone preset
  document.getElementById("safeZonePreset").addEventListener("change", (e) => {
    const val = e.target.value;
    state.safeZonePreset = val;
    const preset = SAFE_ZONE_PRESETS[val];
    if (preset) {
      state.safeTopPct = preset.topPct;
      state.safeBottomPct = preset.bottomPct;
      state.safeLeftPct = preset.leftPct;
      state.safeRightPct = preset.rightPct;
      document.getElementById("safeTopPct").value = state.safeTopPct;
      document.getElementById("safeBottomPct").value = state.safeBottomPct;
      document.getElementById("safeLeftPct").value = state.safeLeftPct;
      document.getElementById("safeRightPct").value = state.safeRightPct;
    }
    updatePreview();
  });

  // Numeric & select bindings
  const numBindings = [
    ["widthPx", "widthPx"],
    ["heightPx", "heightPx"],
    ["safeTopPct", "safeTopPct", true],
    ["safeBottomPct", "safeBottomPct", true],
    ["safeLeftPct", "safeLeftPct", true],
    ["safeRightPct", "safeRightPct", true],
    ["widthMm", "widthMm"],
    ["heightMm", "heightMm"],
    ["bleedMm", "bleedMm"],
    ["safeMm", "safeMm"],
    ["cols", "cols"],
    ["rings", "rings"],
    ["innerCutoutPct", "innerCutoutPct"],
  ];

  numBindings.forEach(([elId, key, isSafeZone]) => {
    document.getElementById(elId).addEventListener("input", (e) => {
      state[key] = Number(e.target.value);
      if (isSafeZone) {
        state.safeZonePreset = "custom";
        document.getElementById("safeZonePreset").value = "custom";
      }
      updatePreview();
    });
  });

  document.getElementById("rows").addEventListener("input", (e) => {
    const val = Number(e.target.value);
    state.rows = val;
    state.autoRows = val <= 0;
    updatePreview();
  });

  document.getElementById("fontScale").addEventListener("input", (e) => {
    state.fontScale = Number(e.target.value);
    document.getElementById("fontScaleOut").textContent = state.fontScale.toFixed(2);
    updatePreview();
  });

  ["flow", "cellStyle", "circleTextDir", "numberStyle", "highlightJuz"].forEach((id) => {
    document.getElementById(id).addEventListener("change", (e) => {
      state[id] = e.target.value;
      updatePreview();
    });
  });

  document.getElementById("juzFilter").addEventListener("change", (e) => {
    const val = e.target.value;
    if (val !== "custom") {
      const [from, to] = val.split("-").map(Number);
      state.juzFrom = from;
      state.juzTo = to;
      document.getElementById("juzFrom").value = from;
      document.getElementById("juzTo").value = to;
      updatePreview();
    }
  });

  ["juzFrom", "juzTo"].forEach((id) => {
    document.getElementById(id).addEventListener("input", (e) => {
      state[id] = Number(e.target.value);
      document.getElementById("juzFilter").value = "custom";
      updatePreview();
    });
  });

  ["highlightAltered", "bifold", "showCropMarks", "showJuzDots", "showHeader", "showAyahs", "blindMode", "showGuides"].forEach((id) => {
    document.getElementById(id).addEventListener("change", (e) => {
      state[id] = e.target.checked;
      updatePreview();
    });
  });
}

function applyQuickPreset(patch) {
  Object.assign(state, patch);
  if (patch.safeZonePreset && SAFE_ZONE_PRESETS[patch.safeZonePreset]) {
    const sz = SAFE_ZONE_PRESETS[patch.safeZonePreset];
    state.safeTopPct = sz.topPct;
    state.safeBottomPct = sz.bottomPct;
    state.safeLeftPct = sz.leftPct;
    state.safeRightPct = sz.rightPct;
  }
  if (patch.printPreset) {
    const pp = PRINT_PRESETS.find((p) => p.id === patch.printPreset);
    if (pp) {
      state.widthMm = pp.widthMm;
      state.heightMm = pp.heightMm;
      state.bleedMm = pp.bleedMm;
      state.safeMm = pp.safeMm;
      state.bifold = Boolean(pp.bifold);
    }
  }
  // Sync DOM controls
  const setRadio = (name, val) => {
    const r = document.querySelector(`input[name="${name}"][value="${val}"]`);
    if (r) r.checked = true;
  };
  setRadio("studioMode", state.studioMode);
  setRadio("namingMode", state.namingMode);
  setRadio("scriptDisplay", state.scriptDisplay);
  setRadio("targetType", state.targetType);
  setRadio("layoutMode", state.layoutMode);

  const isVerse = state.studioMode === "verse";
  document.getElementById("verse-controls").hidden = !isVerse;
  document.getElementById("naming-controls").hidden = isVerse;
  document.getElementById("layout-controls").hidden = isVerse;
  document.getElementById("screen-controls").hidden = state.targetType !== "screen";
  document.getElementById("print-controls").hidden = state.targetType !== "print";
  document.getElementById("grid-controls").hidden = state.layoutMode !== "grid";
  document.getElementById("circle-controls").hidden = state.layoutMode !== "circle";

  document.getElementById("safeZonePreset").value = state.safeZonePreset;
  document.getElementById("safeTopPct").value = state.safeTopPct;
  document.getElementById("safeBottomPct").value = state.safeBottomPct;
  document.getElementById("safeLeftPct").value = state.safeLeftPct;
  document.getElementById("safeRightPct").value = state.safeRightPct;
  document.getElementById("printPreset").value = state.printPreset;
  document.getElementById("widthMm").value = state.widthMm;
  document.getElementById("heightMm").value = state.heightMm;
  document.getElementById("bleedMm").value = state.bleedMm;
  document.getElementById("safeMm").value = state.safeMm;
  document.getElementById("bifold").checked = state.bifold;
  document.getElementById("cols").value = state.cols;
  document.getElementById("rings").value = state.rings;
  document.getElementById("innerCutoutPct").value = state.innerCutoutPct;
  document.getElementById("numberStyle").value = state.numberStyle;
  document.getElementById("showAyahs").disabled = state.scriptDisplay === "both";
  document.getElementById("namingHint").innerHTML = NAMING_HINTS[state.namingMode];

  const theme = COLOR_THEMES.find((t) => t.id === state.colorTheme);
  if (theme) {
    document.querySelectorAll(".palette-chip").forEach((c) => c.classList.toggle("is-active", c.dataset.themeId === theme.id));
    document.getElementById("palBg").value = theme.bg;
    document.getElementById("palSurface").value = theme.surface;
    document.getElementById("palText").value = theme.text;
    document.getElementById("palAccent").value = theme.accent;
    document.getElementById("palAltered").value = theme.alteredTint;
    state.customPalette = { ...theme };
  }
  updatePreview();
}

function updatePreview() {
  const wrapper = document.getElementById("canvasWrapper");
  wrapper.innerHTML = renderSvg(state, {
    includeGuides: state.showGuides,
    customAlteredMap,
    customAlteredArabicMap,
  });

  const geo = computeGeometry(state);
  const svgEl = wrapper.querySelector("svg");
  if (svgEl) {
    svgEl.style.aspectRatio = `${geo.totalW} / ${geo.totalH}`;
    if (geo.totalW >= geo.totalH) {
      svgEl.style.width = "min(94%, 920px)";
      svgEl.style.height = "auto";
    } else {
      svgEl.style.height = "78vh";
      svgEl.style.width = "auto";
    }
  }
  const count = getFilteredSurahs(state).length;
  const dimText = geo.isPrint
    ? `${state.widthMm} × ${state.heightMm} mm (+${state.bleedMm}mm bleed)`
    : `${geo.totalW} × ${geo.totalH} px`;
  const modeLabel =
    state.studioMode === "verse"
      ? "AYAH / DU'A"
      : `${count} Surahs · ${state.namingMode.toUpperCase()}`;
  document.getElementById("previewMeta").textContent = `${dimText} · ${modeLabel}`;

  const etiquetteNotice = document.getElementById("verseEtiquetteNotice");
  if (etiquetteNotice) {
    etiquetteNotice.hidden = !(state.studioMode === "verse" && state.targetType === "print" && !state.bifold);
  }
}

/* ---------------- Exports (SVG, PNG, Print, Anki) ---------------- */
function bindExports() {
  document.getElementById("btnExportSvg").addEventListener("click", () => {
    const svg = renderSvg(state, { includeGuides: false, customAlteredMap, customAlteredArabicMap });
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    triggerDownload(blob, `surah-index-${state.namingMode}-${state.layoutMode}.svg`);
    showToast("SVG downloaded!");
  });

  document.getElementById("btnExportPng").addEventListener("click", () => {
    const geo = computeGeometry(state);
    const svg = renderSvg(state, { includeGuides: false, customAlteredMap, customAlteredArabicMap });
    const svgBlob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = geo.exportPngWidth;
      canvas.height = geo.exportPngHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((pngBlob) => {
        if (pngBlob) {
          triggerDownload(pngBlob, `surah-index-${state.namingMode}-${geo.exportPngWidth}x${geo.exportPngHeight}.png`);
          showToast(`PNG (${geo.exportPngWidth}×${geo.exportPngHeight}) downloaded!`);
        }
      }, "image/png");
    };
    img.src = url;
  });

  document.getElementById("btnPrint").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("btnCopyAnki").addEventListener("click", async () => {
    const surahs = getFilteredSurahs(state);
    const lines = surahs.map((s) => {
      const latin = getSurahDisplayName(s, state.namingMode, customAlteredMap);
      const arabic = getSurahArabicName(s, state.namingMode, customAlteredArabicMap);
      const name =
        state.scriptDisplay === "arabic"
          ? arabic
          : state.scriptDisplay === "both"
          ? `${latin} (${arabic})`
          : latin;
      return `${s.number}\t${name}\t${s.english}\t${s.ayahs} ayahs\tJuz ${s.juz}`;
    });
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast(`Copied ${surahs.length} Surahs (Anki/Notes TSV) to clipboard!`);
    } catch {
      showToast("Clipboard permission denied.");
    }
  });
}

function triggerDownload(blob, filename) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------------- Memorize & Quiz Mode ---------------- */
function initPracticeMode() {
  const rangeSel = document.getElementById("practiceRange");
  const grid = document.getElementById("surahCardsGrid");

  function getRangeBounds() {
    const [min, max] = rangeSel.value.split("-").map(Number);
    return { min, max };
  }

  function renderCards() {
    const { min, max } = getRangeBounds();
    const list = SURAHS.filter((s) => s.number >= min && s.number <= max);
    grid.innerHTML = "";
    list.forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "surah-mini-card";
      btn.innerHTML = `<span class="num">#${s.number} · Juz ${s.juz}</span><strong class="name">${s.standard}</strong><small>${s.ayahs} ayahs</small>`;
      btn.addEventListener("click", () => btn.classList.toggle("is-hidden"));
      grid.appendChild(btn);
    });
  }

  function generateQuestion() {
    const { min, max } = getRangeBounds();
    const pool = SURAHS.filter((s) => s.number >= min && s.number <= max);
    const target = pool[Math.floor(Math.random() * pool.length)];
    const askByNumber = Math.random() > 0.5;

    const options = [target];
    while (options.length < 4 && options.length < pool.length) {
      const candidate = pool[Math.floor(Math.random() * pool.length)];
      if (!options.includes(candidate)) options.push(candidate);
    }
    options.sort(() => Math.random() - 0.5);

    currentQuiz = { target, askByNumber, answered: false };

    const promptEl = document.getElementById("quizPrompt");
    promptEl.textContent = askByNumber
      ? `Which Surah is #${target.number} (Juz ${target.juz}, ${target.ayahs} ayahs)?`
      : `What is the Surah number of "${target.standard}" (${target.english})?`;

    const optsEl = document.getElementById("quizOptions");
    optsEl.innerHTML = "";
    document.getElementById("quizFeedback").textContent = "";

    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = askByNumber ? `${opt.standard} (${opt.english})` : `Surah #${opt.number}`;
      btn.addEventListener("click", () => {
        if (currentQuiz.answered) return;
        currentQuiz.answered = true;
        quizScore.total++;
        const isCorrect = opt.number === target.number;
        if (isCorrect) {
          quizScore.correct++;
          btn.classList.add("is-correct");
          document.getElementById("quizFeedback").textContent = `Correct! #${target.number} ${target.standard} — ${target.english}.`;
        } else {
          btn.classList.add("is-wrong");
          document.getElementById("quizFeedback").textContent = `Not quite — it is #${target.number} ${target.standard}.`;
        }
        document.getElementById("quizStats").textContent = `Score: ${quizScore.correct} / ${quizScore.total}`;
      });
      optsEl.appendChild(btn);
    });
  }

  rangeSel.addEventListener("change", () => {
    renderCards();
    generateQuestion();
  });
  document.getElementById("btnNewQuestion").addEventListener("click", generateQuestion);
  document.getElementById("btnHideAllCards").addEventListener("click", () => {
    grid.querySelectorAll(".surah-mini-card").forEach((c) => c.classList.add("is-hidden"));
  });
  document.getElementById("btnRevealAllCards").addEventListener("click", () => {
    grid.querySelectorAll(".surah-mini-card").forEach((c) => c.classList.remove("is-hidden"));
  });

  renderCards();
  generateQuestion();
}

/* ---------------- Altered Name Audit Table ---------------- */
function initAuditTable() {
  const tbody = document.getElementById("auditTableBody");
  const alteredSurahs = SURAHS.filter((s) => s.altered);

  function renderTable() {
    tbody.innerHTML = "";
    alteredSurahs.forEach((s) => {
      const tr = document.createElement("tr");
      const currentVal = customAlteredMap[s.number] ?? s.altered;
      const currentArVal = customAlteredArabicMap[s.number] ?? s.alteredArabic;
      tr.innerHTML = `
        <td><strong>${s.number}</strong></td>
        <td>${s.standard} <span dir="rtl">(${s.arabic})</span></td>
        <td>${s.alterReason}</td>
        <td><input type="text" class="audit-input audit-latin" value="${currentVal.replace(/"/g, "&quot;")}" aria-label="Altered Latin mnemonic for ${s.standard}"></td>
        <td><input type="text" dir="rtl" class="audit-input audit-arabic" value="${currentArVal.replace(/"/g, "&quot;")}" aria-label="Altered Arabic mnemonic for ${s.standard}"></td>
      `;
      tr.querySelector(".audit-latin").addEventListener("input", (e) => {
        const val = e.target.value.trim();
        if (!val || val === s.altered) {
          delete customAlteredMap[s.number];
        } else {
          customAlteredMap[s.number] = val;
        }
        saveStorageMap(CUSTOM_ALTERED_STORAGE_KEY, customAlteredMap);
        updatePreview();
      });
      tr.querySelector(".audit-arabic").addEventListener("input", (e) => {
        const val = e.target.value.trim();
        if (!val || val === s.alteredArabic) {
          delete customAlteredArabicMap[s.number];
        } else {
          customAlteredArabicMap[s.number] = val;
        }
        saveStorageMap(CUSTOM_ALTERED_AR_STORAGE_KEY, customAlteredArabicMap);
        updatePreview();
      });
      tbody.appendChild(tr);
    });
  }

  document.getElementById("btnResetCustomNames").addEventListener("click", () => {
    customAlteredMap = {};
    customAlteredArabicMap = {};
    saveStorageMap(CUSTOM_ALTERED_STORAGE_KEY, customAlteredMap);
    saveStorageMap(CUSTOM_ALTERED_AR_STORAGE_KEY, customAlteredArabicMap);
    renderTable();
    updatePreview();
    showToast("Altered mnemonics reset to defaults.");
  });

  renderTable();
}

/* ---------------- Boot ---------------- */
initThemeToggle();
initNavigation();
populateControls();
bindStudioControls();
bindExports();
initPracticeMode();
initAuditTable();
updatePreview();
