import { SURAHS, getSurahDisplayName, getSurahArabicName } from "./surahs.js";
import { COLOR_THEMES } from "./presets.js";

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function formatNumber(num, style) {
  if (style === "none") return "";
  if (style === "padded") return String(num).padStart(3, "0");
  if (style === "arabic") {
    const map = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
    return String(num).replace(/\d/g, (d) => map[Number(d)]);
  }
  return String(num);
}

/**
 * Computes the geometry of the canvas, trim, safe zone, and content area.
 */
export function computeGeometry(state) {
  const isPrint = state.targetType === "print";
  if (isPrint) {
    const scale = 10; // 10 SVG units = 1 mm
    const bleed = state.bleedMm * scale;
    const trimW = state.widthMm * scale;
    const trimH = state.heightMm * scale;
    const totalW = trimW + bleed * 2;
    const totalH = trimH + bleed * 2;
    const safe = state.safeMm * scale;

    const trimRect = { x: bleed, y: bleed, w: trimW, h: trimH };
    let contentRect;
    let coverRect = null;

    if (state.bifold) {
      const halfH = trimH / 2;
      coverRect = { x: bleed + safe, y: bleed + safe, w: trimW - safe * 2, h: halfH - safe * 2 };
      contentRect = { x: bleed + safe, y: bleed + halfH + safe, w: trimW - safe * 2, h: halfH - safe * 2 };
    } else {
      contentRect = { x: bleed + safe, y: bleed + safe, w: trimW - safe * 2, h: trimH - safe * 2 };
    }

    return {
      isPrint: true,
      unit: "mm",
      widthAttr: `${(totalW / scale).toFixed(2)}mm`,
      heightAttr: `${(totalH / scale).toFixed(2)}mm`,
      totalW,
      totalH,
      bleed,
      trimRect,
      safeRect: contentRect,
      contentRect,
      coverRect,
      exportPngWidth: Math.round(((totalW / scale) / 25.4) * 300),
      exportPngHeight: Math.round(((totalH / scale) / 25.4) * 300),
    };
  }

  const totalW = Math.max(200, Number(state.widthPx) || 1179);
  const totalH = Math.max(200, Number(state.heightPx) || 2556);
  const left = (totalW * state.safeLeftPct) / 100;
  const right = (totalW * state.safeRightPct) / 100;
  const top = (totalH * state.safeTopPct) / 100;
  const bottom = (totalH * state.safeBottomPct) / 100;

  const safeRect = {
    x: left,
    y: top,
    w: Math.max(40, totalW - left - right),
    h: Math.max(40, totalH - top - bottom),
  };

  return {
    isPrint: false,
    unit: "px",
    widthAttr: String(totalW),
    heightAttr: String(totalH),
    totalW,
    totalH,
    bleed: 0,
    trimRect: { x: 0, y: 0, w: totalW, h: totalH },
    safeRect,
    contentRect: safeRect,
    coverRect: null,
    exportPngWidth: totalW,
    exportPngHeight: totalH,
  };
}

/**
 * Filters Surahs according to Juz range or revelation filter.
 */
export function getFilteredSurahs(state) {
  const minJ = Math.max(1, Math.min(30, Number(state.juzFrom) || 1));
  const maxJ = Math.max(minJ, Math.min(30, Number(state.juzTo) || 30));
  return SURAHS.filter((s) => s.juz >= minJ && s.juz <= maxJ);
}

/**
 * Builds the complete SVG markup string for the current state.
 * @param {object} state
 * @param {{ includeGuides?: boolean, customAlteredMap?: Record<number, string> }} options
 */
export function renderSvg(state, options = {}) {
  const { includeGuides = false, customAlteredMap = {}, customAlteredArabicMap = {} } = options;
  const geo = computeGeometry(state);
  const theme = COLOR_THEMES.find((t) => t.id === state.colorTheme) || COLOR_THEMES[0];
  const p = state.customPalette || {};
  const bg = state.colorTheme === "custom" ? (p.bg || theme.bg) : theme.bg;
  const surface = state.colorTheme === "custom" ? (p.surface || theme.surface) : theme.surface;
  const text = state.colorTheme === "custom" ? (p.text || theme.text) : theme.text;
  const muted = state.colorTheme === "custom" ? (p.muted || theme.muted) : theme.muted;
  const accent = state.colorTheme === "custom" ? (p.accent || theme.accent) : theme.accent;
  const alteredTint = state.colorTheme === "custom" ? (p.alteredTint || theme.alteredTint) : theme.alteredTint;

  const surahs = getFilteredSurahs(state);
  const parts = [];

  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${geo.widthAttr}" height="${geo.heightAttr}" viewBox="0 0 ${geo.totalW} ${geo.totalH}" role="img" aria-label="114 Surahs Memorization Layout">`
  );

  // Background
  parts.push(`<rect x="0" y="0" width="${geo.totalW}" height="${geo.totalH}" fill="${escapeXml(bg)}" />`);

  // Optional subtle header inside contentRect
  const content = { ...geo.contentRect };
  const headerH = state.showHeader ? Math.min(content.h * 0.08, geo.isPrint ? 45 : geo.totalW * 0.055) : 0;

  if (state.showHeader && headerH > 0) {
    const titleText =
      state.namingMode === "altered"
        ? "114 CHAPTER INDEX · MNEMONIC EDITION"
        : "114 SURAHS OF THE QURAN";
    const fontSize = headerH * 0.45;
    parts.push(
      `<text x="${content.x + content.w / 2}" y="${content.y + headerH * 0.55}" text-anchor="middle" dominant-baseline="middle" fill="${escapeXml(accent)}" font-family="system-ui, -apple-system, sans-serif" font-size="${fontSize.toFixed(2)}" font-weight="700" letter-spacing="${(fontSize * 0.14).toFixed(2)}">${escapeXml(titleText)}</text>`
    );
    parts.push(
      `<line x1="${content.x + content.w * 0.2}" y1="${content.y + headerH * 0.88}" x2="${content.x + content.w * 0.8}" y2="${content.y + headerH * 0.88}" stroke="${escapeXml(accent)}" stroke-opacity="0.3" stroke-width="${Math.max(1, geo.totalW * 0.001).toFixed(2)}" />`
    );
    content.y += headerH;
    content.h -= headerH;
  }

  // Bi-fold outer cover (top half, concealed face)
  if (geo.isPrint && state.bifold && geo.coverRect) {
    const cx = geo.coverRect.x + geo.coverRect.w / 2;
    const cy = geo.coverRect.y + geo.coverRect.h / 2;
    const r = Math.min(geo.coverRect.w, geo.coverRect.h) * 0.24;
    parts.push(
      `<g opacity="0.55">` +
        `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="none" stroke="${escapeXml(accent)}" stroke-width="2" />` +
        `<circle cx="${cx}" cy="${cy}" r="${(r * 0.78).toFixed(1)}" fill="none" stroke="${escapeXml(muted)}" stroke-width="1" stroke-dasharray="4 4" />` +
        `<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle" fill="${escapeXml(text)}" font-family="system-ui, sans-serif" font-size="${(r * 0.55).toFixed(1)}" font-weight="600">114</text>` +
        `<text x="${cx}" y="${cy + r * 0.48}" text-anchor="middle" dominant-baseline="middle" fill="${escapeXml(muted)}" font-family="system-ui, sans-serif" font-size="${(r * 0.18).toFixed(1)}" letter-spacing="2">INDEX</text>` +
        `</g>`
    );
    // Fold line
    const foldY = geo.trimRect.y + geo.trimRect.h / 2;
    parts.push(
      `<line x1="${geo.trimRect.x}" y1="${foldY}" x2="${geo.trimRect.x + geo.trimRect.w}" y2="${foldY}" stroke="${escapeXml(muted)}" stroke-width="1.5" stroke-dasharray="8 6" stroke-opacity="0.6" />`
    );
  }

  // Render main Surah layout
  if (state.layoutMode === "circle") {
    parts.push(renderCircleLayout(surahs, content, state, { bg, surface, text, muted, accent, alteredTint }, customAlteredMap, customAlteredArabicMap, geo));
  } else {
    parts.push(renderGridLayout(surahs, content, state, { bg, surface, text, muted, accent, alteredTint }, customAlteredMap, customAlteredArabicMap, geo));
  }

  // Print crop marks (included in print mode when enabled)
  if (geo.isPrint && state.showCropMarks && geo.bleed > 0) {
    parts.push(renderCropMarks(geo, muted));
  }

  // Live preview UI guides (stripped on actual export)
  if (includeGuides) {
    parts.push(renderPreviewGuides(geo, state, accent));
  }

  parts.push(`</svg>`);
  return parts.join("\n");
}

function renderGridLayout(surahs, rect, state, colors, customAlteredMap, customAlteredArabicMap, geo) {
  const count = surahs.length;
  if (count === 0) return "";

  const cols = Math.max(1, Math.min(8, Number(state.cols) || 3));
  const autoRows = Math.ceil(count / cols);
  const rows = state.autoRows ? autoRows : Math.max(autoRows, Number(state.rows) || autoRows);

  const cellW = rect.w / cols;
  const cellH = rect.h / rows;
  const gapX = cellW * 0.04;
  const gapY = cellH * 0.08;

  const scriptMode = state.scriptDisplay || "latin";
  const arabicFont = state.arabicFont || "'Amiri', 'Noto Naskh Arabic', 'Traditional Arabic', serif";

  // Compute readable font size bounded by both cell height and cell width
  const maxFontByH = cellH * 0.62;
  const maxFontByW = cellW / (scriptMode === "both" ? 13 : 10.5);
  const baseFont = Math.min(maxFontByH, maxFontByW) * (state.fontScale || 1);
  const fontSize = Math.max(4, baseFont);
  const numFontSize = fontSize * 0.82;
  const metaFontSize = fontSize * 0.72;

  const out = [`<g class="surah-grid">`];

  for (let i = 0; i < count; i++) {
    const s = surahs[i];
    const col = state.flow === "col" ? Math.floor(i / rows) : i % cols;
    const row = state.flow === "col" ? i % rows : Math.floor(i / cols);

    const x = rect.x + col * cellW;
    const y = rect.y + row * cellH;
    const cy = y + cellH / 2;

    // Optional subtle alternating row or cell card
    if (state.cellStyle === "striped" && row % 2 === 1) {
      out.push(
        `<rect x="${(x + gapX / 2).toFixed(2)}" y="${(y + gapY / 2).toFixed(2)}" width="${(cellW - gapX).toFixed(2)}" height="${(cellH - gapY).toFixed(2)}" rx="${(cellH * 0.14).toFixed(2)}" fill="${escapeXml(colors.surface)}" fill-opacity="0.55" />`
      );
    } else if (state.cellStyle === "cards") {
      out.push(
        `<rect x="${(x + gapX / 2).toFixed(2)}" y="${(y + gapY / 2).toFixed(2)}" width="${(cellW - gapX).toFixed(2)}" height="${(cellH - gapY).toFixed(2)}" rx="${(cellH * 0.16).toFixed(2)}" fill="${escapeXml(colors.surface)}" fill-opacity="0.65" stroke="${escapeXml(colors.muted)}" stroke-opacity="0.18" stroke-width="${Math.max(0.5, geo.totalW * 0.0007).toFixed(2)}" />`
      );
    }

    // Highlight active Juz if user selected one
    const isHighlighted = state.highlightJuz && Number(state.highlightJuz) === s.juz;
    if (isHighlighted) {
      out.push(
        `<rect x="${(x + gapX / 2).toFixed(2)}" y="${(y + gapY / 2).toFixed(2)}" width="${(cellW - gapX).toFixed(2)}" height="${(cellH - gapY).toFixed(2)}" rx="${(cellH * 0.16).toFixed(2)}" fill="${escapeXml(colors.accent)}" fill-opacity="0.16" stroke="${escapeXml(colors.accent)}" stroke-opacity="0.55" stroke-width="${Math.max(0.8, geo.totalW * 0.001).toFixed(2)}" />`
      );
    }

    const padL = x + gapX + cellW * 0.04;
    const padR = x + cellW - gapX - cellW * 0.04;
    const numStr = formatNumber(s.number, state.numberStyle);
    const numWidth = numStr ? numFontSize * (numStr.length * 0.65 + 0.55) : 0;

    // Juz boundary dot when a new Juz starts
    const isJuzStart = i === 0 || s.juz !== surahs[i - 1].juz;
    if (state.showJuzDots && isJuzStart) {
      const dotR = Math.max(1.8, fontSize * 0.19);
      const dotX = scriptMode === "arabic" ? x + cellW - gapX * 0.45 : x + gapX * 0.45;
      out.push(
        `<circle cx="${dotX.toFixed(2)}" cy="${cy.toFixed(2)}" r="${dotR.toFixed(2)}" fill="${escapeXml(colors.accent)}" />`
      );
    }

    const isAlteredItem =
      state.namingMode === "altered" &&
      (s.altered || customAlteredMap[s.number] || customAlteredArabicMap[s.number]);
    const nameColor = isAlteredItem && state.highlightAltered ? colors.alteredTint : colors.text;

    if (scriptMode === "arabic") {
      // RTL-aligned cell: number on the right, Arabic name immediately to its left
      if (numStr) {
        out.push(
          `<text x="${padR.toFixed(2)}" y="${cy.toFixed(2)}" text-anchor="end" dominant-baseline="central" fill="${escapeXml(colors.accent)}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="${numFontSize.toFixed(2)}" font-weight="600">${escapeXml(numStr)}</text>`
        );
      }
      const arName = state.blindMode
        ? "────"
        : getSurahArabicName(s, state.namingMode, customAlteredArabicMap);
      out.push(
        `<text x="${(padR - numWidth).toFixed(2)}" y="${cy.toFixed(2)}" text-anchor="end" dominant-baseline="central" fill="${escapeXml(nameColor)}" font-family="${escapeXml(arabicFont)}" font-size="${(fontSize * 1.15).toFixed(2)}" font-weight="500">${escapeXml(arName)}</text>`
      );
      if (state.showAyahs && !state.blindMode) {
        out.push(
          `<text x="${padL.toFixed(2)}" y="${cy.toFixed(2)}" text-anchor="start" dominant-baseline="central" fill="${escapeXml(colors.muted)}" font-family="system-ui, sans-serif" font-size="${metaFontSize.toFixed(2)}">${s.ayahs}</text>`
        );
      }
    } else {
      if (numStr) {
        out.push(
          `<text x="${padL.toFixed(2)}" y="${cy.toFixed(2)}" text-anchor="start" dominant-baseline="central" fill="${escapeXml(colors.accent)}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="${numFontSize.toFixed(2)}" font-weight="600">${escapeXml(numStr)}</text>`
        );
      }
      let displayName = getSurahDisplayName(s, state.namingMode, customAlteredMap);
      if (state.blindMode) displayName = "────────";

      out.push(
        `<text x="${(padL + numWidth).toFixed(2)}" y="${cy.toFixed(2)}" text-anchor="start" dominant-baseline="central" fill="${escapeXml(nameColor)}" font-family="system-ui, -apple-system, sans-serif" font-size="${fontSize.toFixed(2)}" font-weight="500">${escapeXml(displayName)}</text>`
      );

      if (!state.blindMode) {
        if (scriptMode === "both") {
          const arName = getSurahArabicName(s, state.namingMode, customAlteredArabicMap);
          out.push(
            `<text x="${padR.toFixed(2)}" y="${cy.toFixed(2)}" text-anchor="end" dominant-baseline="central" fill="${escapeXml(isAlteredItem && state.highlightAltered ? colors.alteredTint : colors.muted)}" font-family="${escapeXml(arabicFont)}" font-size="${(fontSize * 1.08).toFixed(2)}">${escapeXml(arName)}</text>`
          );
        } else if (state.showAyahs) {
          out.push(
            `<text x="${padR.toFixed(2)}" y="${cy.toFixed(2)}" text-anchor="end" dominant-baseline="central" fill="${escapeXml(colors.muted)}" font-family="system-ui, sans-serif" font-size="${metaFontSize.toFixed(2)}">${s.ayahs}</text>`
          );
        }
      }
    }
  }

  out.push(`</g>`);
  return out.join("\n");
}

function renderCircleLayout(surahs, rect, state, colors, customAlteredMap, customAlteredArabicMap, geo) {
  const count = surahs.length;
  if (count === 0) return "";

  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;
  const maxR = Math.min(rect.w, rect.h) / 2;

  const ringCount = Math.max(1, Math.min(4, Number(state.rings) || 3));
  const innerCutoutR = maxR * (Math.max(10, Math.min(70, Number(state.innerCutoutPct) || 32)) / 100);
  const outerR = maxR * 0.94;
  const radialSpan = outerR - innerCutoutR;
  const ringThickness = radialSpan / ringCount;

  // Distribute Surahs across rings proportionally to each ring's radius
  const ringRadii = [];
  for (let r = 0; r < ringCount; r++) {
    // r=0 is outermost ring so Surah 1 starts on the outside
    const radius = outerR - (r + 0.5) * ringThickness;
    ringRadii.push(radius);
  }

  const totalRadiusSum = ringRadii.reduce((acc, r) => acc + r, 0);
  const ringCounts = ringRadii.map((r) => Math.round((r / totalRadiusSum) * count));
  // Adjust rounding difference on the outermost ring
  const diff = count - ringCounts.reduce((a, b) => a + b, 0);
  ringCounts[0] += diff;

  const out = [`<g class="surah-circle">`];

  // Subtle ring guide circles
  out.push(
    `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${innerCutoutR.toFixed(2)}" fill="none" stroke="${escapeXml(colors.accent)}" stroke-opacity="0.28" stroke-width="${Math.max(1, geo.totalW * 0.0015).toFixed(2)}" />`
  );
  for (let r = 0; r < ringCount; r++) {
    const boundaryR = outerR - r * ringThickness;
    out.push(
      `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${boundaryR.toFixed(2)}" fill="none" stroke="${escapeXml(colors.muted)}" stroke-opacity="0.2" stroke-width="${Math.max(0.7, geo.totalW * 0.001).toFixed(2)}" />`
    );
  }

  // Center label (unless MagSafe cutout or blind mode)
  if (!state.blindMode) {
    out.push(
      `<text x="${cx.toFixed(2)}" y="${cy.toFixed(2)}" text-anchor="middle" dominant-baseline="middle" fill="${escapeXml(colors.accent)}" font-family="system-ui, sans-serif" font-size="${(innerCutoutR * 0.28).toFixed(2)}" font-weight="700">114</text>`
    );
  }

  let idx = 0;
  for (let r = 0; r < ringCount; r++) {
    const nInRing = ringCounts[r];
    const radius = ringRadii[r];
    const arcPerItem = (2 * Math.PI * radius) / Math.max(1, nInRing);
    const fontSize = Math.max(3.5, Math.min(ringThickness * 0.34, arcPerItem * 0.44) * (state.fontScale || 1));

    for (let j = 0; j < nInRing && idx < count; j++, idx++) {
      const s = surahs[idx];
      const angleRad = (j / nInRing) * 2 * Math.PI - Math.PI / 2;
      const angleDeg = (angleRad * 180) / Math.PI;
      const px = cx + radius * Math.cos(angleRad);
      const py = cy + radius * Math.sin(angleRad);

      const numStr = formatNumber(s.number, state.numberStyle);
      const scriptMode = state.scriptDisplay || "latin";
      const arabicFont = state.arabicFont || "'Amiri', 'Noto Naskh Arabic', serif";
      let name =
        scriptMode === "arabic"
          ? getSurahArabicName(s, state.namingMode, customAlteredArabicMap)
          : getSurahDisplayName(s, state.namingMode, customAlteredMap);
      if (state.blindMode) name = "──";
      const label = numStr ? `${numStr} ${name}` : name;

      const isAlteredItem =
        state.namingMode === "altered" &&
        (s.altered || customAlteredMap[s.number] || customAlteredArabicMap[s.number]);
      const fill = isAlteredItem && state.highlightAltered ? colors.alteredTint : colors.text;

      // Juz boundary dot on ring
      const isJuzStart = idx === 0 || s.juz !== surahs[idx - 1].juz;
      if (state.showJuzDots && isJuzStart) {
        const dotR = Math.max(1.5, fontSize * 0.22);
        const dotRadius = radius + ringThickness * 0.42;
        const dx = cx + dotRadius * Math.cos(angleRad);
        const dy = cy + dotRadius * Math.sin(angleRad);
        out.push(`<circle cx="${dx.toFixed(2)}" cy="${dy.toFixed(2)}" r="${dotR.toFixed(2)}" fill="${escapeXml(colors.accent)}" />`);
      }

      let rot = angleDeg;
      let anchor = "middle";
      if (state.circleTextDir === "radial") {
        // Flip left-side text so it's readable
        if (angleDeg > 90 && angleDeg < 270) {
          rot = angleDeg + 180;
        }
      } else {
        // Tangential
        rot = angleDeg + 90;
        if (angleDeg > 0 && angleDeg < 180) {
          rot = angleDeg - 90;
        }
      }

      const fontFam =
        scriptMode === "arabic"
          ? arabicFont
          : "system-ui, -apple-system, sans-serif";
      out.push(
        `<text x="${px.toFixed(2)}" y="${py.toFixed(2)}" text-anchor="${anchor}" dominant-baseline="middle" transform="rotate(${rot.toFixed(2)} ${px.toFixed(2)} ${py.toFixed(2)})" fill="${escapeXml(fill)}" font-family="${escapeXml(fontFam)}" font-size="${fontSize.toFixed(2)}" font-weight="500">${escapeXml(label)}</text>`
      );
    }
  }

  out.push(`</g>`);
  return out.join("\n");
}

function renderCropMarks(geo, color) {
  const { trimRect, bleed } = geo;
  const len = bleed * 0.7;
  const off = bleed * 0.15;
  const x1 = trimRect.x;
  const y1 = trimRect.y;
  const x2 = trimRect.x + trimRect.w;
  const y2 = trimRect.y + trimRect.h;

  const lines = [
    // Top-left
    [x1 - off, y1, x1 - off - len, y1],
    [x1, y1 - off, x1, y1 - off - len],
    // Top-right
    [x2 + off, y1, x2 + off + len, y1],
    [x2, y1 - off, x2, y1 - off - len],
    // Bottom-left
    [x1 - off, y2, x1 - off - len, y2],
    [x1, y2 + off, x1, y2 + off + len],
    // Bottom-right
    [x2 + off, y2, x2 + off + len, y2],
    [x2, y2 + off, x2, y2 + off + len],
  ];

  return (
    `<g class="crop-marks" stroke="${escapeXml(color)}" stroke-width="1.2">` +
    lines.map(([ax, ay, bx, by]) => `<line x1="${ax.toFixed(2)}" y1="${ay.toFixed(2)}" x2="${bx.toFixed(2)}" y2="${by.toFixed(2)}" />`).join("") +
    `</g>`
  );
}

function renderPreviewGuides(geo, state, accent) {
  const out = [`<g class="preview-guides" pointer-events="none">`];
  const sw = Math.max(1.5, geo.totalW * 0.002);

  // Safe zone outline
  out.push(
    `<rect x="${geo.safeRect.x}" y="${geo.safeRect.y}" width="${geo.safeRect.w}" height="${geo.safeRect.h}" fill="none" stroke="${escapeXml(accent)}" stroke-width="${sw.toFixed(2)}" stroke-dasharray="${(sw * 4).toFixed(1)} ${(sw * 3).toFixed(1)}" stroke-opacity="0.45" />`
  );

  // Print trim line
  if (geo.isPrint && geo.bleed > 0) {
    out.push(
      `<rect x="${geo.trimRect.x}" y="${geo.trimRect.y}" width="${geo.trimRect.w}" height="${geo.trimRect.h}" fill="none" stroke="#ef4444" stroke-width="${sw.toFixed(2)}" stroke-dasharray="6 4" stroke-opacity="0.7" />`
    );
  }

  // Screen lockscreen / homescreen mockup silhouette
  if (!geo.isPrint && state.safeZonePreset === "lockscreen") {
    const clockY = geo.totalH * 0.13;
    const clockSize = geo.totalW * 0.17;
    out.push(
      `<text x="${geo.totalW / 2}" y="${clockY}" text-anchor="middle" dominant-baseline="middle" fill="#ffffff" fill-opacity="0.22" font-family="system-ui, sans-serif" font-size="${clockSize.toFixed(1)}" font-weight="700">9:41</text>`
    );
    // Bottom flashlight & camera circles
    const btnR = geo.totalW * 0.05;
    const btnY = geo.totalH * 0.92;
    out.push(
      `<circle cx="${geo.totalW * 0.16}" cy="${btnY}" r="${btnR}" fill="#ffffff" fill-opacity="0.12" />` +
        `<circle cx="${geo.totalW * 0.84}" cy="${btnY}" r="${btnR}" fill="#ffffff" fill-opacity="0.12" />`
    );
  } else if (!geo.isPrint && state.safeZonePreset === "homescreen") {
    const dockH = geo.totalH * 0.095;
    const dockY = geo.totalH - dockH - geo.totalH * 0.025;
    out.push(
      `<rect x="${geo.totalW * 0.05}" y="${dockY}" width="${geo.totalW * 0.9}" height="${dockH}" rx="${dockH * 0.3}" fill="#ffffff" fill-opacity="0.1" />`
    );
  }

  out.push(`</g>`);
  return out.join("\n");
}
