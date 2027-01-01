"use strict";
var TurboThemes = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // engine/src/index.ts
  var index_exports = {};
  __export(index_exports, {
    API_VERSION: () => API_VERSION,
    TOKEN_NAMES: () => TOKEN_NAMES,
    TRUSTED_OWNERS: () => TRUSTED_OWNERS,
    applyAppearance: () => applyAppearance,
    applyTheme: () => applyTheme,
    applyWallpaper: () => applyWallpaper,
    buildPalette: () => buildPalette,
    checkForUpdates: () => checkForUpdates,
    checkPackCss: () => checkPackCss,
    clearCustomWallpaper: () => clearCustomWallpaper,
    counterpartOf: () => counterpartOf,
    createPicker: () => createPicker,
    definePicker: () => definePicker,
    detectLook: () => detectLook,
    deviceLook: () => deviceLook,
    effectiveTheme: () => effectiveTheme,
    effectiveUi: () => effectiveUi,
    enhanceSelect: () => enhanceSelect,
    enhanceSelects: () => enhanceSelects,
    ensureFonts: () => ensureFonts,
    getCatalog: () => getCatalog,
    getCustomImage: () => getCustomImage,
    getEngine: () => getEngine,
    getPalette: () => getPalette,
    getRevision: () => getRevision,
    getStyle: () => getStyle,
    githubSource: () => githubSource,
    hex: () => hex,
    isTheme: () => isTheme,
    isTrusted: () => isTrusted,
    isUiStyle: () => isUiStyle,
    legacyUi: () => legacyUi,
    listPalettes: () => listPalettes,
    listStyles: () => listStyles,
    listThemes: () => listThemes,
    parsePackRef: () => parsePackRef,
    readableOn: () => readableOn,
    resolveTheme: () => resolveTheme,
    saveCustomWallpaper: () => saveCustomWallpaper,
    setHostInfo: () => setHostInfo,
    start: () => start,
    subscribe: () => subscribe,
    themeStyle: () => themeStyle,
    themeWallpaper: () => themeWallpaper,
    toHsl: () => toHsl,
    toTriplet: () => toTriplet,
    tokens: () => tokens,
    urlSource: () => urlSource,
    watchSystemTheme: () => watchSystemTheme
  });

  // engine/src/options.ts
  var current = { storagePrefix: "turbothemes", fonts: "cdn", fontsCdn: "https://cdn.jsdelivr.net/npm", lens: true };
  var options = () => current;
  var setOptions = (o) => {
    current = { ...current, ...o };
  };
  var storageKey = (name) => `${current.storagePrefix}.${name}`;
  var safeGet = (key) => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  };
  var safeSet = (key, value) => {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  };
  var safeRemove = (key) => {
    try {
      window.localStorage.removeItem(key);
    } catch {
    }
  };

  // engine/src/types.ts
  var API_VERSION = 2;

  // engine/src/color.ts
  var hex = (value) => {
    let v = value.replace("#", "");
    if (v.length === 3) v = v.split("").map((c) => c + c).join("");
    const n = parseInt(v, 16);
    const r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2;
    const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    let h = 0;
    if (d !== 0) h = max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [Math.round((h * 60 + 360) % 360), Math.round(s * 100), Math.round(l * 1e3) / 10];
  };
  var triplet = (h, s, l) => `${h} ${s}% ${l}%`;
  var parseTriplet = (v) => {
    const m = v.match(/^\s*(-?[\d.]+)\s+([\d.]+)%\s+([\d.]+)%\s*$/);
    if (!m) throw new Error(`not a colour: ${v}`);
    return [parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3])];
  };
  var toHsl = (c) => Array.isArray(c) ? c : c.startsWith("#") ? hex(c) : parseTriplet(c);
  var toTriplet = (c) => Array.isArray(c) ? triplet(c[0], c[1], c[2]) : c.startsWith("#") ? triplet(...hex(c)) : c;
  function readableOn(hexColour) {
    const n = parseInt(hexColour.replace("#", ""), 16);
    const lin = (c) => {
      const x = c / 255;
      return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    };
    const lum = 0.2126 * lin(n >> 16 & 255) + 0.7152 * lin(n >> 8 & 255) + 0.0722 * lin(n & 255);
    return lum > 0.4 ? "240 10% 8%" : "0 0% 100%";
  }

  // engine/src/palette.ts
  var NAMES = {
    card: "card",
    popover: "popover",
    secondary: "secondary",
    muted: "muted",
    accent: "accent",
    border: "border",
    input: "input",
    mutedFg: "muted-foreground",
    fg: "foreground"
  };
  var applyOverrides = (vars, spec) => {
    const ov = spec.overrides;
    if (ov) {
      for (const [k, v] of Object.entries(ov)) {
        if (!v) continue;
        vars[NAMES[k]] = toTriplet(v);
        if (k === "fg") for (const x of ["card-foreground", "popover-foreground", "secondary-foreground", "accent-foreground"]) vars[x] = toTriplet(v);
        if (k === "card" && !ov.popover) vars.popover = toTriplet(v);
      }
    }
    for (const [k, v] of Object.entries(spec.vars ?? {})) vars[k] = toTriplet(v);
    return vars;
  };
  var darkVars = (s, bg, primary) => {
    const [h, sat, l] = bg;
    const k = s.step ?? 1;
    const lightAccent = primary[2] > 62;
    const fg = s.fg !== void 0 ? toTriplet(s.fg) : triplet(h, Math.min(sat, 30), 95);
    return applyOverrides({
      background: triplet(h, sat, l),
      foreground: fg,
      card: triplet(h, sat, l + 4.5 * k),
      "card-foreground": fg,
      popover: triplet(h, sat, l + 4.5 * k),
      "popover-foreground": fg,
      primary: triplet(...primary),
      "primary-foreground": s.onPrimary !== void 0 ? toTriplet(s.onPrimary) : lightAccent ? triplet(h, 40, 10) : "0 0% 100%",
      secondary: triplet(h, Math.min(sat, 30), l + 10 * k),
      "secondary-foreground": fg,
      muted: triplet(h, Math.min(sat, 30), l + 10 * k),
      "muted-foreground": s.mutedFg !== void 0 ? toTriplet(s.mutedFg) : triplet(h, Math.min(sat, 16), 68),
      accent: triplet(h, Math.min(sat, 30), l + 15 * k),
      "accent-foreground": fg,
      destructive: "0 62.8% 40%",
      "destructive-foreground": "0 0% 98%",
      border: triplet(h, Math.min(sat, 30), l + 11 * k),
      input: triplet(h, Math.min(sat, 30), l + 15 * k),
      ring: triplet(primary[0], primary[1], Math.min(primary[2] + 4, 80)),
      positive: "142 69% 58%",
      negative: "0 91% 71%"
    }, s);
  };
  var lightVars = (s, bg, primary) => {
    const [h, sat, l] = bg;
    const fg = s.fg !== void 0 ? toTriplet(s.fg) : triplet(222, 47, 11);
    return applyOverrides({
      background: triplet(h, sat, l),
      foreground: fg,
      card: triplet(h, sat, Math.min(l + 3.5, 100)),
      "card-foreground": fg,
      popover: triplet(h, sat, Math.min(l + 3.5, 100)),
      "popover-foreground": fg,
      primary: triplet(...primary),
      "primary-foreground": s.onPrimary !== void 0 ? toTriplet(s.onPrimary) : "0 0% 100%",
      secondary: triplet(h, sat, l - 4.5),
      "secondary-foreground": fg,
      muted: triplet(h, sat, l - 4),
      "muted-foreground": s.mutedFg !== void 0 ? toTriplet(s.mutedFg) : triplet(h, 14, 38),
      accent: triplet(h, sat, l - 9),
      "accent-foreground": fg,
      destructive: "0 84.2% 60.2%",
      "destructive-foreground": "210 40% 98%",
      border: triplet(h, sat, l - 9),
      input: triplet(h, sat, l - 12),
      ring: triplet(...primary),
      positive: "142 71% 30%",
      negative: "0 72% 45%"
    }, s);
  };
  function buildPalette(spec) {
    const bg = toHsl(spec.bg), primary = toHsl(spec.primary), dark = spec.mode === "dark";
    return {
      id: spec.id,
      label: spec.label,
      dark,
      bg,
      primary,
      motif: spec.motif,
      own: spec.own,
      note: spec.note,
      wallpaper: spec.wallpaper ? { bg: spec.wallpaper.bg ? toHsl(spec.wallpaper.bg) : void 0, primary: spec.wallpaper.primary ? toHsl(spec.wallpaper.primary) : void 0 } : void 0,
      vars: spec.own ? {} : dark ? darkVars(spec, bg, primary) : lightVars(spec, bg, primary)
    };
  }
  var tokens = (p) => {
    const v = p.vars;
    if (!v.background) return {};
    const [h, s, l] = p.primary;
    return {
      bg: v.background,
      surface: v.card,
      raised: v.secondary,
      line: v.border,
      hover: v.accent,
      fg: v.foreground,
      muted: v["muted-foreground"],
      accent: v.primary,
      "accent-fg": v["primary-foreground"],
      good: v.positive,
      bad: v.negative,
      warn: p.dark ? "42 92% 58%" : "38 90% 40%",
      top: `${h} ${Math.max(s, 60)}% ${p.dark ? Math.max(l, 64) : Math.min(l, 42)}%`
    };
  };
  var TOKEN_NAMES = ["bg", "surface", "raised", "line", "hover", "fg", "muted", "accent", "accent-fg", "good", "warn", "bad", "top"];

  // engine/src/catalog.ts
  var state = null;
  var revision = 0;
  var listeners = /* @__PURE__ */ new Set();
  var sorted = (a) => [...a].sort((x, y) => (x.order ?? 1e9) - (y.order ?? 1e9) || x.id.localeCompare(y.id));
  function validateCatalog(c) {
    const bad = [];
    const x = c;
    if (!x || typeof x !== "object") return ["not an object"];
    if (typeof x.apiVersion !== "number") bad.push("apiVersion missing");
    for (const k of ["palettes", "styles"]) if (!Array.isArray(x[k])) bad.push(`${k} is not a list`);
    if (!x.config || typeof x.config !== "object" || !x.config.defaults) bad.push("config.defaults missing");
    if (bad.length) return bad;
    const seen = /* @__PURE__ */ new Set();
    for (const p of x.palettes) {
      if (!p.id || !p.label || p.mode !== "dark" && p.mode !== "light") bad.push(`palette ${p.id ?? "?"} is incomplete`);
      if (seen.has(p.id)) bad.push(`duplicate palette ${p.id}`);
      seen.add(p.id);
    }
    for (const s of x.styles) if (!s.id || !s.label) bad.push(`style ${s.id ?? "?"} is incomplete`);
    const badRegex = (c2) => {
      if (!c2 || typeof c2 !== "object") return false;
      const d = c2;
      for (const k of ["ua", "platform", "env"]) if (d[k] !== void 0) {
        try {
          new RegExp(d[k], "i");
        } catch {
          return true;
        }
      }
      return [...d.all ?? [], ...d.any ?? []].some(badRegex);
    };
    if (!Array.isArray(x.config.devices) || x.config.devices.some((r) => !r || badRegex(r.when))) bad.push("a device rule is broken");
    if (!seen.has(x.config.defaults.theme)) bad.push("the default palette does not exist");
    if (!x.styles.some((s) => s.id === x.config.defaults.ui)) bad.push("the default style does not exist");
    return bad;
  }
  function buildPairs(palettes, styles) {
    const mode = new Map(palettes.map((p) => [p.id, p.mode]));
    const out2 = /* @__PURE__ */ new Map();
    const join = (a, b) => {
      if (a === b || out2.has(a) || out2.has(b) || !mode.has(a) || !mode.has(b) || mode.get(a) === mode.get(b)) return;
      out2.set(a, b);
      out2.set(b, a);
    };
    for (const p of palettes) if (p.pair) join(p.id, p.pair);
    for (const s of sorted(styles)) if (s.matching?.dark) join(s.matching.light, s.matching.dark);
    return out2;
  }
  function setCatalog(catalog) {
    const palettes = sorted(catalog.palettes).map((p) => buildPalette(p));
    state = { catalog, palettes, byId: new Map(palettes.map((p) => [p.id, p])), styles: new Map(catalog.styles.map((s) => [s.id, s])), pairs: buildPairs(catalog.palettes, catalog.styles) };
    revision++;
    listeners.forEach((fn) => fn());
  }
  var need = () => {
    if (!state) throw new Error("turbothemes: no catalog yet. Call start() first.");
    return state;
  };
  var getCatalog = () => need().catalog;
  var config = () => need().catalog.config;
  var getRevision = () => revision;
  function subscribe(fn) {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  }
  var listPalettes = () => need().palettes;
  var getPalette = (id) => need().byId.get(id);
  function listThemes() {
    const s = need();
    return [
      ...s.catalog.config.choices.theme.map((c) => ({ id: c.id, label: c.label, dark: null, note: c.note })),
      ...s.palettes.map((p) => ({ id: p.id, label: p.label, dark: p.dark, note: p.note, pair: s.pairs.get(p.id) }))
    ];
  }
  function listStyles() {
    const s = need();
    return [...s.catalog.config.choices.ui.map((c) => ({ id: c.id, label: c.label, description: c.description ?? "", font: c.font ?? "system-ui" })), ...sorted(s.catalog.styles)];
  }
  var counterpartOf = (id) => need().pairs.get(id);
  var getStyle = (id) => need().styles.get(id);
  var isTheme = (id) => typeof id === "string" && (need().catalog.config.choices.theme.some((c) => c.id === id) || need().byId.has(id));
  var isUiStyle = (id) => typeof id === "string" && (need().catalog.config.choices.ui.some((c) => c.id === id) || need().styles.has(id));

  // engine/src/device.ts
  var re = (pattern, value) => new RegExp(pattern, "i").test(value);
  function matches(c, d) {
    if (c.ua !== void 0 && !re(c.ua, d.ua ?? "")) return false;
    if (c.platform !== void 0 && !re(c.platform, d.platform ?? "")) return false;
    if (c.env !== void 0 && !re(c.env, d.desktopEnv ?? "")) return false;
    if (c.minTouchPoints !== void 0 && (d.touchPoints ?? 0) < c.minTouchPoints) return false;
    if (c.all && !c.all.every((x) => matches(x, d))) return false;
    if (c.any && !c.any.some((x) => matches(x, d))) return false;
    return true;
  }
  function detectLook(d, rules = config().devices) {
    for (const r of rules) if (matches(r.when, d)) return { ui: r.ui, light: r.light, dark: r.dark, name: r.name };
    return { ...config().fallbackDevice };
  }
  var cached = null;
  var hostInfo = {};
  function setHostInfo(info) {
    hostInfo = info;
    cached = null;
  }
  function deviceLook() {
    if (cached) return cached;
    if (typeof navigator === "undefined") return detectLook({ ua: "" });
    cached = detectLook({ ua: navigator.userAgent, platform: navigator.platform, touchPoints: navigator.maxTouchPoints, ...hostInfo });
    return cached;
  }
  var prefersDark = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  var LEGACY_UI = { ytmusic: "play", spotify: "jam", zune: "groove", holo: "wired" };
  var legacyUi = (ui) => LEGACY_UI[ui] ?? ui;
  var effectiveUi = (ui) => ui === "auto" ? config().defaults.ui : legacyUi(ui);
  var effectiveTheme = (theme) => theme === "auto" ? config().defaults.theme : theme;
  var defaultLook = () => {
    try {
      const d = config().defaults;
      return { theme: d.theme, ui: d.ui };
    } catch {
      return { theme: "purple", ui: "liquid" };
    }
  };

  // builtin:builtin
  var builtin_default = { "manifest": { "apiVersion": 2, "hash": "g4z8ex6cxv", "built": "2027-01-01T01:35:53.995Z", "files": { "catalog": "themes.json", "css": "themes.css" }, "effects": { "file": "effects.js", "hash": "2cbghf77q8v", "api": 1 } }, "catalog": { "apiVersion": 2, "palettes": [{ "id": "purple", "label": "Purple", "mode": "dark", "bg": [270, 20, 7], "primary": [271, 91, 65], "motif": "waves", "pair": "purple-light", "note": "Purple on near-black", "order": 2 }, { "id": "coral", "label": "Coral", "mode": "dark", "bg": [200, 22, 9], "primary": [11, 84, 64], "motif": "dots", "pair": "coral-light", "note": "A tomato-coral accent on deep blue-slate, easy on the eyes at night", "order": 4 }, { "id": "blue", "label": "Blue", "mode": "dark", "bg": [232, 16, 8], "primary": [221, 83, 62], "motif": "dots", "pair": "blue-light", "note": "A calm studio blue on graphite", "order": 5 }, { "id": "purple-light", "label": "Purple light", "mode": "light", "bg": [270, 30, 97], "primary": [271, 81, 53], "motif": "waves", "pair": "purple", "note": "Purple on soft lavender paper", "order": 22 }, { "id": "blue-light", "label": "Blue light", "mode": "light", "bg": [220, 25, 97], "primary": [222, 75, 42], "motif": "dots", "pair": "blue", "note": "A deeper studio blue on cool paper", "order": 23 }, { "id": "coral-light", "label": "Coral light", "mode": "light", "bg": [38, 42, 96], "primary": [9, 72, 44], "motif": "dots", "pair": "coral", "note": "A deep tomato accent on warm linen paper", "order": 24 }, { "id": "cyan", "label": "Cyan", "mode": "dark", "bg": [0, 0, 0], "primary": [190, 90, 50], "motif": "stars", "step": 1.4, "order": 130, "pair": "cyan-light" }, { "id": "violet", "label": "Violet", "mode": "dark", "bg": [240, 21, 11], "primary": [267, 84, 78], "fg": "226 64% 88%", "mutedFg": "228 24% 72%", "motif": "hills", "step": 1.1, "order": 160, "pair": "violet-light" }, { "id": "neon-green", "label": "Neon green", "mode": "dark", "bg": "#04150a", "primary": "#35ff74", "onPrimary": "141 68% 5%", "fg": "#35ff74", "mutedFg": "#1fb350", "motif": "grid", "overrides": { "card": "#072214", "secondary": "#0a2e1a", "muted": "#0a2e1a", "accent": "#0f3d22", "border": "#12652f", "input": "#0a2e1a" }, "order": 380, "pair": "neon-green-light" }, { "id": "orange", "label": "Orange", "mode": "dark", "bg": "#000000", "primary": "#ee4d22", "onPrimary": "0 0% 100%", "fg": "#ffffff", "mutedFg": "#9a9a9a", "motif": "waves", "overrides": { "card": "#0f0f0f", "secondary": "#1a1a1a", "muted": "#1a1a1a", "accent": "#2a2a2a", "border": "#262626", "input": "#1d1d1d" }, "order": 410, "pair": "orange-light" }, { "id": "lavender-light", "label": "Lavender light", "mode": "light", "bg": "#fef7ff", "primary": "#6750a4", "fg": "#1d1b20", "mutedFg": "#49454f", "motif": "dots", "overrides": { "card": "#f7f2fa", "secondary": "#e8def8", "muted": "#ece6f0", "accent": "#e8def8", "border": "#cac4d0", "input": "#79747e" }, "order": 510, "pair": "lavender" }, { "id": "lavender", "label": "Lavender", "mode": "dark", "bg": "#141218", "primary": "#d0bcff", "onPrimary": "#381e72", "fg": "#e6e0e9", "mutedFg": "#cac4d0", "motif": "dots", "overrides": { "card": "#211f26", "secondary": "#4a4458", "muted": "#2b2930", "accent": "#4a4458", "border": "#49454f", "input": "#938f99" }, "order": 520, "pair": "lavender-light" }, { "id": "yellow", "label": "Yellow", "mode": "dark", "bg": "#0a0a0a", "primary": "#ffff64", "onPrimary": "0 0% 0%", "fg": "#ffffff", "mutedFg": "#a0a0a0", "motif": "dots", "overrides": { "card": "#141414", "secondary": "#1e1e1e", "muted": "#1e1e1e", "accent": "#2a2a2a", "border": "#2c2c2c", "input": "#ffffff" }, "order": 540, "pair": "yellow-light" }, { "id": "green", "label": "Green", "mode": "dark", "bg": "#000000", "primary": "#1ed760", "onPrimary": "0 0% 0%", "fg": "#ffffff", "mutedFg": "#b3b3b3", "motif": "waves", "overrides": { "card": "#121212", "secondary": "#1f1f1f", "muted": "#1f1f1f", "accent": "#2a2a2a", "border": "#2a2a2a", "input": "#242424" }, "order": 550, "pair": "green-light" }, { "id": "red", "label": "Red", "mode": "dark", "bg": "#0f0f0f", "primary": "#ff0033", "onPrimary": "0 0% 100%", "fg": "#f1f1f1", "mutedFg": "#aaaaaa", "motif": "rays", "overrides": { "card": "#0f0f0f", "secondary": "#272727", "muted": "#272727", "accent": "#3f3f3f", "border": "#303030", "input": "#121212" }, "order": 560, "pair": "red-light" }, { "id": "cyan-light", "label": "Cyan light", "bg": [190, 30, 97], "primary": [190, 90, 34], "motif": "stars", "mode": "light", "pair": "cyan", "order": 1130 }, { "id": "violet-light", "label": "Violet light", "bg": [267, 40, 97], "primary": [267, 60, 48], "motif": "hills", "mode": "light", "pair": "violet", "order": 1160 }, { "id": "neon-green-light", "label": "Neon green light", "bg": "#f1fff5", "primary": "#0c8a36", "fg": "#04150a", "onPrimary": "0 0% 100%", "motif": "grid", "mode": "light", "pair": "neon-green", "order": 1380 }, { "id": "orange-light", "label": "Orange light", "bg": "#f5f5f5", "primary": "#d63e14", "fg": "#111111", "onPrimary": "0 0% 100%", "motif": "waves", "mode": "light", "pair": "orange", "order": 1410 }, { "id": "yellow-light", "label": "Yellow light", "bg": "#ffffff", "primary": "#ffee3a", "fg": "#0a0a0a", "onPrimary": "0 0% 0%", "motif": "dots", "mode": "light", "pair": "yellow", "order": 1540 }, { "id": "green-light", "label": "Green light", "bg": "#ffffff", "primary": "#169c46", "fg": "#121212", "onPrimary": "0 0% 100%", "motif": "waves", "mode": "light", "pair": "green", "order": 1550 }, { "id": "red-light", "label": "Red light", "bg": "#ffffff", "primary": "#e6002e", "fg": "#0f0f0f", "onPrimary": "0 0% 100%", "motif": "rays", "mode": "light", "pair": "red", "order": 1560 }], "styles": [{ "id": "liquid", "label": "Liquid Glass", "description": "Apple's Liquid Glass: translucent floating bars that bend the light behind them, rim highlights, springy press and morphing menus.", "font": "Geist", "effects": ["liquid-glass"], "order": 120, "fonts": [{ "package": "geist", "weights": [400, 500, 600, 700, 800] }] }, { "id": "wired", "label": "Wired", "description": "Ice Cream Sandwich to KitKat: black and cyan, square flat controls, an action bar with a blue rule, underlined tabs and fields, blue-titled dialogs in Roboto.", "font": "Roboto", "fonts": [{ "package": "roboto", "weights": [400, 500, 700] }], "order": 130 }, { "id": "groove", "label": "Groove", "description": "Black with huge light lowercase titles, boxless content, white outlined controls and one orange accent that marks where you are.", "font": "Segoe UI Light", "fonts": [{ "package": "open-sans", "weights": [300] }], "order": 230 }, { "id": "jam", "label": "Jam", "description": "Black canvas with floating rounded dark panels, bold muted navigation, green pill buttons, tiles that lighten on hover and a white round play button.", "font": "Figtree", "fonts": [{ "package": "albert-sans", "weights": [400, 500, 600, 700, 800] }], "order": 280 }, { "id": "play", "label": "Play", "description": "Flat near-black pages, pill chips and search, rounded thumbnails, a rounded grey highlight on the current page and a red progress bar.", "font": "Roboto", "fonts": [{ "package": "roboto", "weights": [400, 500, 700] }], "order": 290 }, { "id": "expressive", "label": "Expressive", "effects": ["m3e-slider"], "description": "Material 3 Expressive: oversized rounded shapes that squash to a square on press, springy motion, chunky controls, bold type and strong tonal colour in Roboto Flex-style weights.", "font": "Roboto", "fonts": [{ "package": "roboto", "weights": [400, 500, 700] }], "order": 330 }], "config": { "defaults": { "theme": "purple", "ui": "liquid" }, "system": { "dark": "purple", "light": "purple-light" }, "choices": { "theme": [{ "id": "system", "label": "System", "note": "Follows your device" }], "ui": [] }, "fallbackDevice": { "name": "Liquid Glass", "ui": "liquid", "light": "purple-light", "dark": "purple" }, "devices": [] } }, "css": `[data-ui=liquid]{--wf-order: -1}[data-ui=liquid] .bt-wf{padding-left:.75rem}[data-ui=liquid] .bt-wf-title{text-align:center;margin-right:3.6rem}[data-ui=liquid] .bt-wf-btns{gap:8px}[data-ui=liquid] .bt-wf-close{order:-1}[data-ui=liquid] .bt-wf-btn{--wf-r: 9999px;position:relative;width:12px;height:12px;padding:0;color:transparent;--wf-glyph: #995700;--wf-border: .5px solid #e1a73e;--wf-bg: #febc2e;--wf-hover: #febc2e;--wf-active: #c49a22}[data-ui=liquid] .bt-wf-btn[aria-label=Maximise],[data-ui=liquid] .bt-wf-btn[aria-label=Restore]{--wf-glyph: #006500;--wf-border: .5px solid #2dac2f;--wf-bg: #28c840;--wf-hover: #28c840;--wf-active: #1f9a30}[data-ui=liquid] .bt-wf-close{--wf-glyph: #4d0000;--wf-border: .5px solid #e2463f;--wf-bg: #ff5f57;--wf-close-hover: #ff5f57;--wf-close-active: #bf4943}[data-ui=liquid] .bt-wf-btn svg{display:none}[data-ui=liquid] .bt-wf-btn:after{content:"";position:absolute;inset:0;margin:auto;width:8px;height:8px;background:var(--wf-glyph);opacity:0;transition:opacity .08s;-webkit-mask:var(--glyph) center / contain no-repeat;mask:var(--glyph) center / contain no-repeat}[data-ui=liquid] .bt-wf-btns:hover .bt-wf-btn:after,[data-ui=liquid] .bt-wf-btns:focus-within .bt-wf-btn:after{opacity:.85}[data-ui=liquid] .bt-wf-btn{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M1 4h6' stroke='%23000' stroke-width='1.2' stroke-linecap='round'/%3E%3C/svg%3E")}[data-ui=liquid] .bt-wf-close{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M1.3 1.3l5.4 5.4M6.7 1.3L1.3 6.7' stroke='%23000' stroke-width='1.2' stroke-linecap='round'/%3E%3C/svg%3E")}[data-ui=liquid] .bt-wf-btn[aria-label=Maximise]{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M.8 .8h3.6L.8 4.4zM7.2 7.2H3.6l3.6-3.6z'/%3E%3C/svg%3E")}[data-ui=liquid] .bt-wf-btn[aria-label=Restore]{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M1 4.2h2.8V1.4zM7 3.8H4.2v2.8z'/%3E%3C/svg%3E")}[data-ui=liquid]{--radius: 22px;--ctl-r: 9999px;--card-r: 24px;--win-r: 34px;--menu-r: 24px;--nav-r: 18px;--in-r: 14px;--in-px: .9rem;--font: "Geist", -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif;--dur: .18s;--ease: cubic-bezier(.32, .72, 0, 1);--spring: cubic-bezier(.34, 1.56, .64, 1);--lg-fill: hsl(var(--surface) / .34);--lg-fill-strong: hsl(var(--surface) / .6);--lg-window-fill: hsl(var(--surface) / .95);--lg-sheen: linear-gradient(140deg, rgb(255 255 255 / .14), rgb(255 255 255 / .015) 44%, rgb(255 255 255 / .06));--lg-shadow: 0 12px 38px rgb(0 0 0 / .36), 0 2px 8px rgb(0 0 0 / .24);--lg-rim: inset 0 0 0 .5px rgb(255 255 255 / .14);--lg-blur: 14px;--lg-blur-sm: 8px;--lg-sat: 1.7;--lg-bright: 1.05;--lg-dim: transparent;--lg-hover: rgb(255 255 255 / .12);--lg-press: rgb(255 255 255 / .2);--btn-fg: inherit;--btn-weight: 600;--in-bg: hsl(var(--raised) / .5);--in-border: .5px solid rgb(255 255 255 / .14);--in-shadow: inset 0 1px 2px rgb(0 0 0 / .18);--in-hover-border: rgb(255 255 255 / .28);--in-focus-border: hsl(var(--accent));--in-focus-shadow: 0 0 0 4px hsl(var(--accent) / .32);--card-bg: hsl(var(--surface) / .46);--card-border: .5px solid rgb(255 255 255 / .1);--card-shadow: 0 6px 24px rgb(0 0 0 / .16);--backdrop: rgb(0 0 0 / .34);--dialog-anim: lg-open .38s cubic-bezier(.22, 1, .36, 1) both;--menu-anim: lg-menu .3s cubic-bezier(.22, 1, .36, 1) both;--tb-bg: transparent;--tb-border: 0 solid transparent;--tb-pad: 1.2rem 1.5rem .4rem;--tb-size: 1.2rem;--tb-weight: 700;--close-size: 2rem;--close-pad: 0;--close-bg: rgb(255 255 255 / .13);--close-r: 9999px;--close-hover-bg: rgb(255 255 255 / .24);--bar-border: .5px solid rgb(255 255 255 / .1);--row-hover: rgb(255 255 255 / .07);--row-current: hsl(var(--accent) / .16);--nav-hover-bg: rgb(255 255 255 / .08);--nav-active-fg: hsl(var(--fg));--rng-appearance: none;--rng-h: 6px;--rng-track: rgb(255 255 255 / .2);--rng-fill: hsl(var(--accent));--rng-tw: 1.75rem;--rng-th: 1.1rem;--rng-tr: 9999px;--rng-thumb: linear-gradient(#fff, #eceef4);--rng-ts: 0 2px 8px rgb(0 0 0 / .4), inset 0 0 0 .5px rgb(0 0 0 / .1);--chk-size: 1.2rem;--chk-r: 7px;--chk-border: .5px solid rgb(255 255 255 / .3);--chk-bg: linear-gradient(140deg, rgb(255 255 255 / .2), rgb(255 255 255 / .06));--chk-shadow: inset 0 .5px 0 rgb(255 255 255 / .4), 0 1px 3px rgb(0 0 0 / .25);--chk-on-bg: linear-gradient(140deg, hsl(var(--accent) / .95), hsl(var(--accent) / .7));--chk-on-border: hsl(var(--accent) / .6);--chk-focus: 0 0 0 4px hsl(var(--accent) / .32)}[data-ui=liquid][data-mode=light]{--lg-fill: hsl(var(--surface) / .46);--lg-fill-strong: hsl(var(--surface) / .74);--lg-window-fill: hsl(var(--surface) / .95);--lg-sheen: linear-gradient(140deg, rgb(255 255 255 / .6), rgb(255 255 255 / .1) 46%, rgb(255 255 255 / .32));--lg-shadow: 0 12px 34px rgb(40 52 90 / .2), 0 1px 5px rgb(40 52 90 / .14);--lg-rim: inset 0 0 0 .5px rgb(255 255 255 / .75), inset 0 0 0 1px rgb(40 52 90 / .07);--lg-sat: 1.9;--lg-bright: 1.04;--lg-hover: rgb(255 255 255 / .5);--lg-press: rgb(255 255 255 / .75);--in-bg: hsl(var(--surface) / .55);--in-border: .5px solid rgb(0 0 0 / .1);--in-shadow: inset 0 1px 2px rgb(40 52 90 / .1);--in-hover-border: rgb(0 0 0 / .22);--card-bg: hsl(var(--surface) / .62);--card-border: .5px solid rgb(255 255 255 / .7);--card-shadow: 0 6px 22px rgb(40 52 90 / .12);--backdrop: rgb(20 28 50 / .28);--close-bg: rgb(0 0 0 / .07);--close-hover-bg: rgb(0 0 0 / .14);--bar-border: .5px solid rgb(0 0 0 / .08);--row-hover: rgb(0 0 0 / .05);--nav-hover-bg: rgb(0 0 0 / .05);--rng-track: rgb(0 0 0 / .14);--rng-thumb: linear-gradient(#fff, #f4f5f9);--chk-border: .5px solid rgb(0 0 0 / .25);--chk-bg: linear-gradient(140deg, #fff, rgb(255 255 255 / .5))}html[data-glass=clear][data-ui=liquid]{--lg-fill: hsl(var(--surface) / .05);--lg-fill-strong: hsl(var(--surface) / .2);--lg-window-fill: hsl(var(--surface) / .62);--lg-blur: 2px;--lg-blur-sm: 1px;--lg-sat: 1.25;--lg-bright: 1;--lg-dim: rgb(0 0 0 / .22)}html[data-glass=clear][data-ui=liquid][data-mode=light]{--lg-dim: rgb(0 0 0 / .12)}html.lg-inactive[data-ui=liquid]{--lg-sat: 1.05;--lg-blur: 12px;--lg-shadow: 0 6px 18px rgb(0 0 0 / .18)}html.lg-inactive[data-ui=liquid] .bt-shell{opacity:.86}html[data-ui=liquid]:not([data-wallpaper=on]) body{background-color:hsl(var(--bg));background-attachment:fixed;background-image:radial-gradient(60rem 40rem at 6% -8%,hsl(var(--accent) / .4),transparent 62%),radial-gradient(52rem 38rem at 98% 6%,hsl(var(--top) / .3),transparent 60%),radial-gradient(56rem 40rem at 62% 112%,hsl(var(--bad) / .18),transparent 62%),radial-gradient(40rem 30rem at 30% 60%,hsl(var(--good) / .1),transparent 60%)}html[data-ui=liquid][data-mode=light]:not([data-wallpaper=on]) body{background-image:radial-gradient(60rem 40rem at 6% -8%,hsl(var(--accent) / .46),transparent 62%),radial-gradient(52rem 38rem at 98% 6%,hsl(var(--top) / .38),transparent 60%),radial-gradient(56rem 40rem at 62% 112%,hsl(var(--bad) / .22),transparent 62%),radial-gradient(40rem 30rem at 30% 60%,hsl(var(--good) / .16),transparent 60%)}:is(html,div)[data-ui=liquid] .bt-side,:is(html,div)[data-ui=liquid] .bt-player,:is(html,div)[data-ui=liquid] .bt-tabbar,:is(html,div)[data-ui=liquid] .bt-menu,:is(html,div)[data-ui=liquid] .bt-window,:is(html,div)[data-ui=liquid] .bt-glasspanel{background:var(--lg-spec, none) center / 100% 100% no-repeat,var(--lg-sheen),var(--lg-fill);-webkit-backdrop-filter:blur(var(--lg-blur)) saturate(var(--lg-sat));backdrop-filter:blur(var(--lg-blur)) var(--lg-filter, saturate(1)) saturate(var(--lg-sat)) brightness(calc(var(--lg-bright) * var(--bt-undim, 1)));border:0;box-shadow:var(--lg-shadow),var(--lg-rim),inset 0 0 0 999px var(--lg-dim)}:is(html,div)[data-ui=liquid] .bt-window{background:var(--lg-spec, none) center / 100% 100% no-repeat,var(--lg-sheen),var(--lg-window-fill, var(--lg-fill-strong));box-shadow:0 30px 80px #00000073,0 4px 14px #00000040,var(--lg-rim),inset 0 0 0 999px var(--lg-dim)}:is(html,div)[data-ui=liquid] .bt-backdrop{animation:bt-fade .3s ease-out both}:is(html,div)[data-ui=liquid] .bt-menu{padding:6px;background:var(--lg-spec, none) center / 100% 100% no-repeat,var(--lg-sheen),var(--lg-fill)}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]){width:100%;border-radius:calc(var(--menu-r) - 8px);padding-inline:.8rem}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem]:hover:not(:disabled),[role=menuitem]:focus-visible,[role=option]:hover:not(:disabled),[role=option].bt-select-hi){background:radial-gradient(circle at var(--mx, 50%) var(--my, 50%),var(--lg-press),var(--lg-hover) 70%);color:inherit;box-shadow:inset 0 0 0 .5px #ffffff2e}:is(html,div)[data-ui=liquid] .bt-window .bt-body{background:none}:is(html,div)[data-ui=liquid] .bt-footer{border-top:var(--bar-border)}:is(html,div)[data-ui=liquid] .bt-side.bt-shell{margin:12px 0 12px 12px;border-radius:30px;padding:12px;animation:lg-bar-in .42s var(--ease) both}:is(html,div)[data-ui=liquid] .bt-player.bt-shell{position:fixed;z-index:30;left:12px;right:12px;bottom:12px;border-radius:30px;overflow:hidden}:is(html,div)[data-ui=liquid] .bt-player.bt-shell>div:last-child{padding-block:.4rem}:is(html,div)[data-ui=liquid] .bt-tabbar.bt-shell{position:fixed;z-index:31;left:12px;right:12px;bottom:12px;border-radius:9999px;padding:4px 6px}:is(html,div)[data-ui=liquid] .bt-tab{position:relative;z-index:1;border-radius:9999px;transition:color var(--dur) var(--ease)}:is(html,div)[data-ui=liquid] .bt-tab[aria-current=page]{background:none}:is(html,div)[data-ui=liquid] .bt-ind{display:block;position:absolute;left:0;top:0;z-index:0;pointer-events:none;width:var(--ind-w, 0);height:var(--ind-h, 0);opacity:var(--ind-o, 0);transform:translate3d(var(--ind-x, 0),var(--ind-y, 0),0);border-radius:var(--nav-r);background:var(--lg-sheen),#ffffff21;box-shadow:inset 0 0 0 .5px #ffffff3d,0 2px 10px #00000024;will-change:transform}:is(html,div)[data-ui=liquid] [data-ind-ready]>.bt-ind{transition:transform .42s cubic-bezier(.22,1,.36,1),width .46s var(--spring),height .46s var(--spring),opacity .16s ease}:is(html,div)[data-ui=liquid] .bt-tabbar .bt-ind{border-radius:9999px}[data-ui=liquid][data-mode=light] .bt-ind{background:var(--lg-sheen),#ffffffbf;box-shadow:inset 0 0 0 .5px #0000000f,0 2px 10px #28345a24}@media(min-width:768px){:is(html,div)[data-ui=liquid] .bt-player.bt-shell{left:calc(14rem + 24px)}}@media(max-width:767.98px){:is(html,div)[data-ui=liquid] .bt-player.bt-shell{bottom:calc(12px + 3.9rem)}}:is(html,div)[data-ui=liquid] main{padding-bottom:1.5rem}:is(html,div)[data-ui=liquid] main.has-player{padding-bottom:7.25rem}@media(max-width:767.98px){:is(html,div)[data-ui=liquid] main{padding-bottom:6rem}:is(html,div)[data-ui=liquid] main.has-player{padding-bottom:11.75rem}}:is(html,div)[data-ui=liquid] .bt-top.bt-shell{background:none;border:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;isolation:isolate}:is(html,div)[data-ui=liquid] .bt-scrim{display:block;position:fixed;z-index:5;left:0;right:0;top:0;height:5.25rem;pointer-events:none;background:linear-gradient(hsl(var(--bg) / .7),hsl(var(--bg) / 0));-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);-webkit-mask-image:linear-gradient(#000 55%,transparent);mask-image:linear-gradient(#000 55%,transparent)}:is(html,div)[data-ui=liquid][data-mode=light] .bt-scrim,[data-mode=light] [data-ui=liquid] .bt-scrim{background:linear-gradient(#ffffff80,#fff0)}:is(html,div)[data-ui=liquid] .bt-side.bt-shell{position:relative;z-index:6}:is(html,div)[data-ui=liquid] .bt-top .input{border-radius:9999px;border:0;padding-block:.55rem;background:var(--lg-sheen),var(--lg-fill);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:var(--lg-shadow),var(--lg-rim)}:is(html,div)[data-ui=liquid] .bt-top .input:focus{box-shadow:var(--lg-shadow),0 0 0 1.5px #fff6;border-color:#fff6}:is(html,div)[data-ui=liquid] .btn,:is(html,div)[data-ui=liquid] .btn:hover,:is(html,div)[data-ui=liquid] .btn:active{--lg-btn-fill: var(--lg-fill);background:var(--lg-sheen),var(--lg-btn-fill);border:0;color:inherit;text-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:0 3px 12px #00000029,var(--lg-rim);transition:transform .36s var(--spring),box-shadow .24s var(--ease)}:is(html,div)[data-ui=liquid] .btn:not(.absolute):not(.fixed){position:relative;isolation:isolate}:is(html,div)[data-ui=liquid] .btn:before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;opacity:0;background:radial-gradient(circle at var(--mx, 50%) var(--my, 50%),rgb(255 255 255 / .5),rgb(255 255 255 / .12) 55%,transparent 80%);transition:opacity .26s var(--ease)}:is(html,div)[data-ui=liquid] .btn:hover:before{opacity:.55}:is(html,div)[data-ui=liquid] .btn:active:before{opacity:1;transition-duration:90ms}:is(html,div)[data-ui=liquid] .btn:active{transform:scale(.93);transition:transform .1s ease-out,box-shadow .14s;box-shadow:0 1px 4px #0003,var(--lg-rim)}:is(html,div)[data-ui=liquid] .btn:focus-visible{outline:none;box-shadow:0 0 0 4px hsl(var(--accent) / .4),var(--lg-rim)}:is(html,div)[data-ui=liquid] .btn.btn-accent,:is(html,div)[data-ui=liquid] .btn.btn-accent:hover,:is(html,div)[data-ui=liquid] .btn.btn-accent:active{--lg-btn-fill: linear-gradient(160deg, hsl(var(--accent) / .92), hsl(var(--accent) / .66));color:hsl(var(--accent-fg));box-shadow:0 4px 16px hsl(var(--accent) / .35),0 1px 3px #0003,var(--lg-rim)}:is(html,div)[data-ui=liquid] .btn.btn-ghost:not(:hover):not(:focus-visible):not(:active){background:none;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}:is(html,div)[data-ui=liquid] .btn:disabled{opacity:.4}:is(html,div)[data-ui=liquid] .bt-nav,:is(html,div)[data-ui=liquid] .bt-nav:hover{transition:background-color var(--dur) var(--ease),transform .42s var(--spring)}:is(html,div)[data-ui=liquid] .bt-nav:active{transform:scale(.96)}:is(html,div)[data-ui=liquid] .bt-nav{position:relative;z-index:1}:is(html,div)[data-ui=liquid] .bt-nav[aria-current=page]{background:none;box-shadow:none}:is(html,div)[data-ui=liquid] :is(html,div)[data-ui=liquid] .card{background:var(--lg-sheen),var(--card-bg);border:0;box-shadow:var(--card-shadow),var(--lg-rim),inset 0 .5px #ffffff4d;-webkit-backdrop-filter:none;backdrop-filter:none}:is(html,div)[data-ui=liquid] .card .card{background:var(--lg-sheen),hsl(var(--surface) / .3);-webkit-backdrop-filter:none;backdrop-filter:none}:is(html,div)[data-ui=liquid] textarea.input{border-radius:18px}:is(html,div)[data-ui=liquid] .chip{background:#ffffff1a;box-shadow:inset 0 0 0 .5px #ffffff1f}[data-ui=liquid][data-mode=light] .chip{background:#0000000d;box-shadow:inset 0 0 0 .5px #0000000f}html[data-ui=liquid] ::selection{background:hsl(var(--accent) / .4)}@media(prefers-reduced-transparency:reduce){[data-ui=liquid]{--lg-fill: hsl(var(--surface) / .96);--lg-fill-strong: hsl(var(--surface));--lg-sheen: none;--card-bg: hsl(var(--surface))}:is(html,div)[data-ui=liquid] .bt-side,:is(html,div)[data-ui=liquid] .bt-player,:is(html,div)[data-ui=liquid] .bt-tabbar,:is(html,div)[data-ui=liquid] .bt-menu,:is(html,div)[data-ui=liquid] .bt-window,:is(html,div)[data-ui=liquid] .bt-glasspanel,:is(html,div)[data-ui=liquid] .btn,:is(html,div)[data-ui=liquid] .card,:is(html,div)[data-ui=liquid] .bt-top .input,:is(html,div)[data-ui=liquid] .bt-backdrop{-webkit-backdrop-filter:none;backdrop-filter:none}}[data-ui=liquid]{--player-in: lg-bar-in .42s var(--ease) both;--player-out: lg-bar-out .26s cubic-bezier(.5, 0, .75, 0) both;--player-ms: .26s;--pop-out: lg-menu-out .2s cubic-bezier(.5, 0, .75, 0) both;--pop-ms: .2s}[data-ui=liquid]{--page-in: bt-page-glass .34s cubic-bezier(.22, 1, .36, 1) backwards}:is(html,div)[data-ui=liquid] .bt-cover[data-kind=artist]{border-radius:9999px!important}@keyframes lg-open{0%{opacity:0;transform:scale(.72);-webkit-backdrop-filter:none;backdrop-filter:none}38%{opacity:1}68%{transform:scale(1.018)}99%{-webkit-backdrop-filter:none;backdrop-filter:none}to{opacity:1;transform:none;-webkit-backdrop-filter:blur(var(--lg-blur)) saturate(var(--lg-sat));backdrop-filter:blur(var(--lg-blur)) var(--lg-filter, saturate(1)) saturate(var(--lg-sat)) brightness(calc(var(--lg-bright) * var(--bt-undim, 1)))}}@keyframes lg-menu{0%{opacity:0;transform:scale(.6)}30%{opacity:1}70%{transform:scale(1.012)}to{opacity:1;transform:none}}@keyframes lg-pill{0%{transform:scale(.82);opacity:.2}60%{transform:scale(1.04);opacity:1}to{transform:none}}@keyframes lg-bar-out{0%{opacity:1;transform:none}to{opacity:0;transform:translateY(18px) scale(.97)}}@keyframes lg-bar-in{0%{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}@keyframes lg-menu-out{0%{opacity:1;transform:none}to{opacity:0;transform:scale(.7)}}@keyframes bt-page-glass{0%{opacity:0}to{opacity:1}}:is(html,div)[data-ui=liquid] .bt-menu[data-lens-pending]{visibility:hidden!important;animation-play-state:paused!important}:is(html,div)[data-ui=liquid] .bt-range{--rng-h: 8px;--rng-track: rgb(255 255 255 / .15)}:is(html,div)[data-ui=liquid] .bt-range::-webkit-slider-runnable-track{box-shadow:inset 0 1px 2.5px #00000061,inset 0 -1px #fff3}:is(html,div)[data-ui=liquid] .bt-range::-webkit-slider-thumb{background:linear-gradient(180deg,#fff,#e9ecf4);border:1px solid rgb(255 255 255 / .7);box-shadow:0 4px 12px #00000057,inset 0 1.5px #fffffff2,inset 0 -2px 5px #ffffff47,inset 1.5px 0 2px #fff6,inset -1.5px 0 2px #fff6;transition:transform .38s var(--spring),background .22s var(--ease),box-shadow .22s var(--ease)}:is(html,div)[data-ui=liquid] .bt-range:active::-webkit-slider-thumb{transform:scale(1.2);background:linear-gradient(180deg,#ffffff57,#ffffff1a);-webkit-backdrop-filter:blur(.5px) saturate(2.2) brightness(1.25);backdrop-filter:blur(.5px) saturate(2.2) brightness(1.25);border-color:#ffffff8c;box-shadow:0 6px 16px #00000047,inset 0 1.5px #ffffffe6,inset 0 -2px 6px #ffffff4d,inset 0 0 0 1px #fff6}:is(html,div)[data-ui=liquid] .bt-range::-moz-range-thumb{background:linear-gradient(180deg,#fff,#e9ecf4);border:1px solid rgb(255 255 255 / .7)}:is(html,div)[data-ui=liquid] :is([tabindex="-1"],.bt-popover,.bt-menu,.bt-window,.bt-shell):focus{outline:none}:is(html,div)[data-ui=liquid] :focus-visible{outline:2px solid hsl(var(--accent) / .75);outline-offset:2px}html[data-glass=real][data-ui=liquid]{--lg-bright: 1;--lg-fill: hsl(var(--surface) / .05);--lg-fill-strong: hsl(var(--surface) / .2);--lg-window-fill: hsl(var(--surface) / .62);--lg-blur: 2px;--lg-blur-sm: 1px;--lg-sat: 1.25;--lg-dim: rgb(0 0 0 / .22);--menu-r: 28px;--win-r: 28px;--card-r: 24px;--font: "Geist", -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif}html[data-glass=real][data-ui=liquid][data-mode=light]{--lg-dim: rgb(0 0 0 / .12)}html[data-glass=real][data-ui=liquid] .bt-menu{padding:10px 12px}html[data-glass=real][data-ui=liquid] .bt-menu .bt-menu-counter{padding-inline:10px;font-size:13.5px;font-weight:450}html[data-glass=real][data-ui=liquid] .bt-menu .bt-menu-counter>:first-child{gap:12px}html[data-glass=real][data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]){min-height:36px;padding-inline:10px;gap:12px;font-size:13.5px;font-weight:450;border-radius:12px}html[data-glass=real][data-ui=liquid] .bt-menu :is([role=menuitem]:hover:not(:disabled),[role=menuitem]:focus-visible,[role=option]:hover:not(:disabled),[role=option].bt-select-hi){background:var(--lg-hover);box-shadow:none}html[data-glass=real][data-ui=liquid] .bt-menu hr,html[data-glass=real][data-ui=liquid] .bt-menu [role=separator]{margin:6px 10px;border:0;height:1px;background:#ffffff1f}html[data-glass=real][data-ui=liquid][data-mode=light] .bt-menu hr,html[data-glass=real][data-ui=liquid][data-mode=light] .bt-menu [role=separator]{background:#0000001a}html[data-glass=real][data-ui=liquid] .bt-menu [data-destructive],html[data-glass=real][data-ui=liquid] .bt-menu .text-bad{color:#ff6b6b}html[data-glass=real][data-ui=liquid][data-mode=light] .bt-menu [data-destructive],html[data-glass=real][data-ui=liquid][data-mode=light] .bt-menu .text-bad{color:red}html[data-glass=real][data-ui=liquid] .btn,html[data-glass=real][data-ui=liquid] .btn:hover,html[data-glass=real][data-ui=liquid] .btn:active{--lg-btn-fill: rgb(255 255 255 / .13);box-shadow:inset 0 0 0 .5px #ffffff4d,inset 0 1px #ffffff2e,0 1px 2px #00000040}html[data-glass=real][data-ui=liquid][data-mode=light] .btn,html[data-glass=real][data-ui=liquid][data-mode=light] .btn:hover,html[data-glass=real][data-ui=liquid][data-mode=light] .btn:active{--lg-btn-fill: rgb(255 255 255 / .9);box-shadow:0 1px 2px #0000001a,0 6px 18px #00000014,inset 0 0 0 .5px #0000000f}html[data-glass=real][data-ui=liquid] .btn.btn-ghost:not(:hover):not(:focus-visible):not(:active){--lg-btn-fill: transparent;background:none;box-shadow:none}html[data-ui=liquid] .btn:is([aria-expanded=true],[data-open]){transform:scale(.95)}html[data-glass=real][data-ui=liquid] .bt-range{--rng-h: 12px;--rng-tw: 2.6rem;--rng-th: 1.4rem;--rng-track: rgb(255 255 255 / .2)}html[data-glass=real][data-ui=liquid][data-mode=light] .bt-range{--rng-track: rgb(0 0 0 / .12)}html[data-glass=real][data-ui=liquid] .bt-range:not(.bt-range-v)::-webkit-slider-runnable-track{box-shadow:none;background:radial-gradient(circle calc(var(--rng-h) / 2) at var(--p, 0%) 50%,var(--rng-fill) 98%,transparent 100%) no-repeat,linear-gradient(to right,var(--rng-fill) var(--p, 0%),transparent var(--p, 0%)),var(--rng-track)}html[data-glass=real][data-ui=liquid] .bt-range::-webkit-slider-thumb{background:#fff;border:0;box-shadow:0 2px 8px #0000004d,inset 0 0 0 .5px #0000001a}html[data-glass=real][data-ui=liquid] .bt-range:active::-webkit-slider-thumb{transform:scale(1.3);background:var(--lg-thumb-spec, none) center / 100% 100% no-repeat,linear-gradient(180deg,#ffffff1a,#00000047 50%,#ffffff1a);-webkit-backdrop-filter:blur(.4px) saturate(1.5);backdrop-filter:var(--lg-thumb-filter, none) blur(.4px) saturate(1.5) brightness(1.05);box-shadow:0 14px 28px #0000004d,inset 0 0 0 .5px #ffffff80}html[data-glass=real][data-ui=liquid] .btn.btn-accent,html[data-glass=real][data-ui=liquid] .btn.btn-accent:hover,html[data-glass=real][data-ui=liquid] .btn.btn-accent:active,html[data-glass=real][data-ui=liquid][data-mode=light] .btn.btn-accent,html[data-glass=real][data-ui=liquid][data-mode=light] .btn.btn-accent:hover{--lg-btn-fill: linear-gradient(160deg, hsl(var(--accent) / .95), hsl(var(--accent) / .75));color:hsl(var(--accent-fg));box-shadow:inset 0 0 0 .5px #ffffff4d,0 4px 14px hsl(var(--accent) / .3)}html[data-glass=real][data-ui=liquid] .bt-range[data-gs]{background:none!important;box-shadow:none!important}html[data-glass=real][data-ui=liquid] .bt-range[data-gs]::-webkit-slider-runnable-track{background:none!important;box-shadow:none!important}html[data-glass=real][data-ui=liquid] .bt-range[data-gs]::-webkit-slider-thumb{opacity:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important}html[data-glass=real][data-ui=liquid] .bt-range[data-gs]::-moz-range-thumb,html[data-glass=real][data-ui=liquid] .bt-range[data-gs]::-moz-range-track{opacity:0!important;background:none!important}html[data-glass=real][data-ui=liquid] .bt-range[data-gs]:focus{outline:none!important}[data-ui=liquid] input[type=checkbox][data-gc]{background:none!important;border-color:transparent!important;box-shadow:none!important}[data-ui=liquid] input[type=checkbox][data-gc]:after,[data-ui=liquid] input[type=checkbox][data-gc]:before{display:none!important}[data-ui=liquid] input[type=checkbox][data-gc=switch]{width:2.55rem;height:1.2rem;border-radius:9999px}@property --ut{syntax: "<length>"; inherits: false; initial-value: 0px;}@property --ur{syntax: "<length>"; inherits: false; initial-value: 0px;}@property --ub{syntax: "<length>"; inherits: false; initial-value: 0px;}@property --ul{syntax: "<length>"; inherits: false; initial-value: 0px;}@property --urd{syntax: "<length>"; inherits: false; initial-value: 28px;}@property --uy{syntax: "<length>"; inherits: false; initial-value: 0px;}@property --ua{syntax: "<angle>"; inherits: false; initial-value: 0deg;}@property --uo{syntax: "<number>"; inherits: false; initial-value: 0;}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]:not([data-unfold=melt]){clip-path:inset(var(--ut) var(--ur) var(--ub) var(--ul) round var(--urd));translate:0 var(--uy);animation:lg-u-down-a .6s linear(0,.22 5%,.55 12%,.84 20%,1.03 31%,1.05 39%,1.012 53%,.997 68%,1) both,lg-u-down-b .6s linear(0,.4 6%,.8 13%,1.07 24%,1.06 33%,1.01 48%,1) both,lg-u-fade .16s linear both!important}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold][data-up]:not([data-unfold=melt]){animation-name:lg-u-up-a,lg-u-up-b,lg-u-fade!important}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]:not([data-unfold=melt]):after{content:"";position:absolute;inset:var(--ut) var(--ur) var(--ub) var(--ul);border-radius:var(--urd);padding:1.5px;pointer-events:none;z-index:3;background:conic-gradient(from var(--ua),transparent 0 52%,rgb(255 255 255 / .95) 74%,transparent 94%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);opacity:var(--uo);animation:lg-u-rim .76s cubic-bezier(.3,.6,.3,1) both}@keyframes lg-u-down-a{0%{--ut: var(--ut0);--uy: var(--uy0);--ul: var(--ul0);--ur: var(--ur0);--urd: var(--urd0)}to{--ut: 0px;--uy: 0px;--ul: 0px;--ur: 0px;--urd: 28px}}@keyframes lg-u-down-b{0%{--ub: var(--ub0)}to{--ub: 0px}}@keyframes lg-u-up-a{0%{--ub: var(--ub0);--uy: var(--uy0);--ul: var(--ul0);--ur: var(--ur0);--urd: var(--urd0)}to{--ub: 0px;--uy: 0px;--ul: 0px;--ur: 0px;--urd: 28px}}@keyframes lg-u-up-b{0%{--ut: var(--ut0)}to{--ut: 0px}}@keyframes lg-u-fade{0%{opacity:.55}to{opacity:1}}@keyframes lg-u-rim{0%{--ua: 210deg;--uo: .95}70%{--uo: .8}to{--ua: 560deg;--uo: 0}}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>*{animation:lg-item .3s cubic-bezier(.22,1,.36,1) backwards}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>:nth-child(1){animation-delay:.11s}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>:nth-child(2){animation-delay:.14s}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>:nth-child(3){animation-delay:.17s}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>:nth-child(4){animation-delay:.2s}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>:nth-child(5){animation-delay:.23s}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>:nth-child(n+6){animation-delay:.26s}@keyframes lg-item{0%{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold],html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>*{animation:none!important}}html[data-ui=liquid][data-glass=real] .btn:active,html[data-ui=liquid][data-glass=real] .btn:is([aria-expanded=true],[data-open]){transform:none}html[data-glass=real][data-ui=liquid] .bt-menu[data-leaving]{pointer-events:none}html[data-glass=real][data-ui=liquid] .bt-menu[data-leaving][data-unfold]:not([data-unfold=melt]){animation:lg-f-down-a .25s cubic-bezier(.4,0,.2,1) both,lg-f-down-b .25s cubic-bezier(.3,0,.15,1) both,lg-f-fade .27s linear both!important}html[data-glass=real][data-ui=liquid] .bt-menu[data-leaving][data-unfold][data-up]:not([data-unfold=melt]){animation-name:lg-f-up-a,lg-f-up-b,lg-f-fade!important}html[data-glass=real][data-ui=liquid] .bt-menu[data-leaving][data-unfold]:not([data-unfold=melt]):after{animation:lg-f-rim .25s ease-in both}html[data-glass=real][data-ui=liquid] .bt-menu[data-leaving]:not([data-unfold]){animation:lg-fold .28s cubic-bezier(.5,0,.75,0) both!important}html[data-glass=real][data-ui=liquid] .bt-menu[data-leaving]>*{animation:lg-item-out .14s ease-in both!important}@keyframes lg-f-down-a{0%{--ut: 0px;--uy: 0px;--ul: 0px;--ur: 0px;--urd: 28px}to{--ut: var(--ut0);--uy: var(--uy0);--ul: var(--ul0);--ur: var(--ur0);--urd: var(--urd0)}}@keyframes lg-f-down-b{0%{--ub: 0px}to{--ub: var(--ub0)}}@keyframes lg-f-up-a{0%{--ub: 0px;--uy: 0px;--ul: 0px;--ur: 0px;--urd: 28px}to{--ub: var(--ub0);--uy: var(--uy0);--ul: var(--ul0);--ur: var(--ur0);--urd: var(--urd0)}}@keyframes lg-f-up-b{0%{--ut: 0px}to{--ut: var(--ut0)}}@keyframes lg-f-fade{0%,80%{opacity:1}to{opacity:.3}}@keyframes lg-f-rim{0%{--ua: 560deg;--uo: 0}30%{--uo: .8}to{--ua: 200deg;--uo: .9}}@keyframes lg-fold{0%{clip-path:inset(0 round 28px);opacity:1}70%{opacity:1}to{clip-path:var(--uf, inset(45% 45% 45% 45% round 20px));opacity:0}}@keyframes lg-item-out{to{opacity:0;filter:blur(4px)}}@media(prefers-reduced-motion:reduce){html[data-glass=real][data-ui=liquid] .bt-menu[data-leaving]{display:none}}html[data-glass=real][data-ui=liquid] .bt-range-v{--rng-tw: 1.6rem;--rng-th: .85rem}html[data-glass=real][data-ui=liquid] .bt-range-v::-webkit-slider-thumb{background:#fff;border:0;box-shadow:0 1px 4px #00000059,inset 0 0 0 .5px #00000014}html[data-glass=real][data-ui=liquid] .bt-range-v::-moz-range-thumb{background:#fff;border:0;box-shadow:0 1px 4px #00000059}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]){position:relative;isolation:isolate;transition:none!important}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]):is(:hover,:focus-visible,.bt-select-hi):not(:disabled){background:transparent!important;box-shadow:none!important}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]):before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--lg-hover);box-shadow:inset 0 0 0 .5px #ffffff24;opacity:0;transition:opacity .28s cubic-bezier(.3,.7,.3,1);pointer-events:none}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]):is(:hover,:focus-visible,.bt-select-hi):not(:disabled):before{opacity:1;transition-duration:.12s}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold=melt]{animation:lg-melt .56s linear(0,.32 8%,.78 18%,1.05 32%,1.035 44%,.992 58%,1.004 74%,1) both!important}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold=melt]>*{animation:lg-item .34s cubic-bezier(.22,1,.36,1) backwards;animation-delay:calc(90ms + var(--i, 0) * 22ms)}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold=melt]>:nth-child(n){animation-delay:.11s}@keyframes lg-melt{0%{transform:scale(.16,.1);opacity:.35;filter:blur(7px);border-radius:40px}40%{filter:blur(0);opacity:1}to{transform:none;opacity:1;filter:none}}[data-ui=liquid][data-glass=real] .bt-tile{transition:transform .42s cubic-bezier(.34,1.56,.64,1);will-change:transform}@media(hover:hover){[data-ui=liquid][data-glass=real] .bt-tile:hover{transform:translateY(-3px) scale(1.025)}[data-ui=liquid][data-glass=real] .bt-tile:active{transform:scale(.985)}}@media(prefers-reduced-motion:reduce){[data-ui=liquid][data-glass=real] .bt-tile{transition:none}[data-ui=liquid][data-glass=real] .bt-tile:hover{transform:none}}:is(html,div)[data-ui=liquid] .bt-sortctl>.bt-select{background:var(--btn-bg);border:var(--btn-border);box-shadow:var(--btn-shadow)}html[data-ui=liquid] .bt-select,html[data-ui=liquid] .bt-sortctl>.bt-select{background:#ffffff21;border:0;box-shadow:inset 0 0 0 .5px #ffffff4d,inset 0 1px #ffffff2e,0 1px 2px #00000040}html[data-ui=liquid][data-mode=light] .bt-select,html[data-ui=liquid][data-mode=light] .bt-sortctl>.bt-select{background:#ffffffe6;box-shadow:0 1px 2px #0000001a,0 6px 18px #00000014,inset 0 0 0 .5px #0000000f}html[data-glass=real][data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]){border-radius:calc(var(--menu-r, 28px) - 10px)}html[data-ui=liquid] :is(.bt-side,.bt-player,.bt-tabbar).bt-shell:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;padding:2px;--beltA: linear-gradient(105deg, transparent 0 80px, rgb(255 255 255 / .9) 112px, rgb(255 255 255 / .12) 168px, transparent 236px 520px, rgb(255 255 255 / .5) 566px, transparent 628px 790px, rgb(255 255 255 / .8) 836px, rgb(255 255 255 / .1) 906px, transparent 970px);--beltB: linear-gradient(105deg, transparent 0 140px, rgb(255 255 255 / .55) 176px, rgb(255 255 255 / .08) 224px, transparent 280px 470px, rgb(255 255 255 / .7) 500px, transparent 560px);background:var(--beltA) 0 0 / 1130px 8px repeat-x,var(--beltB) 0 0 / 770px 8px repeat-x,var(--beltA) 0 100% / 1130px 8px repeat-x,var(--beltB) 0 100% / 770px 8px repeat-x;--fade: linear-gradient(90deg, transparent, #000 44px, #000 calc(100% - 44px) , transparent);-webkit-mask:var(--fade),linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:destination-in,xor;mask:var(--fade),linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:intersect,exclude;animation:lg-belt 56s steps(1120) infinite}html[data-ui=liquid] .bt-side.bt-shell:after{--beltA: linear-gradient(15deg, transparent 0 80px, rgb(255 255 255 / .9) 112px, rgb(255 255 255 / .12) 168px, transparent 236px 520px, rgb(255 255 255 / .5) 566px, transparent 628px 790px, rgb(255 255 255 / .8) 836px, rgb(255 255 255 / .1) 906px, transparent 970px);--beltB: linear-gradient(15deg, transparent 0 140px, rgb(255 255 255 / .55) 176px, rgb(255 255 255 / .08) 224px, transparent 280px 470px, rgb(255 255 255 / .7) 500px, transparent 560px);background:var(--beltA) 0 0 / 8px 1130px repeat-y,var(--beltB) 0 0 / 8px 770px repeat-y,var(--beltA) 100% 0 / 8px 1130px repeat-y,var(--beltB) 100% 0 / 8px 770px repeat-y;--fade: linear-gradient(180deg, transparent, #000 44px, #000 calc(100% - 44px) , transparent);animation-name:lg-belt-v}@keyframes lg-belt{to{background-position:1130px 0,770px 0,-1130px 100%,-770px 100%}}@keyframes lg-belt-v{to{background-position:0 1130px,0 770px,100% -1130px,100% -770px}}@media(prefers-reduced-motion:reduce){html[data-ui=liquid] :is(.bt-side,.bt-player,.bt-tabbar).bt-shell:after{animation:none}}:is(html,div)[data-ui=liquid] .bt-glassbar{background:hsl(var(--fg) / .08);height:.625rem}:is(html,div)[data-ui=liquid] .bt-glassbar>.bt-glassfill,:is(html,div)[data-ui=liquid] .bt-glassfill{background:linear-gradient(180deg,color-mix(in srgb,var(--tint, currentColor) 78%,#fff),var(--tint, currentColor) 45%,color-mix(in srgb,var(--tint, currentColor) 82%,#000));opacity:.9;-webkit-backdrop-filter:blur(2px) saturate(1.6);backdrop-filter:blur(2px) saturate(1.6);box-shadow:inset 0 1px #ffffffa6,inset 0 0 0 .5px #fff6,inset 0 -2px 3px #00000038}:is(html,div)[data-ui=liquid] .bt-glasstile{transition:transform .42s cubic-bezier(.34,1.56,.64,1);will-change:transform}@media(hover:hover){:is(html,div)[data-ui=liquid] .bt-glasstile:hover{transform:translateY(-3px) scale(1.04)}:is(html,div)[data-ui=liquid] .bt-glasstile:active{transform:scale(.985)}}@media(prefers-reduced-motion:reduce){:is(html,div)[data-ui=liquid] .bt-glasstile{transition:none}:is(html,div)[data-ui=liquid] .bt-glasstile:hover{transform:none}}:is(html,div)[data-ui=liquid] .bt-menu{scrollbar-width:none}:is(html,div)[data-ui=liquid] .bt-menu::-webkit-scrollbar{display:none}:is(html,div)[data-ui=liquid] .bt-menu[data-glass-popup]{background:transparent!important;box-shadow:none!important;border:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;animation:none!important;transform:none!important}:is(html,div)[data-ui=liquid] .bt-menu[data-glass-popup]:before,:is(html,div)[data-ui=liquid] .bt-menu[data-glass-popup]:after{display:none!important}:is(html,div)[data-ui=liquid] .bt-menu[data-glass-popup]>:not([data-glass-hold]){animation:none!important}[data-ui=liquid] .bt-kit-live{border-radius:inherit;-webkit-backdrop-filter:blur(var(--lg-blur)) saturate(var(--lg-sat));backdrop-filter:blur(var(--lg-blur)) saturate(var(--lg-sat)) brightness(calc(var(--lg-bright) * var(--bt-undim, 1)))}[data-ui=liquid] .bt-kit-live:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;padding:2px;--beltA: linear-gradient(105deg, transparent 0 80px, hsl(var(--kit-rim, 356 100% 74%) / .63) 112px, hsl(var(--kit-rim, 356 100% 74%) / .08) 168px, transparent 236px 520px, hsl(var(--kit-rim, 356 100% 74%) / .35) 566px, transparent 628px 790px, hsl(var(--kit-rim, 356 100% 74%) / .56) 836px, hsl(var(--kit-rim, 356 100% 74%) / .07) 906px, transparent 970px);--beltB: linear-gradient(105deg, transparent 0 140px, hsl(var(--kit-rim, 356 100% 74%) / .39) 176px, hsl(var(--kit-rim, 356 100% 74%) / .06) 224px, transparent 280px 470px, hsl(var(--kit-rim, 356 100% 74%) / .49) 500px, transparent 560px);background:var(--beltA) 0 0 / 1130px 8px repeat-x,var(--beltB) 0 0 / 770px 8px repeat-x,var(--beltA) 0 100% / 1130px 8px repeat-x,var(--beltB) 0 100% / 770px 8px repeat-x;--fade: linear-gradient(90deg, transparent, #000 24px, #000 calc(100% - 24px) , transparent);-webkit-mask:var(--fade),linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:destination-in,xor;mask:var(--fade),linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:intersect,exclude;opacity:var(--live-rim, 0);animation:lg-belt 56s steps(1120) infinite}[data-ui=liquid] [data-glass-popup]:not([data-open]) .bt-kit-live:after{animation:none!important}@media(prefers-reduced-motion:reduce){[data-ui=liquid] .bt-kit-live:after{animation:none!important}}[data-ui=wired] .bt-wf-close:is(:hover,:focus-visible){background:color-mix(in srgb,currentColor 22%,transparent);color:inherit}[data-ui=wired] .bt-wf-btn{--wf-r: 9999px;width:1.7rem;height:1.7rem}[data-ui=wired]{--page-in: bt-fade .12s linear backwards}[data-ui=wired]{--radius: 2px;--ctl-r: 2px;--card-r: 2px;--win-r: 2px;--menu-r: 2px;--nav-r: 0;--chip-r: 2px;--in-r: 0;--font: Roboto, "Noto Sans", "Droid Sans", "Segoe UI", system-ui, sans-serif;--title-font: var(--font);--dur: .15s;--ease: cubic-bezier(.4, 0, .2, 1);--btn-bg: color-mix(in srgb, hsl(var(--fg)) 14%, hsl(var(--surface)));--btn-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--btn-weight: 400;--btn-hover-bg: color-mix(in srgb, hsl(var(--fg)) 20%, hsl(var(--surface)));--btn-hover-border: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--btn-accent-bg: color-mix(in srgb, hsl(var(--fg)) 14%, hsl(var(--surface)));--btn-accent-fg: hsl(var(--fg));--btn-accent-border: 1px solid hsl(var(--accent));--btn-accent-border-color: hsl(var(--accent));--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--accent)) 25%, hsl(var(--surface)));--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--in-bg: transparent;--in-border: 0 solid transparent;--in-shadow: inset 0 -1px 0 color-mix(in srgb, hsl(var(--fg)) 45%, transparent);--in-hover-border: transparent;--in-focus-border: transparent;--in-focus-shadow: inset 0 -2px 0 hsl(var(--accent)), 0 1px 0 hsl(var(--accent) / .5);--in-px: .25rem;--card-bg: hsl(var(--surface));--card-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--backdrop: rgb(0 0 0 / .6);--win-bg: hsl(var(--surface));--win-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--win-shadow: 0 6px 24px rgb(0 0 0 / .6);--dialog-anim: bt-pop .16s cubic-bezier(.4, 0, .2, 1);--tb-bg: transparent;--tb-fg: hsl(var(--accent));--tb-border: 2px solid hsl(var(--accent));--tb-pad: .9rem 1.1rem .45rem;--tb-size: 1.35rem;--tb-weight: 300;--tb-justify: flex-start;--close-fg: hsl(var(--muted));--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--close-r: 2px;--close-margin: 0 0 0 auto;--bar-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--menu-bg: hsl(var(--surface));--menu-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 16%, transparent);--pop-shadow: 0 4px 12px rgb(0 0 0 / .55);--menu-anim: bt-fade .12s linear;--menu-hi-bg: color-mix(in srgb, hsl(var(--accent)) 35%, transparent);--menu-hi-fg: inherit;--side-bg: hsl(var(--bg));--top-bg: hsl(var(--surface));--top-shadow: inset 0 -2px 0 hsl(var(--accent));--player-bg: hsl(var(--surface));--player-shadow: inset 0 2px 0 hsl(var(--accent));--nav-hover-bg: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--nav-active-bg: color-mix(in srgb, hsl(var(--accent)) 14%, transparent);--nav-active-fg: hsl(var(--accent));--nav-active-shadow: inset 3px 0 0 hsl(var(--accent));--row-hover: color-mix(in srgb, hsl(var(--accent)) 16%, transparent);--row-current: color-mix(in srgb, hsl(var(--accent)) 24%, transparent);--panel-tb-fg: hsl(var(--accent));--panel-tb-margin: 0 0 .5rem;--panel-tb-pad: 0 0 .4rem;--panel-tb-bg: transparent;--chk-size: 1.2rem;--chk-r: 2px;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 55%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--accent));--chk-on-bg: transparent;--chk-on-border: hsl(var(--accent));--chk-on-fg: hsl(var(--accent));--chk-radio-on-bg: transparent;--chk-dot: hsl(var(--accent));--chk-focus: 0 0 0 3px hsl(var(--accent) / .3);--rng-appearance: none;--rng-h: 2px;--rng-r: 0;--rng-track: color-mix(in srgb, hsl(var(--fg)) 28%, transparent);--rng-fill: hsl(var(--accent));--rng-tw: .9rem;--rng-th: .9rem;--rng-tr: 9999px;--rng-thumb: hsl(var(--accent));--rng-ts: 0 0 0 6px hsl(var(--accent) / .25)}[data-ui=wired] .btn:active:not(:disabled){background:hsl(var(--accent));color:hsl(var(--accent-fg))}[data-ui=wired] .bt-titlebar svg{display:none}[data-ui=wired] .bt-tab[aria-current=page]{box-shadow:inset 0 -3px hsl(var(--accent))}[data-ui=wired] .bt-top .input{box-shadow:inset 0 -1px color-mix(in srgb,hsl(var(--fg)) 45%,transparent)}[data-ui=groove]{--radius: 0px;--ctl-r: 0px;--card-r: 0px;--win-r: 0px;--menu-r: 0px;--nav-r: 0px;--chip-r: 0px;--in-r: 0px;--font: "Segoe UI", "Open Sans", system-ui, sans-serif;--title-font: "Segoe UI Light", "Segoe UI", "Open Sans", system-ui, sans-serif;--dur: .18s;--ease: cubic-bezier(.1, .9, .2, 1);--btn-bg: transparent;--btn-fg: hsl(var(--fg));--btn-weight: 400;--btn-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 70%, transparent);--btn-shadow: none;--btn-hover-bg: color-mix(in srgb, hsl(var(--fg)) 16%, transparent);--btn-hover-border: hsl(var(--fg));--btn-hover-shadow: none;--btn-active-shadow: none;--btn-active-transform: scale(.97);--btn-accent-bg: hsl(var(--accent));--btn-accent-fg: hsl(var(--accent-fg));--btn-accent-border: 2px solid hsl(var(--accent));--btn-accent-border-color: hsl(var(--accent));--btn-accent-shadow: none;--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--accent)) 88%, white);--btn-accent-hover-shadow: none;--btn-accent-text-shadow: none;--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--in-bg: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--in-border: 2px solid transparent;--in-shadow: none;--in-hover-border: color-mix(in srgb, hsl(var(--fg)) 60%, transparent);--in-focus-border: hsl(var(--accent));--in-focus-shadow: none;--in-px: .75rem;--card-bg: transparent;--card-border: 0 solid transparent;--card-shadow: none;--backdrop: rgb(0 0 0 / .7);--win-bg: hsl(var(--surface));--win-border: 0 solid transparent;--win-shadow: 0 20px 60px rgb(0 0 0 / .7);--dialog-anim: bt-fade .2s ease-out;--tb-bg: transparent;--tb-fg: hsl(var(--fg));--tb-border: 0 solid transparent;--tb-pad: 1rem 1.4rem .4rem;--tb-size: 2rem;--tb-weight: 300;--tb-justify: space-between;--tb-text-shadow: none;--close-fg: hsl(var(--fg));--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 15%, transparent);--close-hover-fg: hsl(var(--fg));--close-r: 0;--bar-border: 0 solid transparent;--menu-bg: hsl(var(--surface));--menu-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 30%, transparent);--pop-shadow: 0 8px 24px rgb(0 0 0 / .6);--menu-anim: bt-fade .1s ease-out;--menu-hi-bg: hsl(var(--accent));--menu-hi-fg: hsl(var(--accent-fg));--side-bg: transparent;--side-shadow: none;--top-bg: transparent;--top-shadow: none;--player-bg: hsl(var(--surface));--player-shadow: none;--nav-hover-bg: transparent;--nav-active-bg: transparent;--nav-active-fg: hsl(var(--accent));--nav-active-shadow: none;--row-hover: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--row-current: color-mix(in srgb, hsl(var(--accent)) 26%, transparent);--panel-tb-fg: hsl(var(--accent));--panel-tb-margin: 0 0 .5rem;--panel-tb-pad: 0;--chk-size: 1.1rem;--chk-r: 0;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 70%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--accent));--chk-focus: 0 0 0 2px color-mix(in srgb, hsl(var(--accent)) 40%, transparent);--chk-on-bg: hsl(var(--accent));--chk-on-border: hsl(var(--accent));--chk-on-fg: hsl(var(--accent-fg));--chk-radio-on-bg: hsl(var(--accent));--chk-dot: hsl(var(--accent-fg));--rng-appearance: none;--rng-h: 3px;--rng-r: 0;--rng-track: color-mix(in srgb, hsl(var(--fg)) 28%, transparent);--rng-fill: hsl(var(--accent));--rng-tw: .5rem;--rng-th: 1.5rem;--rng-tr: 0;--rng-thumb: hsl(var(--fg));--rng-tb: 0 solid transparent;--rng-ts: none}[data-ui=groove] :is(h1,h2,h3,.bt-brand,.bt-titlebar h2,.bt-panel-title){font-family:var(--title-font);font-weight:300;letter-spacing:-.01em}[data-ui=groove] h1{font-size:3rem;line-height:1;margin-bottom:.5rem}[data-ui=groove] h2{font-size:1.6rem}[data-ui=groove] .bt-nav{font-family:var(--title-font);font-weight:300;font-size:1.15rem;padding-top:.3rem;padding-bottom:.3rem;color:hsl(var(--muted))}[data-ui=groove] .bt-nav[aria-current=page]{color:hsl(var(--accent))}[data-ui=groove] .card{background:hsl(var(--raised) / .55)}[data-ui=groove] .bt-cover{border-radius:0}[data-ui=groove]{--page-in: bt-fade .22s ease-out backwards}[data-ui=jam]{--radius: 8px;--ctl-r: 9999px;--card-r: 8px;--win-r: 12px;--menu-r: 4px;--nav-r: 6px;--chip-r: 9999px;--in-r: 9999px;--font: "Albert Sans", "Circular Std", "Spotify Mix", "Helvetica Neue", Helvetica, Arial, sans-serif;--title-font: var(--font);--dur: .15s;--ease: ease-out;--btn-bg: transparent;--btn-fg: hsl(var(--fg));--btn-weight: 700;--btn-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 45%, transparent);--btn-shadow: none;--btn-hover-bg: transparent;--btn-hover-border: hsl(var(--fg));--btn-active-transform: scale(.97);--btn-accent-bg: hsl(var(--accent));--btn-accent-fg: #000;--btn-accent-border: 0 solid transparent;--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--accent)) 86%, white);--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--in-bg: hsl(var(--raised));--in-border: 1px solid transparent;--in-hover-border: color-mix(in srgb, hsl(var(--fg)) 30%, transparent);--in-focus-border: hsl(var(--fg));--in-focus-shadow: none;--in-px: 1rem;--card-bg: hsl(var(--raised));--card-border: 0 solid transparent;--card-shadow: none;--backdrop: rgb(0 0 0 / .7);--win-bg: hsl(var(--raised));--win-border: 0 solid transparent;--win-shadow: 0 16px 40px rgb(0 0 0 / .6);--dialog-anim: bt-pop .16s ease-out;--tb-bg: transparent;--tb-border: 0 solid transparent;--tb-pad: 1.25rem 1.5rem .25rem;--tb-size: 1.35rem;--tb-weight: 800;--tb-justify: space-between;--close-r: 9999px;--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--bar-border: 0 solid transparent;--menu-bg: hsl(var(--raised));--menu-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--pop-shadow: 0 16px 24px rgb(0 0 0 / .5);--menu-anim: bt-fade .1s ease-out;--menu-hi-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--side-bg: hsl(var(--surface));--side-shadow: none;--top-bg: transparent;--top-shadow: none;--player-bg: hsl(var(--bg));--player-shadow: none;--nav-hover-bg: transparent;--nav-active-bg: transparent;--nav-active-fg: hsl(var(--fg));--row-hover: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--row-current: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--chk-size: 1.1rem;--chk-r: 4px;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 60%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--fg));--chk-focus: 0 0 0 3px color-mix(in srgb, hsl(var(--accent)) 35%, transparent);--chk-on-bg: hsl(var(--accent));--chk-on-border: hsl(var(--accent));--chk-on-fg: #000;--chk-radio-on-bg: hsl(var(--accent));--chk-dot: #000;--rng-appearance: none;--rng-h: 4px;--rng-r: 9999px;--rng-border: 0 solid transparent;--rng-track: color-mix(in srgb, hsl(var(--fg)) 28%, transparent);--rng-fill: hsl(var(--fg));--rng-tw: 12px;--rng-th: 12px;--rng-tr: 9999px;--rng-thumb: hsl(var(--fg));--rng-tb: 0 solid transparent;--rng-ts: 0 2px 4px rgb(0 0 0 / .5)}[data-ui=jam] .bt-shell{-webkit-backdrop-filter:none;backdrop-filter:none}[data-ui=jam] .bt-side.bt-shell{margin:8px 0 0 8px;border-radius:8px}@media(min-width:768px){[data-ui=jam] main{margin:8px 8px 0 0;border-radius:8px;background:hsl(var(--surface))}}[data-ui=jam] main{background:hsl(var(--surface))}[data-ui=jam] .bt-top{background:linear-gradient(to bottom,color-mix(in srgb,hsl(var(--accent)) 14%,hsl(var(--surface))),hsl(var(--surface)))}[data-ui=jam] .bt-nav{font-weight:700;color:hsl(var(--muted))}[data-ui=jam] .bt-nav:hover,[data-ui=jam] .bt-nav[aria-current=page]{color:hsl(var(--fg))}[data-ui=jam] .bt-brand{font-weight:800}[data-ui=jam] main h1{font-weight:800;font-size:2rem;letter-spacing:-.02em}[data-ui=jam] .chip{background:hsl(var(--raised));font-weight:500}[data-ui=jam] .bt-tile,[data-ui=jam] .bt-cap{transition:background-color var(--dur) var(--ease)}[data-ui=jam] .bt-tile{padding:12px;border-radius:8px;background:transparent}[data-ui=jam] .bt-tile:hover{background:hsl(var(--hover))}[data-ui=jam] .bt-cover{border-radius:6px;box-shadow:0 8px 24px #00000080}[data-ui=jam] .bt-cover[data-kind=artist]{border-radius:9999px}[data-ui=jam] .bt-player .btn-accent{background:hsl(var(--fg));color:hsl(var(--bg));border-radius:9999px}[data-ui=jam] .bt-player .btn-accent:hover{transform:scale(1.06);background:hsl(var(--fg))}[data-ui=jam] .bt-range:hover{--rng-fill: hsl(var(--accent))}[data-ui=play]{--radius: 12px;--ctl-r: 18px;--card-r: 12px;--win-r: 16px;--menu-r: 12px;--nav-r: 10px;--chip-r: 8px;--in-r: 9999px;--font: "Roboto", "YouTube Sans", Arial, sans-serif;--title-font: var(--font);--dur: .12s;--ease: ease-out;--btn-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--btn-fg: hsl(var(--fg));--btn-weight: 500;--btn-border: 0 solid transparent;--btn-shadow: none;--btn-hover-bg: color-mix(in srgb, hsl(var(--fg)) 18%, transparent);--btn-active-transform: none;--btn-accent-bg: hsl(var(--fg));--btn-accent-fg: hsl(var(--bg));--btn-accent-border: 0 solid transparent;--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--fg)) 82%, hsl(var(--bg)));--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--in-bg: hsl(var(--surface));--in-border: 1px solid hsl(var(--line));--in-hover-border: hsl(var(--line));--in-focus-border: #3ea6ff;--in-focus-shadow: none;--in-px: 1rem;--in-py: .5rem;--card-bg: transparent;--card-border: 1px solid hsl(var(--line));--card-shadow: none;--backdrop: rgb(0 0 0 / .6);--win-bg: hsl(var(--raised));--win-border: 0 solid transparent;--win-shadow: 0 16px 40px rgb(0 0 0 / .5);--dialog-anim: bt-pop .15s ease-out;--tb-bg: transparent;--tb-border: 0 solid transparent;--tb-pad: 1.1rem 1.5rem .2rem;--tb-size: 1.25rem;--tb-weight: 700;--tb-justify: space-between;--close-r: 9999px;--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--bar-border: 0 solid transparent;--menu-bg: hsl(var(--raised));--menu-border: 0 solid transparent;--pop-shadow: 0 4px 32px rgb(0 0 0 / .5);--menu-anim: bt-fade .1s ease-out;--menu-hi-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--side-bg: hsl(var(--bg));--side-shadow: none;--top-bg: hsl(var(--bg));--top-shadow: none;--player-bg: hsl(var(--raised));--player-shadow: 0 -1px 0 hsl(var(--line));--nav-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--nav-active-bg: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--nav-active-fg: hsl(var(--fg));--row-hover: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--row-current: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--chk-size: 1.1rem;--chk-r: 3px;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 55%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--fg));--chk-focus: 0 0 0 3px color-mix(in srgb, #3ea6ff 40%, transparent);--chk-on-bg: hsl(var(--fg));--chk-on-border: hsl(var(--fg));--chk-on-fg: hsl(var(--bg));--chk-radio-on-bg: hsl(var(--fg));--chk-dot: hsl(var(--bg));--rng-appearance: none;--rng-h: 3px;--rng-r: 0;--rng-border: 0 solid transparent;--rng-track: color-mix(in srgb, hsl(var(--fg)) 25%, transparent);--rng-fill: hsl(var(--accent));--rng-tw: 13px;--rng-th: 13px;--rng-tr: 9999px;--rng-thumb: hsl(var(--accent));--rng-tb: 0 solid transparent;--rng-ts: none}[data-ui=play] .bt-shell{-webkit-backdrop-filter:none;backdrop-filter:none}[data-ui=play] .bt-nav{font-weight:400;font-size:.875rem;padding-block:.6rem}[data-ui=play] .bt-nav[aria-current=page]{font-weight:500}[data-ui=play] .bt-brand{font-weight:700;letter-spacing:-.02em}[data-ui=play] .chip{background:color-mix(in srgb,hsl(var(--fg)) 10%,transparent);font-weight:500}[data-ui=play] .chip[class*=bg-accent]{background:hsl(var(--fg));color:hsl(var(--bg))}[data-ui=play] .bt-top .input{background:hsl(var(--bg))}[data-ui=play] .bt-cover{border-radius:12px}[data-ui=play] .bt-cover[data-kind=artist]{border-radius:9999px}[data-ui=play] .bt-tile{background:transparent;border:0}[data-ui=play] .card{background:hsl(var(--surface))}[data-ui=play] main h1{font-weight:700;font-size:1.75rem}[data-ui=expressive] .bt-wf-close:is(:hover,:focus-visible){background:color-mix(in srgb,currentColor 22%,transparent);color:inherit}[data-ui=expressive] .bt-wf-btn{--wf-r: 9999px;width:1.9rem;height:1.9rem}[data-ui=expressive]{--radius: 20px;--ctl-r: 9999px;--card-r: 28px;--win-r: 28px;--menu-r: 16px;--nav-r: 9999px;--font: "Roboto Flex", Roboto, "Noto Sans", system-ui, sans-serif;--ex-fast: linear(0, .0338, .1199, .2381, .3719, .5083, .6378, .7541, .8534, .9342, .9965, 1.0416, 1.0713, 1.0881, 1.0945, 1.0931, 1.0861, 1.0756, 1.0632, 1.0502, 1.0377, 1.0263, 1.0164, 1.0082, 1.0018, .9971, .9939, .992, .9911, .9911, .9916, .9925, .9937, .9949, .9961, .9972, 1);--ex-fast-ms: .35s;--ex-def: linear(0, .0224, .0793, .1579, .2484, .3432, .4372, .5266, .6089, .6829, .748, .804, .8514, .8908, .9229, .9485, .9686, .984, .9953, 1.0035, 1.009, 1.0125, 1.0144, 1.0151, 1.015, 1.0143, 1.0132, 1.0118, 1.0104, 1.009, 1.0076, 1.0063, 1.0051, 1.0041, 1.0032, 1.0025, 1);--ex-def-ms: .5s;--ex-slow: linear(0, .0222, .0788, .157, .247, .3415, .4352, .5244, .6067, .6807, .7458, .802, .8496, .8891, .9214, .9473, .9676, .9831, .9947, 1.003, 1.0087, 1.0123, 1.0143, 1.0151, 1.015, 1.0143, 1.0133, 1.012, 1.0105, 1.0091, 1.0077, 1.0064, 1.0053, 1.0042, 1.0033, 1.0025, 1);--ex-slow-ms: .65s;--ex-eff: linear(0, .0244, .0835, .1616, .2479, .3354, .4196, .4981, .5694, .6331, .6891, .7379, .78, .8161, .8467, .8727, .8945, .9128, .9281, .9408, .9514, .9601, .9674, .9733, .9782, .9822, .9855, .9882, .9904, .9922, .9937, .9949, .9959, .9967, .9973, .9978, 1);--ex-eff-ms: .2s;--dur: var(--ex-fast-ms);--ease: var(--ex-fast);--ex-inner: 8px;--ex-gap: 2px;--btn-bg: color-mix(in srgb, hsl(var(--accent)) 14%, hsl(var(--surface)));--btn-border: 0 solid transparent;--btn-fg: hsl(var(--fg));--btn-weight: 600;--btn-hover-bg: color-mix(in srgb, hsl(var(--accent)) 24%, hsl(var(--surface)));--btn-hover-border: transparent;--btn-active-transform: scale(.97);--btn-accent-bg: hsl(var(--accent));--btn-accent-border: 0 solid transparent;--btn-accent-hover-shadow: 0 2px 8px 2px rgb(0 0 0 / .22);--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--in-bg: color-mix(in srgb, hsl(var(--accent)) 9%, hsl(var(--surface)));--in-border: 0 solid transparent;--in-shadow: none;--in-hover-border: transparent;--in-focus-border: transparent;--in-focus-shadow: 0 0 0 2px hsl(var(--accent));--in-r: 20px;--in-px: 1.25rem;--in-py: .9rem;--chk-size: 1.3rem;--chk-r: 8px;--chk-border: 2px solid hsl(var(--muted));--chk-bg: transparent;--chk-hover-border: hsl(var(--fg));--card-bg: color-mix(in srgb, hsl(var(--accent)) 8%, hsl(var(--surface)));--card-border: 0 solid transparent;--card-shadow: none;--win-bg: color-mix(in srgb, hsl(var(--accent)) 10%, hsl(var(--surface)));--win-border: 0 solid transparent;--win-shadow: 0 12px 32px 6px rgb(0 0 0 / .3);--dialog-anim: bt-pop var(--ex-def-ms) var(--ex-def);--tb-border: 0 solid transparent;--tb-pad: 1.75rem 1.75rem .75rem;--tb-size: 1.75rem;--tb-weight: 500;--close-r: 9999px;--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--bar-border: 0 solid transparent;--menu-bg: color-mix(in srgb, hsl(var(--accent)) 9%, hsl(var(--surface)));--menu-border: 0 solid transparent;--pop-shadow: 0 6px 16px 2px rgb(0 0 0 / .22);--menu-anim: ex-menu-in var(--ex-def-ms) var(--ex-def) both;--menu-hi-bg: color-mix(in srgb, hsl(var(--accent)) 20%, transparent);--side-bg: color-mix(in srgb, hsl(var(--accent)) 7%, hsl(var(--surface)));--top-bg: color-mix(in srgb, hsl(var(--accent)) 10%, hsl(var(--bg)));--top-shadow: none;--player-bg: color-mix(in srgb, hsl(var(--accent)) 14%, hsl(var(--surface)));--nav-hover-bg: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--nav-active-bg: color-mix(in srgb, hsl(var(--accent)) 32%, hsl(var(--surface)));--row-hover: color-mix(in srgb, hsl(var(--accent)) 12%, transparent);--rng-appearance: none;--rng-h: 1rem;--rng-track: color-mix(in srgb, hsl(var(--accent)) 26%, hsl(var(--surface)));--rng-tw: .3rem;--rng-th: 2.2rem;--rng-tr: 9999px;--rng-thumb: hsl(var(--accent));--rng-ts: none;--rng-tb: 0 solid transparent}[data-ui=expressive] .btn{transition:border-radius var(--dur) var(--ease),background var(--dur) var(--ease),transform var(--dur) var(--ease);min-height:2.5rem;padding-inline:1.25rem}[data-ui=expressive] .btn:active{border-radius:14px}[data-ui=expressive] .btn.btn-accent{padding-inline:1.5rem}[data-ui=expressive] :is(h1,h2){font-weight:700;letter-spacing:-.01em}[data-ui=expressive] .bt-nav{min-height:3rem;font-weight:600;transition:border-radius var(--dur) var(--ease),background var(--dur) var(--ease)}[data-ui=expressive] .bt-nav:active{border-radius:16px}[data-ui=expressive] .card{transition:border-radius var(--dur) var(--ease),transform var(--dur) var(--ease)}[data-ui=expressive] .bt-tile:hover{transform:scale(1.02)}[data-ui=expressive]{--player-in: bt-slide-in .48s cubic-bezier(.34, 1.56, .64, 1) both;--player-out: bt-slide-out .22s cubic-bezier(.3, 0, .8, .15) both;--player-ms: .22s;--pop-out: bt-fade-out .16s cubic-bezier(.3, 0, .8, .15) both;--pop-ms: .16s;--page-in: bt-expressive-in .38s cubic-bezier(.34, 1.56, .64, 1) backwards}@keyframes bt-expressive-in{0%{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){[data-ui=expressive]{--page-in: none;--dialog-anim: none}[data-ui=expressive] .btn,[data-ui=expressive] .bt-nav,[data-ui=expressive] .card{transition:none}}[data-ui=expressive] .btn{transition:border-radius var(--ex-fast-ms) var(--ex-fast),padding var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff),transform var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .btn:active{transform:none}[data-ui=expressive] .btn:is([aria-pressed=true],.is-on){border-radius:12px;background:hsl(var(--accent));color:hsl(var(--accent-fg))!important}[data-ui=expressive] .bt-btngroup{gap:var(--ex-gap)!important}[data-ui=expressive] .bt-btngroup>.btn{border-radius:var(--ex-inner)!important}[data-ui=expressive] .bt-btngroup>.btn:first-child{border-radius:var(--ex-outer) var(--ex-inner) var(--ex-inner) var(--ex-outer)!important}[data-ui=expressive] .bt-btngroup>.btn:last-child{border-radius:var(--ex-inner) var(--ex-outer) var(--ex-outer) var(--ex-inner)!important}[data-ui=expressive] .bt-btngroup>.btn:active{border-radius:12px!important}@property --gap{syntax: "<length>"; inherits: true; initial-value: .55rem;}@property --d{syntax: "<length>"; inherits: true; initial-value: .5rem;}[data-ui=expressive] .bt-range{--rng-h: 1rem;--d: .5rem;--x: clamp(var(--d), var(--p, 0%), calc(100% - var(--d)))}[data-ui=expressive] .bt-range::-webkit-slider-runnable-track{background:linear-gradient(to right,var(--rng-fill) 0 calc(var(--x) - var(--d) - .3rem),transparent calc(var(--x) - var(--d) - .3rem) calc(var(--x) + var(--d) + .3rem),var(--rng-track) calc(var(--x) + var(--d) + .3rem));border-radius:9999px}[data-ui=expressive] .bt-range::-moz-range-track{background:linear-gradient(to right,var(--rng-fill) 0 calc(var(--x) - var(--d) - .3rem),transparent calc(var(--x) - var(--d) - .3rem) calc(var(--x) + var(--d) + .3rem),var(--rng-track) calc(var(--x) + var(--d) + .3rem));border-radius:9999px}[data-ui=expressive] .bt-tile .bt-cover{transition:border-radius var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-tile:hover .bt-cover{border-radius:28px}[data-ui=expressive] .bt-tile{transition:transform var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-row{transition:border-radius var(--ex-def-ms) var(--ex-def),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-row:hover{border-radius:16px}[data-ui=expressive] .bt-nav[aria-current=page]{font-weight:600}[data-ui=expressive] .bt-nav{font-weight:500;transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-menu:not(.bt-popover)>*,[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>*{transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-menu:not(.bt-popover)>*:hover,[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>*:hover{border-radius:12px}[data-ui=expressive] .bt-player{margin:0 .75rem .5rem;border-radius:28px;overflow:hidden;border-top:0}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){background:color-mix(in srgb,hsl(var(--accent)) 16%,hsl(var(--surface)));border-radius:9999px}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play):hover{background:color-mix(in srgb,hsl(var(--accent)) 26%,hsl(var(--surface)))}[data-ui=expressive] .bt-play{border-radius:9999px!important;min-width:3rem;min-height:3rem;padding:0!important;transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff),transform var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .bt-play[data-playing]{border-radius:16px!important}[data-ui=expressive] .bt-play:active{border-radius:12px!important;transform:scale(.96)}[data-ui=expressive] .bt-ptitle{font-weight:600}[data-ui=expressive] h1{font-size:clamp(1.9rem,4vw,2.6rem);line-height:1.1;font-weight:800}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-play{transition:none}}[data-ui=expressive]{--ex-pc: oklch(from hsl(var(--accent)) .4 .1 h);--ex-on-pc: oklch(from hsl(var(--accent)) .93 .05 h);--ex-sc: oklch(from hsl(var(--accent)) .38 .035 calc(h - 25) );--ex-on-sc: oklch(from hsl(var(--accent)) .93 .05 calc(h - 25) );--ex-tc: oklch(from hsl(var(--accent)) .39 .04 calc(h + 30) );--ex-on-tc: oklch(from hsl(var(--accent)) .94 .05 calc(h + 30) );--ex-s0: oklch(from hsl(var(--accent)) .18 .008 h);--ex-s1: oklch(from hsl(var(--accent)) .225 .011 h);--ex-s2: oklch(from hsl(var(--accent)) .27 .014 h);--ex-s3: oklch(from hsl(var(--accent)) .32 .018 h)}[data-ui=expressive][data-mode=light]{--ex-pc: oklch(from hsl(var(--accent)) .9 .06 h);--ex-on-pc: oklch(from hsl(var(--accent)) .26 .1 h);--ex-sc: oklch(from hsl(var(--accent)) .91 .025 calc(h - 25) );--ex-on-sc: oklch(from hsl(var(--accent)) .28 .08 calc(h - 25) );--ex-tc: oklch(from hsl(var(--accent)) .92 .03 calc(h + 30) );--ex-on-tc: oklch(from hsl(var(--accent)) .28 .08 calc(h + 30) );--ex-s0: oklch(from hsl(var(--accent)) .975 .004 h);--ex-s1: oklch(from hsl(var(--accent)) .95 .007 h);--ex-s2: oklch(from hsl(var(--accent)) .925 .011 h);--ex-s3: oklch(from hsl(var(--accent)) .9 .015 h)}[data-ui=expressive]{--radius: 24px;--card-r: 32px;--win-r: 36px;--menu-r: 22px;--nav-r: 9999px;--in-r: 28px;--btn-bg: var(--ex-sc);--btn-fg: var(--ex-on-sc);--btn-hover-bg: color-mix(in oklab, var(--ex-sc) 82%, var(--ex-on-sc));--btn-accent-bg: hsl(var(--accent));--btn-accent-fg: hsl(var(--accent-fg));--in-bg: var(--ex-s2);--card-bg: var(--ex-s1);--win-bg: var(--ex-s1);--menu-bg: var(--ex-s2);--menu-hi-bg: color-mix(in oklab, var(--ex-pc) 70%, transparent);--side-bg: var(--ex-s0);--top-bg: var(--ex-s0);--player-bg: var(--ex-s2);--nav-active-bg: var(--ex-pc);--nav-active-fg: var(--ex-on-pc);--nav-hover-bg: color-mix(in oklab, var(--ex-pc) 40%, transparent);--row-hover: color-mix(in oklab, var(--ex-sc) 55%, transparent);--rng-track: var(--ex-s3);--rng-fill: hsl(var(--accent));--font: "Roboto Flex Variable", "Roboto Flex", Roboto, "Noto Sans", system-ui, sans-serif;--pop-shadow: 0 10px 28px 2px rgb(0 0 0 / .28)}html[data-ui=expressive]:not([data-wallpaper=on]) body{background-color:var(--ex-s0)}html[data-ui=expressive][data-wallpaper=on] .bt-top{background-color:transparent}[data-ui=expressive] :is(h1,h2,h3){font-stretch:125%;font-variation-settings:"wdth" 125;font-optical-sizing:auto}[data-ui=expressive] h1{font-size:clamp(2.6rem,7vw,4.6rem);line-height:.98;font-weight:850;letter-spacing:-.025em;text-transform:none}[data-ui=expressive] h2{font-size:1.6rem;font-weight:760;letter-spacing:-.01em}[data-ui=expressive] .bt-ptitle,[data-ui=expressive] .bt-nav{font-stretch:108%}[data-ui=expressive] .btn{min-height:2.9rem;padding-inline:1.4rem;font-weight:650}[data-ui=expressive] .btn.btn-accent{min-height:3.2rem;padding-inline:1.9rem}[data-ui=expressive] .btn-ghost{--btn-bg: transparent;--btn-fg: inherit;background:transparent}[data-ui=expressive] .btn-ghost:hover{background:color-mix(in oklab,var(--ex-pc) 55%,transparent)}[data-ui=expressive] .bt-nav{min-height:3.2rem;padding-inline:1.1rem}[data-ui=expressive] .bt-nav[aria-current=page]{background:var(--ex-pc);color:var(--ex-on-pc)}[data-ui=expressive] .bt-tile .bt-cover{border-radius:22px}[data-ui=expressive] .bt-tile:hover .bt-cover{border-radius:38px}[data-ui=expressive] .bt-tile .bt-cap-t{font-weight:700}[data-ui=expressive] .bt-player{border-radius:36px;margin:0 .9rem .7rem;background:var(--ex-s2);box-shadow:0 8px 30px -6px #00000080}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){background:var(--ex-sc);color:var(--ex-on-sc);width:2.9rem;height:2.9rem;min-height:0;padding:0;border-radius:9999px}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play):hover{background:color-mix(in oklab,var(--ex-sc) 80%,var(--ex-on-sc))}[data-ui=expressive] .bt-play{flex:none;width:3.6rem;height:3.6rem;min-height:0;background:hsl(var(--accent));color:hsl(var(--accent-fg));transition:width var(--ex-fast-ms) var(--ex-fast),border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff),transform var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .bt-play[data-playing]{width:5rem;border-radius:24px!important}[data-ui=expressive] .bt-play svg{width:1.6rem;height:1.6rem}[data-ui=expressive] .bt-side.bt-shell{margin:.75rem 0 .75rem .75rem;border-radius:32px;background:var(--ex-s1);border:0;padding:.75rem}[data-ui=expressive] .bt-side.bt-shell .bt-nav{margin-block:1px}@keyframes ex-menu-in{0%{opacity:0;transform:scale(.86,.5)}to{opacity:1;transform:none}}@keyframes ex-item-in{0%{opacity:0;transform:scale(.72) translateY(-6px)}to{opacity:1;transform:none}}[data-ui=expressive] .bt-menu{transform-origin:var(--origin, 50% 0)}[data-ui=expressive] .bt-menu:not(.bt-popover)>*,[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>*{animation:ex-item-in var(--ex-def-ms) var(--ex-def) backwards}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(1),[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>:nth-child(1){animation-delay:20ms}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(2),[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>:nth-child(2){animation-delay:40ms}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(3),[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>:nth-child(3){animation-delay:60ms}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(4),[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>:nth-child(4){animation-delay:80ms}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(5),[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>:nth-child(5){animation-delay:.1s}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(6),[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>:nth-child(6){animation-delay:.12s}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(7),[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>:nth-child(7){animation-delay:.14s}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(8),[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>:nth-child(8){animation-delay:.16s}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(9),[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>:nth-child(9){animation-delay:.18s}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(10),[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>:nth-child(10){animation-delay:.2s}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-menu,[data-ui=expressive] .bt-menu:not(.bt-popover)>*{animation:none}}[data-ui=expressive] .bt-player .bt-cover:not([data-kind=artist]),[data-ui=expressive] .bt-now-cover{border-radius:20px}[data-ui=expressive] .bt-btngroup{gap:2px!important}[data-ui=expressive] .bt-btngroup{--ex-outer: 1.25rem}[data-ui=expressive] .bt-now-transport{gap:2px}[data-ui=expressive] .bt-now-transport .btn{min-height:4rem;padding:0 1.6rem;background:var(--ex-sc);color:var(--ex-on-sc)}[data-ui=expressive] .bt-now-transport .btn:first-child{border-radius:2rem .5rem .5rem 2rem!important}[data-ui=expressive] .bt-now-transport .btn:last-child{border-radius:.5rem 2rem 2rem .5rem!important}[data-ui=expressive] .bt-now-transport .bt-now-play{min-width:8.5rem;background:hsl(var(--accent));color:hsl(var(--accent-fg));border-radius:2rem!important;transition:border-radius var(--ex-fast-ms) var(--ex-fast),min-width var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-now-transport .bt-now-play[data-playing]{border-radius:1rem!important;min-width:10rem}[data-ui=expressive] .bt-now-transport .bt-now-play:active{border-radius:.75rem!important}[data-ui=expressive] .bt-now .text-2xl,[data-ui=expressive] .bt-now h2{font-variation-settings:"wdth" 115}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-now-transport .bt-now-play{transition:none}}[data-ui=expressive] .bt-row:not(.bt-row-flat){border-color:transparent!important;margin-block:1px;background:var(--ex-s2);border-radius:8px}[data-ui=expressive] .bt-row:not(.bt-row-flat):hover{background:color-mix(in oklab,var(--ex-s2) 82%,hsl(var(--accent)));border-radius:18px}[data-ui=expressive] .bt-row:not(.bt-row-flat):first-child{border-top-left-radius:24px;border-top-right-radius:24px}[data-ui=expressive] .bt-row:not(.bt-row-flat):last-child{border-bottom-left-radius:24px;border-bottom-right-radius:24px}[data-ui="expressive"] .bt-row:not(.bt-row-flat)[data-selected],[data-ui="expressive"] .bt-row:not(.bt-row-flat)-current{background:var(--ex-pc);color:var(--ex-on-pc)}[data-ui=expressive] .bt-tile .bt-cover:not([data-kind=artist]){border-radius:28px;transition:border-radius var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-tile:hover .bt-cover:not([data-kind=artist]){border-radius:20px}[data-ui=expressive] .bt-range:not(.bt-range-v)::-webkit-slider-thumb{width:0;height:1.6rem;margin-top:calc((var(--rng-h) - 1.6rem) / 2);background:transparent;box-shadow:none;border:0}[data-ui=expressive] .bt-range:not(.bt-range-v)::-moz-range-thumb{width:0;height:1.6rem;background:transparent;border:0}[data-ui=expressive] .bt-range-v{--rng-h: 1rem}[data-ui=expressive] .bt-range-v::-webkit-slider-runnable-track{height:auto;width:var(--rng-h);border-radius:9999px;background:linear-gradient(to top,var(--rng-track) 0 min(var(--p0, 0%),var(--p, 50%)),var(--rng-fill) min(var(--p0, 0%),var(--p, 50%)) max(var(--p0, 0%),var(--p, 50%)),var(--rng-track) max(var(--p0, 0%),var(--p, 50%)) 100%)}[data-ui=expressive] .bt-range-v::-moz-range-track{height:auto;width:var(--rng-h);border-radius:9999px;background:linear-gradient(to top,var(--rng-track) 0 min(var(--p0, 0%),var(--p, 50%)),var(--rng-fill) min(var(--p0, 0%),var(--p, 50%)) max(var(--p0, 0%),var(--p, 50%)),var(--rng-track) max(var(--p0, 0%),var(--p, 50%)) 100%)}[data-ui=expressive] .bt-range-v::-webkit-slider-thumb{width:1.2rem;height:1.2rem;border-radius:9999px;margin-top:0;margin-left:calc((var(--rng-h) - 1.2rem) / 2);background:var(--rng-fill);box-shadow:none}[data-ui=expressive] .bt-range-v:active::-webkit-slider-thumb{width:1.2rem;height:1.2rem}[data-ui=expressive] .bt-range-v::-moz-range-thumb{width:1.2rem;height:1.2rem;border-radius:9999px;border:0;background:var(--rng-fill)}[data-ui=expressive]{--ex-cookie: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpolygon points='98.20,50.00 98.01,51.68 97.47,53.32 96.62,54.90 95.54,56.40 94.32,57.81 93.05,59.15 91.84,60.43 90.77,61.69 89.90,62.97 89.28,64.30 88.90,65.72 88.74,67.25 88.76,68.90 88.86,70.66 88.97,72.50 89.00,74.37 88.87,76.22 88.50,77.97 87.86,79.58 86.92,80.98 85.70,82.15 84.23,83.06 82.57,83.72 80.77,84.18 78.93,84.47 77.10,84.68 75.34,84.88 73.72,85.16 72.23,85.58 70.90,86.20 69.70,87.05 68.59,88.12 67.54,89.39 66.49,90.81 65.39,92.29 64.21,93.74 62.92,95.06 61.51,96.18 59.99,96.99 58.37,97.47 56.69,97.58 54.97,97.33 53.27,96.77 51.60,95.96 50.00,95.00 48.46,93.98 46.99,93.01 45.57,92.18 44.16,91.55 42.74,91.16 41.28,91.04 39.74,91.15 38.11,91.45 36.40,91.86 34.61,92.29 32.77,92.64 30.93,92.83 29.14,92.77 27.44,92.42 25.90,91.74 24.54,90.74 23.39,89.45 22.44,87.93 21.69,86.24 21.07,84.47 20.55,82.71 20.05,81.02 19.49,79.46 18.82,78.07 17.98,76.87 16.94,75.83 15.69,74.93 14.25,74.11 12.68,73.32 11.03,72.50 9.39,71.59 7.86,70.55 6.53,69.36 5.45,68.00 4.71,66.49 4.31,64.85 4.25,63.12 4.51,61.34 5.02,59.56 5.68,57.81 6.42,56.13 7.12,54.51 7.69,52.96 8.07,51.46 8.20,50.00 8.07,48.54 7.69,47.04 7.12,45.49 6.42,43.87 5.68,42.19 5.02,40.44 4.51,38.66 4.25,36.88 4.31,35.15 4.71,33.51 5.45,32.00 6.53,30.64 7.86,29.45 9.39,28.41 11.03,27.50 12.68,26.68 14.25,25.89 15.69,25.07 16.94,24.17 17.98,23.13 18.82,21.93 19.49,20.54 20.05,18.98 20.55,17.29 21.07,15.53 21.69,13.76 22.44,12.07 23.39,10.55 24.54,9.26 25.90,8.26 27.44,7.58 29.14,7.23 30.93,7.17 32.77,7.36 34.61,7.71 36.40,8.14 38.11,8.55 39.74,8.85 41.28,8.96 42.74,8.84 44.16,8.45 45.57,7.82 46.99,6.99 48.46,6.02 50.00,5.00 51.60,4.04 53.27,3.23 54.97,2.67 56.69,2.42 58.37,2.53 59.99,3.01 61.51,3.82 62.92,4.94 64.21,6.26 65.39,7.71 66.49,9.19 67.54,10.61 68.59,11.88 69.70,12.95 70.90,13.80 72.23,14.42 73.72,14.84 75.34,15.12 77.10,15.32 78.93,15.53 80.77,15.82 82.57,16.28 84.23,16.94 85.70,17.85 86.92,19.02 87.86,20.42 88.50,22.03 88.87,23.78 89.00,25.63 88.97,27.50 88.86,29.34 88.76,31.10 88.74,32.75 88.90,34.28 89.28,35.70 89.90,37.03 90.77,38.31 91.84,39.57 93.05,40.85 94.32,42.19 95.54,43.60 96.62,45.10 97.47,46.68 98.01,48.32'/%3E%3C/svg%3E")}@media(max-width:767px){[data-ui=expressive] .bt-pbar{gap:.5rem;padding-inline:.6rem}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){width:2.2rem;height:2.2rem}[data-ui=expressive] .bt-play{min-width:2.7rem;min-height:2.7rem}[data-ui=expressive] .bt-play[data-playing]{min-width:3.6rem}[data-ui=expressive] .bt-pbar>div:nth-child(2){gap:.25rem}}[data-ui=expressive] .bt-tabbar{border-top:0;border-radius:28px 28px 0 0;background:var(--ex-s1);box-shadow:0 -6px 20px -10px #00000080}@media(max-width:767px){[data-ui=expressive] .bt-player .bt-cover{width:2.8rem;height:2.8rem}[data-ui=expressive] .bt-play[data-playing]{min-width:3.1rem}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){width:2rem;height:2rem}}@property --ph{syntax: "<number>"; inherits: true; initial-value: 0;}@keyframes ex-wave{to{--ph: 40}}[data-ui=expressive] .btn{--ex-r: 1.25rem;border-radius:var(--ex-r);transition:border-radius var(--ex-fast-ms) var(--ex-fast),transform var(--ex-fast-ms) var(--ex-fast),box-shadow var(--ex-eff-ms) var(--ex-eff),background-color var(--ex-eff-ms) var(--ex-eff),padding var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .btn.btn-accent,[data-ui=expressive] .btn.btn-ghost{--ex-r: 1.25rem}[data-ui=expressive] .btn.btn-ghost:is([aria-label],[title]):not(:has(span,:not(svg))){--ex-r: 50%}[data-ui=expressive] .btn:hover{border-radius:calc(var(--ex-r) * .72);transform:translateY(-1px);box-shadow:0 2px 6px #00000038,inset 0 0 0 99rem hsl(var(--fg) / .07)}[data-ui=expressive] .btn:active{border-radius:calc(var(--ex-r) * .36);transform:translateY(0) scale(.95);box-shadow:inset 0 0 0 99rem hsl(var(--fg) / .12)}[data-ui=expressive] .btn:is([aria-pressed=true],.is-on){border-radius:calc(var(--ex-r) * .55)}[data-ui=expressive] .btn:is([aria-pressed=true],.is-on):hover{border-radius:calc(var(--ex-r) * .7)}[data-ui=expressive] .bt-nav{border-radius:1.5rem;transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-nav:hover{border-radius:1.1rem}[data-ui=expressive] .bt-nav:active{border-radius:.6rem}[data-ui=expressive] .btn:is([data-open],[aria-expanded=true]){border-radius:calc(var(--ex-r) * .36);transform:translateY(0) scale(.95);box-shadow:inset 0 0 0 99rem hsl(var(--fg) / .12)}[data-ui=expressive] .bt-btngroup>.btn:is([data-open],[aria-expanded=true]){border-radius:6px!important;transform:none}[data-ui=expressive] .bt-play{transition:border-radius var(--ex-slow-ms) var(--ex-slow),width var(--ex-slow-ms) var(--ex-slow),transform var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-play:not([data-playing]){border-radius:1.8rem!important}[data-ui=expressive] .bt-play:not([data-playing]):hover{border-radius:1.3rem!important}[data-ui=expressive] .bt-play[data-playing]{border-radius:1.1rem!important}[data-ui=expressive] .bt-play[data-playing]:hover{border-radius:1.5rem!important}[data-ui=expressive] .bt-play:active{border-radius:.7rem!important;transform:scale(.94)}[data-ui=expressive] .bt-btngroup>.btn:hover{border-radius:12px!important}[data-ui=expressive] .bt-btngroup>.btn:first-child:hover{border-radius:var(--ex-outer) 12px 12px var(--ex-outer)!important}[data-ui=expressive] .bt-btngroup>.btn:last-child:hover{border-radius:12px var(--ex-outer) var(--ex-outer) 12px!important}[data-ui=expressive] .bt-btngroup>.btn:active,[data-ui=expressive] .bt-btngroup>.btn:first-child:active,[data-ui=expressive] .bt-btngroup>.btn:last-child:active{border-radius:6px!important;transform:none}@media(max-width:767px){[data-ui=expressive] .bt-player{margin:0 8px 2px;border-radius:28px 28px 8px 8px}[data-ui=expressive] .bt-tabbar{margin:0 8px 8px;border-radius:8px 8px 28px 28px;box-shadow:none;background:var(--ex-s2)}}[data-ui=expressive][data-layout=dock] .bt-player{margin:0 8px 2px;border-radius:28px 28px 8px 8px}[data-ui=expressive][data-layout=dock] .bt-tabbar{margin:0 8px 8px;border-radius:8px 8px 28px 28px;box-shadow:none;background:var(--ex-s2)}@keyframes ex-pop{0%{opacity:0;transform:scale(.86) translateY(10px)}to{opacity:1;transform:none}}[data-ui=expressive] .bt-tile{animation:ex-pop var(--ex-def-ms) var(--ex-def) both}[data-ui=expressive] .bt-tile:nth-child(2){animation-delay:40ms}[data-ui=expressive] .bt-tile:nth-child(3){animation-delay:80ms}[data-ui=expressive] .bt-tile:nth-child(4){animation-delay:.12s}[data-ui=expressive] .bt-tile:nth-child(5){animation-delay:.16s}[data-ui=expressive] .bt-tile:nth-child(6){animation-delay:.2s}[data-ui=expressive] .bt-tile:nth-child(n+7){animation-delay:.24s}[data-ui=expressive] .bt-tile:hover .bt-cover:not([data-kind=artist]){border-radius:40% 40% 28px 28px/28px}[data-ui=expressive] .bt-tile:active .bt-cover:not([data-kind=artist]){border-radius:14px;transform:scale(.97)}[data-ui=expressive] .chip{border-radius:1.1rem;transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color .2s}[data-ui=expressive] .chip:hover{border-radius:.7rem}[data-ui=expressive] .chip:active{border-radius:8px;transform:scale(.96)}[data-ui=expressive] input[type=checkbox]{transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color .16s}[data-ui=expressive] input[type=checkbox]:checked{border-radius:40%}[data-ui=expressive] input[type=checkbox]:active{border-radius:30%;transform:scale(.88)}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-tile{animation:none}}[data-ui=expressive]:not([data-glass=real]){--ex-cont: color-mix(in oklab, var(--ex-s3) 70%, black)}[data-ui=expressive]:not([data-glass=real]) .bt-player .btn{background:transparent;color:inherit}[data-ui=expressive]:not([data-glass=real]) .bt-player .bt-play{background:hsl(var(--accent));color:hsl(var(--accent-fg))}[data-ui=expressive]:not([data-glass=real]) .bt-row:not(.bt-row-flat){background:var(--ex-s2);border-radius:14px!important;margin-block:3px}[data-ui=expressive]:not([data-glass=real]) .bt-row:not(.bt-row-flat):hover{border-radius:18px!important}[data-ui=expressive]:not([data-glass=real]) .bt-btngroup{background:var(--ex-cont);padding:4px;border-radius:9999px;gap:4px!important;--ex-inner: 1rem;--ex-outer: 9999px}[data-ui=expressive]:not([data-glass=real]) .bt-btngroup>.btn{background:var(--ex-s3);color:var(--ex-on-sc);min-height:3rem}[data-ui=expressive]:not([data-glass=real]) .bt-btngroup>.btn:is([aria-pressed=true],.is-on),[data-ui=expressive]:not([data-glass=real]) .bt-btngroup>.bt-play{background:hsl(var(--accent));color:hsl(var(--accent-fg))!important}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport{gap:6px;align-items:center}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport .btn:not(.bt-now-play){min-width:5.5rem;min-height:4.25rem;border-radius:9999px!important;background:var(--ex-s3)}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport .bt-now-play,[data-ui=expressive]:not([data-glass=real]) .bt-now-transport .bt-now-play[data-playing]{min-width:7rem;min-height:4.25rem;border-radius:1.6rem!important}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport .bt-now-play:active{border-radius:1rem!important}[data-ui=expressive]:not([data-glass=real]) .chip{padding:.45rem 1rem;background:transparent;box-shadow:inset 0 0 0 1px hsl(var(--fg) / .28)}[data-ui=expressive]:not([data-glass=real]) .chip:is([aria-selected=true],[aria-pressed=true],.is-on,[data-selected]){background:var(--ex-sc);box-shadow:none}[data-ui=expressive]:not([data-glass=real]) .bt-tab[aria-current=page],[data-ui=expressive]:not([data-glass=real]) .bt-nav[aria-current=page]{background:var(--ex-sc);color:var(--ex-on-sc);border-radius:9999px}[data-ui=expressive]:not([data-glass=real]) h1{font-weight:800;letter-spacing:-.01em}@property --bar{syntax: "<length>"; inherits: true; initial-value: 4px;}@property --cr{syntax: "<length>"; inherits: true; initial-value: .45rem;}@property --L{syntax: "<length>"; inherits: true; initial-value: 0px;}@property --lr{syntax: "<length>"; inherits: true; initial-value: .1px;}@property --hw{syntax: "<length>"; inherits: true; initial-value: 4px;}@property --tp-a{syntax: "<length>"; inherits: true; initial-value: 4px;}@property --tp-b{syntax: "<length>"; inherits: true; initial-value: 4px;}@property --tp-o{syntax: "<length>"; inherits: true; initial-value: 16px;}[data-ui=expressive] .bt-btngroup.bt-triplay{--tp-full: calc(var(--tp-h, 2rem) / 2);--tp-sharp: 4px;--tp-soft: calc(var(--tp-full) * .6);--tp-press: calc(var(--tp-full) * .4);--tp-a: var(--tp-sharp);--tp-b: var(--tp-sharp);--tp-o: var(--tp-full);transition:--tp-a var(--ex-fast-ms) var(--ex-fast),--tp-b var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .bt-btngroup.bt-triplay[data-hover=play]{--tp-a: var(--tp-soft)}[data-ui=expressive] .bt-btngroup.bt-triplay[data-hover=more]{--tp-b: var(--tp-soft)}[data-ui=expressive] .bt-btngroup.bt-triplay:is([data-shuffle=on],[data-hover=shuffle],[data-mid]){--tp-a: var(--tp-full);--tp-b: var(--tp-full)}[data-ui=expressive] .bt-btngroup.bt-triplay[data-menu]{--tp-b: var(--tp-sharp)}[data-ui=expressive] .bt-btngroup.bt-triplay:is([data-held=play],[data-held=shuffle]){--tp-a: var(--tp-press)}[data-ui=expressive] .bt-btngroup.bt-triplay:is([data-held=more],[data-held=shuffle]){--tp-b: var(--tp-press)}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn{--l: var(--tp-a);--r: var(--tp-b);border-radius:var(--l) var(--r) var(--r) var(--l)!important;transform:none!important;transition:background-color var(--ex-eff-ms) var(--ex-eff),color var(--ex-eff-ms) var(--ex-eff),padding var(--ex-def-ms) var(--ex-def),margin var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn:first-child{--l: var(--tp-o);--r: var(--tp-a)}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn:last-of-type{--l: var(--tp-b);--r: var(--tp-o)}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn:not(:first-child){min-width:max(2.25rem,var(--tp-h, 2rem));justify-content:center}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay[data-menu]>.btn.btn:last-of-type{padding-inline:.8125rem!important;margin-inline-end:-.375rem}[data-ui=expressive] .bt-triplay>.btn:last-of-type svg{transition:transform var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-triplay[data-menu]>.btn:last-of-type svg{transform:rotate(180deg)}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-btngroup.bt-triplay,[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn{transition:none}}[data-ui=expressive] svg.animate-spin{--ex-poly-soft-burst: polygon(57.7333% 16.7%, 58.3417% 17.5417%, 59.1% 18.2167%, 59.9917% 18.7%, 60.9583% 18.9667%, 61.975% 19.0083%, 62.9917% 18.8083%, 63.9583% 18.4333%, 64.9167% 18.05%, 65.8667% 17.6667%, 66.8167% 17.2833%, 67.7667% 16.9%, 68.7167% 16.525%, 69.6667% 16.1417%, 70.625% 15.7583%, 71.675% 15.4833%, 72.7083% 15.4667%, 73.6917% 15.6833%, 74.5917% 16.1083%, 75.3667% 16.7167%, 75.9917% 17.4833%, 76.4333% 18.3833%, 76.65% 19.4%, 76.6333% 20.4667%, 76.5583% 21.4833%, 76.475% 22.5083%, 76.4% 23.5333%, 76.325% 24.55%, 76.25% 25.575%, 76.175% 26.6%, 76.1% 27.6167%, 76.1% 28.6583%, 76.3333% 29.65%, 76.7917% 30.5417%, 77.4417% 31.3083%, 78.2583% 31.9167%, 79.2167% 32.325%, 80.225% 32.575%, 81.2167% 32.8167%, 82.2167% 33.0583%, 83.2083% 33.3%, 84.2083% 33.5417%, 85.2% 33.7833%, 86.2% 34.025%, 87.2083% 34.275%, 88.2083% 34.6833%, 89.0417% 35.2917%, 89.6833% 36.0583%, 90.1333% 36.9333%, 90.3833% 37.8917%, 90.4% 38.8833%, 90.1833% 39.8667%, 89.725% 40.8083%, 89.0583% 41.6417%, 88.3917% 42.4167%, 87.725% 43.2%, 87.0583% 43.975%, 86.3917% 44.75%, 85.725% 45.5333%, 85.0583% 46.3083%, 84.3917% 47.0917%, 83.7833% 47.9417%, 83.4083% 48.8917%, 83.2667% 49.8833%, 83.3583% 50.8833%, 83.6833% 51.85%, 84.2417% 52.725%, 84.9083% 53.5083%, 85.5833% 54.2917%, 86.25% 55.0667%, 86.9167% 55.8417%, 87.5833% 56.625%, 88.25% 57.4%, 88.9167% 58.1833%, 89.5917% 58.9917%, 90.1083% 59.9167%, 90.375% 60.8917%, 90.4% 61.8833%, 90.2083% 62.85%, 89.8% 63.75%, 89.1917% 64.5417%, 88.4% 65.1833%, 87.4417% 65.6417%, 86.4167% 65.9083%, 85.4167% 66.15%, 84.425% 66.3917%, 83.425% 66.6333%, 82.4333% 66.875%, 81.4333% 67.1167%, 80.4417% 67.3583%, 79.4417% 67.6%, 78.45% 67.9667%, 77.6% 68.5333%, 76.9167% 69.2667%, 76.4167% 70.1417%, 76.1333% 71.1083%, 76.0833% 72.15%, 76.1583% 73.1667%, 76.2333% 74.1917%, 76.3083% 75.2167%, 76.3833% 76.2333%, 76.4583% 77.2583%, 76.5417% 78.2833%, 76.6167% 79.3%, 76.6667% 80.3583%, 76.5% 81.3917%, 76.1083% 82.3167%, 75.5167% 83.1167%, 74.7667% 83.7667%, 73.8917% 84.2333%, 72.925% 84.4917%, 71.9% 84.5333%, 70.85% 84.3167%, 69.875% 83.9333%, 68.925% 83.55%, 67.975% 83.1667%, 67.0167% 82.7833%, 66.0667% 82.4%, 65.1167% 82.0167%, 64.1667% 81.6333%, 63.2083% 81.25%, 62.2% 81.0083%, 61.175% 81%, 60.1917% 81.2167%, 59.2833% 81.65%, 58.4917% 82.2833%, 57.85% 83.1%, 57.3083% 83.9667%, 56.7583% 84.8417%, 56.2167% 85.7083%, 55.6667% 86.575%, 55.125% 87.4417%, 54.575% 88.3083%, 54.0333% 89.175%, 53.4417% 90.0583%, 52.6833% 90.7833%, 51.8083% 91.2917%, 50.8583% 91.5917%, 49.8667% 91.6667%, 48.8833% 91.525%, 47.95% 91.175%, 47.1% 90.6%, 46.3917% 89.8083%, 45.825% 88.9333%, 45.2833% 88.0583%, 44.7333% 87.1917%, 44.1917% 86.325%, 43.6417% 85.4583%, 43.1% 84.5917%, 42.55% 83.725%, 42% 82.85%, 41.3083% 82.0833%, 40.4833% 81.5%, 39.55% 81.1333%, 38.55% 80.975%, 37.525% 81.05%, 36.525% 81.3667%, 35.575% 81.7417%, 34.625% 82.125%, 33.675% 82.5083%, 32.725% 82.8917%, 31.775% 83.275%, 30.825% 83.6583%, 29.875% 84.0417%, 28.8667% 84.4%, 27.825% 84.55%, 26.8083% 84.4417%, 25.8667% 84.1167%, 25.0167% 83.6%, 24.3083% 82.9083%, 23.775% 82.0667%, 23.4417% 81.1083%, 23.35% 80.05%, 23.425% 79.0167%, 23.5% 77.9917%, 23.575% 76.9667%, 23.65% 75.95%, 23.725% 74.925%, 23.8% 73.9%, 23.875% 72.8833%, 23.9417% 71.85%, 23.825% 70.825%, 23.475% 69.875%, 22.925% 69.0417%, 22.1833% 68.35%, 21.2917% 67.8417%, 20.2917% 67.5333%, 19.2917% 67.2917%, 18.3% 67.05%, 17.3% 66.8083%, 16.3083% 66.5667%, 15.3083% 66.325%, 14.3167% 66.0833%, 13.3167% 65.8417%, 12.2833% 65.5333%, 11.3667% 65.0167%, 10.6333% 64.3333%, 10.075% 63.5%, 9.7333% 62.5833%, 9.6% 61.6%, 9.6917% 60.6083%, 10.0333% 59.6417%, 10.625% 58.7417%, 11.2917% 57.9583%, 11.9583% 57.1833%, 12.625% 56.4%, 13.2917% 55.625%, 13.9583% 54.8417%, 14.625% 54.0667%, 15.2917% 53.2917%, 15.9583% 52.4917%, 16.45% 51.5833%, 16.7083% 50.6%, 16.7333% 49.6%, 16.525% 48.6167%, 16.0833% 47.6917%, 15.4333% 46.8667%, 14.7667% 46.0917%, 14.1% 45.3083%, 13.4333% 44.5333%, 12.7667% 43.75%, 12.1% 42.975%, 11.4333% 42.2%, 10.7667% 41.4167%, 10.1333% 40.55%, 9.7417% 39.5917%, 9.6% 38.6%, 9.6833% 37.6167%, 9.9833% 36.675%, 10.4917% 35.825%, 11.1917% 35.1%, 12.075% 34.55%, 13.1% 34.2%, 14.1% 33.9583%, 15.0917% 33.7167%, 16.0917% 33.475%, 17.0833% 33.2333%, 18.0833% 32.9917%, 19.0833% 32.75%, 20.075% 32.5083%, 21.0833% 32.2333%, 22.0083% 31.7667%, 22.775% 31.1083%, 23.375% 30.3%, 23.7667% 29.375%, 23.9417% 28.3667%, 23.8917% 27.3333%, 23.8167% 26.3083%, 23.7417% 25.2833%, 23.6667% 24.2583%, 23.5917% 23.2417%, 23.5167% 22.2167%, 23.4417% 21.1917%, 23.3667% 20.175%, 23.4% 19.1%, 23.6833% 18.1167%, 24.1833% 17.25%, 24.85% 16.525%, 25.675% 15.9667%, 26.6% 15.6%, 27.6% 15.4417%, 28.6417% 15.5333%, 29.6667% 15.8667%, 30.6167% 16.25%, 31.5667% 16.6333%, 32.5167% 17.0167%, 33.4667% 17.3917%, 34.425% 17.775%, 35.375% 18.1583%, 36.325% 18.5417%, 37.3083% 18.8917%, 38.325% 19.0167%, 39.3333% 18.9083%, 40.2833% 18.5833%, 41.1417% 18.05%, 41.8667% 17.3167%, 42.4333% 16.45%, 42.9833% 15.5833%, 43.525% 14.7167%, 44.075% 13.85%, 44.6167% 12.9833%, 45.1667% 12.1167%, 45.7083% 11.25%, 46.2583% 10.375%, 46.2583% 10.375%, 46.9333% 9.5417%, 47.7583% 8.925%, 48.675% 8.5167%, 49.65% 8.3333%, 50.6417% 8.3667%, 51.6083% 8.6083%, 52.5083% 9.075%, 53.2917% 9.7583%, 53.9167% 10.625%, 54.4583% 11.4917%, 55.0083% 12.3583%, 55.55% 13.225%, 56.1% 14.0917%, 56.6417% 14.9667%, 57.1917% 15.8333%) padding-box;--ex-poly-9-sided-cookie: polygon(59.4917% 12.65%, 60.2083% 13.175%, 60.9583% 13.6417%, 61.7333% 14.0667%, 62.5333% 14.4417%, 63.3583% 14.7583%, 64.2% 15.0167%, 65.0583% 15.225%, 65.925% 15.375%, 66.8083% 15.475%, 67.65% 15.5083%, 68.6917% 15.525%, 69.4833% 15.5667%, 70.3833% 15.6667%, 71.2667% 15.8333%, 72.1333% 16.05%, 72.975% 16.325%, 73.7917% 16.65%, 74.5833% 17.0333%, 75.35% 17.4583%, 76.0833% 17.9333%, 76.7833% 18.45%, 77.4417% 19.0083%, 78.075% 19.6167%, 78.6583% 20.2583%, 79.2083% 20.9417%, 79.7083% 21.6583%, 80.1667% 22.4083%, 80.575% 23.2%, 80.9333% 24.0083%, 81.2417% 24.8583%, 81.4917% 25.725%, 81.6583% 26.4833%, 81.85% 27.5083%, 82.05% 28.3417%, 82.3% 29.1833%, 82.6167% 30.0167%, 82.975% 30.8167%, 83.3917% 31.5917%, 83.8583% 32.3417%, 84.3667% 33.0583%, 84.925% 33.7417%, 85.5333% 34.3917%, 86.1667% 34.9833%, 86.95% 35.6583%, 87.5167% 36.175%, 88.15% 36.825%, 88.7333% 37.5167%, 89.2667% 38.2333%, 89.75% 38.975%, 90.175% 39.7417%, 90.55% 40.5417%, 90.875% 41.35%, 91.1417% 42.1833%, 91.3583% 43.025%, 91.5167% 43.8833%, 91.6167% 44.75%, 91.6667% 45.6167%, 91.6583% 46.4917%, 91.5917% 47.3667%, 91.4667% 48.2333%, 91.2833% 49.1%, 91.05% 49.9583%, 90.75% 50.8083%, 90.3917% 51.6417%, 90.0333% 52.3417%, 89.525% 53.2583%, 89.1333% 54%, 88.775% 54.8083%, 88.4667% 55.6417%, 88.2167% 56.4833%, 88.025% 57.3417%, 87.8833% 58.2167%, 87.8% 59.0917%, 87.7833% 59.975%, 87.8167% 60.8583%, 87.9083% 61.7417%, 88.0667% 62.725%, 88.1833% 63.4917%, 88.2583% 64.4%, 88.275% 65.3%, 88.2333% 66.1917%, 88.1333% 67.075%, 87.975% 67.9417%, 87.7667% 68.7917%, 87.5% 69.625%, 87.175% 70.4417%, 86.8083% 71.225%, 86.3833% 71.9917%, 85.9167% 72.725%, 85.4% 73.425%, 84.8417% 74.1%, 84.2417% 74.7333%, 83.5917% 75.325%, 82.9% 75.8833%, 82.175% 76.4%, 81.4083% 76.8583%, 80.6083% 77.2833%, 79.8417% 77.6167%, 78.95% 77.9583%, 78.125% 78.2833%, 77.3167% 78.6667%, 76.5417% 79.0917%, 75.8% 79.575%, 75.0917% 80.0917%, 74.4167% 80.6667%, 73.7833% 81.275%, 73.1917% 81.925%, 72.6417% 82.6167%, 72.1333% 83.35%, 71.6417% 84.15%, 71.1917% 84.8917%, 70.7% 85.6083%, 70.1417% 86.325%, 69.5417% 86.9833%, 68.9083% 87.6083%, 68.2417% 88.1833%, 67.5333% 88.7083%, 66.8% 89.1833%, 66.0417% 89.6083%, 65.25% 89.9917%, 64.45% 90.3167%, 63.6167% 90.5917%, 62.775% 90.8083%, 61.9167% 90.975%, 61.05% 91.0833%, 60.175% 91.1417%, 59.2917% 91.1417%, 58.4% 91.075%, 57.5167% 90.9583%, 56.6333% 90.775%, 55.7667% 90.5417%, 54.9917% 90.2833%, 54.075% 89.9667%, 53.2167% 89.725%, 52.35% 89.55%, 51.475% 89.425%, 50.6% 89.3583%, 49.7167% 89.3417%, 48.8417% 89.3917%, 47.9583% 89.4917%, 47.0917% 89.6583%, 46.2333% 89.875%, 45.425% 90.1333%, 44.4583% 90.4667%, 43.6833% 90.7%, 42.8% 90.9%, 41.9167% 91.0417%, 41.0333% 91.125%, 40.15% 91.15%, 39.2667% 91.1167%, 38.3917% 91.025%, 37.5333% 90.875%, 36.6833% 90.675%, 35.85% 90.4167%, 35.0333% 90.1083%, 34.2417% 89.75%, 33.475% 89.3417%, 32.725% 88.8833%, 32.0167% 88.375%, 31.3333% 87.8167%, 30.6833% 87.2167%, 30.0667% 86.5667%, 29.5% 85.8667%, 28.9667% 85.1333%, 28.5583% 84.4833%, 28.0333% 83.6083%, 27.55% 82.875%, 27.0167% 82.1667%, 26.4333% 81.5%, 25.8167% 80.875%, 25.1583% 80.2917%, 24.4583% 79.75%, 23.725% 79.2583%, 22.9667% 78.8167%, 22.1667% 78.4167%, 21.3917% 78.0833%, 20.4083% 77.7167%, 19.6917% 77.4167%, 18.875% 77.0167%, 18.1% 76.5667%, 17.3583% 76.075%, 16.65% 75.5333%, 15.9917% 74.95%, 15.375% 74.3333%, 14.7917% 73.675%, 14.2667% 72.9833%, 13.775% 72.2583%, 13.3417% 71.5083%, 12.95% 70.725%, 12.6167% 69.925%, 12.3333% 69.1%, 12.1% 68.25%, 11.9167% 67.3917%, 11.8% 66.5167%, 11.7333% 65.625%, 11.7333% 64.725%, 11.7917% 63.825%, 11.8833% 63.05%, 12.0583% 62.0083%, 12.1583% 61.175%, 12.2167% 60.2917%, 12.2167% 59.4083%, 12.1583% 58.525%, 12.0333% 57.65%, 11.8667% 56.7917%, 11.6333% 55.9417%, 11.35% 55.1%, 11.0083% 54.2833%, 10.6083% 53.4917%, 10.1167% 52.6167%, 9.7583% 51.9333%, 9.375% 51.1083%, 9.0583% 50.2667%, 8.7917% 49.4083%, 8.5917% 48.5417%, 8.45% 47.675%, 8.3667% 46.8%, 8.3333% 45.925%, 8.3583% 45.0583%, 8.4417% 44.1917%, 8.5833% 43.3333%, 8.775% 42.4833%, 9.025% 41.65%, 9.325% 40.825%, 9.6833% 40.025%, 10.0917% 39.25%, 10.5583% 38.4917%, 11.0667% 37.7667%, 11.6333% 37.0667%, 12.25% 36.4083%, 12.8417% 35.85%, 13.6083% 35.1833%, 14.2417% 34.6167%, 14.8667% 33.9833%, 15.4417% 33.3083%, 15.9667% 32.6%, 16.45% 31.8667%, 16.8833% 31.1%, 17.2667% 30.3083%, 17.5917% 29.4833%, 17.875% 28.6417%, 18.0917% 27.7833%, 18.2833% 26.8333%, 18.4417% 26.0333%, 18.6667% 25.1667%, 18.9583% 24.3083%, 19.2917% 23.4833%, 19.6833% 22.6917%, 20.125% 21.925%, 20.6083% 21.1917%, 21.1417% 20.5%, 21.7167% 19.8417%, 22.3333% 19.225%, 22.9833% 18.6417%, 23.6667% 18.1083%, 24.3917% 17.6167%, 25.1417% 17.175%, 25.925% 16.7833%, 26.7333% 16.4333%, 27.5667% 16.1417%, 28.425% 15.9083%, 29.3% 15.725%, 30.2% 15.6%, 31.0583% 15.5333%, 31.9417% 15.5167%, 32.875% 15.4917%, 33.7583% 15.4167%, 34.6333% 15.2833%, 35.5% 15.1%, 36.35% 14.8583%, 37.175% 14.5583%, 37.9833% 14.2083%, 38.7667% 13.8%, 39.525% 13.35%, 40.2583% 12.8417%, 40.9583% 12.2917%, 40.9583% 12.2917%, 41.7% 11.6917%, 42.375% 11.2%, 43.1333% 10.7167%, 43.925% 10.2917%, 44.7333% 9.9167%, 45.5583% 9.6%, 46.4% 9.3417%, 47.25% 9.1333%, 48.1083% 8.9833%, 48.975% 8.8917%, 49.8417% 8.85%, 50.7167% 8.875%, 51.5833% 8.9417%, 52.45% 9.075%, 53.3% 9.2583%, 54.15% 9.5%, 54.975% 9.8%, 55.7917% 10.15%, 56.5833% 10.5583%, 57.3583% 11.025%, 58.1083% 11.5417%, 58.7167% 12.025%) padding-box;--ex-poly-pentagon: polygon(59.3167% 12.6083%, 60.0167% 13.1167%, 60.7167% 13.625%, 61.4167% 14.1333%, 62.1167% 14.65%, 62.8167% 15.1583%, 63.5167% 15.6667%, 64.225% 16.175%, 64.925% 16.6833%, 65.625% 17.1917%, 66.325% 17.7%, 67.025% 18.2083%, 67.725% 18.725%, 68.425% 19.2333%, 69.1333% 19.7417%, 69.8333% 20.25%, 70.5333% 20.7583%, 71.2333% 21.2667%, 71.9333% 21.775%, 72.6333% 22.2833%, 73.3333% 22.8%, 74.0417% 23.3083%, 74.7417% 23.8167%, 75.4417% 24.325%, 76.1417% 24.8333%, 76.8417% 25.3417%, 77.5417% 25.85%, 78.2417% 26.3667%, 78.95% 26.875%, 79.65% 27.3833%, 80.35% 27.8917%, 81.05% 28.4%, 81.75% 28.9083%, 82.45% 29.4167%, 83.15% 29.925%, 83.85% 30.4417%, 84.5583% 30.95%, 85.2583% 31.4583%, 85.9583% 32.0083%, 86.625% 32.6%, 87.25% 33.2083%, 87.8333% 33.8583%, 88.375% 34.5333%, 88.8833% 35.225%, 89.35% 35.95%, 89.775% 36.6917%, 90.1583% 37.4583%, 90.5% 38.2417%, 90.8% 39.0417%, 91.0583% 39.8583%, 91.2667% 40.6833%, 91.4333% 41.525%, 91.5583% 42.3667%, 91.6333% 43.225%, 91.6667% 44.0833%, 91.65% 44.95%, 91.5833% 45.8167%, 91.475% 46.6833%, 91.3167% 47.5417%, 91.1% 48.4083%, 90.8417% 49.2583%, 90.575% 50.075%, 90.3083% 50.9%, 90.0417% 51.725%, 89.775% 52.55%, 89.5083% 53.375%, 89.2417% 54.2%, 88.9667% 55.025%, 88.7% 55.85%, 88.4333% 56.675%, 88.1667% 57.5%, 87.9% 58.325%, 87.6333% 59.1417%, 87.3667% 59.9667%, 87.0917% 60.7917%, 86.825% 61.6167%, 86.5583% 62.4417%, 86.2917% 63.2667%, 86.025% 64.0917%, 85.7583% 64.9167%, 85.4917% 65.7417%, 85.2167% 66.5667%, 84.95% 67.3917%, 84.6833% 68.2083%, 84.4167% 69.0333%, 84.15% 69.8583%, 83.8833% 70.6833%, 83.6167% 71.5083%, 83.35% 72.3333%, 83.075% 73.1583%, 82.8083% 73.9833%, 82.5417% 74.8083%, 82.275% 75.6333%, 82.0083% 76.4583%, 81.7417% 77.275%, 81.475% 78.1%, 81.2% 78.925%, 80.925% 79.7583%, 80.6083% 80.5917%, 80.25% 81.4%, 79.85% 82.175%, 79.4083% 82.925%, 78.9333% 83.65%, 78.4167% 84.3417%, 77.8667% 85%, 77.2833% 85.625%, 76.675% 86.225%, 76.025% 86.7833%, 75.35% 87.3083%, 74.65% 87.7917%, 73.925% 88.2417%, 73.175% 88.6583%, 72.4% 89.025%, 71.6083% 89.35%, 70.8% 89.6417%, 69.9667% 89.8833%, 69.1167% 90.0833%, 68.2583% 90.2333%, 67.3833% 90.3333%, 66.5% 90.3917%, 65.6167% 90.4%, 64.75% 90.4%, 63.8833% 90.4%, 63.0167% 90.4%, 62.15% 90.4%, 61.2833% 90.4%, 60.4167% 90.4%, 59.55% 90.4%, 58.6833% 90.4%, 57.8167% 90.4%, 56.95% 90.4%, 56.0833% 90.4%, 55.2167% 90.4%, 54.35% 90.4%, 53.4833% 90.4%, 52.6167% 90.4%, 51.75% 90.4%, 50.8833% 90.4%, 50.0167% 90.4%, 49.15% 90.4%, 48.2833% 90.4%, 47.4167% 90.4%, 46.55% 90.4%, 45.6833% 90.4%, 44.8167% 90.4%, 43.95% 90.4%, 43.0833% 90.4%, 42.2167% 90.4%, 41.35% 90.4%, 40.4833% 90.4%, 39.6167% 90.4%, 38.75% 90.4%, 37.8833% 90.4%, 37.0167% 90.4%, 36.15% 90.4%, 35.2833% 90.4%, 34.4167% 90.4%, 33.5333% 90.3917%, 32.65% 90.3417%, 31.775% 90.2333%, 30.9083% 90.0833%, 30.0667% 89.8917%, 29.2333% 89.65%, 28.425% 89.3667%, 27.625% 89.0417%, 26.85% 88.6667%, 26.1% 88.2583%, 25.375% 87.8083%, 24.675% 87.325%, 24% 86.8%, 23.35% 86.2417%, 22.7333% 85.65%, 22.15% 85.025%, 21.6% 84.3667%, 21.0833% 83.675%, 20.6083% 82.95%, 20.1667% 82.2%, 19.7583% 81.425%, 19.4% 80.625%, 19.0833% 79.7917%, 18.8083% 78.9583%, 18.5417% 78.1333%, 18.275% 77.3083%, 18% 76.4833%, 17.7333% 75.6583%, 17.4667% 74.8333%, 17.2% 74.0167%, 16.9333% 73.1917%, 16.6667% 72.3667%, 16.4% 71.5417%, 16.125% 70.7167%, 15.8583% 69.8917%, 15.5917% 69.0667%, 15.325% 68.2417%, 15.0583% 67.4167%, 14.7917% 66.5917%, 14.525% 65.7667%, 14.25% 64.95%, 13.9833% 64.125%, 13.7167% 63.3%, 13.45% 62.475%, 13.1833% 61.65%, 12.9167% 60.825%, 12.65% 60%, 12.3833% 59.175%, 12.1083% 58.35%, 11.8417% 57.525%, 11.575% 56.7%, 11.3083% 55.8833%, 11.0417% 55.0583%, 10.775% 54.2333%, 10.5083% 53.4083%, 10.2333% 52.5833%, 9.9667% 51.7583%, 9.7% 50.9333%, 9.4333% 50.1083%, 9.1667% 49.2833%, 8.9083% 48.4333%, 8.6917% 47.575%, 8.5333% 46.7167%, 8.4167% 45.85%, 8.35% 44.9833%, 8.3333% 44.1167%, 8.3583% 43.2583%, 8.4333% 42.4%, 8.5583% 41.55%, 8.725% 40.7167%, 8.9333% 39.8833%, 9.1917% 39.075%, 9.4833% 38.275%, 9.825% 37.4917%, 10.2083% 36.725%, 10.6333% 35.975%, 11.1% 35.2583%, 11.6% 34.5583%, 12.15% 33.8833%, 12.7333% 33.2333%, 13.3583% 32.6167%, 14.0167% 32.0333%, 14.7167% 31.4833%, 15.4167% 30.9667%, 16.1167% 30.4583%, 16.825% 29.95%, 17.525% 29.4417%, 18.225% 28.925%, 18.925% 28.4167%, 19.625% 27.9083%, 20.325% 27.4%, 21.025% 26.8917%, 21.7333% 26.3833%, 22.4333% 25.875%, 23.1333% 25.3667%, 23.8333% 24.85%, 24.5333% 24.3417%, 25.2333% 23.8333%, 25.9333% 23.325%, 26.6333% 22.8167%, 27.3417% 22.3083%, 28.0417% 21.8%, 28.7417% 21.2917%, 29.4417% 20.775%, 30.1417% 20.2667%, 30.8417% 19.7583%, 31.5417% 19.25%, 32.25% 18.7417%, 32.95% 18.2333%, 33.65% 17.725%, 34.35% 17.2083%, 35.05% 16.7%, 35.75% 16.1917%, 36.45% 15.6833%, 37.1583% 15.175%, 37.8583% 14.6667%, 38.5583% 14.1583%, 39.2583% 13.65%, 39.9583% 13.1333%, 40.6583% 12.625%, 40.6583% 12.625%, 41.4% 12.125%, 42.15% 11.6667%, 42.925% 11.25%, 43.7167% 10.8833%, 44.525% 10.5667%, 45.3417% 10.2917%, 46.175% 10.0583%, 47.0083% 9.875%, 47.8583% 9.7417%, 48.7083% 9.6417%, 49.5583% 9.6%, 50.4083% 9.6%, 51.2667% 9.6417%, 52.1167% 9.7333%, 52.9583% 9.8667%, 53.8% 10.05%, 54.625% 10.2833%, 55.4417% 10.55%, 56.25% 10.875%, 57.0417% 11.2417%, 57.8167% 11.65%, 58.575% 12.1083%) padding-box;--ex-poly-pill: polygon(62.075% 8.875%, 62.9083% 9.0333%, 63.7333% 9.2083%, 64.5667% 9.4%, 65.3833% 9.6167%, 66.2% 9.8583%, 67.0167% 10.1083%, 67.825% 10.3833%, 68.625% 10.675%, 69.4167% 10.9917%, 70.2083% 11.325%, 70.9917% 11.6833%, 71.7667% 12.0583%, 72.5417% 12.45%, 73.3% 12.8583%, 74.0583% 13.2917%, 74.8% 13.75%, 75.5333% 14.2167%, 76.2667% 14.7167%, 76.9833% 15.225%, 77.6917% 15.7583%, 78.3833% 16.3083%, 79.075% 16.8833%, 79.75% 17.4667%, 80.4083% 18.0833%, 81.0667% 18.7083%, 81.7% 19.3583%, 82.3167% 20.0167%, 82.9167% 20.6917%, 83.4917% 21.375%, 84.05% 22.0667%, 84.5917% 22.775%, 85.1083% 23.4833%, 85.6083% 24.2083%, 86.0917% 24.9417%, 86.55% 25.6833%, 86.9917% 26.4333%, 87.4083% 27.1917%, 87.8083% 27.9583%, 88.1917% 28.7333%, 88.55% 29.5167%, 88.8917% 30.3%, 89.2167% 31.1%, 89.5167% 31.9%, 89.8% 32.7%, 90.0583% 33.5167%, 90.3% 34.3333%, 90.525% 35.15%, 90.725% 35.975%, 90.9083% 36.8%, 91.075% 37.6333%, 91.2167% 38.4667%, 91.3417% 39.3%, 91.4417% 40.1417%, 91.525% 40.9833%, 91.5917% 41.825%, 91.6333% 42.6667%, 91.6583% 43.5083%, 91.6667% 44.3583%, 91.65% 45.2%, 91.6167% 46.0417%, 91.5667% 46.8833%, 91.4917% 47.725%, 91.4% 48.5667%, 91.2833% 49.4083%, 91.15% 50.2417%, 91% 51.075%, 90.825% 51.9%, 90.6333% 52.725%, 90.4167% 53.55%, 90.1833% 54.3667%, 89.9333% 55.1833%, 89.6667% 55.9917%, 89.375% 56.7917%, 89.0583% 57.5917%, 88.7333% 58.3833%, 88.3833% 59.1667%, 88.0083% 59.9417%, 87.6167% 60.7167%, 87.2083% 61.475%, 86.7833% 62.2333%, 86.3333% 62.975%, 85.8583% 63.7167%, 85.375% 64.4417%, 84.8667% 65.1667%, 84.3333% 65.875%, 83.7917% 66.575%, 83.2167% 67.2583%, 82.6333% 67.9417%, 82.025% 68.6083%, 81.4% 69.2583%, 80.775% 69.8833%, 80.1667% 70.4917%, 79.5583% 71.1%, 78.95% 71.7167%, 78.3333% 72.325%, 77.725% 72.9333%, 77.1167% 73.5417%, 76.5083% 74.1583%, 75.8917% 74.7667%, 75.2833% 75.375%, 74.675% 75.9833%, 74.0667% 76.6%, 73.45% 77.2083%, 72.8417% 77.8167%, 72.2333% 78.425%, 71.625% 79.0417%, 71.0083% 79.65%, 70.4% 80.2583%, 69.7917% 80.8667%, 69.1583% 81.4917%, 68.5083% 82.1167%, 67.8333% 82.725%, 67.1583% 83.3083%, 66.4667% 83.875%, 65.7667% 84.4167%, 65.0583% 84.9417%, 64.3333% 85.45%, 63.6083% 85.9333%, 62.8667% 86.4%, 62.1167% 86.85%, 61.3667% 87.275%, 60.6% 87.6833%, 59.825% 88.0667%, 59.05% 88.4333%, 58.2583% 88.7833%, 57.4667% 89.1083%, 56.675% 89.4167%, 55.8667% 89.7083%, 55.0583% 89.975%, 54.2417% 90.225%, 53.425% 90.45%, 52.6% 90.6583%, 51.775% 90.85%, 50.95% 91.0167%, 50.1167% 91.1667%, 49.275% 91.3%, 48.4417% 91.4083%, 47.6% 91.5%, 46.7583% 91.575%, 45.9167% 91.625%, 45.075% 91.6583%, 44.225% 91.6667%, 43.3833% 91.6583%, 42.5417% 91.6333%, 41.7% 91.5833%, 40.8583% 91.5167%, 40.0167% 91.425%, 39.175% 91.325%, 38.3417% 91.1917%, 37.5083% 91.05%, 36.675% 90.8833%, 35.85% 90.6917%, 35.025% 90.4917%, 34.2083% 90.2667%, 33.3917% 90.0167%, 32.5833% 89.75%, 31.775% 89.4667%, 30.975% 89.1667%, 30.1833% 88.8417%, 29.4% 88.5%, 28.6167% 88.1333%, 27.8417% 87.75%, 27.075% 87.3417%, 26.325% 86.925%, 25.575% 86.4833%, 24.8333% 86.0167%, 24.1% 85.5333%, 23.375% 85.0333%, 22.6667% 84.5083%, 21.9583% 83.9667%, 21.2667% 83.4083%, 20.5917% 82.825%, 19.9167% 82.225%, 19.2583% 81.6%, 18.6167% 80.9667%, 17.9917% 80.3083%, 17.3833% 79.6417%, 16.7917% 78.9667%, 16.225% 78.275%, 15.675% 77.5833%, 15.15% 76.875%, 14.6333% 76.15%, 14.15% 75.425%, 13.675% 74.6833%, 13.225% 73.9417%, 12.8% 73.1833%, 12.3917% 72.425%, 12% 71.65%, 11.625% 70.875%, 11.275% 70.0917%, 10.9417% 69.3%, 10.6333% 68.5%, 10.3417% 67.7%, 10.0667% 66.8917%, 9.8167% 66.075%, 9.5833% 65.2583%, 9.375% 64.4333%, 9.1833% 63.6083%, 9.0083% 62.7833%, 8.85% 61.95%, 8.7167% 61.1167%, 8.6083% 60.275%, 8.5083% 59.4333%, 8.4417% 58.5917%, 8.3833% 57.75%, 8.35% 56.9083%, 8.3333% 56.0667%, 8.3417% 55.2167%, 8.3667% 54.375%, 8.4083% 53.5333%, 8.4667% 52.6917%, 8.5583% 51.85%, 8.6583% 51.0167%, 8.7833% 50.175%, 8.925% 49.3417%, 9.0833% 48.5083%, 9.2667% 47.6833%, 9.475% 46.8583%, 9.6917% 46.0417%, 9.9333% 45.225%, 10.2% 44.4083%, 10.475% 43.6083%, 10.7833% 42.8083%, 11.1% 42.0083%, 11.4417% 41.225%, 11.8% 40.4417%, 12.1833% 39.6667%, 12.5833% 38.9%, 13% 38.1417%, 13.4417% 37.3917%, 13.9% 36.65%, 14.3833% 35.9167%, 14.875% 35.1917%, 15.4% 34.475%, 15.9333% 33.775%, 16.4917% 33.0833%, 17.075% 32.4%, 17.6667% 31.725%, 18.2833% 31.0667%, 18.9167% 30.425%, 19.525% 29.8083%, 20.1417% 29.2%, 20.75% 28.5917%, 21.3583% 27.9833%, 21.9667% 27.3667%, 22.5833% 26.7583%, 23.1917% 26.15%, 23.8% 25.5417%, 24.4083% 24.925%, 25.025% 24.3167%, 25.6333% 23.7083%, 26.2417% 23.1%, 26.85% 22.4833%, 27.4667% 21.875%, 28.075% 21.2667%, 28.6833% 20.6583%, 29.2917% 20.0417%, 29.9083% 19.4333%, 30.5167% 18.825%, 30.5167% 18.825%, 31.1667% 18.1917%, 31.825% 17.575%, 32.5% 16.9833%, 33.1833% 16.4083%, 33.8833% 15.85%, 34.5833% 15.3167%, 35.3% 14.8%, 36.025% 14.3083%, 36.7583% 13.825%, 37.5083% 13.375%, 38.2583% 12.9333%, 39.0167% 12.5167%, 39.7833% 12.125%, 40.5583% 11.7417%, 41.3417% 11.3917%, 42.1333% 11.05%, 42.925% 10.7333%, 43.725% 10.4333%, 44.5333% 10.1583%, 45.35% 9.9%, 46.1667% 9.6583%, 46.9833% 9.4417%, 47.8083% 9.2417%, 48.6417% 9.0583%, 49.4667% 8.9%, 50.3% 8.7583%, 51.1417% 8.6417%, 51.9833% 8.5417%, 52.8167% 8.4583%, 53.6667% 8.4%, 54.5083% 8.3583%, 55.35% 8.3333%, 56.1917% 8.3333%, 57.0417% 8.35%, 57.8833% 8.3917%, 58.725% 8.45%, 59.5667% 8.525%, 60.4% 8.625%, 61.2417% 8.7417%) padding-box;--ex-poly-sunny: polygon(59.45% 14.4333%, 60.1167% 15.0167%, 60.7833% 15.6%, 61.6083% 16.3083%, 62.225% 16.8%, 62.8917% 17.2167%, 63.7% 17.575%, 64.5417% 17.825%, 65.2417% 17.9333%, 66.2% 18.0167%, 67.2% 18.0833%, 68.0833% 18.1417%, 68.975% 18.2%, 69.8583% 18.2667%, 70.7417% 18.325%, 71.6333% 18.3833%, 72.5167% 18.4417%, 72.5167% 18.4417%, 73.775% 18.5333%, 74.825% 18.6167%, 75.7083% 18.7167%, 76.4417% 18.85%, 77.0833% 19.025%, 77.7417% 19.3%, 78.5083% 19.75%, 79.2% 20.2917%, 79.8167% 20.925%, 80.35% 21.6333%, 80.775% 22.4167%, 81.0167% 23.0333%, 81.1833% 23.6917%, 81.3083% 24.45%, 81.4% 25.3583%, 81.4917% 26.45%, 81.575% 27.6583%, 81.6333% 28.5417%, 81.6917% 29.425%, 81.75% 30.3167%, 81.8167% 31.2%, 81.875% 32.0833%, 81.9333% 32.9667%, 82.0083% 34.0167%, 82.0833% 34.9083%, 82.2167% 35.6167%, 82.4917% 36.4583%, 82.875% 37.2583%, 83.2833% 37.8833%, 83.8083% 38.5333%, 84.5167% 39.35%, 85.1% 40.0167%, 85.6833% 40.6833%, 86.2667% 41.35%, 86.85% 42.025%, 87.4333% 42.6917%, 88.0167% 43.3583%, 88.775% 44.225%, 89.5083% 45.0833%, 90.1083% 45.8167%, 90.5833% 46.45%, 90.95% 47.0333%, 91.2167% 47.6%, 91.4833% 48.4417%, 91.6333% 49.3167%, 91.6667% 50.2%, 91.5833% 51.075%, 91.375% 51.9417%, 91.1083% 52.6583%, 90.8% 53.225%, 90.3917% 53.8333%, 89.8667% 54.5083%, 89.2083% 55.2833%, 88.4083% 56.2083%, 87.7667% 56.95%, 87.1833% 57.6167%, 86.6% 58.2833%, 86.0167% 58.95%, 85.4333% 59.625%, 84.85% 60.2917%, 84.225% 61%, 83.55% 61.7833%, 83.1083% 62.375%, 82.6917% 63.1%, 82.3583% 63.9167%, 82.15% 64.7167%, 82.05% 65.45%, 81.9667% 66.5167%, 81.9083% 67.4333%, 81.85% 68.3167%, 81.7833% 69.2%, 81.725% 70.0833%, 81.6667% 70.975%, 81.6083% 71.8583%, 81.5417% 72.8583%, 81.45% 74.0667%, 81.3667% 75.0667%, 81.2583% 75.9083%, 81.1167% 76.6167%, 80.9333% 77.2333%, 80.6% 77.9417%, 80.125% 78.7%, 79.5583% 79.375%, 78.9083% 79.9667%, 78.1833% 80.475%, 77.4083% 80.8667%, 76.8167% 81.075%, 76.1417% 81.225%, 75.3417% 81.3417%, 74.3917% 81.4333%, 73.25% 81.5167%, 72.125% 81.5917%, 71.2417% 81.6583%, 70.3583% 81.7167%, 69.475% 81.775%, 68.5833% 81.8333%, 67.7% 81.9%, 66.8167% 81.9583%, 65.7333% 82.0333%, 64.9167% 82.1167%, 64.175% 82.2833%, 63.3417% 82.5833%, 62.5583% 82.9917%, 61.975% 83.4%, 61.275% 83.9917%, 60.4917% 84.6667%, 59.825% 85.25%, 59.1583% 85.8417%, 58.4833% 86.425%, 57.8167% 87.0083%, 57.15% 87.5917%, 56.4833% 88.175%, 55.55% 88.9833%, 54.7333% 89.6833%, 54.025% 90.25%, 53.4% 90.6917%, 52.825% 91.025%, 52.2% 91.3%, 51.3417% 91.5417%, 50.4667% 91.6583%, 49.5833% 91.6667%, 48.7083% 91.55%, 47.85% 91.3167%, 47.2083% 91.05%, 46.6333% 90.7167%, 46.0167% 90.275%, 45.3167% 89.7167%, 44.5% 89.025%, 43.5583% 88.2083%, 42.8917% 87.625%, 42.225% 87.0417%, 41.5583% 86.4583%, 40.8833% 85.875%, 40.2167% 85.2917%, 39.55% 84.7083%, 38.775% 84.0333%, 38.0583% 83.4333%, 37.4917% 83.025%, 36.7083% 82.6083%, 35.875% 82.3%, 35.125% 82.125%, 34.325% 82.0333%, 33.2417% 81.9583%, 32.3583% 81.9%, 31.4667% 81.8417%, 30.5833% 81.7833%, 29.7% 81.7167%, 28.8083% 81.6583%, 27.925% 81.6%, 26.825% 81.525%, 25.675% 81.4417%, 24.7083% 81.35%, 23.9083% 81.2333%, 23.225% 81.0833%, 22.625% 80.8833%, 21.8667% 80.5%, 21.1333% 80%, 20.475% 79.4167%, 19.9% 78.7417%, 19.425% 77.9917%, 19.0833% 77.275%, 18.8917% 76.6583%, 18.75% 75.9583%, 18.6417% 75.125%, 18.55% 74.1333%, 18.4667% 72.9417%, 18.3917% 71.9167%, 18.3333% 71.025%, 18.275% 70.1417%, 18.2167% 69.2583%, 18.1583% 68.375%, 18.0917% 67.4833%, 18.0333% 66.6%, 17.95% 65.5083%, 17.8583% 64.7583%, 17.6583% 63.975%, 17.3333% 63.15%, 16.9167% 62.4083%, 16.4833% 61.825%, 15.825% 61.0583%, 15.1917% 60.3333%, 14.6083% 59.6667%, 14.025% 58.9917%, 13.4417% 58.325%, 12.8583% 57.6583%, 12.2667% 56.9917%, 11.65% 56.275%, 10.8333% 55.3417%, 10.175% 54.55%, 9.6333% 53.875%, 9.2167% 53.2667%, 8.9083% 52.6917%, 8.6333% 52%, 8.425% 51.1333%, 8.3333% 50.2583%, 8.3583% 49.375%, 8.5% 48.5%, 8.7667% 47.65%, 9.0333% 47.075%, 9.3917% 46.4917%, 9.8583% 45.8583%, 10.4417% 45.1333%, 11.175% 44.2833%, 11.9417% 43.4%, 12.525% 42.7333%, 13.1083% 42.0667%, 13.6917% 41.3917%, 14.275% 40.725%, 14.8583% 40.0583%, 15.4417% 39.3917%, 16.15% 38.5833%, 16.6917% 37.9167%, 17.1% 37.3083%, 17.4917% 36.5083%, 17.7667% 35.6667%, 17.9083% 34.9583%, 17.9917% 34.0833%, 18.0583% 33.025%, 18.1167% 32.1417%, 18.1833% 31.2583%, 18.2417% 30.3667%, 18.3% 29.4833%, 18.3583% 28.6%, 18.425% 27.7083%, 18.5% 26.525%, 18.5917% 25.425%, 18.6833% 24.5%, 18.8083% 23.7333%, 18.9667% 23.075%, 19.2% 22.4667%, 19.625% 21.6833%, 20.1417% 20.9667%, 20.75% 20.3333%, 21.4417% 19.7833%, 22.2083% 19.325%, 22.8833% 19.0333%, 23.5083% 18.8583%, 24.2417% 18.725%, 25.1083% 18.625%, 26.15% 18.5333%, 27.4% 18.45%, 28.3083% 18.3917%, 29.2% 18.325%, 30.0833% 18.2667%, 30.9667% 18.2083%, 31.8583% 18.15%, 32.7417% 18.0833%, 33.725% 18.0167%, 34.7083% 17.9417%, 35.4083% 17.8333%, 36.2417% 17.5917%, 37.0583% 17.2417%, 37.7333% 16.825%, 38.3417% 16.35%, 39.175% 15.6333%, 39.8417% 15.05%, 40.5083% 14.4667%, 41.175% 13.8833%, 41.85% 13.3%, 42.5167% 12.7167%, 43.1833% 12.1333%, 43.9833% 11.4417%, 44.875% 10.6667%, 45.6333% 10.0333%, 46.2917% 9.5333%, 46.8833% 9.1417%, 47.45% 8.85%, 48.225% 8.5833%, 49.0917% 8.4%, 49.975% 8.3333%, 50.85% 8.3917%, 51.725% 8.5667%, 52.5083% 8.8333%, 53.075% 9.1167%, 53.6667% 9.5%, 54.325% 10%, 55.075% 10.6167%, 55.9583% 11.3833%, 56.775% 12.0917%, 57.4417% 12.675%, 58.1083% 13.2583%, 58.775% 13.85%) padding-box;--ex-poly-4-sided-cookie: polygon(61.525% 10.1833%, 62.5833% 9.75%, 63.6333% 9.3833%, 64.6833% 9.075%, 65.7333% 8.8167%, 66.7833% 8.6167%, 67.825% 8.4667%, 68.8583% 8.375%, 69.8833% 8.3333%, 70.9% 8.3417%, 71.9% 8.4%, 72.9% 8.5083%, 73.8833% 8.6667%, 74.85% 8.8583%, 75.8083% 9.1083%, 76.7417% 9.3917%, 77.6667% 9.725%, 78.5667% 10.0917%, 79.45% 10.5%, 80.3083% 10.95%, 81.15% 11.4333%, 81.9667% 11.9583%, 82.7583% 12.5167%, 83.525% 13.1083%, 84.2667% 13.7333%, 84.9833% 14.3833%, 85.6667% 15.075%, 86.3167% 15.7833%, 86.9333% 16.525%, 87.525% 17.3%, 88.0833% 18.0917%, 88.6% 18.9083%, 89.0833% 19.75%, 89.525% 20.6167%, 89.9333% 21.5%, 90.3% 22.4%, 90.6333% 23.325%, 90.9167% 24.2667%, 91.15% 25.2167%, 91.35% 26.1917%, 91.5% 27.175%, 91.6% 28.1667%, 91.6583% 29.175%, 91.6667% 30.1917%, 91.6167% 31.225%, 91.525% 32.2583%, 91.375% 33.2917%, 91.1667% 34.3417%, 90.9083% 35.3917%, 90.5917% 36.4417%, 90.2167% 37.5%, 89.7917% 38.5417%, 89.3833% 39.4667%, 88.9833% 40.3917%, 88.5833% 41.325%, 88.1917% 42.2667%, 87.85% 43.225%, 87.55% 44.1917%, 87.3% 45.175%, 87.1% 46.1667%, 86.9417% 47.1583%, 86.8333% 48.1583%, 86.7667% 49.1583%, 86.7583% 50.1583%, 86.7833% 51.1667%, 86.8667% 52.1667%, 86.9917% 53.1667%, 87.1583% 54.1583%, 87.375% 55.1417%, 87.6417% 56.1167%, 87.9583% 57.0833%, 88.3167% 58.0417%, 88.7083% 58.975%, 89.1167% 59.9083%, 89.5167% 60.8333%, 89.9333% 61.7917%, 90.3417% 62.8417%, 90.7% 63.9%, 91% 64.95%, 91.2417% 66%, 91.425% 67.0417%, 91.5583% 68.0833%, 91.6417% 69.1083%, 91.6667% 70.1333%, 91.6417% 71.15%, 91.575% 72.15%, 91.4583% 73.15%, 91.2917% 74.125%, 91.0833% 75.0917%, 90.825% 76.0417%, 90.525% 76.975%, 90.1917% 77.8917%, 89.8083% 78.7917%, 89.3917% 79.6667%, 88.9333% 80.525%, 88.4333% 81.3583%, 87.9083% 82.1667%, 87.3417% 82.9583%, 86.7417% 83.7167%, 86.1083% 84.45%, 85.45% 85.1583%, 84.75% 85.8333%, 84.0333% 86.475%, 83.2833% 87.0917%, 82.5083% 87.6667%, 81.7083% 88.2167%, 80.8833% 88.725%, 80.0333% 89.2%, 79.1667% 89.6333%, 78.275% 90.0333%, 77.3667% 90.3917%, 76.4417% 90.7083%, 75.5% 90.975%, 74.5417% 91.2083%, 73.5667% 91.3917%, 72.575% 91.5333%, 71.575% 91.625%, 70.5667% 91.6667%, 69.55% 91.6583%, 68.525% 91.6%, 67.4833% 91.4917%, 66.4417% 91.325%, 65.4% 91.1083%, 64.35% 90.8333%, 63.2917% 90.5%, 62.2417% 90.1167%, 61.225% 89.6917%, 60.3% 89.2833%, 59.375% 88.8833%, 58.4417% 88.4833%, 57.4917% 88.1%, 56.5333% 87.7667%, 55.5583% 87.4833%, 54.575% 87.25%, 53.5917% 87.0583%, 52.5917% 86.9083%, 51.5917% 86.8167%, 50.5917% 86.7583%, 49.5833% 86.7583%, 48.5833% 86.8%, 47.5833% 86.8917%, 46.5833% 87.025%, 45.5917% 87.2083%, 44.6083% 87.4417%, 43.6333% 87.7167%, 42.675% 88.0417%, 41.725% 88.4083%, 40.7917% 88.8167%, 39.8667% 89.2167%, 38.9333% 89.6167%, 37.95% 90.0417%, 36.8917% 90.4417%, 35.8417% 90.7833%, 34.7833% 91.0667%, 33.7417% 91.2917%, 32.7% 91.4667%, 31.6583% 91.5833%, 30.6333% 91.65%, 29.6083% 91.6667%, 28.6% 91.6333%, 27.6% 91.55%, 26.6083% 91.4167%, 25.6333% 91.2417%, 24.6667% 91.025%, 23.725% 90.7583%, 22.7917% 90.45%, 21.8833% 90.1%, 20.9917% 89.7083%, 20.1167% 89.275%, 19.2667% 88.8083%, 18.4333% 88.3083%, 17.6333% 87.7667%, 16.85% 87.1917%, 16.1% 86.5833%, 15.375% 85.95%, 14.675% 85.275%, 14.0083% 84.575%, 13.3667% 83.85%, 12.7667% 83.0917%, 12.1917% 82.3083%, 11.6583% 81.5%, 11.15% 80.675%, 10.6917% 79.8167%, 10.2583% 78.95%, 9.875% 78.05%, 9.525% 77.1417%, 9.225% 76.2083%, 8.9583% 75.2583%, 8.7417% 74.3%, 8.5667% 73.3167%, 8.4417% 72.3333%, 8.3667% 71.325%, 8.3333% 70.3167%, 8.35% 69.2917%, 8.425% 68.2667%, 8.55% 67.225%, 8.725% 66.1833%, 8.9583% 65.1333%, 9.2417% 64.0833%, 9.5917% 63.0333%, 9.9917% 61.975%, 10.4083% 60.9917%, 10.8167% 60.0667%, 11.2167% 59.1417%, 11.6167% 58.2083%, 11.9833% 57.2583%, 12.3083% 56.2917%, 12.575% 55.3167%, 12.8083% 54.3333%, 12.9833% 53.3417%, 13.1167% 52.3417%, 13.2% 51.3417%, 13.2417% 50.3417%, 13.2333% 49.3333%, 13.1833% 48.3333%, 13.0833% 47.3333%, 12.9333% 46.3417%, 12.7333% 45.35%, 12.4917% 44.3667%, 12.2083% 43.3917%, 11.875% 42.4333%, 11.4917% 41.4833%, 11.0833% 40.5583%, 10.6833% 39.6333%, 10.2833% 38.7083%, 9.85% 37.6833%, 9.4667% 36.625%, 9.1417% 35.575%, 8.875% 34.525%, 8.6583% 33.4833%, 8.5% 32.4417%, 8.3917% 31.4%, 8.3417% 30.375%, 8.3417% 29.3583%, 8.3833% 28.35%, 8.475% 27.35%, 8.6167% 26.3667%, 8.8083% 25.3917%, 9.0417% 24.4333%, 9.3167% 23.4917%, 9.6333% 22.5667%, 10% 21.6583%, 10.4% 20.7667%, 10.8333% 19.9%, 11.3083% 19.0583%, 11.825% 18.2333%, 12.375% 17.4333%, 12.9583% 16.6583%, 13.575% 15.9167%, 14.2167% 15.1917%, 14.9% 14.5083%, 15.6% 13.8417%, 16.3417% 13.2167%, 17.1% 12.6167%, 17.8917% 12.0583%, 18.7% 11.525%, 19.5417% 11.0333%, 20.4% 10.575%, 21.275% 10.1583%, 22.175% 9.7833%, 23.0917% 9.45%, 24.025% 9.15%, 24.9833% 8.9%, 25.95% 8.6917%, 26.925% 8.5333%, 27.9167% 8.4167%, 28.925% 8.35%, 29.9417% 8.3333%, 30.9667% 8.3667%, 31.9917% 8.45%, 33.0333% 8.5833%, 34.075% 8.775%, 35.125% 9.025%, 36.175% 9.325%, 37.2333% 9.6833%, 38.2833% 10.1%, 39.2333% 10.5083%, 40.1667% 10.9167%, 41.0917% 11.3167%, 42.025% 11.7167%, 42.9833% 12.0667%, 43.95% 12.375%, 44.925% 12.6417%, 45.9167% 12.8583%, 46.9083% 13.025%, 47.9083% 13.1417%, 48.9083% 13.2167%, 49.9083% 13.25%, 50.9167% 13.225%, 51.9167% 13.1583%, 52.9167% 13.05%, 53.9083% 12.8917%, 54.9% 12.6833%, 55.875% 12.425%, 56.8417% 12.125%, 57.8% 11.7833%, 58.7417% 11.3917%, 59.675% 10.9833%, 60.6% 10.5833%, 61.525% 10.1833%) padding-box;--ex-poly-oval: polygon(68.575% 8.3583%, 69.3417% 8.4%, 70.1% 8.4583%, 70.85% 8.5333%, 71.6% 8.625%, 72.3333% 8.7417%, 73.0583% 8.8667%, 73.7833% 9.0167%, 74.4917% 9.1833%, 75.1917% 9.3667%, 75.8833% 9.575%, 76.5583% 9.7917%, 77.2333% 10.0333%, 77.8917% 10.2917%, 78.5417% 10.5667%, 79.175% 10.8667%, 79.8% 11.1833%, 80.4167% 11.5167%, 81.025% 11.8667%, 81.6083% 12.2417%, 82.1917% 12.625%, 82.7583% 13.0417%, 83.3083% 13.4667%, 83.85% 13.9167%, 84.375% 14.3833%, 84.8833% 14.8667%, 85.375% 15.375%, 85.8583% 15.8917%, 86.3083% 16.425%, 86.75% 16.9667%, 87.1667% 17.525%, 87.5667% 18.1%, 87.95% 18.6833%, 88.3083% 19.275%, 88.6583% 19.8833%, 88.975% 20.5083%, 89.2833% 21.1417%, 89.5667% 21.7833%, 89.8417% 22.4417%, 90.0917% 23.1%, 90.3167% 23.775%, 90.5333% 24.4667%, 90.725% 25.1583%, 90.9% 25.8667%, 91.0583% 26.575%, 91.2% 27.3%, 91.3167% 28.0333%, 91.425% 28.775%, 91.5083% 29.525%, 91.575% 30.275%, 91.625% 31.0417%, 91.65% 31.8167%, 91.6667% 32.5917%, 91.6583% 33.375%, 91.6417% 34.1667%, 91.6% 34.9667%, 91.5417% 35.7667%, 91.4667% 36.575%, 91.375% 37.3917%, 91.2667% 38.2083%, 91.1417% 39.0333%, 91% 39.8583%, 90.8333% 40.6917%, 90.6583% 41.5333%, 90.4583% 42.3667%, 90.25% 43.2167%, 90.0167% 44.0583%, 89.775% 44.9083%, 89.5083% 45.7583%, 89.2333% 46.6083%, 88.9333% 47.4667%, 88.625% 48.325%, 88.2917% 49.1833%, 87.9417% 50.0417%, 87.5833% 50.9%, 87.2083% 51.7583%, 86.8083% 52.625%, 86.4% 53.4833%, 85.9667% 54.3417%, 85.525% 55.2%, 85.0667% 56.0583%, 84.5917% 56.9167%, 84.1% 57.775%, 83.5917% 58.625%, 83.0667% 59.475%, 82.525% 60.325%, 81.975% 61.175%, 81.4% 62.0167%, 80.8167% 62.8583%, 80.2167% 63.6917%, 79.6% 64.525%, 78.9667% 65.3583%, 78.3167% 66.1833%, 77.65% 67%, 76.975% 67.8167%, 76.2833% 68.625%, 75.575% 69.4333%, 74.85% 70.225%, 74.1083% 71.0167%, 73.3583% 71.8083%, 72.5833% 72.5833%, 72.5833% 72.5833%, 71.8083% 73.3583%, 71.0167% 74.1083%, 70.225% 74.85%, 69.4333% 75.575%, 68.625% 76.2833%, 67.8167% 76.975%, 67% 77.65%, 66.1833% 78.3167%, 65.3583% 78.9667%, 64.525% 79.6%, 63.6917% 80.2167%, 62.8583% 80.8167%, 62.0167% 81.4%, 61.175% 81.975%, 60.325% 82.525%, 59.475% 83.0667%, 58.625% 83.5917%, 57.775% 84.1%, 56.9167% 84.5917%, 56.0583% 85.0667%, 55.2% 85.525%, 54.3417% 85.9667%, 53.4833% 86.4%, 52.625% 86.8083%, 51.7583% 87.2083%, 50.9% 87.5833%, 50.0417% 87.9417%, 49.1833% 88.2917%, 48.325% 88.625%, 47.4667% 88.9333%, 46.6083% 89.2333%, 45.7583% 89.5083%, 44.9083% 89.775%, 44.0583% 90.0167%, 43.2167% 90.25%, 42.3667% 90.4583%, 41.5333% 90.6583%, 40.6917% 90.8333%, 39.8583% 91%, 39.0333% 91.1417%, 38.2083% 91.2667%, 37.3917% 91.375%, 36.575% 91.4667%, 35.7667% 91.5417%, 34.9667% 91.6%, 34.1667% 91.6417%, 33.375% 91.6583%, 32.5917% 91.6667%, 31.8167% 91.65%, 31.0417% 91.625%, 30.275% 91.575%, 29.525% 91.5083%, 28.775% 91.425%, 28.0333% 91.3167%, 27.3% 91.2%, 26.575% 91.0583%, 25.8667% 90.9%, 25.1583% 90.725%, 24.4667% 90.5333%, 23.775% 90.3167%, 23.1% 90.0917%, 22.4417% 89.8417%, 21.7833% 89.5667%, 21.1417% 89.2833%, 20.5083% 88.975%, 19.8833% 88.6583%, 19.275% 88.3083%, 18.6833% 87.95%, 18.1% 87.5667%, 17.525% 87.1667%, 16.9667% 86.75%, 16.425% 86.3083%, 15.8917% 85.8583%, 15.375% 85.375%, 14.8667% 84.8833%, 14.3833% 84.375%, 13.9167% 83.85%, 13.4667% 83.3083%, 13.0417% 82.7583%, 12.625% 82.1917%, 12.2417% 81.6083%, 11.8667% 81.025%, 11.5167% 80.4167%, 11.1833% 79.8%, 10.8667% 79.175%, 10.5667% 78.5417%, 10.2917% 77.8917%, 10.0333% 77.2333%, 9.7917% 76.5583%, 9.575% 75.8833%, 9.3667% 75.1917%, 9.1833% 74.4917%, 9.0167% 73.7833%, 8.8667% 73.0583%, 8.7417% 72.3333%, 8.625% 71.6%, 8.5333% 70.85%, 8.4583% 70.1%, 8.4% 69.3417%, 8.3583% 68.575%, 8.3417% 67.8%, 8.3333% 67.0167%, 8.35% 66.225%, 8.375% 65.4333%, 8.425% 64.6333%, 8.4917% 63.825%, 8.575% 63.0167%, 8.675% 62.2%, 8.7917% 61.375%, 8.9333% 60.55%, 9.0833% 59.725%, 9.25% 58.8917%, 9.4417% 58.05%, 9.6417% 57.2083%, 9.8667% 56.3667%, 10.1% 55.5167%, 10.3583% 54.6667%, 10.625% 53.8167%, 10.9167% 52.9583%, 11.2167% 52.1083%, 11.5417% 51.25%, 11.875% 50.3917%, 12.2333% 49.525%, 12.6% 48.6667%, 12.9917% 47.8083%, 13.3917% 46.95%, 13.8167% 46.0917%, 14.25% 45.225%, 14.7% 44.3667%, 15.1667% 43.5083%, 15.65% 42.6583%, 16.15% 41.8%, 16.6667% 40.95%, 17.2% 40.1%, 17.75% 39.25%, 18.3083% 38.4083%, 18.8917% 37.5583%, 19.4833% 36.725%, 20.0917% 35.8917%, 20.7167% 35.0583%, 21.3583% 34.2333%, 22.0167% 33.4083%, 22.6833% 32.5917%, 23.375% 31.775%, 24.075% 30.975%, 24.7917% 30.1667%, 25.5167% 29.375%, 26.2667% 28.5833%, 27.025% 27.8%, 27.8% 27.025%, 28.5833% 26.2667%, 29.375% 25.5167%, 30.1667% 24.7917%, 30.975% 24.075%, 31.775% 23.375%, 32.5917% 22.6833%, 33.4083% 22.0167%, 34.2333% 21.3583%, 35.0583% 20.7167%, 35.8917% 20.0917%, 36.725% 19.4833%, 37.5583% 18.8917%, 38.4083% 18.3083%, 39.25% 17.75%, 40.1% 17.2%, 40.95% 16.6667%, 41.8% 16.15%, 42.6583% 15.65%, 43.5083% 15.1667%, 44.3667% 14.7%, 45.225% 14.25%, 46.0917% 13.8167%, 46.95% 13.3917%, 47.8083% 12.9917%, 48.6667% 12.6%, 49.525% 12.2333%, 50.3917% 11.875%, 51.25% 11.5417%, 52.1083% 11.2167%, 52.9583% 10.9167%, 53.8167% 10.625%, 54.6667% 10.3583%, 55.5167% 10.1%, 56.3667% 9.8667%, 57.2083% 9.6417%, 58.05% 9.4417%, 58.8917% 9.25%, 59.725% 9.0833%, 60.55% 8.9333%, 61.375% 8.7917%, 62.2% 8.675%, 63.0167% 8.575%, 63.825% 8.4917%, 64.6333% 8.425%, 65.4333% 8.375%, 66.225% 8.35%, 67.0167% 8.3333%, 67.8% 8.3417%) padding-box;background:currentColor;scale:1.19;transform-origin:50% 50%;will-change:transform,clip-path;animation:ex-l-morph 4.55s infinite,ex-l-in 2.6s infinite,ex-l-out 4666ms linear infinite;animation-timing-function:linear(0 0%,.0019 .69%,.0075 1.37%,.0165 2.06%,.0295 2.79%,.0458 3.52%,.0661 4.3%,.0908 5.12%,.1184 5.94%,.1713 7.36%,.2393 9%,.3139 10.69%,.4766 14.26%,.5482 15.86%,.621 17.55%,.6861 19.15%,.7536 20.93%,.8135 22.66%,.8673 24.4%,.9136 26.09%,.9362 27%,.958 27.96%,.977 28.88%,.9952 29.84%,1.0262 31.76%,1.0397 32.76%,1.0516 33.77%,1.0707 35.82%,1.0841 37.97%,1.0921 40.25%,1.0948 42.72%,1.0916 45.69%,1 45.69%,1 100%),linear(0 0%,.0019 .69%,.0075 1.37%,.0165 2.06%,.0295 2.79%,.0458 3.52%,.0661 4.3%,.0908 5.12%,.1184 5.94%,.1713 7.36%,.2393 9%,.3139 10.69%,.4766 14.26%,.5482 15.86%,.621 17.55%,.6861 19.15%,.7536 20.93%,.8135 22.66%,.8673 24.4%,.9136 26.09%,.9362 27%,.958 27.96%,.977 28.88%,.9952 29.84%,1.0262 31.76%,1.0397 32.76%,1.0516 33.77%,1.0707 35.82%,1.0841 37.97%,1.0921 40.25%,1.0948 42.72%,1.0916 45.69%,1 45.69%,1 100%),linear;clip-path:var(--ex-poly-soft-burst)}[data-ui=expressive] svg.animate-spin>*{display:none}@keyframes ex-l-morph{0%{clip-path:var(--ex-poly-soft-burst)}14.2857%{clip-path:var(--ex-poly-9-sided-cookie)}28.5714%{clip-path:var(--ex-poly-pentagon)}42.8571%{clip-path:var(--ex-poly-pill)}57.1429%{clip-path:var(--ex-poly-sunny)}71.4286%{clip-path:var(--ex-poly-4-sided-cookie)}85.7143%{clip-path:var(--ex-poly-oval)}to{clip-path:var(--ex-poly-soft-burst)}}@keyframes ex-l-in{0%{transform:rotate(0)}25%{transform:rotate(90deg)}50%{transform:rotate(180deg)}75%{transform:rotate(270deg)}to{transform:rotate(360deg)}}@keyframes ex-l-out{to{rotate:360deg}}@media(prefers-reduced-motion:reduce){[data-ui=expressive] svg.animate-spin{animation-timing-function:cubic-bezier(.34,.88,.34,1),cubic-bezier(.34,.88,.34,1),linear}}[data-ui=expressive] .divide-y>*{border-color:transparent!important}[data-ui=expressive] .bt-range[data-m3s]:not(.bt-range-v){background:none;--rng-h: 1.75rem}[data-ui=expressive] .bt-range-v[data-m3s]{background:none}[data-ui=expressive] .bt-range[data-m3s]::-webkit-slider-runnable-track{background:transparent}[data-ui=expressive] .bt-range[data-m3s]::-moz-range-track{background:transparent}[data-ui=expressive] .bt-range[data-m3s]::-webkit-slider-thumb{opacity:0}[data-ui=expressive] .bt-range[data-m3s]::-moz-range-thumb{opacity:0}[data-ui=expressive] .bt-m3s{--th: 16px;--hw: 4px;--g: 6px;--half: calc(var(--hw) / 2 + var(--g));--zp: 0px;--x: calc(var(--f) * var(--W));position:absolute;height:0;pointer-events:none;z-index:1}[data-ui=expressive] .bt-m3s[data-pressed]{--hw: 2px}[data-ui=expressive] .bt-m3s>i{position:absolute;top:calc(var(--th) / -2);height:var(--th);transition:width 0s,left 0s}[data-ui=expressive] .bt-m3s>.i0{left:0;width:max(0px,min(calc(var(--x) - var(--half)),var(--zp)));background:color-mix(in oklab,hsl(var(--accent)) 22%,hsl(var(--bg)));border-radius:9999px 2px 2px 9999px}[data-ui=expressive] .bt-m3s>.a{left:min(var(--zp),calc(var(--x) + var(--half)));width:max(0px,calc(max(var(--zp) - var(--x),var(--x) - var(--zp)) - var(--half)));background:var(--rng-fill);border-radius:9999px 2px 2px 9999px}[data-ui=expressive] .bt-m3s[data-c]>.a{border-radius:2px}[data-ui=expressive] .bt-m3s>.i{left:max(calc(var(--x) + var(--half)),var(--zp));right:0;background:color-mix(in oklab,hsl(var(--accent)) 22%,hsl(var(--bg)));border-radius:2px 9999px 9999px 2px}[data-ui=expressive] .bt-m3s>.h{left:calc(var(--x) - var(--hw) / 2);width:var(--hw);top:-14px;height:28px;border-radius:9999px;background:var(--rng-fill);transition:width .24s var(--ex-def),left 0s}[data-ui=expressive] .bt-m3s.v{--y: calc(var(--f) * var(--H));width:0;height:var(--H)}[data-ui=expressive] .bt-m3s.v>i{top:auto;left:calc(var(--th) / -2);width:var(--th);height:auto}[data-ui=expressive] .bt-m3s.v>.i0{bottom:0;left:calc(var(--th) / -2);height:max(0px,min(calc(var(--y) - var(--half)),var(--zp)));width:var(--th);border-radius:2px 2px 9999px 9999px}[data-ui=expressive] .bt-m3s.v>.a{left:calc(var(--th) / -2);bottom:min(var(--zp),calc(var(--y) + var(--half)));height:max(0px,calc(max(var(--zp) - var(--y),var(--y) - var(--zp)) - var(--half)));width:var(--th);border-radius:2px}[data-ui=expressive] .bt-m3s.v>.i{left:calc(var(--th) / -2);width:var(--th);bottom:max(calc(var(--y) + var(--half)),var(--zp));top:0;right:auto;border-radius:9999px 9999px 2px 2px}[data-ui=expressive] .bt-m3s.v>.h{left:-14px;width:28px;top:auto;bottom:calc(var(--y) - var(--hw) / 2);height:var(--hw);transition:height .24s var(--ex-def),bottom 0s}[data-ui=expressive] .bt-m3s-v{position:fixed;z-index:99999;pointer-events:none;min-width:48px;height:44px;padding:0 12px;box-sizing:border-box;display:grid;place-items:center;border-radius:9999px;background:hsl(var(--fg));color:hsl(var(--bg));font:500 .95rem/1 inherit;font-variant-numeric:tabular-nums;transform:translate(-50%) scale(.4);transform-origin:50% 100%;opacity:0;transition:transform .24s var(--ex-def),opacity .12s linear}[data-ui=expressive] .bt-m3s-v.on{transform:translate(-50%) scale(1);opacity:1}[data-ui=expressive] .bt-m3s-v.vv{transform:translate(-100%,-50%) scale(.4);transform-origin:100% 50%}[data-ui=expressive] .bt-m3s-v.vv.on{transform:translate(-100%,-50%) scale(1)}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-m3s>.h,[data-ui=expressive] .bt-m3s-v{transition:none}}[data-ui=expressive] .bt-menu{background:var(--ex-s3, var(--menu-bg));border-radius:24px;padding:8px;box-shadow:0 8px 24px -4px #00000059,0 2px 6px #0003}[data-ui=expressive] .bt-menu:not(.bt-popover)>*:not(hr,[role=separator]),[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>*:not(hr,[role=separator]){min-height:44px;border-radius:6px;margin-block:1px;padding-inline:12px;font-size:.9rem;font-weight:500;letter-spacing:.01em;background:var(--ex-s2)}[data-ui=expressive] .bt-menu:not(.bt-popover)>:first-child,[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>:first-child{border-top-left-radius:16px;border-top-right-radius:16px}[data-ui=expressive] .bt-menu:not(.bt-popover)>:last-child,[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>:last-child{border-bottom-left-radius:16px;border-bottom-right-radius:16px}[data-ui=expressive] .bt-menu:not(.bt-popover)>*:is(:hover,:focus-visible),[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>*:is(:hover,:focus-visible){border-radius:24px!important;background:color-mix(in oklab,var(--ex-s2) 80%,hsl(var(--accent)))}[data-ui=expressive] .bt-menu:not(.bt-popover)>*:is([aria-selected=true],[aria-checked=true],[data-selected]),[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>*:is([aria-selected=true],[aria-checked=true],[data-selected]){background:var(--ex-pc);color:var(--ex-on-pc)}[data-ui=expressive] .bt-menu:not(.bt-popover)>*:active,[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>*:active{border-radius:10px!important}[data-ui=expressive] .bt-menu hr,[data-ui=expressive] .bt-menu [role=separator]{min-height:0;height:2px;margin:4px 14px;padding:0;border:0;border-radius:2px;background:hsl(var(--fg) / .14);opacity:1}[data-ui=expressive] .bt-menu:not(.bt-popover)>:is(hr,[role=separator]),[data-ui=expressive] .bt-menu:not(.bt-popover)>[data-glass-list]>:is(hr,[role=separator]){animation:none}[data-ui=expressive] .bt-ptransport{gap:2px}[data-ui=expressive] .bt-ptransport>.btn{border-radius:8px!important}[data-ui=expressive] .bt-ptransport>.btn:first-child{border-radius:1.5rem 8px 8px 1.5rem!important}[data-ui=expressive] .bt-ptransport>.btn[title=Next]{border-radius:8px 1.5rem 1.5rem 8px!important}[data-ui=expressive] .bt-ptransport>.btn[title=Queue]{margin-left:6px;border-radius:1.5rem!important}[data-ui=expressive] .bt-ptransport>.bt-play{border-radius:1.5rem!important}[data-ui=expressive] .bt-ptransport>.bt-play[data-playing]{border-radius:12px!important}[data-ui=expressive] .bt-ptransport>.btn{transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff),transform var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .bt-ptransport>.btn:first-child:hover{border-radius:1rem 4px 4px 1rem!important}[data-ui=expressive] .bt-ptransport>.btn[title=Next]:hover{border-radius:4px 1rem 1rem 4px!important}[data-ui=expressive] .bt-ptransport>.btn[title=Queue]:hover{border-radius:1rem!important}[data-ui=expressive] .bt-ptransport>.bt-play:not([data-playing]):hover{border-radius:1rem!important}[data-ui=expressive] .bt-ptransport>.bt-play[data-playing]:hover{border-radius:1.5rem!important}[data-ui=expressive] .bt-ptransport>.btn:active,[data-ui=expressive] .bt-ptransport>.btn:hover:active{border-radius:6px!important;transform:scale(.95)}[data-ui=expressive] .bt-btngroup>.btn[aria-pressed=true]{transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive]{--ex-round: "Google Sans Flex Variable", "Google Sans Flex", "Nunito", var(--font)}[data-ui=expressive] :is(.bt-ptitle,.bt-ptitle *,.bt-partist,.bt-partist *,.bt-times,.bt-now,.bt-now *:not(svg *)){font-family:var(--ex-round);font-variation-settings:"ROND" 100}[data-ui=expressive] .bt-ptitle{font-weight:650}@media(max-width:767px){[data-ui=expressive] .bt-pbar .bt-play{width:2.6rem;height:2.6rem;min-width:0;min-height:0}[data-ui=expressive] .bt-pbar .bt-play[data-playing]{width:3.2rem}[data-ui=expressive] .bt-pbar .bt-play svg{width:1.2rem;height:1.2rem}}[data-ui=expressive] .bt-menu.bt-popover[role=listbox]{padding:8px}[data-ui=expressive] .bt-menu>.overflow-y-auto,[data-ui=expressive] .bt-menu.bt-popover[role=listbox].overflow-y-auto{display:flex;flex-direction:column;gap:2px}[data-ui=expressive] .bt-menu.bt-popover[role=listbox].overflow-y-auto{padding:8px}[data-ui=expressive] .bt-menu [role=option]{min-height:44px;border-radius:6px;padding-inline:12px;font-size:.9rem;font-weight:500;letter-spacing:.01em;background:var(--ex-s2);transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-menu [role=option]:first-child{border-top-left-radius:16px;border-top-right-radius:16px}[data-ui=expressive] .bt-menu [role=option]:last-child{border-bottom-left-radius:16px;border-bottom-right-radius:16px}[data-ui=expressive] .bt-menu [role=option]:is(:hover,:focus-visible,.bt-select-hi){border-radius:24px;background:color-mix(in oklab,var(--ex-s2) 80%,hsl(var(--accent)))}[data-ui=expressive] .bt-menu [role=option][aria-selected=true]:not(.bt-select-hi):not(:hover){background:var(--ex-pc);color:var(--ex-on-pc)}[data-ui=expressive] .bt-menu [role=option]:active{border-radius:10px}[data-ui=expressive] :is(.card,.bt-window,.bt-menu,section,aside) h1{font-size:clamp(1.4rem,2.4vw,1.9rem);line-height:1.15;font-weight:800;letter-spacing:-.01em;font-stretch:100%;font-variation-settings:"wdth" 100}[data-ui=expressive] :is(.card,.bt-window,.bt-menu) h2{font-size:1.15rem;line-height:1.25;font-weight:700;font-stretch:100%;font-variation-settings:"wdth" 100}[data-ui=expressive] .bt-range{cursor:ew-resize}[data-ui=expressive] .bt-range-v{cursor:ns-resize}[data-ui=expressive] .card:has(>.divide-y .bt-row:not(.bt-row-flat)){background:transparent!important;border-color:transparent!important;box-shadow:none!important;overflow:visible!important}[data-ui=expressive] .divide-y>:first-child .bt-row:not(.bt-row-flat),[data-ui=expressive] .divide-y>.bt-row:first-child:not(.bt-row-flat){border-top-left-radius:22px!important;border-top-right-radius:22px!important}[data-ui=expressive] .divide-y>:last-child .bt-row:not(.bt-row-flat),[data-ui=expressive] .divide-y>.bt-row:last-child:not(.bt-row-flat){border-bottom-left-radius:22px!important;border-bottom-right-radius:22px!important}[data-ui=expressive] .bt-now-transport{--tr-in: 2rem}[data-ui=expressive] .bt-now-transport:has(.bt-now-play[data-playing]){--tr-in: 1rem}[data-ui=expressive] .bt-now-transport:has(.bt-now-play:active){--tr-in: .75rem}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport{--tr-in: 1.6rem}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport:has(.bt-now-play:active){--tr-in: 1rem}[data-ui=expressive] .bt-now-transport .btn:not(.bt-now-play){transition:border-radius var(--ex-def-ms, .3s) var(--ex-def, ease)}[data-ui=expressive] .bt-now-transport .btn:first-child:not(.bt-now-play){border-radius:2rem var(--tr-in) var(--tr-in) 2rem!important}[data-ui=expressive] .bt-now-transport .btn:last-child:not(.bt-now-play){border-radius:var(--tr-in) 2rem 2rem var(--tr-in)!important}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport .btn:first-child:not(.bt-now-play){border-radius:9999px var(--tr-in) var(--tr-in) 9999px!important}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport .btn:last-child:not(.bt-now-play){border-radius:var(--tr-in) 9999px 9999px var(--tr-in)!important}[data-ui=expressive] .bt-sortctl>.bt-select{background:var(--btn-bg);color:inherit;border:0;box-shadow:none;border-radius:var(--ex-outer) var(--ex-inner) var(--ex-inner) var(--ex-outer)!important}[data-ui=expressive] .bt-sortctl>.bt-select:hover{border-radius:12px!important}@media(max-width:767px){[data-ui=expressive] .bt-pprog{height:8px!important;background:transparent;overflow:visible;display:flex;align-items:center;padding:0 12px!important}[data-ui=expressive] .bt-pprog>.bt-pprog-fill{height:4px;border-radius:2px;background:hsl(var(--accent))}[data-ui=expressive] .bt-pprog[data-playing]>.bt-pprog-fill{height:8px;border-radius:0;margin-right:0;-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='10'%3E%3Cpath d='M-20 5 Q-10 2 0 5 Q10 8 20 5 Q30 2 40 5 Q50 8 60 5' fill='none' stroke='black' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='10'%3E%3Cpath d='M-20 5 Q-10 2 0 5 Q10 8 20 5 Q30 2 40 5 Q50 8 60 5' fill='none' stroke='black' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E");-webkit-mask-size:40px 8px;mask-size:40px 8px;-webkit-mask-repeat:repeat-x;mask-repeat:repeat-x;animation:ex-pw 1s linear infinite}@keyframes ex-pw{to{-webkit-mask-position-x:40px;mask-position-x:40px}}}[data-ui=expressive] .btn.bt-add:not(.btn-ghost){--ex-r: 9999px;border-radius:9999px;clip-path:none;transform:none;animation:none;transition:border-radius var(--ex-eff-ms) var(--ex-eff),background-color .16s,box-shadow var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .btn.bt-add:not(.btn-ghost):hover{border-radius:9999px;transform:none}[data-ui=expressive] .btn.bt-add:not(.btn-ghost):active{border-radius:8px;transform:none}[data-ui=expressive] .btn.bt-add:not(.btn-ghost)[aria-expanded=true]{border-radius:12px}[data-ui=expressive] .btn.bt-add:not(.btn-ghost)>svg{transition:transform var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .btn.bt-add:not(.btn-ghost)[aria-expanded=true]>svg{transform:rotate(135deg)}[data-ui=expressive] .btn.bt-add:not(.btn-ghost){position:relative;isolation:isolate;background:transparent!important;box-shadow:none!important;overflow:visible;transition:padding var(--ex-def-ms) var(--ex-def),min-width var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .btn.bt-add:not(.btn-ghost):before{content:"";position:absolute;inset:0;z-index:-1;background:hsl(var(--accent));border-radius:9999px;box-shadow:none;transition:border-radius var(--ex-eff-ms) var(--ex-eff),box-shadow var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .btn.bt-add:not(.btn-ghost):active:before{border-radius:8px}[data-ui=expressive] .btn.bt-add:not(.btn-ghost)>span{display:inline-block;max-width:6rem;overflow:hidden;white-space:nowrap;transition:max-width var(--ex-def-ms) var(--ex-def),opacity .16s,margin var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .btn.bt-add:not(.btn-ghost){padding:0!important;width:3rem;min-width:3rem;height:3rem;min-height:3rem;aspect-ratio:1;justify-content:center}[data-ui=expressive] .btn.bt-add:not(.btn-ghost)>span{max-width:0;opacity:0;margin-left:-.5rem}[data-ui=expressive] .btn.bt-add:not(.btn-ghost){--add-circle: 50% 0%, 53.27% .11%, 56.53% .43%, 59.75% .96%, 62.94% 1.7%, 66.07% 2.65%, 69.13% 3.81%, 72.11% 5.16%, 75% 6.7%, 77.78% 8.43%, 80.44% 10.33%, 82.97% 12.41%, 85.36% 14.64%, 87.59% 17.03%, 89.67% 19.56%, 91.57% 22.22%, 93.3% 25%, 94.84% 27.89%, 96.19% 30.87%, 97.35% 33.93%, 98.3% 37.06%, 99.04% 40.25%, 99.57% 43.47%, 99.89% 46.73%, 100% 50%, 99.89% 53.27%, 99.57% 56.53%, 99.04% 59.75%, 98.3% 62.94%, 97.35% 66.07%, 96.19% 69.13%, 94.84% 72.11%, 93.3% 75%, 91.57% 77.78%, 89.67% 80.44%, 87.59% 82.97%, 85.36% 85.36%, 82.97% 87.59%, 80.44% 89.67%, 77.78% 91.57%, 75% 93.3%, 72.11% 94.84%, 69.13% 96.19%, 66.07% 97.35%, 62.94% 98.3%, 59.75% 99.04%, 56.53% 99.57%, 53.27% 99.89%, 50% 100%, 46.73% 99.89%, 43.47% 99.57%, 40.25% 99.04%, 37.06% 98.3%, 33.93% 97.35%, 30.87% 96.19%, 27.89% 94.84%, 25% 93.3%, 22.22% 91.57%, 19.56% 89.67%, 17.03% 87.59%, 14.64% 85.36%, 12.41% 82.97%, 10.33% 80.44%, 8.43% 77.78%, 6.7% 75%, 5.16% 72.11%, 3.81% 69.13%, 2.65% 66.07%, 1.7% 62.94%, .96% 59.75%, .43% 56.53%, .11% 53.27%, 0% 50%, .11% 46.73%, .43% 43.47%, .96% 40.25%, 1.7% 37.06%, 2.65% 33.93%, 3.81% 30.87%, 5.16% 27.89%, 6.7% 25%, 8.43% 22.22%, 10.33% 19.56%, 12.41% 17.03%, 14.64% 14.64%, 17.03% 12.41%, 19.56% 10.33%, 22.22% 8.43%, 25% 6.7%, 27.89% 5.16%, 30.87% 3.81%, 33.93% 2.65%, 37.06% 1.7%, 40.25% .96%, 43.47% .43%, 46.73% .11%;--add-cookie: 50% .5%, 53.19% 1.33%, 56.11% 3.56%, 58.65% 6.49%, 60.91% 9.28%, 63.17% 11.19%, 65.78% 11.91%, 68.93% 11.6%, 72.6% 10.86%, 76.44% 10.43%, 79.93% 10.99%, 82.58% 12.85%, 84.11% 15.89%, 84.61% 19.64%, 84.55% 23.49%, 84.61% 26.87%, 85.42% 29.55%, 87.33% 31.59%, 90.24% 33.33%, 93.6% 35.2%, 96.6% 37.51%, 98.47% 40.36%, 98.75% 43.58%, 97.49% 46.89%, 95.2% 50%, 92.72% 52.8%, 90.87% 55.38%, 90.2% 58%, 90.72% 60.91%, 92.01% 64.26%, 93.28% 67.93%, 93.75% 71.57%, 92.87% 74.75%, 90.56% 77.1%, 87.17% 78.52%, 83.35% 79.25%, 79.81% 79.81%, 77.02% 80.81%, 75.1% 82.71%, 73.78% 85.6%, 72.6% 89.14%, 71.05% 92.68%, 68.82% 95.43%, 65.88% 96.79%, 62.49% 96.6%, 58.98% 95.15%, 55.68% 93.18%, 52.72% 91.54%, 50% 90.9%, 47.28% 91.54%, 44.32% 93.18%, 41.02% 95.15%, 37.51% 96.6%, 34.12% 96.79%, 31.18% 95.43%, 28.95% 92.68%, 27.4% 89.14%, 26.22% 85.6%, 24.9% 82.71%, 22.98% 80.81%, 20.19% 79.81%, 16.65% 79.25%, 12.83% 78.52%, 9.44% 77.1%, 7.13% 74.75%, 6.25% 71.57%, 6.72% 67.93%, 7.99% 64.26%, 9.28% 60.91%, 9.8% 58%, 9.13% 55.38%, 7.28% 52.8%, 4.8% 50%, 2.51% 46.89%, 1.25% 43.58%, 1.53% 40.36%, 3.4% 37.51%, 6.4% 35.2%, 9.76% 33.33%, 12.67% 31.59%, 14.58% 29.55%, 15.39% 26.87%, 15.45% 23.49%, 15.39% 19.64%, 15.89% 15.89%, 17.42% 12.85%, 20.07% 10.99%, 23.56% 10.43%, 27.4% 10.86%, 31.07% 11.6%, 34.22% 11.91%, 36.83% 11.19%, 39.09% 9.28%, 41.35% 6.49%, 43.89% 3.56%, 46.81% 1.33%}[data-ui=expressive] .btn.bt-add:not(.btn-ghost):before{border-radius:0;clip-path:polygon(var(--add-circle));rotate:0deg;scale:1;transition:clip-path .46s cubic-bezier(.3,0,.2,1),rotate .56s cubic-bezier(.3,0,.2,1),scale .2s var(--ex-eff)}[data-ui=expressive] .btn.bt-add:not(.btn-ghost)[aria-expanded=true]:before{clip-path:polygon(var(--add-cookie));rotate:100deg;scale:1.12;transition:clip-path .52s cubic-bezier(.34,1.56,.64,1),rotate .62s cubic-bezier(.34,1.56,.64,1),scale .32s cubic-bezier(.34,1.56,.64,1)}@keyframes ex-add-spin{to{transform:rotate(360deg)}}[data-ui=expressive] .btn.bt-add:not(.btn-ghost):before{animation:ex-add-spin 7s linear infinite;animation-play-state:paused}[data-ui=expressive] .btn.bt-add:not(.btn-ghost)[aria-expanded=true]:before{animation-play-state:running}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .btn.bt-add:not(.btn-ghost):before{animation:none}}[data-ui=expressive] .btn.bt-add:not(.btn-ghost):active:before{border-radius:0;scale:.9}[data-ui=expressive] .btn.bt-add:not(.btn-ghost)>svg{transition:transform .46s cubic-bezier(.3,0,.2,1)}[data-ui=expressive] .btn.bt-add:not(.btn-ghost)[aria-expanded=true]>svg{transition-timing-function:cubic-bezier(.34,1.56,.64,1)}[data-ui=expressive] .bt-btngroup>.bt-select[aria-expanded=true]{border-radius:6px!important}[data-ui=expressive] .bt-btngroup>:has(+.bt-select[aria-expanded=true]){border-top-right-radius:6px!important;border-bottom-right-radius:6px!important}[data-ui=expressive] .bt-btngroup>.bt-select[aria-expanded=true]+*{border-top-left-radius:6px!important;border-bottom-left-radius:6px!important}[data-ui=expressive] .bt-range[style*=--p0]:not(.bt-range-v):not([data-m3s])::-webkit-slider-runnable-track{background:linear-gradient(to right,var(--rng-track) 0 min(var(--p0, 50%),var(--p, 50%)),var(--rng-fill) min(var(--p0, 50%),var(--p, 50%)) max(var(--p0, 50%),var(--p, 50%)),var(--rng-track) max(var(--p0, 50%),var(--p, 50%)) 100%);border-radius:9999px}[data-ui=expressive] .bt-range[style*=--p0]:not(.bt-range-v):not([data-m3s])::-moz-range-track{background:linear-gradient(to right,var(--rng-track) 0 min(var(--p0, 50%),var(--p, 50%)),var(--rng-fill) min(var(--p0, 50%),var(--p, 50%)) max(var(--p0, 50%),var(--p, 50%)),var(--rng-track) max(var(--p0, 50%),var(--p, 50%)) 100%);border-radius:9999px}[data-ui=expressive] .bt-range[style*=--p0]:not(.bt-range-v):not([data-m3s])::-webkit-slider-thumb{width:1.2rem;height:1.2rem;margin-top:calc((var(--rng-h) - 1.2rem) / 2);border-radius:9999px;background:var(--rng-fill);box-shadow:none;border:0}[data-ui=expressive] .bt-range[style*=--p0]:not(.bt-range-v):not([data-m3s])::-moz-range-thumb{width:1.2rem;height:1.2rem;border-radius:9999px;background:var(--rng-fill);border:0}[data-ui=expressive] input[type=checkbox]{border-radius:5px;border:2px solid hsl(var(--fg) / .6);background:transparent;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}[data-ui=expressive] input[type=checkbox]:checked{background:hsl(var(--accent));border-color:hsl(var(--accent));border-radius:8px}[data-ui=expressive] input[type=checkbox]:hover:not(:disabled){border-color:hsl(var(--fg) / .9)}[data-ui=expressive] .bt-btngroup.bt-btngroup:not(.bt-triplay)>:is(.btn,.bt-select):hover+:is(.btn,.bt-select){border-top-left-radius:12px!important;border-bottom-left-radius:12px!important}[data-ui=expressive] .bt-btngroup.bt-btngroup:not(.bt-triplay)>:is(.btn,.bt-select):has(+:is(.btn,.bt-select):hover){border-top-right-radius:12px!important;border-bottom-right-radius:12px!important}[data-ui=expressive] .bt-btngroup.bt-btngroup:not(.bt-triplay)>:is(.btn,.bt-select):is(:active,[aria-expanded=true],[data-open])+:is(.btn,.bt-select){border-top-left-radius:6px!important;border-bottom-left-radius:6px!important}[data-ui=expressive] .bt-btngroup.bt-btngroup:not(.bt-triplay)>:is(.btn,.bt-select):has(+:is(.btn,.bt-select):is(:active,[aria-expanded=true],[data-open])){border-top-right-radius:6px!important;border-bottom-right-radius:6px!important}[data-ui=expressive] .bt-sortctl.bt-sortctl>.bt-select:hover{border-radius:var(--ex-outer) 12px 12px var(--ex-outer)!important}[data-ui=expressive] .bt-sortctl.bt-sortctl>.bt-select[aria-expanded=true]{border-radius:var(--ex-outer) 6px 6px var(--ex-outer)!important}[data-ui=expressive] .bt-btngroup>:is(.btn,.bt-select):is(:active,[aria-expanded=true],[data-open]){transform:none!important}[data-ui=expressive] .bt-cover[data-kind=artist]{border-radius:9999px!important}[data-ui=expressive] .bt-menu>[data-glass-list]{display:contents}@property --rot{syntax: "<angle>"; inherits: true; initial-value: 0deg;}[data-ui=expressive] .bt-range[aria-label=Seek]{--rng-h: 1.1rem;cursor:pointer}[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-thumb{width:0;height:1.6rem;margin-top:-.25rem;background:transparent;box-shadow:none;border:0}[data-ui=expressive] .bt-range[aria-label=Seek]::-moz-range-track{background:var(--rng-fill)}[data-ui=expressive] .bt-range[aria-label=Seek][data-m3seek]{background:none!important;box-shadow:none!important}[data-ui=expressive] .bt-range[aria-label=Seek][data-m3seek]::-webkit-slider-runnable-track{background:none!important;-webkit-mask-image:none!important;mask-image:none!important;animation:none!important;box-shadow:none!important;border:0!important}[data-ui=expressive] .bt-range[aria-label=Seek][data-m3seek]::-moz-range-track,[data-ui=expressive] .bt-range[aria-label=Seek][data-m3seek]::-moz-range-progress{background:none!important}[data-ui=expressive] .bt-range[aria-label=Seek][data-m3seek]::-webkit-slider-thumb,[data-ui=expressive] .bt-range[aria-label=Seek][data-m3seek]::-moz-range-thumb{background:transparent!important;box-shadow:none!important;border:0!important}[data-ui=expressive] .bt-m3seek{position:absolute;pointer-events:none;overflow:visible}[data-ui=expressive] .bt-m3seek .rest{stroke:color-mix(in oklab,hsl(var(--accent)) 22%,hsl(var(--bg)))}[data-ui=expressive] .bt-m3seek .played{stroke:var(--rng-fill)}[data-ui=expressive] .bt-m3seek .handle{fill:var(--rng-fill)}
` };

  // engine/src/packCss.ts
  var MAX_PACK_CSS = 6e5;
  function split(css2) {
    const out2 = [];
    let i = 0;
    const n = css2.length;
    while (i < n) {
      let head = "", depthP = 0, q = "";
      for (; i < n; i++) {
        const c = css2[i];
        if (q) {
          head += c;
          if (c === q) q = "";
          continue;
        }
        if (c === '"' || c === "'") {
          q = c;
          head += c;
          continue;
        }
        if (c === "(") depthP++;
        else if (c === ")") depthP--;
        if (depthP === 0 && (c === "{" || c === ";")) break;
        head += c;
      }
      if (i >= n) return head.trim() ? null : out2;
      if (css2[i] === ";") {
        i++;
        if (head.trim()) out2.push({ head: head.trim(), body: "", block: false });
        continue;
      }
      let depth = 1, body = "";
      q = "";
      i++;
      for (; i < n; i++) {
        const c = css2[i];
        if (q) {
          body += c;
          if (c === q) q = "";
          continue;
        }
        if (c === '"' || c === "'") {
          q = c;
          body += c;
          continue;
        }
        if (c === "{") depth++;
        if (c === "}") {
          depth--;
          if (depth === 0) break;
        }
        body += c;
      }
      if (depth !== 0) return null;
      i++;
      out2.push({ head: head.trim(), body, block: true });
    }
    return out2;
  }
  var topLevelCommas = (s) => {
    const parts = [];
    let d = 0, cur = "";
    for (const c of s) {
      if (c === "(" || c === "[") d++;
      else if (c === ")" || c === "]") d--;
      if (c === "," && d === 0) {
        parts.push(cur.trim());
        cur = "";
      } else cur += c;
    }
    parts.push(cur.trim());
    return parts.filter(Boolean);
  };
  var IMAGE_DATA = /^data:image\/(png|jpe?g|webp|gif|svg\+xml)[;,]/i;
  function checkDecl(prop, value, where, bad) {
    const p = prop.toLowerCase().trim(), v = value.trim();
    if (["content", "behavior", "-moz-binding"].includes(p)) bad.push(`${where}: "${p}" is not allowed in an imported pack`);
    if (p === "pointer-events") bad.push(`${where}: "pointer-events" is not allowed in an imported pack`);
    if (p === "position" && /\b(fixed|sticky)\b/i.test(v)) bad.push(`${where}: position: ${v} is not allowed in an imported pack`);
    if (p === "z-index") {
      const z = Number(v);
      if (!Number.isInteger(z) || z > 100 || z < -1) bad.push(`${where}: z-index ${v} is out of range (-1 to 100)`);
    }
    if (/expression\s*\(|javascript:|vbscript:/i.test(v)) bad.push(`${where}: script in a value`);
    for (const m of v.matchAll(/url\(\s*(["']?)(.*?)\1\s*\)/gi)) if (!IMAGE_DATA.test(m[2].trim())) bad.push(`${where}: url() may only hold an embedded image (data:image/...), not "${m[2].slice(0, 40)}"`);
    if (/image-set\(|-webkit-image-set\(/i.test(v) && /url\(\s*["']?(?!data:image)/i.test(v)) bad.push(`${where}: image-set() with an outside address`);
  }
  function checkBody(body, where, bad) {
    if (/[{}]/.test(body.replace(/"[^"]*"|'[^']*'/g, ""))) {
      bad.push(`${where}: nested rules are not allowed in an imported pack`);
      return;
    }
    let d = 0, cur = "";
    const decls = [];
    for (const c of body) {
      if (c === "(") d++;
      else if (c === ")") d--;
      if (c === ";" && d === 0) {
        decls.push(cur);
        cur = "";
      } else cur += c;
    }
    decls.push(cur);
    for (const raw of decls) {
      const t = raw.trim();
      if (!t) continue;
      const k = t.indexOf(":");
      if (k < 1) {
        bad.push(`${where}: "${t.slice(0, 40)}" is not a declaration`);
        continue;
      }
      checkDecl(t.slice(0, k), t.slice(k + 1), where, bad);
    }
  }
  function checkPackCss(css2, uiIds, themeIds, trusted) {
    const bad = [];
    if (css2.length > MAX_PACK_CSS) return [`the CSS is larger than ${MAX_PACK_CSS / 1e3} KB`];
    if (/<\/?[a-z!]/i.test(css2)) return ["the CSS contains HTML"];
    const plain = css2.replace(/\/\*[\s\S]*?\*\//g, "");
    if (trusted) return split(plain) ? [] : ["the CSS is not balanced"];
    if (/\\/.test(plain.replace(/"[^"]*"|'[^']*'/g, ""))) return ["backslash escapes are not allowed in an imported pack"];
    const scopes = [
      ...uiIds.flatMap((id) => [`[data-ui="${id}"]`, `[data-ui='${id}']`, `[data-ui=${id}]`]),
      ...themeIds.flatMap((id) => [`[data-theme="${id}"]`, `[data-theme='${id}']`, `[data-theme=${id}]`])
    ];
    const prefixes = scopes.flatMap((s) => [s, `:is(html, div)${s}`, `:is(html,div)${s}`, `html${s}`, `:root${s}`]);
    const names = [...uiIds, ...themeIds];
    const walk = (nodes, inKeyframes, depth) => {
      for (const nd of nodes) {
        if (nd.head.startsWith("@")) {
          const name = /^@([-\w]+)/.exec(nd.head)?.[1]?.toLowerCase() ?? "";
          if (!nd.block) {
            bad.push(`@${name} is not allowed in an imported pack`);
            continue;
          }
          if (["media", "supports"].includes(name)) {
            if (depth > 1) bad.push(`@${name} nested too deep`);
            const inner = split(nd.body);
            if (!inner) bad.push("unbalanced braces");
            else walk(inner, false, depth + 1);
            continue;
          }
          if (name === "keyframes" || name === "-webkit-keyframes") {
            const kf = nd.head.replace(/^@[-\w]+\s*/, "").replace(/["']/g, "");
            if (!names.some((id) => kf.startsWith(`${id}-`))) bad.push(`@keyframes ${kf}: the name has to start with one of the pack's ids and a dash (e.g. "${names[0] ?? "id"}-fade")`);
            const frames = split(nd.body);
            if (!frames) bad.push("unbalanced braces");
            else for (const f of frames) checkBody(f.body, `@keyframes ${kf}`, bad);
            continue;
          }
          bad.push(`@${name} is not allowed in an imported pack`);
          continue;
        }
        if (inKeyframes) continue;
        if (!nd.block) {
          bad.push(`"${nd.head.slice(0, 40)}" is not a rule`);
          continue;
        }
        for (const sel of topLevelCommas(nd.head)) if (!prefixes.some((p) => sel.startsWith(p))) bad.push(`"${sel.slice(0, 60)}" is not scoped to this pack's own looks`);
        checkBody(nd.body, nd.head.slice(0, 50), bad);
      }
    };
    const top = split(plain);
    if (!top) return ["the CSS is not balanced"];
    walk(top, false, 0);
    return [...new Set(bad)].slice(0, 12);
  }

  // engine/src/hash.ts
  function hashText(str, seed = 0) {
    let h1 = 3735928559 ^ seed, h2 = 1103547991 ^ seed;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507) ^ Math.imul(h2 ^ h2 >>> 13, 3266489909);
    h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507) ^ Math.imul(h1 ^ h1 >>> 13, 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }

  // engine/src/pack.ts
  var TRUSTED_OWNERS = ["TurboNZL"];
  var isTrusted = (repo) => {
    const owner = repo.split("/")[0]?.toLowerCase();
    return TRUSTED_OWNERS.some((o) => o.toLowerCase() === owner);
  };
  var REPO = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})\/[A-Za-z0-9._-]{1,100}$/;
  var REF = /^[A-Za-z0-9._\/-]{1,100}$/;
  var DIR = /^[A-Za-z0-9._\/-]{0,100}$/;
  var read = () => {
    try {
      const v = JSON.parse(safeGet(storageKey("packs")) ?? "[]");
      return Array.isArray(v) ? v : [];
    } catch {
      return [];
    }
  };
  var write = (l) => safeSet(storageKey("packs"), JSON.stringify(l));
  var fetchText = async (url) => {
    const r = await fetch(url, { cache: "no-cache" });
    if (!r.ok) throw new Error(`${url.split("/").slice(-1)[0]}: HTTP ${r.status}`);
    return r.text();
  };
  var fetchPrivate = async (repo, ref, path, token) => {
    const r = await fetch(`https://api.github.com/repos/${repo}/contents/${path.split("/").map(encodeURIComponent).join("/")}?ref=${encodeURIComponent(ref)}`, { cache: "no-cache", headers: { Accept: "application/vnd.github.raw+json", Authorization: `Bearer ${token}`, "X-GitHub-Api-Version": "2022-11-28" } });
    if (!r.ok) throw new Error(`${path.split("/").slice(-1)[0]}: HTTP ${r.status}${r.status === 404 || r.status === 401 ? " (is the token allowed to read the repository?)" : ""}`);
    return r.text();
  };
  function parsePackRef(input) {
    let t = input.trim().replace(/^https?:\/\/(www\.)?github\.com\//i, "").replace(/\.git$/i, "").replace(/\/+$/, "");
    const m = /^([^/@\s]+)\/([^/@\s]+)(?:@([^/\s]+))?(?:\/(.+))?$/.exec(t.replace(/\/tree\/([^/]+)\/?/, "@$1/"));
    if (!m) return void 0;
    const ref = { repo: `${m[1]}/${m[2]}` };
    if (m[3]) ref.ref = m[3];
    if (m[4]) ref.dir = m[4];
    return REPO.test(ref.repo) ? ref : void 0;
  }
  async function fetchPack(p, existing) {
    const ref = p.ref ?? "main", dir = (p.dir ?? "dist").replace(/^\/+|\/+$/g, "");
    if (!REPO.test(p.repo) || !REF.test(ref) || !DIR.test(dir) || dir.includes("..")) return { error: { ok: false, message: "That does not look like a GitHub repository (use owner/repo)." } };
    const base = `https://raw.githubusercontent.com/${p.repo}/${ref}/${dir}`;
    let manifest, catalogText, css2;
    try {
      const get2 = (file) => p.token ? fetchPrivate(p.repo, ref, dir ? `${dir}/${file}` : file, p.token) : fetchText(`${base}/${file}`);
      manifest = JSON.parse(await get2("manifest.json"));
      [catalogText, css2] = await Promise.all([get2(manifest.files?.catalog ?? "themes.json"), get2(manifest.files?.css ?? "themes.css")]);
    } catch (e) {
      return { error: { ok: false, message: `Could not read a theme pack there (${e instanceof Error ? e.message : String(e)}). The repository must be public (or give an access token) and hold manifest.json, themes.json and themes.css in "${dir}".` } };
    }
    if (manifest.apiVersion > API_VERSION) return { error: { ok: false, message: "This pack needs a newer turbothemes engine." } };
    if (hashText(catalogText + "\n" + css2) !== manifest.hash) return { error: { ok: false, message: "The pack does not match its checksum. Rebuild it and try again." } };
    let catalog;
    try {
      catalog = JSON.parse(catalogText);
    } catch {
      return { error: { ok: false, message: "The pack is not valid JSON." } };
    }
    const problems = validateCatalog(catalog);
    if (problems.length) return { error: { ok: false, message: `The pack is not valid (${problems[0]}).`, problems } };
    const clash = [...catalog.palettes.map((x) => x.id).filter((id) => existing.palettes.has(id)), ...catalog.styles.map((x) => x.id).filter((id) => existing.styles.has(id))];
    if (clash.length) return { error: { ok: false, message: `This pack reuses ids that already exist (${clash.slice(0, 3).join(", ")}). A pack can only add looks.`, problems: clash } };
    const trusted = isTrusted(p.repo);
    const css22 = checkPackCss(css2, catalog.styles.map((s) => s.id), catalog.palettes.map((x) => x.id), trusted);
    if (css22.length) return { error: { ok: false, message: `This pack uses CSS that imported packs may not use: ${css22[0]}`, problems: css22 } };
    return { stored: { repo: p.repo, ref, dir, trusted, manifest, catalog, css: css2, added: Date.now() } };
  }
  var listPacks = () => read().map((p) => ({ repo: p.repo, ref: p.ref, dir: p.dir, trusted: p.trusted, styles: p.catalog.styles.map((s) => s.id), palettes: p.catalog.palettes.map((x) => x.id), label: p.repo, added: p.added }));
  async function installPack(p, base) {
    const others = read().filter((x) => x.repo.toLowerCase() !== p.repo.toLowerCase());
    const existing = { palettes: new Set(base.palettes.map((x) => x.id)), styles: new Set(base.styles.map((x) => x.id)) };
    for (const o of others) {
      o.catalog.palettes.forEach((x) => existing.palettes.add(x.id));
      o.catalog.styles.forEach((x) => existing.styles.add(x.id));
    }
    const got = await fetchPack(p, existing);
    if ("error" in got) return got.error;
    write([...others, got.stored]);
    const s = got.stored.catalog;
    return { ok: true, message: `Added ${s.styles.length} look${s.styles.length === 1 ? "" : "s"} and ${s.palettes.length} colour${s.palettes.length === 1 ? "" : "s"} from ${p.repo}${got.stored.trusted ? " (trusted)" : ""}.` };
  }
  function removePack(repo) {
    const l = read();
    const n = l.filter((x) => x.repo.toLowerCase() !== repo.toLowerCase());
    if (n.length === l.length) return false;
    write(n);
    return true;
  }
  function withPacks(base) {
    const packs = read();
    if (!packs.length) return base;
    const pal = new Map(base.palettes.map((x) => [x.id, x])), sty = new Map(base.styles.map((x) => [x.id, x]));
    for (const p of packs) {
      if (p.catalog.palettes.some((x) => pal.has(x.id)) || p.catalog.styles.some((x) => sty.has(x.id))) continue;
      p.catalog.palettes.forEach((x) => pal.set(x.id, { ...x, order: 1e3 + (x.order ?? 0), pair: x.pair }));
      p.catalog.styles.forEach((x) => sty.set(x.id, { ...x, order: 1e3 + (x.order ?? 0) }));
    }
    return { ...base, palettes: [...pal.values()], styles: [...sty.values()] };
  }
  function packsCss(base) {
    const pal = new Set(base.palettes.map((x) => x.id)), sty = new Set(base.styles.map((x) => x.id));
    return read().filter((p) => !p.catalog.palettes.some((x) => pal.has(x.id)) && !p.catalog.styles.some((x) => sty.has(x.id))).map((p) => `/* pack: ${p.repo} */
${p.css}`).join("\n");
  }

  // engine/src/bundle.ts
  var BUILTIN = builtin_default;
  var current2 = BUILTIN;
  var source = "builtin";
  var STYLE_ID = "turbothemes-css";
  function installBundle(b, from) {
    current2 = b;
    source = from;
    setCatalog(withPacks(b.catalog));
    if (typeof document === "undefined") return;
    let el4 = document.getElementById(STYLE_ID);
    if (!el4) {
      el4 = document.createElement("style");
      el4.id = STYLE_ID;
      document.head.appendChild(el4);
    }
    el4.dataset.hash = b.manifest.hash;
    el4.textContent = b.css;
    applyPacksCss();
  }
  var PACK_STYLE_ID = "turbothemes-packs-css";
  function applyPacksCss() {
    if (typeof document === "undefined") return;
    const css2 = packsCss(current2.catalog);
    let el4 = document.getElementById(PACK_STYLE_ID);
    if (!css2) {
      el4?.remove();
      return;
    }
    if (!el4) {
      el4 = document.createElement("style");
      el4.id = PACK_STYLE_ID;
      document.head.appendChild(el4);
    }
    el4.textContent = css2;
  }
  var reinstall = () => installBundle(current2, source);
  var currentBundle = () => current2;
  var bundleSource = () => source;
  function loadStored() {
    const raw = safeGet(storageKey("themes"));
    if (!raw) return null;
    try {
      const s = JSON.parse(raw);
      if (s.builtinHash !== BUILTIN.manifest.hash || s.manifest?.apiVersion > API_VERSION) {
        safeRemove(storageKey("themes"));
        return null;
      }
      if (validateCatalog(s.catalog).length || typeof s.css !== "string") return null;
      return { manifest: s.manifest, catalog: s.catalog, css: s.css };
    } catch {
      return null;
    }
  }
  function store(b) {
    const s = { ...b, builtinHash: BUILTIN.manifest.hash };
    return safeSet(storageKey("themes"), JSON.stringify(s));
  }
  var forgetStored = () => safeRemove(storageKey("themes"));

  // engine/src/theme.ts
  var resolveTheme = (id) => {
    const c = config();
    const real = id === "system" ? prefersDark() ? c.system.dark : c.system.light : effectiveTheme(id);
    return getPalette(real) ?? getPalette(c.defaults.theme) ?? listPalettes()[0];
  };
  var themeStyle = (id) => {
    const p = resolveTheme(id);
    const style = { colorScheme: p.dark ? "dark" : "light" };
    for (const [k, v] of Object.entries(tokens(p))) style[`--${k}`] = v;
    return style;
  };
  function applyTheme(theme) {
    const root2 = document.documentElement;
    const p = resolveTheme(theme);
    root2.dataset.theme = p.id;
    root2.dataset.mode = p.dark ? "dark" : "light";
    root2.style.colorScheme = p.dark ? "dark" : "light";
    const t = tokens(p);
    for (const name of TOKEN_NAMES) {
      if (t[name]) root2.style.setProperty(`--${name}`, t[name]);
      else root2.style.removeProperty(`--${name}`);
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", `hsl(${p.bg[0]} ${p.bg[1]}% ${p.bg[2]}%)`);
  }

  // engine/src/wallpaper.ts
  var IMAGE_KEY = () => storageKey("wallpaperImage");
  var getCustomImage = () => safeGet(IMAGE_KEY());
  var mulberry32 = (seed) => () => {
    seed |= 0;
    seed = seed + 1831565813 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  var motifSvg = (motif, def) => {
    const [h, s, l] = def.primary;
    const rand = mulberry32([...def.id].reduce((a, c) => a + c.charCodeAt(0), 7));
    const ink = def.dark ? `hsl(${h} ${Math.min(s, 80)}% ${Math.max(l, 60)}%)` : `hsl(${h} ${s}% ${Math.min(l, 40)}%)`;
    const ink2 = `hsl(${(h + 40) % 360} ${Math.min(s, 80)}% ${def.dark ? 62 : 38}%)`;
    const W2 = 1600;
    const H3 = 900;
    let body = "";
    switch (motif) {
      case "stars":
        for (let i = 0; i < 140; i++) {
          const r = rand() < 0.1 ? 2.2 : rand() * 1.2 + 0.5;
          body += `<circle cx="${(rand() * W2).toFixed(0)}" cy="${(rand() * H3 * 0.85).toFixed(0)}" r="${r.toFixed(1)}" fill="${rand() < 0.2 ? ink2 : ink}" fill-opacity="${(0.25 + rand() * 0.6).toFixed(2)}"/>`;
        }
        break;
      case "waves":
        for (let k = 0; k < 5; k++) {
          const y = 520 + k * 75;
          let d = `M0 ${y}`;
          for (let x = 0; x <= W2; x += 100) d += ` Q${x + 50} ${y + (k % 2 ? 38 : -38)} ${x + 100} ${y}`;
          body += `<path d="${d} V${H3} H0Z" fill="${k % 2 ? ink2 : ink}" fill-opacity="${(0.07 + k * 0.035).toFixed(3)}"/>`;
        }
        break;
      case "hills":
        for (let k = 0; k < 4; k++) {
          const base = 560 + k * 85;
          let d = `M0 ${base}`;
          for (let x = 0; x < W2; x += 200) d += ` C${x + 70} ${base - 90 - rand() * 60} ${x + 130} ${base - 90 - rand() * 60} ${x + 200} ${base - rand() * 40}`;
          body += `<path d="${d} V${H3} H0Z" fill="${k % 2 ? ink2 : ink}" fill-opacity="${(0.08 + k * 0.045).toFixed(3)}"/>`;
        }
        break;
      case "peaks":
        for (let k = 0; k < 3; k++) {
          const base = 640 + k * 80;
          let d = `M0 ${H3} L0 ${base}`;
          for (let x = 0; x < W2; x += 140 + k * 30) d += ` L${x + 70 + rand() * 40} ${base - 120 + k * 25 - rand() * 150} L${x + 150 + k * 30} ${base}`;
          body += `<path d="${d} L${W2} ${H3}Z" fill="${k % 2 ? ink2 : ink}" fill-opacity="${(0.09 + k * 0.06).toFixed(3)}"/>`;
        }
        break;
      case "grid":
        for (let x = 0; x <= W2; x += 80) body += `<path d="M${x} 0V${H3}" stroke="${ink}" stroke-opacity=".08"/>`;
        for (let y = 0; y <= H3; y += 80) body += `<path d="M0 ${y}H${W2}" stroke="${ink}" stroke-opacity=".08"/>`;
        break;
      case "dots":
        for (let y = 40; y < H3; y += 70) for (let x = 40 + y / 70 % 2 * 35; x < W2; x += 70) {
          body += `<circle cx="${x}" cy="${y}" r="${(2 + rand() * 5).toFixed(1)}" fill="${ink}" fill-opacity="${(0.05 + rand() * 0.14).toFixed(2)}"/>`;
        }
        break;
      case "rays":
        for (let i = 0; i < 18; i++) {
          const a = i / 18 * Math.PI * 0.9 + Math.PI * 0.55;
          const a2 = a + 0.06;
          body += `<path d="M${W2} 0L${(W2 + Math.cos(a) * 2200).toFixed(0)} ${(Math.sin(a) * 2200).toFixed(0)}L${(W2 + Math.cos(a2) * 2200).toFixed(0)} ${(Math.sin(a2) * 2200).toFixed(0)}Z" fill="${ink}" fill-opacity="${(0.04 + i % 3 * 0.03).toFixed(2)}"/>`;
        }
        break;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W2} ${H3}" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
  };
  var tinted = (def) => def.wallpaper ? { ...def, bg: def.wallpaper.bg ?? def.bg, primary: def.wallpaper.primary ?? def.primary } : def;
  var themeWallpaper = (id) => {
    const def = tinted(resolveTheme(id));
    const [h, s] = def.primary;
    const [bh, bs, bl] = def.bg;
    const top = `hsl(${bh} ${bs}% ${def.dark ? bl + 2 : bl}%)`;
    const bottom = `hsl(${h} ${Math.min(bs + 10, 60)}% ${def.dark ? bl + 9 : bl - 8}%)`;
    const glow = (pos, hue, a) => `radial-gradient(ellipse at ${pos}, hsl(${hue} ${s}% ${def.dark ? 50 : 62}% / ${a}), transparent 60%)`;
    const svg = `url("data:image/svg+xml,${encodeURIComponent(motifSvg(def.motif, def))}") center / cover no-repeat`;
    return [svg, glow("12% 8%", h, def.dark ? 0.32 : 0.28), glow("90% 90%", (h + 50) % 360, def.dark ? 0.24 : 0.22), `linear-gradient(165deg, ${top}, ${bottom})`].join(", ");
  };
  var undimFactor = (opacity) => Math.min(2, 1 / Math.max(0.25, 1 - Math.min(Math.max(opacity, 0), 1)));
  var host = null;
  var img = null;
  var dim = null;
  var ensureHost = () => {
    if (host && document.body.contains(host)) return;
    host = document.createElement("div");
    host.id = "bt-wallpaper";
    host.setAttribute("aria-hidden", "true");
    img = document.createElement("div");
    img.className = "bt-wp-img";
    dim = document.createElement("div");
    dim.className = "bt-wp-dim";
    host.append(img, dim);
    document.body.prepend(host);
  };
  var applyWallpaper = (theme, settings) => {
    const root2 = document.documentElement;
    if (!settings.enabled) {
      root2.removeAttribute("data-wallpaper");
      root2.style.removeProperty("--bt-undim");
      host?.remove();
      host = null;
      return;
    }
    ensureHost();
    const custom = settings.custom ? getCustomImage() : null;
    img.style.background = custom ? `center / cover no-repeat url("${custom}")` : themeWallpaper(theme);
    const dimOpacity = root2.dataset.mode === "light" ? settings.darkness * 0.4 : settings.darkness;
    dim.style.opacity = String(dimOpacity);
    root2.style.setProperty("--bt-undim", String(undimFactor(dimOpacity)));
    root2.setAttribute("data-wallpaper", "on");
  };
  var saveCustomWallpaper = (file) => new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) return reject(new Error("Please choose an image file"));
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      const scale = Math.min(1, 1920 / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      if (safeSet(IMAGE_KEY(), canvas.toDataURL("image/jpeg", 0.8))) resolve();
      else reject(new Error("That image is too large to store in this browser"));
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read that image"));
    };
    image.src = url;
  });
  var clearCustomWallpaper = () => safeRemove(IMAGE_KEY());

  // engine/src/effects/host.ts
  var impl = { getStyle: () => void 0, options: () => ({ lens: true }) };
  var setHost = (h) => {
    impl = h;
  };
  var getStyle2 = (id) => impl.getStyle(id);
  var options2 = () => impl.options();

  // engine/src/effects/liquidGlass.ts
  var NS = "http://www.w3.org/2000/svg";
  var TARGETS = ".bt-side, .bt-player, .bt-tabbar, .bt-menu, .bt-window, .bt-glasspanel";
  var MATERIALIZE = ".bt-menu, .bt-window";
  var BIG_SHAPE = 15e4;
  var N_GLASS = 1.5;
  var LIGHT = (() => {
    const x = -0.62, y = -0.78, l = Math.hypot(x, y);
    return [x / l, y / l];
  })();
  function roundedRect(px, py, hw, hh, r) {
    const qx = Math.abs(px) - (hw - r), qy = Math.abs(py) - (hh - r);
    const ox = Math.max(qx, 0), oy = Math.max(qy, 0);
    const sd = Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - r;
    const sx = px < 0 ? -1 : 1, sy = py < 0 ? -1 : 1;
    let nx, ny;
    if (qx > 0 && qy > 0) {
      const l = Math.hypot(qx, qy) || 1;
      nx = qx / l * sx;
      ny = qy / l * sy;
    } else if (qx > qy) {
      nx = sx;
      ny = 0;
    } else {
      nx = 0;
      ny = sy;
    }
    return { sd, nx, ny };
  }
  var bezelFor = (w, h, k = 1) => Math.max(8, Math.min(28, Math.min(w, h) * 0.22)) * k;
  var boost = () => typeof document !== "undefined" && document.documentElement.dataset.glass === "real" ? 2 : 1;
  var squircle = (t) => {
    const u = Math.pow(1 - t, 4);
    const height = Math.pow(1 - u, 0.25);
    const slope = u === 1 ? Infinity : Math.pow(1 - t, 3) / Math.pow(1 - u, 0.75);
    return { height, slope };
  };
  function displacementAt(t, bezel) {
    const bezelHeight = bezel * 0.9;
    const base = bezelHeight * 0.5;
    const { height, slope } = squircle(t);
    const theta1 = Math.min(Math.atan(slope * (bezelHeight / bezel)), Math.PI / 180 * 86);
    const theta2 = Math.asin(Math.sin(theta1) / N_GLASS);
    return (base + bezelHeight * height) * Math.tan(theta1 - theta2);
  }
  function maxDisplacement(bezel) {
    let m = 0;
    for (let i = 0; i <= 1024; i++) m = Math.max(m, displacementAt(i / 1024, bezel));
    return m;
  }
  var canvasFor = (w, h) => {
    const c = document.createElement("canvas");
    c.width = Math.max(1, w);
    c.height = Math.max(1, h);
    return c;
  };
  function rimBand(w, h, band, fn) {
    for (let y = 0; y < h; y++) {
      if (y < band || y >= h - band || band * 2 >= w) {
        for (let x = 0; x < w; x++) fn(x, y);
        continue;
      }
      for (let x = 0; x < band; x++) fn(x, y);
      for (let x = w - band; x < w; x++) fn(x, y);
    }
  }
  function renderLens({ w, h, r }, dpr = 1) {
    const bezel = bezelFor(w, h, boost());
    const radius = Math.max(0, Math.min(r, w / 2, h / 2));
    const maxD = maxDisplacement(bezel) || 1;
    const scale = maxD * 2;
    const hw = w / 2, hh = h / 2;
    const ms = Math.min(1, 640 / Math.max(w, h));
    const mw = Math.max(2, Math.round(w * ms)), mh = Math.max(2, Math.round(h * ms));
    const mc = canvasFor(mw, mh), mctx = mc.getContext("2d");
    const mimg = mctx.createImageData(mw, mh);
    const STEPS2 = 128;
    const profile = Array.from({ length: STEPS2 + 1 }, (_, i) => displacementAt(i / STEPS2, bezel));
    for (let i = 0; i < mimg.data.length; i += 4) {
      mimg.data[i] = 128;
      mimg.data[i + 1] = 128;
      mimg.data[i + 2] = 128;
      mimg.data[i + 3] = 255;
    }
    rimBand(mw, mh, Math.ceil((bezel + radius * 0.3 + 2) * ms), (x, y) => {
      const px = (x + 0.5) / ms - hw, py = (y + 0.5) / ms - hh;
      const { sd, nx, ny } = roundedRect(px, py, hw, hh, radius);
      const depth = -sd;
      if (depth >= bezel) return;
      const d = profile[Math.max(0, Math.min(STEPS2, Math.round(Math.max(depth, 0) / bezel * STEPS2)))];
      const i = (y * mw + x) * 4;
      mimg.data[i] = Math.round(255 * (0.5 - nx * d / scale));
      mimg.data[i + 1] = Math.round(255 * (0.5 - ny * d / scale));
    });
    mctx.putImageData(mimg, 0, 0);
    const ss = Math.min(Math.max(dpr, 1), 2, Math.sqrt(9e5 / (w * h)) || 1);
    const sw = Math.max(2, Math.round(w * ss)), sh = Math.max(2, Math.round(h * ss));
    const sc = canvasFor(sw, sh), sctx = sc.getContext("2d");
    const simg = sctx.createImageData(sw, sh);
    rimBand(sw, sh, Math.ceil((10 + radius * 0.3) * ss), (x, y) => {
      const px = (x + 0.5) / ss - hw, py = (y + 0.5) / ss - hh;
      const { sd, nx, ny } = roundedRect(px, py, hw, hh, radius);
      const depth = -sd;
      if (depth < 0 || depth > 9) return;
      const facing = nx * LIGHT[0] + ny * LIGHT[1];
      const lobe = 0.1 + 0.9 * Math.pow(Math.max(facing, 0), 1.6) + 0.5 * Math.pow(Math.max(-facing, 0), 1.6);
      const line = Math.exp(-Math.pow(depth / 1.05, 2)) + 0.16 * Math.exp(-Math.pow(depth / 5, 2));
      const a = Math.min(1, line * lobe);
      const i = (y * sw + x) * 4;
      simg.data[i] = simg.data[i + 1] = simg.data[i + 2] = 255;
      simg.data[i + 3] = Math.round(255 * a);
    });
    sctx.putImageData(simg, 0, 0);
    return { map: mc.toDataURL("image/png"), spec: sc.toDataURL("image/png"), scale };
  }
  var root = null;
  var active = false;
  var mo = null;
  var ro = null;
  var scanQueued = false;
  var uid = 0;
  var cache = /* @__PURE__ */ new Map();
  var applied = /* @__PURE__ */ new WeakMap();
  var tracked = /* @__PURE__ */ new Set();
  var animations = /* @__PURE__ */ new WeakMap();
  var rebuild = /* @__PURE__ */ new WeakMap();
  var lensAllowed = () => {
    const l = options2().lens;
    return typeof l === "function" ? l() : l;
  };
  function supportsLens() {
    if (typeof CSS === "undefined" || typeof navigator === "undefined") return false;
    const brands = navigator.userAgentData?.brands.map((b) => b.brand) ?? [];
    const chromium = brands.includes("Chromium") || /Chrome\//.test(navigator.userAgent) && !/Edg\/.*Firefox/.test(navigator.userAgent);
    if (!lensAllowed()) return false;
    return chromium && CSS.supports("backdrop-filter", "url(#x) blur(1px)");
  }
  function buildFilter(key, g, dpr, unique) {
    const img2 = renderLens(g, dpr);
    const id = `lg-${unique ? "u" : "k"}${++uid}`;
    const f = document.createElementNS(NS, "filter");
    f.setAttribute("id", id);
    f.setAttribute("color-interpolation-filters", "sRGB");
    f.setAttribute("filterUnits", "userSpaceOnUse");
    f.setAttribute("x", "0");
    f.setAttribute("y", "0");
    f.setAttribute("width", String(g.w));
    f.setAttribute("height", String(g.h));
    const image = document.createElementNS(NS, "feImage");
    image.setAttribute("href", img2.map);
    image.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", img2.map);
    image.setAttribute("x", "0");
    image.setAttribute("y", "0");
    image.setAttribute("width", String(g.w));
    image.setAttribute("height", String(g.h));
    image.setAttribute("preserveAspectRatio", "none");
    image.setAttribute("result", "map");
    f.appendChild(image);
    const bases = [];
    if (g.w * g.h > BIG_SHAPE) {
      const d = document.createElementNS(NS, "feDisplacementMap");
      d.setAttribute("in", "SourceGraphic");
      d.setAttribute("in2", "map");
      d.setAttribute("scale", String(img2.scale));
      d.setAttribute("xChannelSelector", "R");
      d.setAttribute("yChannelSelector", "G");
      d.setAttribute("result", "out");
      f.appendChild(d);
      bases.push({ el: d, base: img2.scale });
      root.appendChild(f);
      const probe2 = new Image();
      probe2.src = img2.map;
      const lens2 = { id, node: f, bases, spec: img2.spec, ready: (probe2.decode ? probe2.decode() : Promise.resolve()).catch(() => void 0) };
      if (!unique) cache.set(key, lens2);
      return lens2;
    }
    const bands = [["r", 1, "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"], ["g", 0.955, "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"], ["b", 0.91, "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"]];
    for (const [name, k, matrix] of bands) {
      const d = document.createElementNS(NS, "feDisplacementMap");
      d.setAttribute("in", "SourceGraphic");
      d.setAttribute("in2", "map");
      d.setAttribute("scale", String(img2.scale * k));
      d.setAttribute("xChannelSelector", "R");
      d.setAttribute("yChannelSelector", "G");
      d.setAttribute("result", `d${name}`);
      f.appendChild(d);
      bases.push({ el: d, base: img2.scale * k });
      const m = document.createElementNS(NS, "feColorMatrix");
      m.setAttribute("in", `d${name}`);
      m.setAttribute("type", "matrix");
      m.setAttribute("values", matrix);
      m.setAttribute("result", name);
      f.appendChild(m);
    }
    for (const [a, b, out2] of [["r", "g", "rg"], ["rg", "b", "out"]]) {
      const bl = document.createElementNS(NS, "feBlend");
      bl.setAttribute("in", a);
      bl.setAttribute("in2", b);
      bl.setAttribute("mode", "screen");
      bl.setAttribute("result", out2);
      f.appendChild(bl);
    }
    root.appendChild(f);
    const probe = new Image();
    probe.src = img2.map;
    const ready = (probe.decode ? probe.decode() : Promise.resolve()).catch(() => void 0);
    const lens = { id, node: f, bases, spec: img2.spec, ready };
    if (!unique) cache.set(key, lens);
    return lens;
  }
  var THUMB = { w: 54, h: 29, r: 14.5 };
  function thumbLens() {
    if (!supportsLens()) {
      document.documentElement.style.removeProperty("--lg-thumb-filter");
      document.documentElement.style.removeProperty("--lg-thumb-spec");
      return;
    }
    const key = `thumb${boost()}`;
    const lens = cache.get(key) ?? buildFilter(key, THUMB, window.devicePixelRatio || 1, false);
    document.documentElement.style.setProperty("--lg-thumb-spec", `url("${lens.spec}")`);
    void lens.ready.then(() => document.documentElement.style.setProperty("--lg-thumb-filter", `url(#${lens.id})`));
  }
  var isLiquidScope = (el4) => el4.closest("[data-ui]")?.dataset.ui === "liquid";
  function cornerRadius(el4) {
    const cs = getComputedStyle(el4);
    const v = el4.matches(".bt-menu") ? "--menu-r" : el4.matches(".bt-window") ? "--win-r" : null;
    const settled = v ? parseFloat(cs.getPropertyValue(v)) : NaN;
    return Number.isFinite(settled) ? settled : parseFloat(cs.borderTopLeftRadius) || 0;
  }
  var BELT_SHAPES = ".bt-side.bt-shell, .bt-player.bt-shell, .bt-tabbar.bt-shell";
  var BREATH = [1, 1.1, 1.24, 1.3, 1.16, 1.02, 0.92, 0.96, 1.08, 1.22, 1.12, 0.98];
  var BREATH_SECONDS = 28;
  function breathe(lens) {
    if (lens.breathing || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    lens.breathing = true;
    for (const { el: d, base } of lens.bases) {
      const a = document.createElementNS(NS, "animate");
      a.setAttribute("attributeName", "scale");
      a.setAttribute("calcMode", "discrete");
      a.setAttribute("dur", `${BREATH_SECONDS}s`);
      a.setAttribute("repeatCount", "indefinite");
      a.setAttribute("values", BREATH.map((k) => (base * k).toFixed(2)).join(";"));
      d.appendChild(a);
    }
  }
  function apply(el4, settled = false) {
    const w = el4.offsetWidth, h = el4.offsetHeight;
    if (w < 4 || h < 4 || !isLiquidScope(el4)) return;
    const radius = Math.min(cornerRadius(el4), w / 2, h / 2);
    const dpr = window.devicePixelRatio || 1;
    const unique = el4.matches(MATERIALIZE);
    const q = (n) => Math.max(4, Math.round(n / 4) * 4);
    const key = (unique ? `${w}x${h}r${Math.round(radius)}` : `${q(w)}x${q(h)}r${Math.round(radius)}@${dpr}`) + `b${boost()}`;
    const prev = applied.get(el4);
    if (prev?.key === key) {
      clearTimeout(rebuild.get(el4));
      rebuild.delete(el4);
      return;
    }
    if (prev && unique && !settled) {
      clearTimeout(rebuild.get(el4));
      rebuild.set(el4, window.setTimeout(() => {
        rebuild.delete(el4);
        if (el4.isConnected) apply(el4, true);
      }, 140));
      return;
    }
    const g = { w: unique ? w : q(w), h: unique ? h : q(h), r: radius };
    const lens = !unique && cache.get(key) || buildFilter(key, g, dpr, unique);
    if (prev && unique) prev.lens.node.remove();
    applied.set(el4, { key, lens });
    el4.style.setProperty("--lg-spec", `url("${lens.spec}")`);
    if (!supportsLens()) return;
    const first = !prev;
    const hideUntilReady = first && unique && el4.matches(".bt-menu");
    if (hideUntilReady) {
      el4.setAttribute("data-lens-pending", "");
      window.setTimeout(() => el4.removeAttribute("data-lens-pending"), 450);
    }
    const entering = first && unique && el4.matches(".bt-window") ? Promise.allSettled(el4.getAnimations().map((a) => a.finished)) : Promise.resolve();
    void Promise.all([lens.ready, entering]).then(() => {
      if (applied.get(el4)?.lens !== lens || !el4.isConnected) return;
      el4.style.setProperty("--lg-filter", `url(#${lens.id})`);
      el4.removeAttribute("data-lens-pending");
      if (first && unique && el4.matches(".bt-window")) materialize(el4, lens);
      if (el4.matches(BELT_SHAPES)) breathe(lens);
    });
  }
  var STEPS = [0.28, 0.58, 0.8, 0.93, 1];
  function materialize(el4, lens, ms = 300) {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const set2 = (k) => lens.bases.forEach(({ el: d, base }) => d.setAttribute("scale", String(base * k)));
    set2(0);
    STEPS.forEach((k, i) => animations.set(el4, window.setTimeout(() => {
      if (lens.node.isConnected) set2(k);
    }, (i + 1) / STEPS.length * ms)));
  }
  function scan() {
    scanQueued = false;
    if (!active) return;
    const found = new Set(document.querySelectorAll(TARGETS));
    for (const el4 of found) {
      if (!tracked.has(el4)) {
        tracked.add(el4);
        ro?.observe(el4);
      }
      apply(el4);
    }
    for (const el4 of [...tracked]) {
      if (!el4.isConnected) {
        tracked.delete(el4);
        ro?.unobserve(el4);
        const a = applied.get(el4);
        if (a && a.lens.id.startsWith("lg-u")) a.lens.node.remove();
        applied.delete(el4);
      }
    }
  }
  var queueScan = () => {
    if (!scanQueued) {
      scanQueued = true;
      requestAnimationFrame(scan);
    }
  };
  function onPointer(e) {
    const t = e.target?.closest?.('.btn, .bt-nav, .bt-tab, [role="menuitem"], .lg-glow');
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty("--mx", `${e.clientX - r.left}px`);
    t.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  var recede = () => document.documentElement.classList.add("lg-inactive");
  var restore = () => document.documentElement.classList.remove("lg-inactive");
  function syncLiquidGlass(on6) {
    if (typeof document === "undefined") return;
    if (on6 === active) {
      if (on6) {
        queueScan();
        thumbLens();
      }
      return;
    }
    active = on6;
    if (on6) {
      root = document.createElementNS(NS, "svg");
      root.setAttribute("aria-hidden", "true");
      root.setAttribute("width", "0");
      root.setAttribute("height", "0");
      root.style.cssText = "position:absolute;width:0;height:0;pointer-events:none;overflow:hidden";
      root.appendChild(document.createElementNS(NS, "defs"));
      document.body.appendChild(root);
      ro = new ResizeObserver(queueScan);
      mo = new MutationObserver(queueScan);
      mo.observe(document.body, { childList: true, subtree: true });
      document.addEventListener("pointermove", onPointer, { passive: true });
      document.addEventListener("pointerdown", onPointer, { passive: true });
      window.addEventListener("blur", recede);
      window.addEventListener("focus", restore);
      if (!document.hasFocus()) recede();
      queueScan();
      thumbLens();
    } else {
      mo?.disconnect();
      ro?.disconnect();
      mo = ro = null;
      document.removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("blur", recede);
      window.removeEventListener("focus", restore);
      restore();
      for (const el4 of tracked) {
        el4.style.removeProperty("--lg-filter");
        el4.style.removeProperty("--lg-spec");
        applied.delete(el4);
      }
      tracked.clear();
      cache.clear();
      document.documentElement.style.removeProperty("--lg-thumb-filter");
      document.documentElement.style.removeProperty("--lg-thumb-spec");
      root?.remove();
      root = null;
    }
  }

  // engine/src/effects/ripple.ts
  var TARGET = ".btn, .bt-nav, .bt-tab, .bt-toplink";
  var FLAG = "__turbothemesRipple";
  function startRipple() {
    if (typeof document === "undefined") return;
    const doc = document;
    if (doc[FLAG]) return;
    doc[FLAG] = true;
    document.addEventListener("pointerdown", (e) => {
      if (!(e.target instanceof Element)) return;
      const host3 = e.target.closest(TARGET);
      if (!host3 || host3.disabled) return;
      const ui = host3.closest("[data-ui]")?.getAttribute("data-ui");
      if (!ui || !getStyle2(ui)?.effects?.includes("ripple")) return;
      if (getComputedStyle(host3).position === "static") host3.style.position = "relative";
      const r = host3.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2.2;
      const dot = document.createElement("span");
      dot.className = "bt-ripple";
      dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
      host3.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove(), { once: true });
    }, { capture: true, passive: true });
  }

  // engine/src/effects/olt/slider/core.ts
  function stepSpring(s, target, { omega, zeta }, dt) {
    const d = s.x - target;
    if (zeta > 0.9995) {
      const b = s.v + omega * d;
      const e = Math.exp(-omega * dt);
      s.x = target + (d + b * dt) * e;
      s.v = (s.v - omega * b * dt) * e;
    } else {
      const wd = omega * Math.sqrt(1 - zeta * zeta);
      const b = (s.v + zeta * omega * d) / wd;
      const e = Math.exp(-zeta * omega * dt);
      const cos = Math.cos(wd * dt);
      const sin = Math.sin(wd * dt);
      const x = (d * cos + b * sin) * e;
      s.x = target + x;
      s.v = e * wd * (b * cos - d * sin) - zeta * omega * x;
    }
    const scale = Math.max(1, Math.abs(target));
    const settled = Math.abs(s.x - target) < 5e-4 * scale && Math.abs(s.v) < 5e-3 * scale;
    if (settled) {
      s.x = target;
      s.v = 0;
    }
    return !settled;
  }
  var LIGHT2 = {
    on: true,
    /** How white the glass is under the pointer at full light (0–1): on a light page, and on a dark one. */
    strength: 0.3,
    strengthDark: 0.16,
    /** How much of the full light a press brings. */
    press: 1,
    /** The light's radius: `size ×` the glass's longer side, between `sizeMin` and `sizeMax` px. */
    size: 0.9,
    sizeMin: 36,
    sizeMax: 180,
    /** A press comes up in about `rise` seconds, overshooting a little (`riseBounce`: 0 = none), and sinks back in `fade` seconds, without bounce. */
    rise: 0.24,
    riseBounce: 0.2,
    fade: 0.42
  };
  var HANDED_ON = /* @__PURE__ */ new WeakSet();

  // engine/src/effects/olt/slider/tokens.ts
  var glassTokens = {
    light: {
      surface: "#dedfe2",
      track: "#c6c5c9",
      accent: "#3291FF",
      accentDeep: "#02458f",
      frostCenter: "#f9fafc",
      frostEdge: "#e2e4e9",
      text: "#1d1d1f",
      textMuted: "#6e6e75",
      well: "rgba(0, 0, 0, 0.055)"
    },
    dark: {
      surface: "#17181c",
      track: "#34353b",
      accent: "#3291FF",
      accentDeep: "#02458f",
      frostCenter: "#2a2c31",
      frostEdge: "#1c1d21",
      text: "#f5f5f7",
      textMuted: "#8d8d95",
      well: "rgba(255, 255, 255, 0.06)"
    }
  };
  function hexToRgb(hex2) {
    const h = hex2.replace("#", "");
    const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h.slice(0, 6), 16);
    return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
  }

  // engine/src/effects/olt/slider/runtime.ts
  var SHADER_DPR_REF = 2.27;
  function createUniforms() {
    return {
      size: [1, 1],
      unit: 1,
      devicePx: 1,
      blurShift: 0,
      center: [0, 0],
      half: [1, 1],
      radius: 1,
      bevel: 1,
      refract: 0,
      mag: 0,
      disp: 0,
      blurC: 0.35,
      blurE: 2.2,
      frost: 0,
      rim: 0.55,
      caustic: 0.08,
      inner: 0.1,
      topRefl: 0.3,
      shOp: 0.12,
      shSoft: 34,
      shOff: 22,
      stretch: [1, 1],
      shift: [0, 0],
      frostCenter: [0.98, 0.98, 0.99],
      frostEdge: [0.89, 0.89, 0.91],
      surface: [0.87, 0.87, 0.89],
      lensOn: 1,
      // Cursor light: direction from the lens to the pointer and its fade-in amount.
      lightDir: [0, -1],
      lightMix: 0,
      // Pointer light: its centre from the lens centre and its radius (design units), and how white.
      light: [0, 0, 1, 0],
      fgHide: 0
    };
  }
  var QUAD = new Float32Array([-1, 1, 0, 1, -1, -1, 0, 0, 1, 1, 1, 1, -1, -1, 0, 0, 1, -1, 1, 0, 1, 1, 1, 1]);
  var VERTEX = `#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;
  var FRAGMENT = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

layout( std140 ) uniform Lens {
  vec2 uSize;
  float uUnit;
  vec2 uCenter;
  vec2 uStretch;
  vec2 uHalf;
  float uRadius;
  float uBevel;
  float uRefract;
  vec2 uShift;
  float uMag;
  float uDisp;
  float uBlurC;
  float uBlurE;
  float uBlurShift;
  vec3 uSurface;
  float uTopRefl;
  vec3 uFrostCenter;
  vec3 uFrostEdge;
  float uFrost;
  float uInner;
  vec2 uLightDir;
  float uLightMix;
  float uDevicePx;
  float uRim;
  float uCaustic;
  vec4 uLight;
  float uLensOn;
  float uFgHide;
  float uShSoft;
  float uShOff;
  float uShOp;
};
uniform sampler2D uBack;
uniform sampler2D uFront;

in vec2 vUv;
out vec4 outColor;

vec2 px;
vec2 p;
vec2 st;
vec2 stBack;
vec4 baseTexel;
vec4 base;
vec2 local;
vec2 q;
float dist;
vec2 qH;
float h;
vec2 qHx;
vec2 qHy;
vec3 normal;
float depth;
float edge;
vec2 qDx;
vec2 qDy;
vec2 sdfDir;
vec2 refr;
vec2 origin;
vec2 magnified;
vec2 atG;
vec2 uvG;
float disp;
vec2 atR;
vec2 uvR;
vec2 stR;
float lod;
vec4 texelR;
vec2 uvGreen;
vec2 stG;
vec4 texelG;
vec2 atB;
vec2 uvB;
vec2 stB;
vec4 texelB;
vec3 glass;
float nx;
float up;
float left;
float right;
float down;
float lightCos;
float facing;
vec3 rimCol;
float away;
float lean;
float rimW;
float aa;
float mask;
vec2 stFg;
vec2 stFront;
vec4 fgTexel;
vec4 fg;
vec2 qNear;
vec2 qFar;
float keep;
vec4 col;

void main() {
  px = ( vec2( vUv.x, ( 1.0 - vUv.y ) ) * uSize );
  p = ( px / vec2( uUnit ) );
  st = vec2( vUv.x, vUv.y );
  stBack = st;
  baseTexel = texture( uBack, stBack );
  base = baseTexel;

  // The lens: this pixel from its centre, and how far outside its edge (negative inside)
  local = ( ( p - uCenter ) / uStretch );
  q = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  dist = ( ( length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) ) - uRadius );

  // Surface normal from the bevel height field (0 at the rim, 1 across the flat middle)
  qH = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  h = sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qH, 0.0 ) ) + min( max( qH.x, qH.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) );
  qHx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qHy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  normal = normalize( vec3( ( - ( ( vec2( ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHx, 0.0 ) ) + min( max( qHx.x, qHx.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ), ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHy, 0.0 ) ) + min( max( qHy.x, qHy.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ) ) / vec2( 1.25 ) ) * vec2( 42.0 ) ) ), 1.0 ) );
  depth = clamp( ( 1.0 - h ), 0.0, 1.0 );
  edge = smoothstep( ( uBevel * 0.35 ), 0.0, ( - dist ) );
  qDx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qDy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  sdfDir = normalize( vec2( ( ( ( length( max( qDx, 0.0 ) ) + min( max( qDx.x, qDx.y ), 0.0 ) ) - uRadius ) - dist ), ( ( ( length( max( qDy, 0.0 ) ) + min( max( qDy.x, qDy.y ), 0.0 ) ) - uRadius ) - dist ) ) );

  // Refraction with chromatic dispersion; the layers are read where nothing was drawn as the
  // surface the control sits on
  refr = ( - ( ( sdfDir * vec2( uRefract ) ) * vec2( pow( edge, 1.6 ) ) ) );
  origin = ( uCenter + uShift );
  magnified = ( local * vec2( ( 1.0 / ( ( uMag * h ) + 1.0 ) ) ) );
  atG = ( ( ( origin + magnified ) + refr ) * vec2( uUnit ) );
  uvG = clamp( vec2( ( atG.x / uSize.x ), ( 1.0 - ( atG.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  disp = ( uDisp * 0.35 );
  atR = ( ( ( origin + magnified ) + ( refr * vec2( ( disp + 1.0 ) ) ) ) * vec2( uUnit ) );
  uvR = clamp( vec2( ( atR.x / uSize.x ), ( 1.0 - ( atR.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stR = uvR;
  lod = max( ( mix( uBlurC, uBlurE, pow( edge, 1.3 ) ) + uBlurShift ), 0.0 );
  texelR = textureLod( uBack, stR, lod );
  uvGreen = uvG;
  stG = uvGreen;
  texelG = textureLod( uBack, stG, lod );
  atB = ( ( ( origin + magnified ) + ( refr * vec2( ( 1.0 - disp ) ) ) ) * vec2( uUnit ) );
  uvB = clamp( vec2( ( atB.x / uSize.x ), ( 1.0 - ( atB.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stB = uvB;
  texelB = textureLod( uBack, stB, lod );
  glass = vec3( ( texelR.xyz + ( vec3( ( 1.0 - texelR.w ) ) * uSurface ) ).x, ( texelG.xyz + ( vec3( ( 1.0 - texelG.w ) ) * uSurface ) ).y, ( texelB.xyz + ( vec3( ( 1.0 - texelB.w ) ) * uSurface ) ).z );

  // Top reflection
  nx = ( local.x / uHalf.x );
  glass = ( glass * pow( clamp( ( vec3( 1.0 ) - ( vec3( 1.0, 1.0, 0.72 ) * vec3( ( ( ( ( smoothstep( 0.75, -0.05, ( local.y / uHalf.y ) ) * ( ( nx * -0.12 ) + 1.0 ) ) * uTopRefl ) * 0.6 ) + 0.02 ) ) ) ), vec3( 0.0 ), vec3( 1.0 ) ), vec3( 0.45454545454545453 ) ) );

  // Frosted resting state
  glass = mix( glass, mix( uFrostCenter, uFrostEdge, pow( depth, 1.6 ) ), uFrost );

  // Inner shading
  up = clamp( ( - sdfDir.y ), 0.0, 1.0 );
  left = clamp( ( - sdfDir.x ), 0.0, 1.0 );
  right = clamp( sdfDir.x, 0.0, 1.0 );
  down = clamp( sdfDir.y, 0.0, 1.0 );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.19 ), ( uBevel * -0.024 ), dist ) * ( ( ( up + ( left * 0.6 ) ) + ( right * 0.3 ) ) + ( down * 0.15 ) ) ) * uInner ) * 2.2 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.73 ), ( uBevel * -0.13 ), dist ) * left ) * uInner ) * 2.0 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( exp( ( - pow( ( ( dist + ( uBevel * 0.45 ) ) / ( uBevel * 0.26 ) ), 2.0 ) ) ) * ( ( ( ( right * 0.9 ) + ( up * 0.5 ) ) + ( left * 0.4 ) ) + ( down * 0.3 ) ) ) * uInner ) * 1.5 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );

  // Rim light + fresnel. With a pointer on the page the rim faces the cursor instead: a bright
  // lit side and a faint cool bounce on the far side, so the highlight drifts a little as the
  // cursor moves. Only lean the fixed studio lighting toward the cursor (0.4): a full swing
  // reads as fake.
  lightCos = dot( sdfDir, uLightDir );
  facing = clamp( lightCos, 0.0, 1.0 );
  rimCol = mix( vec3( 1.0, 1.0, 1.0 ), mix( vec3( 0.82, 0.9, 1.08 ), vec3( 1.2, 0.95, 0.78 ), smoothstep( 0.1, -0.5, nx ) ), ( down * 0.6 ) );
  away = clamp( ( - lightCos ), 0.0, 1.0 );
  lean = ( uLightMix * 0.4 );
  rimCol = mix( rimCol, vec3( 0.12, 0.6, 1.2 ), ( mix( left, away, lean ) * 0.85 ) );
  rimW = max( ( uDevicePx * 1.1 ), 1.0 );
  glass = ( glass + ( rimCol * vec3( ( ( ( smoothstep( ( rimW * 1.6 ), 0.0, abs( ( dist + ( rimW * 1.8 ) ) ) ) * mix( ( ( ( ( pow( right, 2.0 ) * exp( ( - pow( ( local.y / 30.0 ), 2.0 ) ) ) ) * 0.9 ) + ( pow( down, 2.0 ) * 0.2 ) ) + ( pow( left, 2.0 ) * 0.55 ) ), ( ( pow( facing, 2.0 ) * 0.9 ) + ( pow( away, 2.0 ) * 0.55 ) ), lean ) ) * uRim ) + ( ( pow( clamp( ( 1.0 - normal.z ), 0.0, 1.0 ), 6.0 ) * mix( right, facing, lean ) ) * 0.02 ) ) ) ) );

  // Caustic
  glass = ( glass + ( vec3( 1.0, 0.92, 0.86 ) * vec3( ( ( smoothstep( 0.72, 0.98, depth ) * down ) * uCaustic ) ) ) );

  // Pointer light (LIGHT in engine.ts): white laid over the glass, strongest under the
  // pointer and falling off evenly to nothing at its radius.
  glass = mix( glass, vec3( 1.0, 1.0, 1.0 ), ( uLight.w * max( ( 1.0 - ( length( ( ( p - uCenter ) - uLight.xy ) ) / max( uLight.z, 0.001 ) ) ), 0.0 ) ) );

  // The edge of the lens, one pixel soft
  aa = max( fwidth( dist ), 0.0001 );
  mask = ( smoothstep( aa, ( - aa ), dist ) * uLensOn );

  // Foreground layer on top (optionally hidden inside the clear lens)
  stFg = vec2( vUv.x, vUv.y );
  stFront = stFg;
  fgTexel = texture( uFront, stFront );
  fg = ( fgTexel * vec4( ( 1.0 - ( ( mask * ( 1.0 - uFrost ) ) * uFgHide ) ) ) );

  // Glass drop shadow (tight + ambient), kept close to the glass and faded at the canvas border
  qNear = ( ( abs( ( local - vec2( 0.0, uShOff ) ) ) - uHalf ) + vec2( uRadius ) );
  qFar = ( ( abs( ( local - vec2( 0.0, ( uShOff * 1.6 ) ) ) ) - uHalf ) + vec2( uRadius ) );
  keep = pow( clamp( ( 1.0 - ( ( clamp( ( ( ( ( ( 1.0 - smoothstep( -6.0, uShSoft, ( ( length( max( qNear, 0.0 ) ) + min( max( qNear.x, qNear.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) + ( ( 1.0 - smoothstep( -10.0, ( uShSoft * 1.5 ), ( ( length( max( qFar, 0.0 ) ) + min( max( qFar.x, qFar.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) ) * ( ( smoothstep( -0.1, 0.9, ( local.y / uHalf.y ) ) * 0.92 ) + 0.08 ) ) * smoothstep( -4.0, 14.0, dist ) ), 0.0, 0.85 ) * smoothstep( 0.0, 14.0, min( min( px.x, px.y ), min( ( uSize.x - px.x ), ( uSize.y - px.y ) ) ) ) ) * uLensOn ) ), 0.0, 1.0 ), 0.45454545454545453 );

  // Outside the lens the backdrop under its shadow, inside it the glass, and the foreground over both
  col = ( fg + ( mix( vec4( ( base.xyz * vec3( keep ) ), ( base.w + ( ( 1.0 - base.w ) * ( 1.0 - keep ) ) ) ), vec4( clamp( glass, vec3( 0.0 ), vec3( 1.0 ) ), 1.0 ), mask ) * vec4( ( 1.0 - fg.w ) ) ) );
  outColor = max( vec4( col.xyz, col.w ), 0.0 );
}
`;
  var UNIFORMS = ["uSize", "uUnit", "uCenter", "uStretch", "uHalf", "uRadius", "uBevel", "uRefract", "uShift", "uMag", "uDisp", "uBlurC", "uBlurE", "uBlurShift", "uSurface", "uTopRefl", "uFrostCenter", "uFrostEdge", "uFrost", "uInner", "uLightDir", "uLightMix", "uDevicePx", "uRim", "uCaustic", "uLight", "uLensOn", "uFgHide", "uShSoft", "uShOff", "uShOp"];
  function makeLayer() {
    const canvas = document.createElement("canvas");
    canvas.width = 2;
    canvas.height = 2;
    return canvas;
  }
  function themeOf(el4) {
    const scoped = el4.closest("[data-mode]")?.getAttribute("data-mode");
    if (scoped) return scoped === "dark" ? "dark" : "light";
    return document.documentElement.getAttribute("data-mode") === "light" ? "light" : "dark";
  }
  function setVec3(u, hex2) {
    const [r, g, b] = hexToRgb(hex2);
    u[0] = r;
    u[1] = g;
    u[2] = b;
  }
  async function createRuntime() {
    const glCanvas = document.createElement("canvas");
    const context = glCanvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
    if (!context) throw new Error("WebGL2 is not available");
    const gl = context;
    let glW = 0;
    let glH = 0;
    let at;
    let block = new Float32Array(0);
    let alive = false;
    function setUp() {
      const compile = (type, src) => {
        const sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        return sh;
      };
      const vs = compile(gl.VERTEX_SHADER, VERTEX);
      const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
      const program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.bindAttribLocation(program, 0, "aPos");
      gl.bindAttribLocation(program, 1, "aUv");
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        if (gl.isContextLost()) return false;
        for (const sh of [vs, fs]) if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.warn("[liquid-glass] control shader failed to compile", gl.getShaderInfoLog(sh));
        throw new Error("The glass shader did not link");
      }
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, QUAD, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);
      const lens = gl.getUniformBlockIndex(program, "Lens");
      gl.uniformBlockBinding(program, lens, 0);
      const offsets = gl.getActiveUniforms(program, gl.getUniformIndices(program, [...UNIFORMS]), gl.UNIFORM_OFFSET);
      at = Object.fromEntries(UNIFORMS.map((name, i) => [name, offsets[i] / 4]));
      block = new Float32Array(gl.getActiveUniformBlockParameter(program, lens, gl.UNIFORM_BLOCK_DATA_SIZE) / 4);
      gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, gl.createBuffer());
      gl.bufferData(gl.UNIFORM_BUFFER, block.byteLength, gl.DYNAMIC_DRAW);
      gl.uniform1i(gl.getUniformLocation(program, "uBack"), 0);
      gl.uniform1i(gl.getUniformLocation(program, "uFront"), 1);
      gl.disable(gl.BLEND);
      gl.disable(gl.DEPTH_TEST);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      return true;
    }
    alive = setUp();
    function upload(tex, unit, layer, mipmapped) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      if (!tex) {
        tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mipmapped ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      } else gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, layer);
      if (mipmapped) gl.generateMipmap(gl.TEXTURE_2D);
      return tex;
    }
    const views = /* @__PURE__ */ new Set();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf2 = 0;
    const wake2 = () => {
      if (!raf2) raf2 = requestAnimationFrame(tick);
    };
    glCanvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      alive = false;
    });
    glCanvas.addEventListener("webglcontextrestored", () => {
      for (const v of views) {
        v.bgTex = v.fgTex = null;
        v.dirty = true;
      }
      glW = glCanvas.width;
      glH = glCanvas.height;
      alive = setUp();
      wake2();
    });
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        for (const v of views) {
          if (v.canvas === entry.target) {
            v.visible = entry.isIntersecting;
            if (v.visible) v.dirty = true;
          }
        }
      }
      wake2();
    });
    const themeChanged = () => {
      views.forEach((v) => v.dirty = true);
      wake2();
    };
    new MutationObserver(themeChanged).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-mode"],
      subtree: true
    });
    new MutationObserver(themeChanged).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    function resizeLayers(v, spec) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const devW = Math.max(2, Math.round(spec.width * dpr));
      const devH = Math.max(2, Math.round(spec.height * dpr));
      if (devW === v.devW && devH === v.devH && dpr === v.dpr) return;
      v.devW = devW;
      v.devH = devH;
      v.dpr = dpr;
      v.canvas.width = devW;
      v.canvas.height = devH;
      for (const c of [v.bgCanvas, v.fgCanvas]) {
        c.width = devW;
        c.height = devH;
      }
    }
    const pointer = { x: 0, y: 0, active: false, moved: false, mix: 0 };
    window.addEventListener(
      "pointermove",
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
        pointer.moved = true;
        wake2();
      },
      { passive: true }
    );
    window.addEventListener(
      "scroll",
      () => {
        pointer.moved = true;
        wake2();
      },
      { passive: true, capture: true }
    );
    document.documentElement.addEventListener("pointerleave", () => {
      pointer.active = false;
      pointer.moved = true;
      wake2();
    });
    for (const type of ["pointerdown", "pointerup", "pointercancel", "pointerout"]) {
      window.addEventListener(type, wake2, { passive: true, capture: true });
    }
    const beam = { x: 0, y: 0, over: null, id: -1 };
    window.addEventListener(
      "pointermove",
      (e) => {
        if (!LIGHT2.on || e.pointerId !== beam.id) return;
        beam.x = e.clientX;
        beam.y = e.clientY;
        beam.over = e.target;
      },
      { passive: true, capture: true }
    );
    window.addEventListener(
      "pointerdown",
      (e) => {
        if (!LIGHT2.on || e.button !== 0 || HANDED_ON.has(e)) return;
        beam.x = e.clientX;
        beam.y = e.clientY;
        beam.over = e.target;
        beam.id = e.pointerId;
      },
      { passive: true, capture: true }
    );
    const lift = (e) => {
      if (e.pointerId !== beam.id) return;
      beam.id = -1;
      for (const v of views) v.light.press = false;
    };
    window.addEventListener("pointerup", lift, { passive: true, capture: true });
    window.addEventListener("pointercancel", lift, { passive: true, capture: true });
    const key = (e) => {
      if (e.key !== " " && e.key !== "Enter") return;
      const down2 = e.type === "keydown";
      if (down2 && (!LIGHT2.on || e.repeat)) return;
      const focused = document.activeElement;
      for (const v of views) {
        const host3 = v.canvas.parentElement;
        const held = down2 && !!focused && !!host3 && (host3.contains(focused) || focused.contains(host3));
        if (held && !v.light.key && !v.light.press) v.light.x = v.light.y = 0;
        v.light.key = held;
      }
      wake2();
    };
    window.addEventListener("keydown", key, true);
    window.addEventListener("keyup", key, true);
    window.addEventListener(
      "focusout",
      () => {
        for (const v of views) v.light.key = false;
        wake2();
      },
      true
    );
    function pointerLight(v, spec, dt, still) {
      const l = v.light;
      const u = v.u.light;
      if (!LIGHT2.on && l.glow.x === 0 && u[3] === 0) return { changed: false, moving: false };
      if (LIGHT2.on && v.lensHx > 0 && beam.id !== -1 && !l.press) {
        const rect = v.canvas.getBoundingClientRect();
        const cx = rect.left + v.lensX * spec.unit;
        const cy = rect.top + v.lensY * spec.unit;
        const host3 = v.canvas.parentElement;
        const over2 = Math.abs(beam.x - cx) <= v.lensHx * spec.unit && Math.abs(beam.y - cy) <= v.lensHy * spec.unit && !!host3 && beam.over instanceof Node && host3.contains(beam.over) && !host3.matches(':disabled, [data-disabled], [aria-disabled="true"]');
        if (over2) {
          l.press = true;
          l.x = beam.x - cx;
          l.y = beam.y - cy;
        }
      }
      const held = l.press || l.key;
      const target = LIGHT2.on && held ? LIGHT2.press : 0;
      let moving = false;
      if (still) {
        l.glow.x = target;
        l.glow.v = 0;
      } else {
        moving = stepSpring(l.glow, target, held ? { omega: 2 * Math.PI / Math.max(LIGHT2.rise, 0.01), zeta: Math.min(1, Math.max(0.05, 1 - LIGHT2.riseBounce)) } : { omega: 2 * Math.PI / Math.max(LIGHT2.fade, 0.01), zeta: 1 }, dt);
      }
      const shine = Math.min(1, Math.max(0, l.glow.x));
      const strength = themeOf(v.canvas) === "dark" ? LIGHT2.strengthDark : LIGHT2.strength;
      const span = Math.min(Math.max(LIGHT2.sizeMin, LIGHT2.sizeMax), Math.max(LIGHT2.sizeMin, LIGHT2.size * 2 * Math.max(v.lensHx, v.lensHy) * spec.unit));
      const next = shine > 0 ? [l.x / spec.unit, l.y / spec.unit, span / spec.unit, shine * Math.min(1, Math.max(0, strength))] : [0, 0, 1, 0];
      const changed = next[0] !== u[0] || next[1] !== u[1] || next[2] !== u[2] || next[3] !== u[3];
      if (changed) for (let i = 0; i < 4; i++) u[i] = next[i];
      return { changed, moving };
    }
    function aimLight(v, spec) {
      const rect = v.canvas.getBoundingClientRect();
      const dx = pointer.x - (rect.left + v.lensX * spec.unit);
      const dy = pointer.y - (rect.top + v.lensY * spec.unit);
      const d = Math.hypot(dx, dy);
      const aim = d > 0.5 ? Math.round(Math.atan2(dy, dx) * (360 / Math.PI)) : v.aim;
      const mix = spec.cursorLight ? pointer.mix : 0;
      const same = mix === v.u.lightMix && (mix === 0 || aim === v.aim);
      if (aim !== v.aim) {
        v.aim = aim;
        v.u.lightDir[0] = Math.cos(aim * Math.PI / 360);
        v.u.lightDir[1] = Math.sin(aim * Math.PI / 360);
      }
      v.u.lightMix = mix;
      return !same;
    }
    function present(v) {
      if (!alive || !v.bgTex || !v.fgTex) return;
      if (glW < v.devW || glH < v.devH) {
        glW = glCanvas.width = Math.max(glW, v.devW);
        glH = glCanvas.height = Math.max(glH, v.devH);
      }
      gl.viewport(0, glH - v.devH, v.devW, v.devH);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, v.bgTex);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, v.fgTex);
      const u = v.u;
      block.set(u.size, at.uSize);
      block[at.uUnit] = u.unit;
      block[at.uDevicePx] = u.devicePx;
      block[at.uBlurShift] = u.blurShift;
      block.set(u.center, at.uCenter);
      block.set(u.half, at.uHalf);
      block[at.uRadius] = u.radius;
      block[at.uBevel] = u.bevel;
      block[at.uRefract] = u.refract;
      block[at.uMag] = u.mag;
      block[at.uDisp] = u.disp;
      block[at.uBlurC] = u.blurC;
      block[at.uBlurE] = u.blurE;
      block[at.uFrost] = u.frost;
      block[at.uRim] = u.rim;
      block[at.uCaustic] = u.caustic;
      block[at.uInner] = u.inner;
      block[at.uTopRefl] = u.topRefl;
      block[at.uShOp] = u.shOp;
      block[at.uShSoft] = u.shSoft;
      block[at.uShOff] = u.shOff;
      block.set(u.stretch, at.uStretch);
      block.set(u.shift, at.uShift);
      block.set(u.frostCenter, at.uFrostCenter);
      block.set(u.frostEdge, at.uFrostEdge);
      block.set(u.surface, at.uSurface);
      block[at.uLensOn] = u.lensOn;
      block.set(u.lightDir, at.uLightDir);
      block[at.uLightMix] = u.lightMix;
      block.set(u.light, at.uLight);
      block[at.uFgHide] = u.fgHide;
      gl.bufferSubData(gl.UNIFORM_BUFFER, 0, block);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      v.ctx.clearRect(0, 0, v.devW, v.devH);
      v.ctx.drawImage(glCanvas, 0, 0, v.devW, v.devH, 0, 0, v.devW, v.devH);
    }
    function render(v, refresh) {
      const t0 = performance.now();
      const spec = v.spec();
      resizeLayers(v, spec);
      const theme = themeOf(v.canvas);
      const tokens2 = glassTokens[theme];
      const bg = v.bgCanvas.getContext("2d");
      const fg = v.fgCanvas.getContext("2d");
      for (const ctx of [bg, fg]) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, v.devW, v.devH);
        ctx.setTransform(v.dpr, 0, 0, v.dpr, 0, 0);
      }
      const lens = spec.draw(bg, fg, tokens2, theme);
      if (alive) {
        v.bgTex = upload(v.bgTex, 0, v.bgCanvas, true);
        v.fgTex = upload(v.fgTex, 1, v.fgCanvas, false);
      }
      const u = v.u;
      u.size[0] = v.devW;
      u.size[1] = v.devH;
      u.unit = spec.unit * v.dpr;
      u.devicePx = 1 / (spec.unit * v.dpr);
      u.blurShift = Math.log2(Math.max(spec.unit * v.dpr / SHADER_DPR_REF, 1e-3));
      u.center[0] = lens.x;
      u.center[1] = lens.y;
      u.half[0] = Math.max(lens.hx, 0.5);
      u.half[1] = Math.max(lens.hy, 0.5);
      u.radius = Math.max(0, Math.min(lens.radius, Math.min(lens.hx, lens.hy) - 0.5));
      u.bevel = Math.max(lens.bevel, 1);
      u.refract = lens.refract;
      u.mag = lens.mag;
      u.disp = lens.disp;
      u.blurC = lens.blurCenter;
      u.blurE = lens.blurEdge;
      u.frost = lens.frost;
      u.rim = lens.rim;
      u.caustic = lens.caustic;
      u.inner = lens.inner;
      u.topRefl = lens.topRefl;
      u.shOp = lens.shadowOpacity;
      u.shSoft = lens.shadowSoftness;
      u.shOff = lens.shadowOffset;
      u.stretch[0] = lens.stretchX;
      u.stretch[1] = lens.stretchY;
      u.shift[0] = lens.shiftX;
      u.shift[1] = 0;
      setVec3(u.frostCenter, lens.frostCenter ?? tokens2.frostCenter);
      setVec3(u.frostEdge, lens.frostEdge ?? tokens2.frostEdge);
      if (refresh || !v.surface) v.surface = getComputedStyle(v.canvas).getPropertyValue("--glass-surface").trim() || tokens2.surface;
      setVec3(u.surface, v.surface.startsWith("#") ? v.surface : tokens2.surface);
      u.lensOn = lens.visible === false ? 0 : 1;
      u.fgHide = spec.fgUnderLens ?? 0;
      v.lensX = lens.x;
      v.lensY = lens.y;
      v.lensHx = lens.visible === false ? 0 : lens.hx * lens.stretchX;
      v.lensHy = lens.visible === false ? 0 : lens.hy * lens.stretchY;
      aimLight(v, spec);
      present(v);
      v.renders++;
      v.renderMs += performance.now() - t0;
    }
    let last3 = 0;
    function tick(now) {
      raf2 = 0;
      const dt = last3 ? Math.min((now - last3) / 1e3, 1 / 30) : 1 / 60;
      last3 = now;
      const mixTarget = pointer.active ? 1 : 0;
      const mixBefore = pointer.mix;
      pointer.mix = reducedMotion.matches ? mixTarget : pointer.mix + (mixTarget - pointer.mix) * Math.min(1, dt * 6);
      if (Math.abs(pointer.mix - mixTarget) < 2e-3) pointer.mix = mixTarget;
      const relight = pointer.moved || pointer.mix !== mixBefore;
      pointer.moved = false;
      let running2 = pointer.mix !== mixTarget;
      for (const v of views) {
        const spec = v.spec();
        const moving = spec.step?.(dt, reducedMotion.matches) ?? false;
        if (moving) running2 = true;
        if (!v.visible) continue;
        const lit = pointerLight(v, spec, dt, reducedMotion.matches);
        if (lit.moving) running2 = true;
        if (moving || v.dirty || spec.alwaysRender) {
          const refresh = v.dirty;
          v.dirty = false;
          render(v, refresh);
          if (spec.alwaysRender) running2 = true;
        } else if (relight && v.devW > 0) {
          const spec2 = v.spec();
          if (spec2.cursorLight && aimLight(v, spec2) || lit.changed) present(v);
        } else if (lit.changed && v.devW > 0) {
          present(v);
        }
      }
      if (running2) raf2 = requestAnimationFrame(tick);
      else last3 = 0;
    }
    wake2();
    return {
      async createView(canvas, spec) {
        const view = {
          canvas,
          ctx: canvas.getContext("2d", { willReadFrequently: false }),
          spec,
          bgCanvas: makeLayer(),
          fgCanvas: makeLayer(),
          bgTex: null,
          fgTex: null,
          u: createUniforms(),
          devW: 0,
          devH: 0,
          dpr: 0,
          dirty: true,
          visible: true,
          surface: "",
          lensX: 0,
          lensY: 0,
          aim: 9999,
          lensHx: 0,
          lensHy: 0,
          light: { glow: { x: 0, v: 0 }, x: 0, y: 0, press: false, key: false },
          renders: 0,
          renderMs: 0
        };
        views.add(view);
        io.observe(canvas);
        resizeLayers(view, spec());
        wake2();
        return {
          invalidate: () => {
            view.dirty = true;
            wake2();
          },
          stats: () => ({ renders: view.renders, ms: view.renderMs }),
          dispose: () => {
            views.delete(view);
            io.unobserve(canvas);
            gl.deleteTexture(view.bgTex);
            gl.deleteTexture(view.fgTex);
          }
        };
      }
    };
  }
  var runtime = null;
  function getGlassRuntime() {
    runtime ??= createRuntime();
    return runtime;
  }

  // engine/src/effects/olt/slider/physics.ts
  function stepSpring2(s, target, omega, zeta, dt) {
    const d = s.x - target;
    if (zeta > 0.9995) {
      const b = s.v + omega * d;
      const e = Math.exp(-omega * dt);
      s.x = target + (d + b * dt) * e;
      s.v = (s.v - omega * b * dt) * e;
    } else {
      const wd = omega * Math.sqrt(1 - zeta * zeta);
      const b = (s.v + zeta * omega * d) / wd;
      const e = Math.exp(-zeta * omega * dt);
      const cos = Math.cos(wd * dt);
      const sin = Math.sin(wd * dt);
      const x = (d * cos + b * sin) * e;
      s.x = target + x;
      s.v = e * wd * (b * cos - d * sin) - zeta * omega * x;
    }
    const settled = Math.abs(s.x - target) < 5e-4 * Math.max(1, Math.abs(target)) && Math.abs(s.v) < 5e-3;
    if (settled) {
      s.x = target;
      s.v = 0;
    }
    return !settled;
  }
  var PRESS = { omega: 16, zeta: 0.6 };
  var lerp = (a, b, t) => a + (b - a) * t;
  var saturate = (v) => Math.max(0, Math.min(1, v));
  var sliderOptics = {
    refraction: 37,
    restRefraction: 6,
    bevelWidth: 62,
    cornerRadius: 126,
    magnification: 0,
    dispersion: 0.12,
    blurCenter: 0.35,
    blurEdge: 2.2,
    frostBlur: 4,
    rimIntensity: 0.55,
    topReflection: 0.3,
    innerShading: 0.1,
    causticStrength: 0.08,
    shadowOpacity: 0.12,
    shadowSoftness: 34,
    shadowOffset: 22
  };
  function pressedLens(press, rest2, lens, frostAtRest, o = sliderOptics) {
    const p = Math.max(-0.12, Math.min(1.15, press));
    const pc = saturate(press);
    const hx = lerp(rest2.w / 2, lens.w / 2, p);
    const hy = lerp(rest2.h / 2, lens.h / 2, p);
    const frost = frostAtRest * (1 - pc);
    const clear = 1 - frost;
    return {
      hx,
      hy,
      radius: Math.min(lerp(rest2.h / 2, o.cornerRadius, pc), Math.min(hx, hy) - 1),
      bevel: Math.max(lerp(rest2.h * 0.42, o.bevelWidth, pc), 2),
      refract: lerp(o.restRefraction, o.refraction, pc) * lerp(0.06, 1, clear),
      mag: o.magnification * pc,
      disp: o.dispersion * clear,
      blurCenter: lerp(o.blurCenter, o.frostBlur, frost),
      blurEdge: lerp(o.blurEdge, o.frostBlur, frost),
      frost,
      rim: o.rimIntensity * lerp(0.04, 1, clear),
      caustic: o.causticStrength * clear,
      // A fully frosted (white) pill is flat: no inner shading bands or top dimming.
      inner: o.innerShading * clear,
      topRefl: o.topReflection * clear,
      // Only clear glass casts a shadow; a frosted pill sits flat.
      shadowOpacity: o.shadowOpacity * lerp(0.55, 1, pc) * clear,
      shadowSoftness: o.shadowSoftness * lerp(0.6, 1, pc),
      shadowOffset: o.shadowOffset * lerp(0.5, 1, pc)
    };
  }

  // engine/src/effects/olt/slider/draw.ts
  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.roundRect(x, y, Math.max(w, 0), Math.max(h, 0), rr);
  }
  function drawTrack(ctx, o) {
    const { x, y, length, height, fillEnd } = o;
    roundRect(ctx, x, y - height / 2, length, height, height / 2);
    ctx.fillStyle = o.track;
    ctx.fill();
    const end = Math.max(x + height, fillEnd);
    if (fillEnd <= x || (o.fillOpacity ?? 1) <= 0) return;
    ctx.save();
    ctx.globalAlpha = o.fillOpacity ?? 1;
    roundRect(ctx, x, y - height / 2, end - x, height, height / 2);
    ctx.fillStyle = o.accent;
    ctx.fill();
    ctx.restore();
  }
  function scaleOptics(o, k) {
    return {
      ...o,
      refraction: o.refraction * k,
      restRefraction: o.restRefraction * k,
      bevelWidth: o.bevelWidth * k,
      shadowSoftness: o.shadowSoftness * k,
      shadowOffset: o.shadowOffset * k
    };
  }

  // engine/src/effects/glassSlider.ts
  var TRACK = 32;
  var K = 0.6;
  var BAR = 0.5;
  var LENS = { w: 245 * K, h: 120 * K };
  var REST = { w: 132 * K, h: 68 * K };
  var PRESS_LEAD = 22;
  var OPT = { ...sliderOptics, refraction: sliderOptics.refraction * K, restRefraction: sliderOptics.restRefraction * K, bevelWidth: sliderOptics.bevelWidth * K, cornerRadius: sliderOptics.cornerRadius * K, blurEdge: sliderOptics.blurEdge * K, frostBlur: sliderOptics.frostBlur * K, shadowSoftness: sliderOptics.shadowSoftness * K, shadowOffset: sliderOptics.shadowOffset * K };
  var REST_HALF = REST.w / 2;
  var MARGIN = { x: 80, top: 80, bottom: 220 };
  var MOTION = { stretch: 3, smoothing: 30 };
  var SELECTOR = "input.bt-range:not(.bt-range-v)";
  var insts = /* @__PURE__ */ new Map();
  var watcher = null;
  var on = false;
  var nativeSetter = () => Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  function colour(host3, token, fallback) {
    const raw = getComputedStyle(host3).getPropertyValue(token).trim();
    if (!raw) return fallback;
    const probe = document.createElement("span");
    probe.style.cssText = `display:none;color:${fallback}`;
    probe.style.color = raw;
    (host3.parentElement ?? document.body).appendChild(probe);
    const c = getComputedStyle(probe).color;
    probe.remove();
    return c || fallback;
  }
  function hexOf(css2, fallback) {
    const m = css2.match(/\d+(\.\d+)?/g);
    if (!m || m.length < 3) return fallback;
    return "#" + m.slice(0, 3).map((n) => Math.round(Number(n)).toString(16).padStart(2, "0")).join("");
  }
  function attach(input) {
    if (insts.has(input) || !input.parentElement || input.disabled) return;
    const parent = input.parentElement;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.className = "bt-glass-canvas";
    canvas.style.cssText = "position:absolute;pointer-events:none;z-index:2";
    if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
    input.after(canvas);
    const g = { areaW: 0, unit: 1 };
    const trackH = () => parseFloat(getComputedStyle(input).getPropertyValue("--rng-h")) || 12;
    const layout = () => {
      g.unit = trackH() / TRACK;
      g.areaW = input.offsetWidth;
      const u = g.unit;
      canvas.style.left = `${input.offsetLeft - MARGIN.x * u}px`;
      canvas.style.top = `${input.offsetTop + input.offsetHeight / 2 - MARGIN.top * u}px`;
      canvas.style.width = `${g.areaW + MARGIN.x * 2 * u}px`;
      canvas.style.height = `${(MARGIN.top + MARGIN.bottom) * u}px`;
    };
    layout();
    const bounds2 = () => ({ min: Number(input.min || 0), max: Number(input.max || 100), step: Number(input.step || 1) });
    const fractionOf = () => {
      const { min, max } = bounds2();
      return max > min ? saturate((Number(input.value) - min) / (max - min)) : 0;
    };
    const sim = { value: { x: fractionOf(), v: 0 }, press: { x: 0, v: 0 }, stretch: 0, pressed: false };
    let drag = null;
    let handle = null;
    let dead = false;
    const length = () => Math.max(g.areaW / g.unit, 1);
    const glassCenter = () => {
      const lens = pressedLens(sim.press.x, REST, LENS, 1, OPT);
      const pc = saturate(sim.press.x);
      const len = length();
      return { lens, x: REST_HALF + sim.value.x * (len - 2 * REST_HALF) - PRESS_LEAD * pc * 0 };
    };
    const send = (v, fire) => {
      if (v !== input.value) {
        const set2 = nativeSetter();
        set2 ? set2.call(input, v) : input.value = v;
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }
      if (fire === "change") input.dispatchEvent(new Event("change", { bubbles: true }));
    };
    const setFraction = (f) => {
      const { min, max, step: step2 } = bounds2();
      const raw = min + saturate(f) * (max - min);
      const snapped = Math.min(max, Math.max(min, Math.round((raw - min) / step2) * step2 + min));
      send(String(Number(snapped.toFixed(6))), "input");
    };
    const localX = (e) => e.clientX - input.getBoundingClientRect().left;
    const down2 = (e) => {
      if (e.button !== 0 || drag) return;
      input.setPointerCapture(e.pointerId);
      input.focus({ preventScroll: true });
      sim.pressed = true;
      const x = localX(e);
      const { lens, x: gx } = glassCenter();
      let start2 = fractionOf();
      if (Math.abs(x / g.unit - gx) > lens.hx + 8) {
        start2 = saturate((x / g.unit - REST_HALF) / Math.max(1, length() - 2 * REST_HALF));
        setFraction(start2);
      }
      drag = { id: e.pointerId, startX: x, startFraction: start2, before: input.value, moved: false };
      handle?.invalidate();
      e.preventDefault();
    };
    const move2 = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = localX(e) - drag.startX;
      if (Math.abs(dx) > 3) drag.moved = true;
      setFraction(drag.startFraction + dx / Math.max(1, g.areaW - 2 * REST_HALF * g.unit));
    };
    const up2 = (e) => {
      if (drag && e.pointerId !== drag.id) return;
      if (drag && e.type === "pointercancel" && !drag.moved) send(drag.before, "input");
      const had = drag;
      drag = null;
      sim.pressed = false;
      if (had) send(input.value, "change");
      handle?.invalidate();
    };
    const changed = () => handle?.invalidate();
    input.addEventListener("pointerdown", down2);
    input.addEventListener("pointermove", move2);
    input.addEventListener("pointerup", up2);
    input.addEventListener("pointercancel", up2);
    input.addEventListener("input", changed);
    const redraw = () => {
      layout();
      handle?.invalidate();
    };
    document.addEventListener("visibilitychange", redraw);
    window.addEventListener("pageshow", redraw);
    window.addEventListener("pointerup", redraw, true);
    window.addEventListener("pointercancel", redraw, true);
    input.style.touchAction = "pan-y";
    const ro2 = new ResizeObserver(() => {
      layout();
      handle?.invalidate();
    });
    ro2.observe(input);
    ro2.observe(parent);
    const mo2 = new MutationObserver(() => handle?.invalidate());
    mo2.observe(input, { attributes: true, attributeFilter: ["value", "min", "max", "style"] });
    const dispose = () => {
      dead = true;
      handle?.dispose();
      handle = null;
      ro2.disconnect();
      mo2.disconnect();
      document.removeEventListener("visibilitychange", redraw);
      window.removeEventListener("pageshow", redraw);
      window.removeEventListener("pointerup", redraw, true);
      window.removeEventListener("pointercancel", redraw, true);
      input.style.touchAction = "";
      input.removeEventListener("pointerdown", down2);
      input.removeEventListener("pointermove", move2);
      input.removeEventListener("pointerup", up2);
      input.removeEventListener("pointercancel", up2);
      input.removeEventListener("input", changed);
      input.removeAttribute("data-gs");
      canvas.remove();
      insts.delete(input);
    };
    insts.set(input, { dispose });
    void Promise.resolve(getGlassRuntime()).then((rt) => rt.createView(canvas, () => {
      const u = g.unit;
      return {
        width: g.areaW + MARGIN.x * 2 * u,
        height: (MARGIN.top + MARGIN.bottom) * u,
        unit: u,
        cursorLight: true,
        step(dt, reduced2) {
          const target = fractionOf();
          const pressTarget = sim.pressed ? 1 : 0;
          if (reduced2) {
            sim.value = { x: target, v: 0 };
            sim.press = { x: pressTarget, v: 0 };
            sim.stretch = 0;
            return false;
          }
          const moving = stepSpring2(sim.value, target, MOTION.smoothing, 1, dt);
          const speed = sim.value.v * length();
          const stretch = Math.max(-0.04, Math.min(0.04, speed * 3e-5 * MOTION.stretch));
          sim.stretch += (stretch - sim.stretch) * Math.min(1, dt * 18);
          const pressing = stepSpring2(sim.press, pressTarget, PRESS.omega, PRESS.zeta, dt);
          return moving || pressing || Math.abs(sim.stretch) > 1e-4;
        },
        draw(bg, _fg, tokens2) {
          const track = colour(input, "--rng-track", tokens2.track);
          const accent = colour(input, "--rng-fill", tokens2.accent);
          canvas.style.setProperty("--glass-surface", hexOf(colour(input, "--bg", tokens2.surface), tokens2.surface));
          drawTrack(bg, { x: MARGIN.x * u, y: MARGIN.top * u, length: g.areaW, height: TRACK * BAR * u, fillEnd: (MARGIN.x + glassCenter().x) * u, track, accent });
          const { lens, x } = glassCenter();
          return { ...lens, x: MARGIN.x + x, y: MARGIN.top, stretchX: 1 + Math.abs(sim.stretch), stretchY: 1 - Math.abs(sim.stretch) * 0.45, shiftX: sim.stretch * -60, frostCenter: "#ffffff", frostEdge: "#e9ebef" };
        }
      };
    })).then((v) => {
      if (dead) {
        v.dispose();
        return;
      }
      handle = v;
      input.setAttribute("data-gs", "");
    }).catch(() => dispose());
  }
  var scan2 = () => {
    for (const [input] of insts) if (!input.isConnected) insts.get(input)?.dispose();
    if (on) document.querySelectorAll(SELECTOR).forEach((i) => {
      if (i.closest('[data-ui="liquid"]')) attach(i);
    });
  };
  function syncGlassSlider(enabled) {
    if (typeof document === "undefined") return;
    const want = enabled && !!document.createElement("canvas").getContext("webgl2");
    if (want === on) {
      if (on) scan2();
      return;
    }
    on = want;
    if (on) {
      watcher = new MutationObserver(() => scan2());
      watcher.observe(document.body, { childList: true, subtree: true });
      scan2();
    } else {
      watcher?.disconnect();
      watcher = null;
      [...insts.values()].forEach((i) => i.dispose());
    }
  }

  // engine/src/effects/glassControls.ts
  var SELECTOR2 = 'input[type="checkbox"]';
  var insts2 = /* @__PURE__ */ new Map();
  var watcher2 = null;
  var on2 = false;
  var TRACK2 = { w: 137, h: 60 };
  var KNOB = { w: 81, h: 51 };
  var PAD = (TRACK2.h - KNOB.h) / 2;
  var SMARGIN = { x: 60, top: 50, bottom: 130 };
  var FLICK = { speed: 0.11, window: 80 };
  var LENS_SCALE = 1.55;
  var REFRACTION = 26;
  var BOUNCE = 0.3;
  var BOX = 100;
  var CMARGIN = { x: 40, top: 40, bottom: 120 };
  var CAP = 1.2;
  var REST_BEND = 0.55;
  var SWELL = 1.18;
  function colour2(host3, expr, fallback) {
    const probe = document.createElement("span");
    probe.style.cssText = `display:none;color:${fallback}`;
    probe.style.color = expr;
    (host3.parentElement ?? document.body).appendChild(probe);
    const c = getComputedStyle(probe).color;
    probe.remove();
    return c || fallback;
  }
  var hexOf2 = (css2, fb) => {
    const m = css2.match(/\d+(\.\d+)?/g);
    return !m || m.length < 3 ? fb : "#" + m.slice(0, 3).map((n) => Math.round(Number(n)).toString(16).padStart(2, "0")).join("");
  };
  function attach2(input) {
    if (insts2.has(input) || !input.parentElement || input.disabled) return;
    const parent = input.parentElement;
    const isSwitch = input.getAttribute("role") === "switch";
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.className = "bt-glass-canvas";
    canvas.style.cssText = "position:absolute;pointer-events:none;z-index:2";
    if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
    input.after(canvas);
    const g = { unit: 1, w: 0, h: 0 };
    const margin = isSwitch ? SMARGIN : CMARGIN;
    const layout = () => {
      const h = input.offsetHeight || (isSwitch ? 28 : 22);
      g.h = h;
      g.unit = isSwitch ? h / TRACK2.h : h / BOX;
      g.w = isSwitch ? TRACK2.w * g.unit : h;
      const u = g.unit;
      const inner = isSwitch ? { w: TRACK2.w, h: TRACK2.h } : { w: BOX, h: BOX };
      canvas.style.left = `${input.offsetLeft - margin.x * u}px`;
      canvas.style.top = `${input.offsetTop - margin.top * u}px`;
      canvas.style.width = `${(inner.w + margin.x * 2) * u}px`;
      canvas.style.height = `${(inner.h + margin.top + margin.bottom) * u}px`;
    };
    layout();
    const sim = { pos: { x: input.checked ? 1 : 0, v: 0 }, fill: { x: input.checked ? 1 : 0, v: 0 }, press: { x: 0, v: 0 }, pressed: false, hover: false, dragPos: null };
    let drag = null;
    let handle = null;
    let dead = false;
    const travel = TRACK2.w - KNOB.w - PAD * 2;
    const localX = (e) => e.clientX - input.getBoundingClientRect().left;
    const flip = (next) => {
      if (input.checked !== next) input.click();
    };
    const down2 = (e) => {
      if (e.button !== 0 || input.disabled) return;
      sim.pressed = true;
      handle?.invalidate();
      if (!isSwitch || drag) return;
      input.setPointerCapture(e.pointerId);
      drag = { id: e.pointerId, startX: localX(e), startPos: input.checked ? 1 : 0, moved: false, trail: [{ x: localX(e), t: e.timeStamp }] };
      e.preventDefault();
    };
    const move2 = (e) => {
      const d = drag;
      if (!d || e.pointerId !== d.id) return;
      d.trail.push({ x: localX(e), t: e.timeStamp });
      while (d.trail.length > 2 && e.timeStamp - d.trail[0].t > FLICK.window) d.trail.shift();
      const dx = localX(e) - d.startX;
      if (!d.moved && Math.abs(dx) < 3) return;
      d.moved = true;
      sim.dragPos = saturate(d.startPos + dx / (travel * g.unit));
      handle?.invalidate();
    };
    const up2 = (e) => {
      sim.pressed = false;
      const d = drag;
      if (d && e.pointerId !== d.id) return;
      drag = null;
      if (d) {
        if (e.type === "pointercancel") sim.dragPos = null;
        else {
          const first = d.trail[0], span = e.timeStamp - first.t;
          const speed = span > 0 && span <= FLICK.window * 2 ? (localX(e) - first.x) / span : 0;
          const next = !d.moved ? !input.checked : Math.abs(speed) >= FLICK.speed ? speed > 0 : (sim.dragPos ?? 0) > 0.5;
          sim.dragPos = null;
          flip(next);
        }
        e.preventDefault();
      }
      handle?.invalidate();
    };
    const click = (e) => {
      if (isSwitch && e.isTrusted && e.detail > 0) e.preventDefault();
    };
    const changed = () => handle?.invalidate();
    const enter = () => {
      sim.hover = true;
      handle?.invalidate();
    };
    const leave = () => {
      sim.hover = false;
      handle?.invalidate();
    };
    input.addEventListener("pointerenter", enter);
    input.addEventListener("pointerleave", leave);
    input.addEventListener("pointerdown", down2);
    input.addEventListener("pointermove", move2);
    input.addEventListener("pointerup", up2);
    input.addEventListener("pointercancel", up2);
    input.addEventListener("pointerleave", up2);
    input.addEventListener("change", changed);
    input.addEventListener("click", click);
    const ro2 = new ResizeObserver(() => {
      layout();
      handle?.invalidate();
    });
    ro2.observe(input);
    ro2.observe(parent);
    const dispose = () => {
      dead = true;
      handle?.dispose();
      handle = null;
      ro2.disconnect();
      for (const [t, f] of [["pointerdown", down2], ["pointermove", move2], ["pointerup", up2], ["pointercancel", up2], ["pointerleave", up2], ["change", changed], ["click", click]]) input.removeEventListener(t, f);
      input.removeEventListener("pointerenter", enter);
      input.removeEventListener("pointerleave", leave);
      input.removeAttribute("data-gc");
      canvas.remove();
      insts2.delete(input);
    };
    insts2.set(input, { dispose });
    void Promise.resolve(getGlassRuntime()).then((rt) => rt.createView(canvas, () => {
      const u = g.unit;
      const inner = isSwitch ? { w: TRACK2.w, h: TRACK2.h } : { w: BOX, h: BOX };
      return {
        width: (inner.w + margin.x * 2) * u,
        height: (inner.h + margin.top + margin.bottom) * u,
        unit: u,
        cursorLight: true,
        step(dt, reduced2) {
          if (isSwitch) {
            const target2 = sim.dragPos ?? (input.checked ? 1 : 0);
            if (reduced2) {
              sim.pos = { x: target2, v: 0 };
              sim.press = { x: sim.pressed ? 1 : 0, v: 0 };
              return false;
            }
            const travelling = sim.dragPos === null && Math.abs(sim.pos.x - target2) > 0.08;
            const a2 = sim.dragPos !== null ? stepSpring2(sim.pos, target2, 40, 1, dt) : stepSpring2(sim.pos, target2, 15, 1 - BOUNCE, dt);
            const b2 = stepSpring2(sim.press, sim.pressed || travelling ? 1 : sim.hover ? 0.32 : 0, PRESS.omega, PRESS.zeta, dt);
            return a2 || b2;
          }
          const target = input.checked ? 1 : 0;
          if (reduced2) {
            sim.fill = { x: target, v: 0 };
            sim.press = { x: sim.pressed ? 1 : 0, v: 0 };
            return false;
          }
          const a = stepSpring2(sim.fill, target, 18, 1, dt);
          const b = stepSpring2(sim.press, sim.pressed ? 1 : sim.hover ? 0.32 : 0, PRESS.omega, PRESS.zeta, dt);
          return a || b;
        },
        draw(bg, _fg, tokens2) {
          const accent = colour2(input, "hsl(var(--accent))", tokens2.accent);
          canvas.style.setProperty("--glass-surface", hexOf2(colour2(input, "hsl(var(--bg))", tokens2.surface), tokens2.surface));
          if (isSwitch) {
            drawTrack(bg, { x: margin.x * u, y: (margin.top + TRACK2.h / 2) * u, length: TRACK2.w * u, height: TRACK2.h * u, fillEnd: (margin.x + TRACK2.w) * u, track: tokens2.track, accent, fillOpacity: saturate(sim.pos.x) });
            const k = KNOB.h * LENS_SCALE / 120;
            const o2 = { ...scaleOptics(sliderOptics, k), refraction: REFRACTION, cornerRadius: 999 };
            const lens2 = pressedLens(sim.press.x, KNOB, { w: KNOB.w * LENS_SCALE, h: KNOB.h * LENS_SCALE }, 1, o2);
            return { ...lens2, x: margin.x + PAD + KNOB.w / 2 + sim.pos.x * travel, y: margin.top + TRACK2.h / 2, stretchX: 1, stretchY: 1, shiftX: 0, frostCenter: "#ffffff", frostEdge: "#e9ebef" };
          }
          const box = BOX * u, x = margin.x * u, y = margin.top * u, radius = input.closest('[data-shape="circle"]') ? BOX / 2 : 30, r = radius / BOX * box;
          roundRect(bg, x, y, box, box, r);
          bg.fillStyle = tokens2.well;
          bg.fill();
          const p = saturate(sim.fill.x);
          if (p > 0) {
            bg.save();
            bg.globalAlpha = p;
            roundRect(bg, x, y, box, box, r);
            bg.fillStyle = accent;
            bg.fill();
            if (p > 0.02) {
              const cx = x + box / 2, cy = y + box / 2;
              const pts = [[-0.27, 0.02], [-0.08, 0.2], [0.29, -0.2]].map(([px, py]) => [cx + px * box, cy + py * box]);
              const l1 = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]), l2 = Math.hypot(pts[2][0] - pts[1][0], pts[2][1] - pts[1][1]);
              bg.strokeStyle = "#ffffff";
              bg.lineWidth = box * 0.13;
              bg.lineCap = "round";
              bg.lineJoin = "round";
              bg.setLineDash([l1 + l2, l1 + l2]);
              bg.lineDashOffset = (l1 + l2) * (1 - p);
              bg.beginPath();
              bg.moveTo(pts[0][0], pts[0][1]);
              bg.lineTo(pts[1][0], pts[1][1]);
              bg.lineTo(pts[2][0], pts[2][1]);
              bg.stroke();
            }
            bg.restore();
          }
          const scaled = scaleOptics(sliderOptics, BOX * CAP * SWELL / 120);
          const o = { ...scaled, restRefraction: scaled.refraction * REST_BEND, cornerRadius: radius * CAP * SWELL };
          const lens = pressedLens(sim.press.x, { w: BOX * CAP, h: BOX * CAP }, { w: BOX * CAP * SWELL, h: BOX * CAP * SWELL }, 0, o);
          lens.radius = radius * (lens.hy / (BOX / 2));
          return { ...lens, x: margin.x + BOX / 2, y: margin.top + BOX / 2, stretchX: 1, stretchY: 1, shiftX: 0 };
        }
      };
    })).then((v) => {
      if (dead) {
        v.dispose();
        return;
      }
      handle = v;
      input.setAttribute("data-gc", isSwitch ? "switch" : "check");
    }).catch(() => dispose());
  }
  var scan3 = () => {
    for (const [input] of insts2) if (!input.isConnected) insts2.get(input)?.dispose();
    if (on2) document.querySelectorAll(SELECTOR2).forEach((i) => {
      if (i.closest('[data-ui="liquid"]')) attach2(i);
    });
  };
  function syncGlassControls(enabled) {
    if (typeof document === "undefined") return;
    const want = enabled && !!document.createElement("canvas").getContext("webgl2");
    if (want === on2) {
      if (on2) scan3();
      return;
    }
    on2 = want;
    if (on2) {
      watcher2 = new MutationObserver(() => scan3());
      watcher2.observe(document.body, { childList: true, subtree: true });
      scan3();
    } else {
      watcher2?.disconnect();
      watcher2 = null;
      [...insts2.values()].forEach((i) => i.dispose());
    }
  }

  // engine/src/effects/olt/button/physics.ts
  var SPRINGS = { press: { omega: 16, zeta: 0.6 }, hoverX: { omega: 17, zeta: 0.42 }, hoverY: { omega: 12, zeta: 0.34 } };
  var PRESS_SCALE = 1.08;
  var HOVER_SCALE = 1.04;
  var MAX_GROW_PX = 6;
  var PULL = {
    smallUntil: 72,
    smallReach: 4,
    smallReachPerPx: 0.15,
    reach: 3,
    reachPerPx: 0.04,
    reachMax: 10,
    resistance: 0.55,
    follow: 0.18,
    followPerPx: 5e-4,
    release: 0.5,
    releaseBounce: 0.42,
    stretch: 0.5,
    stretchPerSpeed: 7e-5,
    stretchPerDrift: 5e-5,
    smallStretchMax: 0.2,
    stretchMax: 0.12,
    driftIn: 12,
    driftOut: 10
  };
  var clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  function rubberBand(offset, limit, resistance = 0.55) {
    if (!(limit > 0)) return 0;
    return Math.sign(offset) * limit * (1 - 1 / (Math.abs(offset) * resistance / limit + 1));
  }

  // engine/src/effects/glassButtons.ts
  var SEL = ".btn";
  var states = /* @__PURE__ */ new Map();
  var on3 = false;
  var raf = 0;
  var last = 0;
  var reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  var get = (el4) => {
    let s = states.get(el4);
    if (!s) states.set(el4, s = { el: el4, press: { x: 0, v: 0 }, gx: { x: 0, v: 0 }, gy: { x: 0, v: 0 }, scale: { x: 1, v: 0 }, px: { x: 0, v: 0 }, py: { x: 0, v: 0 }, hover: false, lean: { x: 0, y: 0 }, down: false, by: null, dx: 0, dy: 0, own: null, moved: "", scaled: "", turned: "" });
    return s;
  };
  var btn = (t) => t instanceof Element ? t.closest(SEL) : null;
  var off = (el4) => el4.matches(':disabled, [data-disabled], [aria-disabled="true"]');
  var rest = (s) => {
    const r = s.el.getBoundingClientRect();
    return { x: r.left + r.width / 2 - s.px.x, y: r.top + r.height / 2 - s.py.x };
  };
  function step(s, dt) {
    const el4 = s.el, w = Math.max(el4.offsetWidth, 1), h = Math.max(el4.offsetHeight, 1), size = Math.max(w, h);
    const max = 1 + 2 * MAX_GROW_PX / w;
    const down2 = s.down || !!s.by;
    const target = down2 ? Math.min(PRESS_SCALE, max) : s.hover ? Math.min(1 + (HOVER_SCALE - 1) * 0.5, max) : 1;
    let moving = stepSpring(s.press, down2 ? 1 : 0, SPRINGS.press, dt);
    moving = stepSpring(s.gx, s.hover ? 1 : 0, SPRINGS.hoverX, dt) || moving;
    moving = stepSpring(s.gy, s.hover ? 1 : 0, SPRINGS.hoverY, dt) || moving;
    moving = stepSpring(s.scale, target, SPRINGS.press, dt) || moving;
    const small = size <= PULL.smallUntil;
    let tx = s.hover && !s.down ? s.lean.x * 0.25 : 0, ty = s.hover && !s.down ? s.lean.y * 0.25 : 0;
    if (s.by) {
      const by = s.by, at = rest(s);
      const ddx = small ? by.nx - by.x - (at.x - by.cx) : by.nx - clamp(by.nx, at.x - w / 2, at.x + w / 2);
      const ddy = small ? by.ny - by.y - (at.y - by.cy) : by.ny - clamp(by.ny, at.y - h / 2, at.y + h / 2);
      const limit = small ? PULL.smallReach + PULL.smallReachPerPx * size : Math.min(PULL.reachMax, PULL.reach + PULL.reachPerPx * size);
      tx = rubberBand(ddx, limit, PULL.resistance);
      ty = rubberBand(ddy, limit, PULL.resistance);
      if (dt > 0) {
        s.dx += ((at.x - by.lx) / dt - s.dx) * Math.min(1, dt * PULL.driftIn);
        s.dy += ((at.y - by.ly) / dt - s.dy) * Math.min(1, dt * PULL.driftIn);
      }
      by.lx = at.x;
      by.ly = at.y;
      moving = true;
    } else {
      s.dx = Math.abs(s.dx) < 1 ? 0 : s.dx * Math.exp(-dt * PULL.driftOut);
      s.dy = Math.abs(s.dy) < 1 ? 0 : s.dy * Math.exp(-dt * PULL.driftOut);
    }
    const sp = s.by ? { omega: 2 * Math.PI / (PULL.follow + PULL.followPerPx * s.by.size), zeta: 1 } : { omega: 2 * Math.PI / PULL.release, zeta: 1 - PULL.releaseBounce };
    moving = stepSpring(s.px, tx, sp, dt) || moving;
    moving = stepSpring(s.py, ty, sp, dt) || moving;
    const most = small ? PULL.smallStretchMax : PULL.stretchMax;
    const pm = Math.hypot(s.px.x, s.py.x), vm = Math.hypot(s.px.v, s.py.v), dm = Math.hypot(s.dx, s.dy);
    const k = Math.min(most, PULL.stretch * pm / size + PULL.stretchPerSpeed * vm + PULL.stretchPerDrift * dm);
    const ang = pm > 0.2 ? Math.atan2(s.py.x, s.px.x) : vm > 1 ? Math.atan2(s.py.v, s.px.v) : dm > 1 ? Math.atan2(s.dy, s.dx) : 0;
    const along2 = 1 + k, across = 1 / Math.sqrt(1 + k);
    const pulled = Math.abs(s.px.x) > 0.01 || Math.abs(s.py.x) > 0.01;
    const mv = !pulled ? "" : s.own ? `calc(${s.own[0]} + ${s.px.x.toFixed(3)}px) calc(${s.own[1] ?? "0px"} + ${s.py.x.toFixed(3)}px)` : `${s.px.x.toFixed(3)}px ${s.py.x.toFixed(3)}px`;
    const g = s.scale.x;
    const sc = Math.abs(g - 1) < 1e-4 ? "" : g.toFixed(4);
    const tf = k < 1e-4 ? "" : `rotate(${ang.toFixed(4)}rad) scale(${along2.toFixed(5)}, ${across.toFixed(5)}) rotate(${(-ang).toFixed(4)}rad)`;
    if (tf !== s.turned) el4.style.transform = s.turned = tf;
    if (mv !== s.moved) el4.style.translate = s.moved = mv;
    if (sc !== s.scaled) el4.style.scale = s.scaled = sc;
    return moving || !!s.by || s.dx !== 0 || s.dy !== 0;
  }
  function frame(t) {
    raf = 0;
    const dt = Math.min(0.05, last ? (t - last) / 1e3 : 1 / 60);
    last = t;
    let any = false;
    for (const [el4, s] of states) {
      if (!el4.isConnected) {
        states.delete(el4);
        continue;
      }
      if (step(s, dt)) any = true;
      else if (!s.hover && !s.down) states.delete(el4);
    }
    if (any && on3) raf = requestAnimationFrame(frame);
    else last = 0;
  }
  var wake = () => {
    if (!raf && on3) raf = requestAnimationFrame(frame);
  };
  var over = (e) => {
    if (e.pointerType === "touch") return;
    const b = btn(e.target);
    if (b && !off(b)) {
      const s = get(b);
      if (!s.hover) {
        s.hover = true;
        wake();
      }
    }
  };
  var out = (e) => {
    const b = btn(e.target);
    if (b && states.has(b) && !b.contains(e.relatedTarget)) {
      {
        const o = states.get(b);
        o.hover = false;
        o.lean.x = o.lean.y = 0;
      }
      wake();
    }
  };
  var down = (e) => {
    if (e.button !== 0 || reduced()) return;
    const b = btn(e.target);
    if (!b || off(b)) return;
    const s = get(b);
    s.down = true;
    if (!s.moved) {
      const own = getComputedStyle(b).translate;
      s.own = !own || own === "none" ? null : own.split(" ");
    }
    const at = rest(s);
    s.by = { id: e.pointerId, x: e.clientX, y: e.clientY, nx: e.clientX, ny: e.clientY, cx: at.x, cy: at.y, lx: at.x, ly: at.y, size: Math.max(b.offsetWidth, b.offsetHeight) };
    s.dx = s.dy = 0;
    wake();
  };
  var move = (e) => {
    for (const s of states.values()) {
      if (s.by?.id === e.pointerId) {
        s.by.nx = e.clientX;
        s.by.ny = e.clientY;
        wake();
      } else if (s.hover && !s.down && e.pointerType !== "touch") {
        const at = rest(s), w = s.el.offsetWidth || 1, h = s.el.offsetHeight || 1, reach = Math.min(7, Math.max(w, h) * 0.1 + 2);
        s.lean.x = clamp((e.clientX - at.x) / (w / 2) * reach, -reach, reach);
        s.lean.y = clamp((e.clientY - at.y) / (h / 2) * reach, -reach, reach);
        wake();
      }
    }
  };
  var up = (e) => {
    for (const s of states.values()) if (s.by?.id === e.pointerId || s.down && !s.by) {
      s.by = null;
      s.down = false;
      wake();
    }
  };
  var noNativeDrag = (e) => {
    if (btn(e.target)) e.preventDefault();
  };
  function syncGlassButtons(enabled) {
    if (typeof window === "undefined" || enabled === on3) return;
    on3 = enabled;
    const m = enabled ? "addEventListener" : "removeEventListener";
    document[m]("dragstart", noNativeDrag, true);
    document[m]("pointerover", over, true);
    document[m]("pointerout", out, true);
    window[m]("pointerdown", down, { capture: true, passive: true });
    window[m]("pointermove", move, { capture: true, passive: true });
    window[m]("pointerup", up, true);
    window[m]("pointercancel", up, true);
    if (!enabled) {
      cancelAnimationFrame(raf);
      raf = 0;
      for (const s of states.values()) {
        s.el.style.translate = "";
        s.el.style.scale = "";
        s.el.style.transform = "";
      }
      states.clear();
    }
  }

  // engine/src/effects/olt/popup/dom-snapshot.ts
  var CORNERS = ["TopLeft", "TopRight", "BottomRight", "BottomLeft"];
  function radiusOf(style, w, h) {
    const first = style.borderTopLeftRadius;
    if (!first.includes("%") && !first.includes(" ") && first === style.borderTopRightRadius && first === style.borderBottomRightRadius && first === style.borderBottomLeftRadius)
      return Math.min(parseFloat(first) || 0, w / 2, h / 2);
    return CORNERS.map((corner) => {
      const [rx = "0", ry = rx] = style[`border${corner}Radius`].split(" ");
      return { x: Math.max(0, lengthOf(rx, w)), y: Math.max(0, lengthOf(ry, h)) };
    });
  }
  var isRounded = (radius) => typeof radius === "number" ? radius > 0 : radius.some((corner) => corner.x > 0 && corner.y > 0);
  var insetRadius = (radius, by) => typeof radius === "number" ? Math.max(0, radius - by) : radius.map((corner) => ({ x: Math.max(0, corner.x - by), y: Math.max(0, corner.y - by) }));
  var isVisibleColor = (color) => !!color && color !== "transparent" && !/rgba\(.*,\s*0\)$/.test(color) && !/\/\s*0\)$/.test(color);
  function splitTop(text, separator) {
    const parts = [];
    let depth = 0;
    let start2 = 0;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === "(") depth++;
      else if (ch === ")") depth--;
      else if (ch === separator && depth === 0) {
        parts.push(text.slice(start2, i));
        start2 = i + 1;
      }
    }
    parts.push(text.slice(start2));
    return parts.map((part) => part.trim()).filter(Boolean);
  }
  var lengthOf = (token, span) => token.endsWith("%") ? span * parseFloat(token) / 100 : parseFloat(token) || 0;
  function along(token, free) {
    if (!token) return free / 2;
    const calc = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(token);
    if (calc) return free * Number(calc[1]) / 100 + (calc[2] === "-" ? -1 : 1) * Number(calc[3]);
    if (/^-?[\d.]/.test(token)) return lengthOf(token, free);
    return token === "left" || token === "top" ? 0 : token === "right" || token === "bottom" ? free : free / 2;
  }
  function placeOf(position, freeX, freeY) {
    let [a, b, c, d] = splitTop(position, " ");
    if (d) return [a === "right" ? freeX - along(b, freeX) : along(b, freeX), c === "bottom" ? freeY - along(d, freeY) : along(d, freeY)];
    if (a === "top" || a === "bottom" || b === "left" || b === "right") [a, b] = [b, a];
    return [along(a, freeX), along(b, freeY)];
  }
  var verdicts = /* @__PURE__ */ new WeakMap();
  function isClean(source3, key = "") {
    const known = verdicts.get(source3);
    if (known && known.key === key) return known.ok;
    let ok = false;
    try {
      const probe = document.createElement("canvas");
      probe.width = probe.height = 1;
      const ctx = probe.getContext("2d", { willReadFrequently: true });
      if (ctx) {
        ctx.drawImage(source3, 0, 0, 1, 1);
        ctx.getImageData(0, 0, 1, 1);
        ok = true;
      }
    } catch {
    }
    verdicts.set(source3, { key, ok });
    return ok;
  }
  var waiting = /* @__PURE__ */ new WeakMap();
  function isLoaded(image, onStale) {
    if (image.complete) return image.naturalWidth > 0;
    if (!onStale) return false;
    let callbacks = waiting.get(image);
    if (!callbacks) {
      const pending = callbacks = /* @__PURE__ */ new Set();
      waiting.set(image, pending);
      image.addEventListener(
        "load",
        () => {
          waiting.delete(image);
          pending.forEach((notify) => notify());
        },
        { once: true }
      );
    }
    callbacks.add(onStale);
    return false;
  }
  var isSameOrigin = (src) => {
    try {
      const url = new URL(src, location.href);
      return url.protocol === "data:" || url.protocol === "blob:" || url.origin === location.origin;
    } catch {
      return false;
    }
  };
  var copies = /* @__PURE__ */ new Map();
  function imageCopy(src) {
    let image = copies.get(src);
    if (!image) {
      if (copies.size > 200) copies.clear();
      image = new Image();
      if (!isSameOrigin(src)) image.crossOrigin = "anonymous";
      image.decoding = "async";
      image.src = src;
      copies.set(src, image);
    }
    return image;
  }
  function drawFitted(ctx, source3, sw, sh, box, radius, style) {
    const fit = style.objectFit;
    let w = box.w;
    let h = box.h;
    if (fit !== "fill") {
      const contain = Math.min(box.w / sw, box.h / sh);
      const k = fit === "cover" ? Math.max(box.w / sw, box.h / sh) : fit === "none" ? 1 : fit === "scale-down" ? Math.min(1, contain) : contain;
      w = sw * k;
      h = sh * k;
    }
    const [ox, oy] = placeOf(style.objectPosition, box.w - w, box.h - h);
    const clips = isRounded(radius) || w > box.w + 0.5 || h > box.h + 0.5;
    if (clips) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(box.x, box.y, box.w, box.h, radius);
      ctx.clip();
    }
    ctx.drawImage(source3, box.x + ox, box.y + oy, w, h);
    if (clips) ctx.restore();
  }
  var svgCache = /* @__PURE__ */ new WeakMap();
  var svgTaints = false;
  function drawSvg(ctx, svg, color, box, onStale, cacheKey) {
    if (svgTaints) return;
    const key = `${color}|${cacheKey}|${Math.round(box.w)}x${Math.round(box.h)}`;
    let entry = svgCache.get(svg);
    if (!entry || entry.key !== key) {
      const clone = svg.cloneNode(true);
      const originals = [svg, ...svg.querySelectorAll("*")];
      const clones = [clone, ...clone.querySelectorAll("*")];
      originals.forEach((original, i) => {
        const style = getComputedStyle(original);
        const target = clones[i];
        target.removeAttribute("class");
        target.style.fill = style.fill;
        target.style.stroke = style.stroke;
        target.style.animation = "none";
      });
      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      clone.setAttribute("width", String(box.w));
      clone.setAttribute("height", String(box.h));
      clone.style.color = color;
      const image = new Image();
      image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(clone))}`;
      entry = { key, image };
      svgCache.set(svg, entry);
    }
    if (!isLoaded(entry.image, onStale)) return;
    if (isClean(entry.image)) ctx.drawImage(entry.image, box.x, box.y, box.w, box.h);
    else svgTaints = true;
  }
  function parseStops(args, currentColor) {
    const stops = [];
    for (const arg of args) {
      const tokens2 = splitTop(arg, " ");
      const positions = [];
      while (tokens2.length && /^-?[\d.]+(%|px)$/.test(tokens2[tokens2.length - 1])) positions.unshift(tokens2.pop());
      if (!tokens2.length) continue;
      const color = tokens2.join(" ").replace(/currentcolor/gi, currentColor);
      if (!positions.length) stops.push({ color, at: null, px: false });
      for (const position of positions) stops.push({ color, at: parseFloat(position), px: position.endsWith("px") });
    }
    return stops.length > 1 ? stops : null;
  }
  function parseImage(text, currentColor) {
    const url = /^url\((['"]?)(.*)\1\)$/.exec(text);
    if (url) return { kind: "url", src: url[2] };
    const gradient = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(text);
    if (!gradient) return null;
    const repeating = !!gradient[1];
    const args = splitTop(gradient[3], ",");
    const first = args[0] ?? "";
    const head = first.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim();
    const spaceOnly = head === "" && first !== "";
    if (gradient[2] === "linear") {
      let angle = Math.PI;
      let corner = "";
      let isDirection = spaceOnly;
      if (/^to\s/.test(head)) {
        const v = /top/.test(head) ? "t" : /bottom/.test(head) ? "b" : "";
        const hz = /left/.test(head) ? "l" : /right/.test(head) ? "r" : "";
        if (v && hz) corner = v + hz;
        else angle = { t: 0, r: Math.PI / 2, b: Math.PI, l: Math.PI * 1.5 }[v || hz] ?? Math.PI;
        isDirection = true;
      } else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(head)) {
        const n = parseFloat(head);
        angle = head.endsWith("turn") ? n * Math.PI * 2 : head.endsWith("grad") ? n * Math.PI / 200 : head.endsWith("rad") ? n : n * Math.PI / 180;
        isDirection = true;
      }
      const stops2 = parseStops(isDirection ? args.slice(1) : args, currentColor);
      return stops2 && { kind: "linear", repeating, stops: stops2, angle, corner };
    }
    const isShape = spaceOnly || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(head);
    const [shape = "", at = "center"] = isShape ? head.split(/\s*\bat\s+/) : [];
    const size = shape.match(/-?[\d.]+(px|%)/g) ?? [];
    const stops = parseStops(isShape ? args.slice(1) : args, currentColor);
    return stops && {
      kind: "radial",
      repeating,
      stops,
      circle: /circle/.test(shape) || size.length === 1,
      extent: /(closest|farthest)-(side|corner)/.exec(shape)?.[0] ?? "farthest-corner",
      size,
      at
    };
  }
  var parsed = /* @__PURE__ */ new Map();
  function imagesOf(style) {
    const value = style.backgroundImage;
    const key = /currentcolor/i.test(value) ? `${value}|${style.color}` : value;
    let images = parsed.get(key);
    if (!images) {
      if (parsed.size > 300) parsed.clear();
      images = splitTop(value, ",").map((image) => parseImage(image, style.color));
      parsed.set(key, images);
    }
    return images;
  }
  function clearOf(color) {
    const legacy = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(color);
    if (legacy) return `rgba(${legacy[1]}, ${legacy[2]}, ${legacy[3]}, 0)`;
    const modern = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(color);
    return modern ? `${modern[1]} / 0)` : color;
  }
  function rampOf(stops, length, repeating, reach = 1) {
    const at = stops.map((stop) => stop.at === null ? null : stop.px ? stop.at / Math.max(length, 1e-6) : stop.at / 100);
    if (at[0] === null) at[0] = 0;
    if (at[at.length - 1] === null) at[at.length - 1] = 1;
    for (let i = 1; i < at.length; i++) {
      if (at[i] === null) {
        let j = i;
        while (at[j] === null) j++;
        const a = at[i - 1];
        const b = Math.max(at[j], a);
        for (let k = i; k < j; k++) at[k] = a + (b - a) * (k - i + 1) / (j - i + 1);
      }
      at[i] = Math.max(at[i], at[i - 1]);
    }
    let list = [];
    stops.forEach((stop, i) => {
      const p = at[i];
      const before = stops[i - 1];
      const after = stops[i + 1];
      const fades = !isVisibleColor(stop.color);
      const fromBefore = fades && !!before && isVisibleColor(before.color);
      const toAfter = fades && !!after && isVisibleColor(after.color);
      if (fromBefore) list.push([p, clearOf(before.color)]);
      if (toAfter) list.push([p, clearOf(after.color)]);
      if (!fromBefore && !toAfter) list.push([p, stop.color]);
    });
    let from = list[0][0];
    let to = list[list.length - 1][0];
    const period = to - from;
    if (repeating && period > 1e-4) {
      const first = Math.floor(-from / period);
      const count = Math.ceil((reach - from) / period) - first;
      if (count > 200) return null;
      const one = list;
      list = [];
      for (let k = first; k < first + count; k++) for (const [p, color] of one) list.push([p + k * period, color]);
      from += first * period;
      to = from + count * period;
    }
    const span = Math.max(to - from, 0.02 / Math.max(length, 1e-6));
    return { from, to: from + span, stops: list.map(([p, color]) => [Math.min(1, Math.max(0, (p - from) / span)), color]) };
  }
  function fillGradient(ctx, gradient, w, h) {
    if (gradient.kind === "linear") {
      let angle = gradient.angle;
      if (gradient.corner) {
        const base = Math.atan2(h, w);
        angle = { tr: base, br: Math.PI - base, bl: Math.PI + base, tl: -base }[gradient.corner] ?? base;
      }
      const sin = Math.sin(angle);
      const cos = Math.cos(angle);
      const length = Math.abs(w * sin) + Math.abs(h * cos);
      const ramp2 = rampOf(gradient.stops, length, gradient.repeating);
      if (!ramp2) return;
      const x = (t) => w / 2 + sin * length * (t - 0.5);
      const y = (t) => h / 2 - cos * length * (t - 0.5);
      const fill2 = ctx.createLinearGradient(x(ramp2.from), y(ramp2.from), x(ramp2.to), y(ramp2.to));
      for (const [p, color] of ramp2.stops) fill2.addColorStop(p, color);
      ctx.fillStyle = fill2;
      ctx.fillRect(0, 0, w, h);
      return;
    }
    const [cx, cy] = placeOf(gradient.at, w, h);
    const dx = [Math.abs(cx), Math.abs(w - cx)];
    const dy = [Math.abs(cy), Math.abs(h - cy)];
    const pick = gradient.extent.startsWith("closest") ? Math.min : Math.max;
    let rx = pick(...dx);
    let ry = pick(...dy);
    if (gradient.size.length) {
      rx = lengthOf(gradient.size[0], w);
      ry = gradient.size[1] ? lengthOf(gradient.size[1], h) : rx;
    } else if (gradient.circle) rx = ry = gradient.extent.endsWith("corner") ? Math.hypot(rx, ry) : pick(rx, ry);
    else if (gradient.extent.endsWith("corner")) {
      rx *= Math.SQRT2;
      ry *= Math.SQRT2;
    }
    if (rx < 0.01 || ry < 0.01) return;
    const ramp = rampOf(gradient.stops, rx, gradient.repeating, Math.hypot(Math.max(...dx) / rx, Math.max(...dy) / ry));
    if (!ramp) return;
    const inner = Math.max(0, rx * ramp.from);
    const fill = ctx.createRadialGradient(0, 0, inner, 0, 0, Math.max(rx * ramp.to, inner + 1e-3));
    for (const [p, color] of ramp.stops) fill.addColorStop(p, color);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    ctx.fillStyle = fill;
    ctx.fillRect(-cx, -cy * rx / ry, w, h * rx / ry);
    ctx.restore();
  }
  function paintBackgrounds(ctx, style, area, bounds2, onStale) {
    const images = imagesOf(style);
    const sizes = splitTop(style.backgroundSize, ",");
    const positions = splitTop(style.backgroundPosition, ",");
    const repeats = splitTop(style.backgroundRepeat, ",");
    for (let n = images.length - 1; n >= 0; n--) {
      const image = images[n];
      if (!image) continue;
      let source3 = null;
      let tw = area.w;
      let th = area.h;
      if (image.kind === "url") {
        source3 = imageCopy(image.src);
        if (!isLoaded(source3, onStale) || !isClean(source3)) continue;
        tw = source3.naturalWidth;
        th = source3.naturalHeight;
      }
      const size = sizes[n % sizes.length] ?? "auto";
      if (size === "cover" || size === "contain") {
        const k = (size === "cover" ? Math.max : Math.min)(area.w / tw, area.h / th);
        tw *= k;
        th *= k;
      } else {
        const [sw = "auto", sh = "auto"] = splitTop(size, " ");
        const ratio = tw / th;
        if (sw !== "auto") tw = lengthOf(sw, area.w);
        if (sh !== "auto") th = lengthOf(sh, area.h);
        if (source3 && sw !== "auto" && sh === "auto") th = tw / ratio;
        if (source3 && sw === "auto" && sh !== "auto") tw = th * ratio;
      }
      if (!(tw >= 0.5 && th >= 0.5)) continue;
      const [ox, oy] = placeOf(positions[n % positions.length] ?? "0% 0%", area.w - tw, area.h - th);
      const repeat = repeats[n % repeats.length] ?? "repeat";
      const [repeatX, repeatY = repeatX] = repeat.split(" ");
      const tilesX = repeat !== "repeat-y" && repeatX !== "no-repeat";
      const tilesY = repeat !== "repeat-x" && repeatY !== "no-repeat";
      const x0 = area.x + ox;
      const y0 = area.y + oy;
      const i0 = tilesX ? Math.floor((bounds2.x - x0) / tw) : 0;
      const i1 = tilesX ? Math.floor((bounds2.x + bounds2.w - x0 - 0.01) / tw) : 0;
      const j0 = tilesY ? Math.floor((bounds2.y - y0) / th) : 0;
      const j1 = tilesY ? Math.floor((bounds2.y + bounds2.h - y0 - 0.01) / th) : 0;
      if ((i1 - i0 + 1) * (j1 - j0 + 1) > 400) continue;
      try {
        for (let j = j0; j <= j1; j++) {
          for (let i = i0; i <= i1; i++) {
            ctx.save();
            ctx.translate(x0 + i * tw, y0 + j * th);
            if (source3) ctx.drawImage(source3, 0, 0, tw, th);
            else fillGradient(ctx, image, tw, th);
            ctx.restore();
          }
        }
      } catch {
        ctx.restore();
      }
    }
  }
  function drawText(ctx, node, style, originX, originY, lang, isVisible, range) {
    const raw = node.textContent ?? "";
    let text = raw.replace(/\s+/g, " ").trim();
    if (!text) return;
    range.selectNodeContents(node);
    const lines = [...range.getClientRects()].filter((rect) => rect.width > 0.5);
    if (!lines.some(isVisible)) return;
    const transform = style.textTransform;
    if (transform === "uppercase") text = text.toLocaleUpperCase(lang);
    else if (transform === "lowercase") text = text.toLocaleLowerCase(lang);
    else if (transform === "capitalize") text = text.replace(/(^|\s)(\S)/g, (_, gap, letter) => gap + letter.toUpperCase());
    const rtl = style.direction === "rtl";
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    if ("letterSpacing" in ctx) ctx.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
    ctx.direction = rtl ? "rtl" : "ltr";
    ctx.textAlign = "left";
    ctx.fillStyle = style.color;
    ctx.textBaseline = "alphabetic";
    const metrics = ctx.measureText("Hg\u0130\u015F");
    const ascent = metrics.fontBoundingBoxAscent;
    const descent = metrics.fontBoundingBoxDescent;
    const space = ctx.measureText(" ").width;
    const words = text.split(" ");
    let next = 0;
    lines.forEach((rect, i) => {
      let line = "";
      if (i === lines.length - 1) line = words.slice(next).join(" ");
      else {
        while (next < words.length) {
          const candidate = line ? `${line} ${words[next]}` : words[next];
          if (line && ctx.measureText(candidate).width > rect.width + 1) break;
          line = candidate;
          next++;
        }
      }
      if (!line || !isVisible(rect)) return;
      const lead = i === 0 && !rtl && /^\s/.test(raw) && rect.width - ctx.measureText(line).width > space * 0.5 ? space : 0;
      const baseline = rect.top - originY + (rect.height - (ascent + descent)) / 2 + ascent;
      ctx.fillText(line, rect.left - originX + lead, baseline);
    });
  }
  var scratch;
  function blurBackdrop(ctx, box, radius, blurPx) {
    const matrix = ctx.getTransform();
    const scale = matrix.a;
    const scaleY = matrix.d;
    const left = Math.max(0, Math.floor(box.x * scale + matrix.e));
    const top = Math.max(0, Math.floor(box.y * scaleY + matrix.f));
    const w = Math.min(ctx.canvas.width, Math.ceil((box.x + box.w) * scale + matrix.e)) - left;
    const h = Math.min(ctx.canvas.height, Math.ceil((box.y + box.h) * scaleY + matrix.f)) - top;
    if (w < 1 || h < 1) return;
    const pad = Math.ceil(blurPx * scale * 3);
    scratch ??= document.createElement("canvas");
    scratch.width = w + 2 * pad;
    scratch.height = h + 2 * pad;
    const copy = scratch.getContext("2d");
    if (!copy) return;
    copy.imageSmoothingEnabled = false;
    copy.drawImage(ctx.canvas, left, top, w, h, pad, pad, w, h);
    copy.drawImage(scratch, pad, pad, 1, h, 0, pad, pad, h);
    copy.drawImage(scratch, pad + w - 1, pad, 1, h, pad + w, pad, pad, h);
    copy.drawImage(scratch, 0, pad, w + 2 * pad, 1, 0, 0, w + 2 * pad, pad);
    copy.drawImage(scratch, 0, pad + h - 1, w + 2 * pad, 1, 0, pad + h, w + 2 * pad, pad);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(box.x, box.y, box.w, box.h, radius);
    ctx.clip();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(left, top, w, h);
    ctx.filter = `blur(${blurPx * scale}px)`;
    ctx.drawImage(scratch, left - pad, top - pad);
    ctx.restore();
  }
  function maskOf(style, box) {
    const value = style.maskImage || style.webkitMaskImage;
    if (!value || value === "none" || !value.includes("gradient(")) return null;
    if (splitTop(value, ",").length !== 1) return null;
    const size = style.maskSize || "auto";
    const place = style.maskPosition || "0% 0%";
    if (size !== "auto" && size !== "auto auto" || !/^(0%|0px) (0%|0px)$/.test(place)) return null;
    const sideways = /gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(value);
    const span = sideways ? box.w : box.h;
    const text = value.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g, (_, share, sign, px) => `${span * Number(share) / 100 + (sign === "-" ? -1 : 1) * Number(px)}px`);
    if (text.includes("calc(")) return null;
    const image = parseImage(text, style.color);
    return image && image.kind !== "url" ? image : null;
  }
  var maskScratch = [];
  var maskDepth = 0;
  function paintMasked(ctx, box, mask, paint) {
    const matrix = ctx.getTransform();
    const left = Math.max(0, Math.floor(box.x * matrix.a + matrix.e));
    const top = Math.max(0, Math.floor(box.y * matrix.d + matrix.f));
    const w = Math.min(ctx.canvas.width, Math.ceil((box.x + box.w) * matrix.a + matrix.e)) - left;
    const h = Math.min(ctx.canvas.height, Math.ceil((box.y + box.h) * matrix.d + matrix.f)) - top;
    if (w < 1 || h < 1) return;
    const pair = maskScratch[maskDepth] ??= [document.createElement("canvas"), document.createElement("canvas")];
    const contexts = pair.map((canvas) => {
      canvas.width = w;
      canvas.height = h;
      return canvas.getContext("2d");
    });
    const [before, after] = contexts;
    if (!before || !after) return void paint();
    before.drawImage(ctx.canvas, left, top, w, h, 0, 0, w, h);
    ctx.save();
    ctx.beginPath();
    ctx.rect(box.x, box.y, box.w, box.h);
    ctx.clip();
    maskDepth++;
    try {
      paint();
    } finally {
      maskDepth--;
      ctx.restore();
    }
    after.drawImage(ctx.canvas, left, top, w, h, 0, 0, w, h);
    try {
      for (const [side, mode] of [
        [before, "destination-out"],
        [after, "destination-in"]
      ]) {
        side.globalCompositeOperation = mode;
        side.setTransform(matrix.a, 0, 0, matrix.d, matrix.e - left + box.x * matrix.a, matrix.f - top + box.y * matrix.d);
        fillGradient(side, mask, box.w, box.h);
        side.setTransform(1, 0, 0, 1, 0, 0);
        side.globalCompositeOperation = "source-over";
      }
    } catch {
      return;
    }
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.filter = "none";
    ctx.clearRect(left, top, w, h);
    ctx.drawImage(pair[0], left, top);
    ctx.globalCompositeOperation = "lighter";
    ctx.drawImage(pair[1], left, top);
    ctx.restore();
  }
  function layerOf(style, inFlexOrGrid) {
    const positioned = style.position !== "static";
    const z = (positioned || inFlexOrGrid) && style.zIndex !== "auto" ? parseInt(style.zIndex, 10) || 0 : 0;
    if (z) return [z < 0 ? 0 : 3, z];
    const stacks = positioned || style.opacity !== "1" || style.transform !== "none" || style.filter !== "none" || style.isolation === "isolate" || (style.backdropFilter || "none") !== "none";
    return [stacks ? 2 : 1, 0];
  }
  function clipShape(value, box) {
    if (!value || value === "none") return null;
    const path = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(value);
    if (path) {
      const shape2 = new Path2D();
      shape2.addPath(new Path2D(path[1]), new DOMMatrix().translate(box.x, box.y));
      return shape2;
    }
    const inset = /^inset\((.*)\)$/s.exec(value);
    if (!inset) return null;
    const [sides, round = ""] = inset[1].split(/\s+round\s+/);
    const length = (token, of) => token.endsWith("%") ? parseFloat(token) / 100 * of : parseFloat(token) || 0;
    const t = sides.trim().split(/\s+/);
    const top = length(t[0], box.h);
    const right = length(t[1] ?? t[0], box.w);
    const bottom = length(t[2] ?? t[0], box.h);
    const left = length(t[3] ?? t[1] ?? t[0], box.w);
    const w = Math.max(0, box.w - left - right);
    const h = Math.max(0, box.h - top - bottom);
    const shape = new Path2D();
    shape.roundRect(box.x + left, box.y + top, w, h, Math.min(round ? length(round.trim().split(/\s+/)[0], Math.min(w, h)) : 0, w / 2, h / 2));
    return shape;
  }
  var SIDES = ["Top", "Right", "Bottom", "Left"];
  var past = (p, q) => [2 * p[0] - q[0], 2 * p[1] - q[1]];
  var isEmpty = (rect) => rect.width <= 0 || rect.height <= 0 || rect.width <= 1 && rect.height <= 1;
  var locale;
  function localeOf(lang) {
    if (locale?.of === lang) return locale.is;
    let is;
    try {
      is = Intl.getCanonicalLocales(lang)[0];
    } catch {
    }
    locale = { of: lang, is };
    return is;
  }
  function drawDom(ctx, root2, options3) {
    const { origin, region, pinnedIn, skip, onStale, cacheKey = document.documentElement.className, found } = options3;
    const originX = origin.left;
    const originY = origin.top;
    const deferred = [];
    const intersects = (rect) => !region || rect.right > region.left && rect.left < region.right && rect.bottom > region.top && rect.top < region.bottom;
    const lang = localeOf(document.documentElement.lang);
    const range = document.createRange();
    const walk = (element, parentOpacity, isDeferred = false, style = getComputedStyle(element), measured) => {
      if (skip?.(element)) return;
      if (style.display === "none" || style.visibility === "hidden") return;
      const opacity = parentOpacity * Number(style.opacity);
      if (opacity < 0.01) return;
      if (!isDeferred && element !== root2 && (style.position === "fixed" || style.position === "sticky")) {
        deferred.push({ element, opacity: parentOpacity });
        found?.pinned.push(element);
        return;
      }
      const drawChildren = () => {
        const inFlexOrGrid = /flex|grid/.test(style.display);
        const children = [];
        if (style.contentVisibility === "hidden") return;
        const summary = element instanceof HTMLDetailsElement && !element.open ? element.querySelector(":scope > summary") : void 0;
        for (const node of element.childNodes) {
          if (summary !== void 0 && node !== summary) continue;
          if (!(node instanceof Element)) {
            children.push({ node, childStyle: null, layer: 1, z: 0 });
            continue;
          }
          const childStyle = getComputedStyle(node);
          let rect2;
          if (childStyle.position !== "fixed" && childStyle.position !== "sticky" && childStyle.display !== "contents") {
            rect2 = node.getBoundingClientRect();
            if (isEmpty(rect2) || !intersects(rect2)) continue;
          }
          const [layer, z] = layerOf(childStyle, inFlexOrGrid);
          children.push({ node, childStyle, layer, z, rect: rect2 });
        }
        children.sort((a, b) => a.layer - b.layer || a.z - b.z);
        for (const { node, childStyle, rect: rect2 } of children) {
          if (childStyle) walk(node, opacity, false, childStyle, rect2);
          else if (node.nodeType === Node.TEXT_NODE) {
            ctx.globalAlpha = opacity;
            drawText(ctx, node, style, originX, originY, lang, intersects, range);
          }
        }
      };
      if (style.display === "contents") {
        drawChildren();
        return;
      }
      const rect = measured ?? element.getBoundingClientRect();
      if (isEmpty(rect) || !intersects(rect)) return;
      if (found) {
        if (isDeferred) found.touched = true;
        else if (!found.loose) {
          const inline = element.style;
          found.loose = style.animationName !== "none" || style.backgroundImage !== "none" && style.backgroundAttachment.includes("fixed") || !!inline && !!(inline.transform || inline.translate || inline.rotate || inline.scale);
        }
      }
      const box = { x: rect.left - originX, y: rect.top - originY, w: rect.width, h: rect.height };
      const shape = clipShape(style.clipPath, box);
      if (shape) {
        ctx.save();
        ctx.clip(shape);
      }
      try {
        const mask = maskOf(style, box);
        if (mask) paintMasked(ctx, box, mask, () => paintBox(element, style, rect, box, opacity, drawChildren));
        else paintBox(element, style, rect, box, opacity, drawChildren);
      } finally {
        if (shape) ctx.restore();
      }
    };
    const paintBox = (element, style, rect, box, opacity, drawChildren) => {
      const radius = radiusOf(style, rect.width, rect.height);
      const backdropBlur = /blur\(([\d.]+)px\)/.exec(style.backdropFilter);
      if (backdropBlur) blurBackdrop(ctx, box, radius, Number(backdropBlur[1]));
      ctx.globalAlpha = opacity;
      const hasBox = style.backgroundClip !== "text";
      if (hasBox && isVisibleColor(style.backgroundColor)) {
        ctx.beginPath();
        ctx.roundRect(box.x, box.y, box.w, box.h, radius);
        ctx.fillStyle = style.backgroundColor;
        ctx.fill();
      }
      if (hasBox && style.backgroundImage !== "none") {
        const bounds2 = { ...box };
        if (region) {
          bounds2.x = Math.max(box.x, region.left - originX);
          bounds2.y = Math.max(box.y, region.top - originY);
          bounds2.w = Math.min(box.x + box.w, region.right - originX) - bounds2.x;
          bounds2.h = Math.min(box.y + box.h, region.bottom - originY) - bounds2.y;
        }
        const area = style.backgroundAttachment.includes("fixed") ? { x: -originX, y: -originY, w: innerWidth, h: innerHeight } : box;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(box.x, box.y, box.w, box.h, radius);
        ctx.clip();
        paintBackgrounds(ctx, style, area, bounds2, onStale);
        ctx.restore();
      }
      if (style.borderWidth !== "0px") {
        const sides = SIDES.map((side) => ({ width: parseFloat(style[`border${side}Width`]) || 0, line: style[`border${side}Style`], color: style[`border${side}Color`] }));
        const [top, right, bottom, left] = sides.map((side) => side.width);
        const even = sides.every((side) => side.width === top && side.line === sides[0].line && side.color === sides[0].color);
        const outer = [[box.x, box.y], [box.x + box.w, box.y], [box.x + box.w, box.y + box.h], [box.x, box.y + box.h]];
        const inner = [[box.x + left, box.y + top], [box.x + box.w - right, box.y + top], [box.x + box.w - right, box.y + box.h - bottom], [box.x + left, box.y + box.h - bottom]];
        sides.forEach(({ width, line, color }, i) => {
          if (!(width > 0) || line === "none" || !isVisibleColor(color) || even && i > 0) return;
          ctx.save();
          ctx.beginPath();
          if (even) ctx.roundRect(box.x + width / 2, box.y + width / 2, box.w - width, box.h - width, insetRadius(radius, width / 2));
          else {
            const [a, b, c, d] = [outer[i], outer[(i + 1) % 4], inner[(i + 1) % 4], inner[i]];
            if (isRounded(radius)) {
              ctx.roundRect(box.x, box.y, box.w, box.h, radius);
              ctx.clip();
              ctx.beginPath();
            }
            for (const [x, y] of [past(a, d), past(b, c), past(c, b), past(d, a)]) ctx.lineTo(x, y);
            ctx.clip();
            ctx.beginPath();
            const from = [(a[0] + d[0]) / 2, (a[1] + d[1]) / 2];
            const to = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2];
            ctx.moveTo(...past(from, to));
            ctx.lineTo(...past(to, from));
          }
          ctx.lineWidth = width;
          ctx.strokeStyle = color;
          ctx.setLineDash(line === "dashed" ? [4, 3] : []);
          ctx.stroke();
          ctx.restore();
        });
      }
      if (element instanceof SVGSVGElement) {
        drawSvg(ctx, element, style.color, box, onStale, cacheKey);
        return;
      }
      if (element instanceof HTMLCanvasElement) {
        if (element.width && element.height && isClean(element)) ctx.drawImage(element, box.x, box.y, box.w, box.h);
        return;
      }
      if (element instanceof HTMLImageElement) {
        const src = element.currentSrc || element.src;
        if (!src) return;
        const image = element.complete && element.naturalWidth && isClean(element, src) ? element : imageCopy(src);
        if (isLoaded(image, onStale) && isClean(image, src)) drawFitted(ctx, image, image.naturalWidth, image.naturalHeight, box, radius, style);
        return;
      }
      if (element instanceof HTMLVideoElement) {
        if (element.readyState >= 2 && element.videoWidth && isClean(element, element.currentSrc)) drawFitted(ctx, element, element.videoWidth, element.videoHeight, box, radius, style);
        return;
      }
      const clips = element !== root2 && style.overflow !== "visible" && element !== document.body && element !== document.documentElement;
      if (clips) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(box.x, box.y, box.w, box.h, radius);
        ctx.clip();
      }
      drawChildren();
      if (clips) ctx.restore();
    };
    walk(root2, 1);
    for (let i = 0; i < deferred.length; i++) {
      if (pinnedIn) {
        const rect = deferred[i].element.getBoundingClientRect();
        if (!(rect.right > pinnedIn.left && rect.left < pinnedIn.right && rect.bottom > pinnedIn.top && rect.top < pinnedIn.bottom)) continue;
      }
      walk(deferred[i].element, deferred[i].opacity, true);
    }
    ctx.globalAlpha = 1;
  }
  function drawAround(ctx, root2, box, reach, options3) {
    drawDom(ctx, root2, {
      ...options3,
      origin: box,
      region: { left: box.left - reach, top: box.top - reach, right: box.left + box.width + reach, bottom: box.top + box.height + reach }
    });
  }

  // engine/src/effects/olt/popup/engine.ts
  function stepSpring3(s, target, { omega, zeta }, dt) {
    const d = s.x - target;
    if (zeta > 0.9995) {
      const b = s.v + omega * d;
      const e = Math.exp(-omega * dt);
      s.x = target + (d + b * dt) * e;
      s.v = (s.v - omega * b * dt) * e;
    } else {
      const wd = omega * Math.sqrt(1 - zeta * zeta);
      const b = (s.v + zeta * omega * d) / wd;
      const e = Math.exp(-zeta * omega * dt);
      const cos = Math.cos(wd * dt);
      const sin = Math.sin(wd * dt);
      const x = (d * cos + b * sin) * e;
      s.x = target + x;
      s.v = e * wd * (b * cos - d * sin) - zeta * omega * x;
    }
    const scale = Math.max(1, Math.abs(target));
    const settled = Math.abs(s.x - target) < 5e-4 * scale && Math.abs(s.v) < 5e-3 * scale;
    if (settled) {
      s.x = target;
      s.v = 0;
    }
    return !settled;
  }
  var GLOW = {
    /** One press, at the centre of the light. Presses that land before the last has faded add up, to `stack` presses at most. */
    amount: 3.55,
    stack: 3,
    /**
     * A choice made inside an open surface: this much of a press, and a light of its own size. It
     * is a wide, soft light around the choice (`selectReach` at first, `selectSpread` more as it
     * fades, both × the control's height) and it leaves as the surface starts back in.
     */
    select: 0.45,
    selectReach: 1.6,
    selectSpread: 1.2,
    /** A choice's light is gone once the surface is this far back in (0–1 of the way open; higher = it leaves sooner). */
    selectLeave: 0.5,
    /** The light's reach at first, and how much further it spreads as it fades (both × the control's height). */
    reach: 1.65,
    spread: 3,
    /** It stays for at least this long (seconds), comes up at `riseSpeed`, fades at `fadeSpeed` and spreads at `spreadSpeed` (springs: higher = faster). */
    hold: 0.2,
    riseSpeed: 60,
    fadeSpeed: 5.5,
    spreadSpeed: 5,
    /**
     * The press that opens a surface: its light grows with the surface until it covers it whole
     * (its reach ends at `cover` × the surface's diagonal). It lets go once the surface is this
     * far open (0–1) and fades at `coverFadeSpeed`: a flash, not a wash.
     */
    cover: 0.9,
    coverUntil: 0.1,
    coverFadeSpeed: 10,
    /** How much of the light spills past an open surface's edge (0 = none). */
    halo: 0.35
  };
  var MIRROR = {
    /**
     * How much of a neighbour shows on the rim's line (1 at most: the line is the rim light's own,
     * as thin as the one that leans towards the cursor), and in the band that begins inside it.
     */
    line: 1,
    band: 0.7,
    /**
     * How deep that band goes: this × the glass's shorter half (or its reach, on taller glass).
     * The rim's edge looks `reach` far; the look shortens with depth and ends here, so a
     * neighbour's picture fills the band where it is near and thins out where the rim turns
     * away from it: a crescent on a round glass.
     */
    depth: 0.58,
    /** How fast the picture fades from the rim inwards, an exponent (1 = evenly, higher = it keeps closer to the rim). */
    fall: 1,
    /** How soft the picture is: the patch each point gathers, × the reach (0 = a sharp mirror). */
    soft: 1,
    /** How much more than its plain difference from the surface a neighbour counts. */
    gain: 1.8,
    /** How much a darker neighbour dims the rim (× the above; 0 = not at all). */
    dim: 0.65,
    /**
     * Glass that lies on a picture (a photo, a coloured block) mirrors what differs from that
     * picture, not from the page: what is under it shows through and is no neighbour, so the tint
     * covers the glass to its edge. The picture counts from this much difference from the page's
     * surface (0–1; below it, it is a neighbour's colour reaching in), and in full from `underFull`.
     */
    under: 0.08,
    underFull: 0.24,
    /** How far the rim's edge looks: this × the glass's height, between `reachMin` and `reachMax` px. */
    reach: 0.55,
    reachMin: 24,
    reachMax: 96,
    /** What a point gathers along its look: shares from its near part, from further out and from its far end. */
    near: 0.25,
    mid: 0.35,
    far: 0.4,
    /** The rim light's far side: its brightness (× the lit side's), and how much of the surroundings' colour it takes (0 = always white). */
    bounce: 0.6,
    tint: 1,
    /**
     * A new picture of the surroundings does not take the old one's place at once: the rim goes
     * over to it in this long (ms), slowly out of the old colours and slowly into the new ones, as
     * a breath (0 = at once). The two pictures are mixed into the one the glass reads, a few
     * thousand texels: the glass itself reads no more than before. A picture that shows what the
     * last one showed starts nothing.
     */
    fade: 600
  };
  var GLOW_SMALL = { ...GLOW, reach: 0.7, spread: 0.7, riseSpeed: 24, coverUntil: 0.5 };
  var GLOW_BRIEF = { hold: 0.05, riseSpeed: 90, fadeSpeed: 11, spreadSpeed: 10 };
  var MORPH_GLOW = { ...GLOW, stack: 3.5, hold: 0.5 };
  var MORPH_GLOW_SMALL = { ...GLOW_SMALL, stack: MORPH_GLOW.stack, hold: MORPH_GLOW.hold };
  var LIGHT3 = {
    on: true,
    /** How white the glass is under the pointer at full light (0–1): on a light page, and on a dark one. */
    strength: 0.3,
    strengthDark: 0.16,
    /** How much of the full light a press brings. */
    press: 1,
    /** The light's radius: `size ×` the glass's longer side, between `sizeMin` and `sizeMax` px. */
    size: 0.9,
    sizeMin: 36,
    sizeMax: 180,
    /** A press comes up in about `rise` seconds, overshooting a little (`riseBounce`: 0 = none), and sinks back in `fade` seconds, without bounce. */
    rise: 0.24,
    riseBounce: 0.2,
    fade: 0.42
  };
  var SPRINGS2 = {
    press: { omega: 16, zeta: 0.6 },
    hoverX: { omega: 17, zeta: 0.42 },
    hoverY: { omega: 12, zeta: 0.34 },
    /** A droplet separating from the body: slow, one small overshoot. */
    dropletOut: { omega: 5, zeta: 0.72 },
    /** The droplet melting back in (pointer leaves or presses). */
    dropletIn: { omega: 13, zeta: 0.7 },
    /** A row of droplets budding off (BUD): the body pulling back, a droplet on its way out, and all of it going back in. */
    budBody: { omega: 9, zeta: 0.6 },
    budOut: { omega: 10.8, zeta: 0.75 },
    budIn: { omega: 31.46, zeta: 1 },
    /** A lens sliding to the newly selected option. */
    slide: { omega: 14, zeta: 0.75 },
    /** A dragged lens following the finger. */
    drag: { omega: 40, zeta: 0.999 }
  };
  var PULL2 = {
    on: true,
    /**
     * Glass whose longer side is at most this (px) is small: it follows the pointer from the point
     * it was pressed at. Larger glass moves only once the pointer is past its edge, by how far past.
     */
    smallUntil: 72,
    /** The furthest the pull moves small glass, px: `smallReach + smallReachPerPx × its longer side`. */
    smallReach: 4,
    smallReachPerPx: 0.15,
    /** The same for larger glass, `reachMax` at most. */
    reach: 3,
    reachPerPx: 0.04,
    reachMax: 10,
    /** How fast the band stiffens: 0.55 is a scroll view's. */
    resistance: 0.55,
    /** Following the pointer takes `follow + followPerPx × the longer side` seconds, without bounce (larger glass is heavier). */
    follow: 0.18,
    followPerPx: 5e-4,
    /** Let go: back to rest in about `release` seconds, overshooting like gel (`releaseBounce`: 0 = none, towards 1 = more). */
    release: 0.5,
    releaseBounce: 0.42,
    /**
     * The stretch along one axis: `stretch × the pull ÷ the glass's size that way`, plus
     * `stretchPerSpeed ×` the pull's own speed and `stretchPerDrift ×` the speed the glass's place
     * on the page moves at (px/s). Small glass stretches by `smallStretchMax` at most, larger by
     * `stretchMax`. Across, the glass thins by the square root of the stretch.
     */
    stretch: 0.5,
    stretchPerSpeed: 7e-5,
    stretchPerDrift: 5e-5,
    smallStretchMax: 0.2,
    stretchMax: 0.12,
    /** The drift speed is smoothed in at this rate while held, and dies out at `driftOut` (per second). */
    driftIn: 12,
    driftOut: 10
  };
  var COHESION = {
    on: true,
    /**
     * How soft the bridge is: `reach ×` the shorter glass's height, between `reachMin` and
     * `reachMax` px. Two glasses begin to melt once the gap between them is under this (it eases in
     * until the gap is half of it), and join into one once the gap is under half of it.
     */
    reach: 1.2,
    reachMin: 2,
    reachMax: 6,
    /**
     * How much of the light of a press on one glass runs on into a glass it has melted into, once
     * the bridge between them has some body (0 = none: each keeps its own light; 1 = all of it, as
     * one body). Short of that, the light crosses only where the two meet.
     */
    light: 0.07,
    /** That light fades as it goes into the other glass, as a reflection would: it is down to a third this far from where the two meet (× that glass's half height). */
    lightFade: 1
  };
  function cohesionSoftness(height) {
    if (!COHESION.on) return 0;
    return Math.min(Math.max(COHESION.reach * height, COHESION.reachMin), Math.max(COHESION.reachMin, COHESION.reachMax));
  }
  var HANDED_ON2 = /* @__PURE__ */ new WeakSet();
  var QUICK = {
    /** The stretch (Select, Dropdown Menu): 2.12 × as fast opening (in place by 250 ms), 1.12 × closing (gone by 200 ms). */
    stretch: { open: 2.12, close: 1.12 },
    /** The morph (Popover, Dropdown Menu `over`): the way down included, in place by 250 ms; back in by 200 ms. */
    morph: { open: 3.4, close: 2.08 },
    /** The growing menu (Menu): MENU.open and MENU.close in place of Glass HQ's 0.42 and 0.32. */
    menu: { open: 0.4, close: 0.27 }
  };
  var tempoNow = "default";
  var tempoOf = (own) => own ?? tempoNow;
  var TEMPO_CSS = `[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;
  function rubberBand2(offset, limit, resistance = 0.55) {
    if (!(limit > 0)) return 0;
    return Math.sign(offset) * limit * (1 - 1 / (Math.abs(offset) * resistance / limit + 1));
  }
  var GOOEY = {
    /** How heavy the two halves are. Heavier glass is thrown less by a jolt and swings back slower. */
    weight: 6,
    /** The panel opening: speed, and damping (below 1 it overshoots as it lands). */
    openSpeed: 11,
    openDamping: 1,
    /** Closing replays the opening backwards, at closeSpeed / openSpeed × its pace (equal = the same pace). */
    closeSpeed: 26,
    /** The panel lets go of the trigger once it is this far open (0–1). */
    detachAt: 0.1,
    /** How fast the neck thins once it lets go (lower = a slower snap). */
    snapSpeed: 5.6,
    /** Bridge softness in px at full strength, and how far the panel leans back towards the trigger. */
    neckSoftness: 50,
    neckPull: 11,
    /** The jolt when the neck snaps: its strength, how fast it swings, how soon it dies out (higher = sooner). */
    kick: 6,
    recoilSpeed: 4,
    recoilDamping: 1,
    /** How far each half is thrown by a jolt, and how far the trigger sags while attached (px). */
    triggerJolt: 0,
    panelJolt: 0,
    triggerSag: 6,
    /** The list: how far open the panel is when the first option appears (0–1), the delay between options and each one's fade (seconds). */
    itemsAt: 0.85,
    itemsGap: 0.06,
    itemsFade: 0.22,
    /**
     * Small controls only: a single icon, or a label of about five letters (up to roughly twice as
     * wide as they are tall). The bridge is as wide as the whole control there, so it gets its own
     * softness in px (in place of neckSoftness), a fade of that softness towards the control's far
     * edge (0–1, and how far in it recovers, × the height) and a neck no thinner than this × the
     * height, at first and once it has gathered. Wider controls keep the values above.
     */
    smallNeckSoftness: 14,
    smallEdgeFade: 1,
    smallEdgeReach: 0.5,
    smallNeck: 0.6,
    smallNeckWide: 1.2
  };
  var MORPH = {
    /** The side that grows the most: its speed, and damping (below 1 it lands past the surface and comes back). */
    openSpeed: 30,
    openDamping: 1,
    /** The other side follows on a slower spring with more bounce. */
    crossSpeed: 16,
    crossDamping: 0.58,
    /**
     * While the first side runs ahead of the other, the glass is this much thinner across (× how
     * far ahead, 0–1); as the other catches up and passes it, as much wider.
     */
    pinch: 0,
    /** Corners, frost and the content's focus follow at this speed, without a bounce. */
    calmSpeed: 12,
    /** Closing replays the opening backwards, at this × its pace. */
    closePace: 1.7,
    /** The control's label is gone once the surface is this far out (0–1). */
    labelOut: 0.02,
    /** The content fades in with the calm follow, and is fully visible once that is this far (0–1). */
    contentFade: 0.75,
    /** How soft the label gets as it goes, and the content as it starts (a blur, CSS px). */
    labelBlur: 0,
    contentBlur: 5.5,
    /** How much of the surface's growth the content takes: 1 = it is as small as the glass is, 0 = full size from the start, only cut to the glass. */
    zoom: 1,
    /**
     * Not gooey: the surface and the control are two shapes laid over each other, with a clean
     * edge where they meet. `gooey: 1` melts them there instead, by `softness` CSS px.
     */
    gooey: 0,
    softness: 40,
    /** How the surface starts, in the control's middle: 0 = a circle as tall as the control, 1 = the control's own box. */
    seed: 1,
    /** It stays round all the way until the calm follow is this far (0–1); its own corners come after. */
    cornersFrom: 0.3,
    /**
     * Its weight. At the press the control is thrown down (`kick`: how hard; `throw`: how far a
     * throw of 1 carries it, CSS px) and swings back at `swingSpeed`, dying out by `swingDamping`
     * (below 1 it swings to and fro). Heavier glass is thrown less and swings slower.
     */
    weight: 8,
    kick: 8,
    swingSpeed: 17.5,
    swingDamping: 0.6,
    throw: 80,
    /** The surface comes out this long after the press (seconds): the control is thrown first. */
    openDelay: 0.1,
    /**
     * The surface's way into place: as it grows it is carried up to `drop` CSS px above its place
     * (negative: below), and comes down `dropDelay` seconds after the press on a soft spring
     * (`dropSpeed`; `dropDamping` 1 = no bounce). 0 px = it grows where it is.
     */
    drop: 60,
    dropDelay: 0.2,
    dropSpeed: 9,
    dropDamping: 1,
    /** Asked to close, the surface stays as it is this long (seconds) before it goes back in. */
    closeDelay: 0,
    /**
     * `closeSoft: 1`: closing is a motion of its own (`0`: the opening played backwards). The
     * surface goes back into the control on one spring with no bounce (`closeSpeed`), slowing as it
     * lands, and the control stays still: it is not thrown, does not swell and does not light up. The content
     * does not wait for the glass: it is gone `closeFade` seconds after the close begins. A choice's
     * light comes into the control with the surface and narrows to `closeGlowReach` (× the control's
     * height) as it does, so it does not flood the control. `closeKick`:
     * with the opening played backwards, how much of the throw the control takes once the surface
     * is back in (× `kick`; 0 = it stays still).
     */
    closeSoft: 1,
    closeSpeed: 14,
    closeFade: 0.12,
    closeGlowReach: 1,
    closeKick: 1,
    /** The control's own glass (clear, lit) gives way to the card's between these two points of the calm follow (0–1). */
    frostFrom: 0,
    frostTo: 0.05
  };
  var MENU = {
    /**
     * The opening spring's period in seconds (`open`); it lands a little past the menu (`openBounce`:
     * 0 = not at all, towards 1 = more). 0.94 settles in about 0.59 s, as Popover's shape does.
     */
    open: 0.94,
    openBounce: 0.18,
    /** Closing: the same, on its own spring. 0.56 settles in about 0.42 s, as Popover's closing does. */
    close: 0.56,
    closeBounce: 0.1,
    /**
     * The side the menu lies on leads and the other follows, both as exponents: the leading side
     * goes as 1 − (1 − p)^lead, the other as p^follow (1 and 1: both sides grow evenly).
     */
    lead: 1.6,
    follow: 1.4,
    /**
     * On the way the corners stay round: no tighter than `round` × the shape's shorter side, until
     * the motion is `roundFrom` of the way (0–1), easing to the menu's own corners by `roundUntil`.
     */
    round: 0.34,
    roundFrom: 0.35,
    roundUntil: 0.8,
    /** The control's label goes between these two points of the way (0–1), softening by `labelBlur` CSS px. */
    labelFrom: 0.02,
    labelTo: 0.3,
    labelBlur: 3,
    /** The menu's content shows between these two points, coming out of a blur of `contentBlur` CSS px (0 = none: the cheapest). */
    contentFrom: 0.4,
    contentTo: 0.9,
    /** Closing, the content does not wait for the glass: it is gone this long (seconds) after the close begins. */
    closeFade: 0.12,
    contentBlur: 6,
    /** The control's glass (clear, lit) gives way to the card's between these two points. Done by `labelTo`, so the label is gone before the menu's layer takes the glass over. */
    frostFrom: 0,
    frostTo: 0.3
  };
  var lerp2 = (a, b, t) => a + (b - a) * t;
  var clamp2 = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  var smooth = (a, b, v) => {
    const t = clamp2((v - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  var mixRgb = (a, b, t) => [lerp2(a[0], b[0], t), lerp2(a[1], b[1], t), lerp2(a[2], b[2], t)];
  var rgbCss = (c) => `rgb(${Math.round(c[0] * 255)} ${Math.round(c[1] * 255)} ${Math.round(c[2] * 255)})`;
  var isVisibleColor2 = (c) => !!c && c !== "transparent" && !/rgba\(.*,\s*0\)$/.test(c) && !/\/\s*0\)$/.test(c);
  var alphaOf = (c) => {
    const m = /(?:\/\s*|,\s*)([\d.]+%?)\s*\)$/.exec(c);
    if (!m) return 1;
    const v = parseFloat(m[1]);
    return m[1].endsWith("%") ? v / 100 : v;
  };
  function surfaceColorOf(el4) {
    for (let a = el4; a; a = a.parentElement) {
      const c = getComputedStyle(a).backgroundColor;
      if (isVisibleColor2(c) && alphaOf(c) >= 0.6) return c;
    }
    return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
  }
  var DESIGN_HEIGHT = 120;
  var DROP_NAMES = ["uDrops[0]", "uDrops[1]", "uDrops[2]", "uDrops[3]"];
  var VERTEX2 = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;
  var MIX = `#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`;
  var FRAGMENT2 = `#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// TurboMusic: 1 = live glass. The page is not drawn from the picture; the glass is see-through there and the real page shows (refraction.live).
uniform float uLive;
// TurboMusic: two canvases that draw one shape between them (see GlassLens.share). uShadowless: 1 = this one leaves out all that lies outside the glass; uHole: the box (device px, from the top left) where this one draws only that.
uniform float uShadowless;
uniform vec4 uHole;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  if (uShadowless > 0.5) outsideCol = vec4(0.0);
  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  if (!pre && uHole.z > uHole.x && px.x > uHole.x && px.y > uHole.y && px.x < uHole.z && px.y < uHole.w) {
    outColor = outsideCol * (1.0 - mask);
    return;
  }
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  // (Live, the control's solid colour thins out into the surface over a longer way, so the two melt
  // together: over the light's short one the control would show as a hard capsule on thin glass.)
  float melt = uLive > 0.5 && uBlobShape.y > 0.0 ? smoothstep(-0.6 * uHalf.y, 2.2 * uHalf.y, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) * uBlobLine.z : own;
  float frostCover = mix(uFrost, uBlobMat.x, melt);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Live glass: what lies behind is let through instead of drawn (thru: how much of it), so every
  // step below that dims or covers the picture takes the same share of the page itself.
  float live = uLive * step(0.5, uTextured);
  float thru = live;
  glass *= 1.0 - live;
  thru *= dot(topDim, vec3(0.3333)) * (1.0 - frostCover);

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  float innerDim = dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  glass *= innerDim;
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  float deepDim = dim(1.0 - deepBand * left * inner * 2.0);
  glass *= deepDim;
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  float ringDim = dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);
  glass *= ringDim;
  thru *= innerDim * deepDim * ringDim;

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  // (Live, thin glass is lit as much as the same glass would be if it were solid, and only its own
  // colour is: judged by its thin, dark self it would be lifted to a flat pink.)
  vec3 judged = live > 0.5 ? mix(uColor, uBlobLook.rgb, own) : glass;
  float glassL = max(dot(judged, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  float lift = pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;
  glass *= lift;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));
  thru *= 1.0 - min(max(white, 0.0), 1.0);

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  float lineHere = smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha;
  glass = mix(glass, lineColor, lineHere);
  thru *= 1.0 - lineHere;
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  float blobLineHere = smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own;
  glass = mix(glass, live > 0.5 ? mix(uBlobLook.rgb, vec3(1.0), 0.45) : vec3(uBlobLine.w), blobLineHere);
  thru *= 1.0 - blobLineHere;
  // (Premultiplied: live, the colour is what the glass itself adds and the alpha what it holds back.)
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0 - clamp(thru, 0.0, 1.0)), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;
  function createEngine() {
    const glCanvas = document.createElement("canvas");
    const gl = glCanvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return null;
    const compile = (type, src) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VERTEX2);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT2);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return null;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      for (const s of [vs, fs]) if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn("[liquid-glass] shader failed to compile", gl.getShaderInfoLog(s));
      return null;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const attr = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
    const layer = () => {
      const canvas = document.createElement("canvas");
      return { canvas, ctx: canvas.getContext("2d") };
    };
    const filters = (mipmapped) => {
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mipmapped ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    };
    const texture = (mipmapped) => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
      filters(mipmapped);
      if (mipmapped) gl.generateMipmap(gl.TEXTURE_2D);
      return tex;
    };
    const strip = layer();
    const room = (to, w, h, mipmapped) => {
      if (to.tex && to.w === w && to.h === h) {
        gl.bindTexture(gl.TEXTURE_2D, to.tex);
        return false;
      }
      if (to.tex) gl.deleteTexture(to.tex);
      to.tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, to.tex);
      filters(mipmapped);
      gl.texStorage2D(gl.TEXTURE_2D, mipmapped ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1, gl.RGBA8, w, h);
      to.w = w;
      to.h = h;
      return true;
    };
    const upload = (to, from, mipmapped, part) => {
      const w = from.width;
      const h = from.height;
      if (room(to, w, h, mipmapped)) part = null;
      if (part && strip.ctx) {
        const sw = Math.min(w, Math.max(strip.canvas.width, part.w));
        const sh = Math.min(h, Math.max(strip.canvas.height, part.h));
        if (strip.canvas.width !== sw || strip.canvas.height !== sh) {
          strip.canvas.width = sw;
          strip.canvas.height = sh;
        }
        part = { x: Math.min(part.x, w - sw), y: Math.min(part.y, h - sh), w: sw, h: sh };
        const c = strip.ctx;
        c.globalCompositeOperation = "copy";
        c.imageSmoothingEnabled = false;
        c.drawImage(from, part.x, part.y, part.w, part.h, 0, 0, part.w, part.h);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, part.x, h - part.y - part.h, gl.RGBA, gl.UNSIGNED_BYTE, strip.canvas);
      } else {
        part = null;
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, from);
      }
      if (mipmapped) gl.generateMipmap(gl.TEXTURE_2D);
      return part ?? null;
    };
    const back = layer();
    const front = layer();
    if (!back.ctx || !front.ctx) return null;
    const LAYER_SIZES = 12;
    const layersOf = /* @__PURE__ */ new Map();
    let layerUse = 0;
    const sized = (w, h) => {
      const l = layer();
      l.canvas.width = w;
      l.canvas.height = h;
      return l;
    };
    const layersFor = (w, h, fw, fh) => {
      const key2 = `${w}x${h}|${fw}x${fh}`;
      let l = layersOf.get(key2);
      if (!l) {
        if (layersOf.size >= LAYER_SIZES) {
          let oldest = "";
          let least = Infinity;
          for (const [k, o] of layersOf) if (o.used < least) [oldest, least] = [k, o.used];
          const gone = layersOf.get(oldest);
          for (const o of gone ? [gone.back, gone.front] : []) if (o) o.canvas.width = o.canvas.height = 0;
          layersOf.delete(oldest);
        }
        layersOf.set(key2, l = { back: sized(w, h), front: null, used: 0 });
      }
      if (fw && !l.front) l.front = sized(fw, fh);
      l.used = ++layerUse;
      return l;
    };
    const BACK_SKIP = { most: 2 };
    const backSkipOf = (m, dpr) => {
      const r = m.refraction;
      if (!r || m.blob?.material || clamp2(r.blurMix ?? 1) < 1) return 0;
      const soft = Math.max(0, r.blur ?? 0) * Math.min(1, Math.max(0.05, m.tune?.frostEdge ?? 1)) * dpr;
      return soft > 0 ? clamp2(Math.floor(Math.log2(soft * 0.8) - 0.5), 0, BACK_SKIP.most) : 0;
    };
    const painted = /* @__PURE__ */ new Map();
    const around = layer();
    if (!around.ctx) return null;
    const pictured = [];
    const mirrored = /* @__PURE__ */ new Map();
    const AROUND_SCALE = 0.5;
    const turning = /* @__PURE__ */ new Set();
    const GLANCE = 0.25;
    const GLANCE_APART = 2;
    const glance = document.createElement("canvas");
    const glanceCtx = glance.getContext("2d", { willReadFrequently: true });
    const glanceOf = (from) => {
      if (!glanceCtx) return null;
      const w = Math.max(1, Math.round(from.width * GLANCE));
      const h = Math.max(1, Math.round(from.height * GLANCE));
      if (glance.width < w || glance.height < h) {
        glance.width = Math.max(glance.width, w);
        glance.height = Math.max(glance.height, h);
      }
      glanceCtx.globalCompositeOperation = "copy";
      glanceCtx.imageSmoothingQuality = "high";
      glanceCtx.drawImage(from, 0, 0, from.width, from.height, 0, 0, w, h);
      return glanceCtx.getImageData(0, 0, w, h).data;
    };
    const unlike = (a, b) => {
      if (a.length !== b.length) return true;
      for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > GLANCE_APART) return true;
      return false;
    };
    let mixer;
    const mixerOf = () => {
      if (mixer !== void 0) return mixer;
      mixer = null;
      const shader = compile(gl.FRAGMENT_SHADER, MIX);
      const mixing = gl.createProgram();
      const fbo = gl.createFramebuffer();
      if (!shader || !mixing || !fbo) return null;
      gl.attachShader(mixing, vs);
      gl.attachShader(mixing, shader);
      gl.bindAttribLocation(mixing, attr, "a");
      gl.linkProgram(mixing);
      if (!gl.getProgramParameter(mixing, gl.LINK_STATUS)) return null;
      gl.useProgram(mixing);
      gl.uniform1i(gl.getUniformLocation(mixing, "uWas"), 4);
      gl.uniform1i(gl.getUniformLocation(mixing, "uNext"), 5);
      gl.useProgram(program);
      return mixer = { program: mixing, at: gl.getUniformLocation(mixing, "uMix"), fbo, sure: false };
    };
    const settle = (a) => {
      ;
      [a.pic, a.next] = [a.next, a.pic];
      a.since = 0;
    };
    const mix = (a, share, devW, devH) => {
      const m = mixerOf();
      if (!m) return settle(a);
      gl.activeTexture(gl.TEXTURE4);
      gl.bindTexture(gl.TEXTURE_2D, a.was.tex);
      gl.activeTexture(gl.TEXTURE5);
      gl.bindTexture(gl.TEXTURE_2D, a.next.tex);
      gl.activeTexture(gl.TEXTURE2);
      room(a.pic, a.w, a.h, true);
      gl.bindFramebuffer(gl.FRAMEBUFFER, m.fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, a.pic.tex, 0);
      if (!m.sure) {
        m.sure = true;
        if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          mixer = null;
          return settle(a);
        }
      }
      gl.viewport(0, 0, a.w, a.h);
      gl.useProgram(m.program);
      gl.uniform4f(m.at, a.dx, a.dy, share, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.useProgram(program);
      gl.viewport(0, 0, devW, devH);
      gl.generateMipmap(gl.TEXTURE_2D);
    };
    const AROUND_EVERY = 400;
    const AROUND_WAIT = 2e3;
    let busy = false;
    let ranLast = false;
    const blank = { back: texture(true), front: texture(false) };
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, blank.front);
    gl.activeTexture(gl.TEXTURE0);
    const REPAINT_EVERY = 120;
    const POINTER_NEAR = { reach: 48, after: 600 };
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.uniform1i(gl.getUniformLocation(program, "uBack"), 0);
    gl.uniform1i(gl.getUniformLocation(program, "uFront"), 1);
    gl.uniform1i(gl.getUniformLocation(program, "uAround"), 2);
    const FROST_PASS = { area: 15e4, sigma: 5, texel: 2.5, most: 3 };
    gl.uniform1i(gl.getUniformLocation(program, "uFrostPic"), 3);
    const frostPassAt = gl.getUniformLocation(program, "uFrostPass");
    let frostPassHeld = 0;
    const frostPic = { tex: null, fbo: null, w: 0, h: 0, broken: false };
    const frostRoom = (w, h) => {
      if (frostPic.broken) return false;
      if (frostPic.tex && frostPic.w >= w && frostPic.h >= h) return true;
      const tw = Math.max(frostPic.w, w);
      const th = Math.max(frostPic.h, h);
      if (frostPic.tex) gl.deleteTexture(frostPic.tex);
      frostPic.tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, frostPic.tex);
      filters(false);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, tw, th);
      frostPic.fbo ??= gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, frostPic.fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, frostPic.tex, 0);
      frostPic.broken = gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      frostPic.w = tw;
      frostPic.h = th;
      return !frostPic.broken;
    };
    const locations = /* @__PURE__ */ new Map();
    const u = (name) => {
      if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name));
      return locations.get(name) ?? null;
    };
    const sent = [];
    const names = [];
    const sizes = [];
    const set2 = (name, a, b, c, d) => {
      names.push(name);
      sizes.push(b === void 0 ? 1 : c === void 0 ? 2 : d === void 0 ? 3 : 4);
      sent.push(a, b ?? 0, c ?? 0, d ?? 0);
    };
    const held = /* @__PURE__ */ new Map();
    const send = () => {
      for (let i = 0; i < names.length; i++) {
        const at = i * 4;
        const a = sent[at];
        const b = sent[at + 1];
        const c = sent[at + 2];
        const d = sent[at + 3];
        let h = held.get(names[i]);
        if (h && h[0] === a && h[1] === b && h[2] === c && h[3] === d) continue;
        if (!h) held.set(names[i], h = [a, b, c, d]);
        else [h[0], h[1], h[2], h[3]] = [a, b, c, d];
        const to = u(names[i]);
        if (sizes[i] === 1) gl.uniform1f(to, a);
        else if (sizes[i] === 2) gl.uniform2f(to, a, b);
        else if (sizes[i] === 3) gl.uniform3f(to, a, b, c);
        else gl.uniform4f(to, a, b, c, d);
      }
    };
    const shown = /* @__PURE__ */ new WeakMap();
    const views = /* @__PURE__ */ new Set();
    const reduced2 = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dead = false;
    const probeCanvas = document.createElement("canvas");
    probeCanvas.width = probeCanvas.height = 1;
    const probe = probeCanvas.getContext("2d", { willReadFrequently: true });
    const ABSOLUTE = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i;
    const resolved = /* @__PURE__ */ new Map();
    const resolveColor = (css2) => {
      if (!probe) return [1, 1, 1, 1];
      const fixed = ABSOLUTE.test(css2) && !/currentcolor/i.test(css2);
      const known = fixed ? resolved.get(css2) : void 0;
      if (known) return [known[0], known[1], known[2], known[3]];
      const span = document.createElement("span");
      span.style.color = css2;
      document.body.appendChild(span);
      const computed = getComputedStyle(span).color;
      span.remove();
      probe.clearRect(0, 0, 1, 1);
      probe.fillStyle = computed;
      probe.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
      if (fixed) {
        if (resolved.size > 400) resolved.clear();
        resolved.set(css2, [r / 255, g / 255, b / 255, a / 255]);
      }
      return [r / 255, g / 255, b / 255, a / 255];
    };
    const pointer = { x: 0, y: 0, active: false, moved: false, mix: 0 };
    const beam = { x: 0, y: 0, over: null, id: -1 };
    const lights = /* @__PURE__ */ new Map();
    let relit = false;
    const hostOf = (v) => v.canvas.parentElement;
    const onBlob = (s) => !!s.blob && Math.abs(beam.x - (s.sx - s.bodyX + s.blob.x)) <= s.blob.hx && Math.abs(beam.y - (s.sy + s.blob.y)) <= s.blob.hy;
    const under = (v, s) => {
      if ((Math.abs(beam.x - s.sx) > s.hx || Math.abs(beam.y - s.sy) > s.hy) && !onBlob(s)) return false;
      if (s.free) return true;
      const host3 = hostOf(v);
      return !!host3 && beam.over instanceof Node && host3.contains(beam.over) && !host3.matches(':disabled, [data-disabled], [aria-disabled="true"]');
    };
    const innermost = (v) => {
      const host3 = hostOf(v);
      for (const [other, s] of lights) {
        const inner = hostOf(other);
        if (other !== v && !s.free && other.visible && host3 && inner && inner !== host3 && host3.contains(inner) && under(other, s)) return false;
      }
      return true;
    };
    const stepLight = (v, dt, still) => {
      const s = lights.get(v);
      if (!s) return false;
      const held2 = s.press || s.key;
      const target = LIGHT3.on && held2 ? LIGHT3.press : 0;
      if (still) {
        const changed = s.glow.x !== target;
        s.glow.x = target;
        s.glow.v = 0;
        return changed;
      }
      return stepSpring3(s.glow, target, held2 ? { omega: 2 * Math.PI / Math.max(LIGHT3.rise, 0.01), zeta: clamp2(1 - LIGHT3.riseBounce, 0.05, 1) } : { omega: 2 * Math.PI / Math.max(LIGHT3.fade, 0.01), zeta: 1 }, dt);
    };
    const CHOICES = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])";
    const flashes = /* @__PURE__ */ new Map();
    const flashTune = (small, brief = false) => {
      if (brief) return { ...flashTune(small), ...GLOW_BRIEF };
      if (small <= 0) return GLOW;
      if (small >= 1) return GLOW_SMALL;
      const mixed = { ...GLOW };
      for (const name of Object.keys(mixed)) mixed[name] = lerp2(GLOW[name], GLOW_SMALL[name], small);
      return mixed;
    };
    const flash = (v, x, y, choice, on6, halo = false, brief = false) => {
      const host3 = hostOf(v);
      if (!host3) return null;
      let f = flashes.get(v);
      if (!f) flashes.set(v, f = { glow: { x: 0, v: 0 }, spread: { x: 0, v: 0 }, x: 0, y: 0, hold: 0, level: 0, small: 0, height: 0, by: -1, key: false, choice: false, halo: false, brief: false });
      const r = host3.getBoundingClientRect();
      if (f.glow.x < 0.08) f.spread.x = f.spread.v = 0;
      f.x = x === void 0 ? 0 : clamp2(x - (r.left + r.width / 2), -r.width / 2, r.width / 2);
      f.y = y === void 0 ? 0 : clamp2(y - (r.top + r.height / 2), -r.height / 2, r.height / 2);
      f.choice = !!choice;
      f.halo = halo;
      f.brief = brief;
      f.height = (choice ?? on6 ?? host3).offsetHeight;
      f.small = choice ? 0 : 1 - smooth(2, 2.4, (on6 ?? host3).offsetWidth / Math.max(f.height, 1));
      const tune = flashTune(f.small, f.brief);
      f.level = Math.min(Math.max(f.glow.x, 0) + (choice ? tune.select : 1), tune.stack);
      f.hold = tune.hold;
      wake2();
      return f;
    };
    const stepFlash = (v, dt, still) => {
      const f = flashes.get(v);
      if (!f) return false;
      if (still) {
        const changed = f.glow.x !== 0;
        f.glow.x = f.glow.v = f.spread.x = f.spread.v = f.hold = 0;
        return changed;
      }
      const lit = f.by !== -1 || f.key || f.hold > 0;
      const holding = f.hold > 0;
      f.hold = Math.max(0, f.hold - dt);
      const tune = flashTune(f.small, f.brief);
      const a = stepSpring3(f.glow, lit ? f.level : 0, { omega: lit ? tune.riseSpeed : tune.fadeSpeed, zeta: 1 }, dt);
      const b = stepSpring3(f.spread, lit || f.glow.x > 4e-3 ? 1 : 0, { omega: tune.spreadSpeed, zeta: 1 }, dt);
      return holding || a || b && f.glow.x > 4e-3;
    };
    const flashOf = (v) => {
      const f = flashes.get(v);
      if (!f || f.glow.x <= 4e-3) return void 0;
      const tune = flashTune(f.small, f.brief);
      const k = Math.max(0.5, v.grow ?? 1);
      const far = clamp2(f.spread.x);
      const reach = f.choice ? tune.selectReach + tune.selectSpread * far : tune.reach + tune.spread * far;
      return { x: f.x / k, y: f.y / k, r: f.height * reach, amount: Math.max(0, f.glow.x) * tune.amount, blob: 1, halo: f.halo ? { around: "body", amount: tune.halo } : void 0 };
    };
    const pulls = /* @__PURE__ */ new Map();
    const pulledOf = (v) => {
      let p = pulls.get(v);
      if (!p) pulls.set(v, p = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, by: null, driftX: 0, driftY: 0, own: null, moved: "", scaled: "" });
      return p;
    };
    const restOf = (host3, p) => {
      const r = host3.getBoundingClientRect();
      return { x: r.left + r.width / 2 - p.x.x, y: r.top + r.height / 2 - p.y.x };
    };
    const letGo = (v, p) => {
      p.by = null;
      v.held = false;
    };
    const stepPull = (v, dt, still) => {
      const p = pulls.get(v);
      if (!p && v.grow === void 0) return false;
      const host3 = hostOf(v);
      if (!host3) return false;
      const s = p ?? pulledOf(v);
      if (s.by && (v.pull !== true || !PULL2.on)) letGo(v, s);
      let sx = 1;
      let sy = 1;
      let moving = false;
      if (still) {
        s.x.x = s.x.v = s.y.x = s.y.v = s.driftX = s.driftY = 0;
      } else if (s.by || s.x.x !== 0 || s.y.x !== 0 || s.x.v !== 0 || s.y.v !== 0 || s.driftX !== 0 || s.driftY !== 0) {
        const w = Math.max(host3.offsetWidth, 1);
        const h = Math.max(host3.offsetHeight, 1);
        const size = Math.max(w, h);
        const small = size <= PULL2.smallUntil;
        let tx = 0;
        let ty = 0;
        const by = s.by;
        if (by) {
          const at2 = restOf(host3, s);
          const dx = small ? by.nowX - by.x - (at2.x - by.cx) : by.nowX - clamp2(by.nowX, at2.x - w / 2, at2.x + w / 2);
          const dy = small ? by.nowY - by.y - (at2.y - by.cy) : by.nowY - clamp2(by.nowY, at2.y - h / 2, at2.y + h / 2);
          const limit = small ? PULL2.smallReach + PULL2.smallReachPerPx * size : Math.min(PULL2.reachMax, PULL2.reach + PULL2.reachPerPx * size);
          tx = rubberBand2(dx, limit, PULL2.resistance);
          ty = rubberBand2(dy, limit, PULL2.resistance);
          if (dt > 0) {
            s.driftX += ((at2.x - by.lastX) / dt - s.driftX) * Math.min(1, dt * PULL2.driftIn);
            s.driftY += ((at2.y - by.lastY) / dt - s.driftY) * Math.min(1, dt * PULL2.driftIn);
          }
          by.lastX = at2.x;
          by.lastY = at2.y;
        } else {
          s.driftX = Math.abs(s.driftX) < 1 ? 0 : s.driftX * Math.exp(-dt * PULL2.driftOut);
          s.driftY = Math.abs(s.driftY) < 1 ? 0 : s.driftY * Math.exp(-dt * PULL2.driftOut);
        }
        const spring = by ? { omega: 2 * Math.PI / (PULL2.follow + PULL2.followPerPx * by.size), zeta: 1 } : { omega: 2 * Math.PI / PULL2.release, zeta: 1 - PULL2.releaseBounce };
        const mx = stepSpring3(s.x, tx, spring, dt);
        const my = stepSpring3(s.y, ty, spring, dt);
        const most = small ? PULL2.smallStretchMax : PULL2.stretchMax;
        const along2 = (pull, length, drift) => Math.min(most, PULL2.stretch * Math.abs(pull.x) / length + PULL2.stretchPerSpeed * Math.abs(pull.v) + PULL2.stretchPerDrift * Math.abs(drift));
        const kx = along2(s.x, w, s.driftX);
        const ky = along2(s.y, h, s.driftY);
        sx = (1 + kx) / Math.sqrt(1 + ky);
        sy = (1 + ky) / Math.sqrt(1 + kx);
        moving = !!by || mx || my || s.driftX !== 0 || s.driftY !== 0;
      }
      const on6 = Math.abs(s.x.x) > 0.01 || Math.abs(s.y.x) > 0.01;
      const px = `${s.x.x.toFixed(3)}px`;
      const py = `${s.y.x.toFixed(3)}px`;
      const moved = !on6 ? "" : s.own ? `calc(${s.own[0]} + ${px}) calc(${s.own[1] ?? "0px"} + ${py})` : `${px} ${py}`;
      const grow = v.grow ?? 1;
      const even = Math.abs(sx - 1) < 1e-4 && Math.abs(sy - 1) < 1e-4;
      const scaled = even ? grow === 1 ? "" : grow.toFixed(4) : `${(grow * sx).toFixed(5)} ${(grow * sy).toFixed(5)}`;
      if (moved !== s.moved || scaled !== s.scaled) moving = true;
      if (moved !== s.moved) host3.style.translate = s.moved = moved;
      if (scaled !== s.scaled) host3.style.scale = s.scaled = scaled;
      const at = v.pulled ?? (v.pulled = { x: 0, y: 0, sx: 1, sy: 1 });
      at.x = on6 ? s.x.x : 0;
      at.y = on6 ? s.y.x : 0;
      at.sx = even ? 1 : sx;
      at.sy = even ? 1 : sy;
      return moving;
    };
    const aimOf = (m) => {
      const dx = pointer.x - m.screenX;
      const dy = pointer.y - m.screenY;
      const d = Math.hypot(dx, dy);
      const mix2 = m.cursorLight ? pointer.mix : 0;
      const aim = mix2 > 0 && d > 0.5 ? Math.round(Math.atan2(dy, dx) * (360 / Math.PI)) * Math.PI / 360 : -Math.PI / 2;
      return { aim, mix: mix2 };
    };
    const shineOf = (lit, m) => {
      const shine = LIGHT3.on && m.pointerLight !== false ? clamp2(lit.glow.x) : 0;
      if (shine <= 0) return null;
      const pageL = 0.2126 * m.surface[0] + 0.7152 * m.surface[1] + 0.0722 * m.surface[2];
      const side = lit.onBlob && lit.blob ? Math.max(lit.blob.hx, lit.blob.hy) : Math.max(m.hx, m.hy);
      const span = clamp2(LIGHT3.size * 2 * side, LIGHT3.sizeMin, Math.max(LIGHT3.sizeMin, LIGHT3.sizeMax));
      return [lit.x, lit.y, span, shine * clamp2(lerp2(LIGHT3.strengthDark, LIGHT3.strength, smooth(0.25, 0.6, pageL)))];
    };
    const NEAR = 4;
    const NEAR_NAMES = Array.from(
      { length: NEAR },
      (_, i) => ["uNear", "uNearShape", "uNearTint", "uNearLine", "uNearLook", "uNearShade", "uNearMirror", "uNearGlow", "uNearLight"].map((name) => `${name}[${i}]`)
    );
    const NEAR_PAIR = Array.from({ length: NEAR }, (_, i) => `uNearPair[${i}]`);
    const NEAR_VALUES = NEAR_NAMES[0].length * 4 + 2;
    const mirrorOf = (m) => m.refraction ? m.strength * Math.max(0, m.tune?.mirror ?? 1) * clamp2((1 - m.refraction.frost) / 0.4) : 0;
    const mirrorShapeOf = (m) => {
      const reached = m.reflection ? clamp2(m.reflection.height * MIRROR.reach, MIRROR.reachMin, Math.max(MIRROR.reachMin, MIRROR.reachMax)) : 0;
      const deep = Math.max(0.01, MIRROR.depth) * Math.max(1, Math.min(m.hx, m.hy, reached || Infinity));
      return { deep, reach: mirrorOf(m) > 0 && m.reflection ? reached : 0, soft: Math.max(0, MIRROR.soft) * reached };
    };
    const nears = /* @__PURE__ */ new Map();
    let shownButtons = /* @__PURE__ */ new Set();
    let meltsChanged = false;
    const measure = (v, m) => {
      const host3 = hostOf(v);
      if (!host3 || !m || m.width < 2 || m.height < 2) return null;
      const g = m.scale && m.scale > 0 ? m.scale : 1;
      const radius = Math.max(0, Math.min(m.radius, m.hx - 0.5, m.hy - 0.5));
      const band = m.refraction ? (m.band ?? 0) * m.unit : 0;
      return {
        v,
        m,
        host: host3,
        g,
        sx: m.screenX,
        sy: m.screenY,
        x: m.screenX + m.bodyX * g,
        y: m.screenY,
        hx: Math.max(m.hx, 0.5 * m.unit) * g,
        hy: Math.max(m.hy, 0.5 * m.unit) * g,
        r: radius * g,
        fr: Math.min(Math.max(radius, band), Math.max(0, Math.min(m.hx, m.hy) - 0.5)) * g,
        rest: DESIGN_HEIGHT * m.unit * g,
        du: m.unit * g
      };
    };
    const stackOf = (host3) => Number.parseInt(getComputedStyle(host3).zIndex) || 0;
    const nearValues = (a, b, k, join, out2) => {
      const to = 1 / a.du;
      const m = b.m;
      const r = m.refraction;
      const width = m.border ? Math.max(0, m.borderWidth ?? 1) : 0;
      const line = m.border ?? m.color;
      out2.push((b.x - a.sx) * to, (b.y - a.sy) * to, b.hx * to, b.hy * to);
      out2.push(b.r * to, b.fr * to, Math.max(k * to, 1e-3), Math.max(m.bevel, 2) * b.du * to);
      out2.push(m.color[0], m.color[1], m.color[2], r ? clamp2(r.frost) : 0);
      out2.push(line[0], line[1], line[2], width > 0 ? clamp2(m.borderAlpha ?? 1) : 0);
      out2.push((r?.refract ?? 0) * b.du * to, r ? 1 : 0, width * b.g * to, aimOf(m).aim);
      out2.push(m.shadow * m.strength, m.shadowSoftness * b.du * to, m.shadowOffset * b.du * to, b.du * to);
      const shapeB = mirrorShapeOf(m);
      const mine = mirrorOf(a.m);
      out2.push(shapeB.deep * b.g * to, shapeB.reach * b.g * to, shapeB.soft * b.g * to, mine > 0 ? mirrorOf(m) / mine : 0);
      const glow = m.glow ?? flashOf(b.v);
      if (glow) out2.push((b.sx + glow.x * b.g - a.sx) * to, (b.sy + glow.y * b.g - a.sy) * to, glow.r * b.g * to, Math.max(0, glow.amount));
      else out2.push(0, 0, 1, 0);
      const lit = lights.get(b.v);
      const light = lit ? shineOf(lit, m) : null;
      if (light) out2.push((b.sx + light[0] * b.g - a.sx) * to, (b.sy + light[1] * b.g - a.sy) * to, light[2] * b.g * to, light[3]);
      else out2.push(0, 0, 1, 0);
      const [under2, over2] = [stackOf(a.host), stackOf(b.host)];
      out2.push((under2 !== over2 ? over2 > under2 : a.host.compareDocumentPosition(b.host) & Node.DOCUMENT_POSITION_FOLLOWING) ? 1 : 0, join);
    };
    const cohere = (lensOf) => {
      const pool = [];
      const showing = /* @__PURE__ */ new Set();
      for (const v of views) {
        if (v.button !== true || !v.visible) continue;
        showing.add(v);
        let m = lensOf.get(v);
        if (m === void 0) lensOf.set(v, m = v.lens(false));
        const at = measure(v, m);
        if (at) pool.push(at);
      }
      shownButtons = showing;
      const changed = /* @__PURE__ */ new Set();
      const regrouped = /* @__PURE__ */ new Set();
      const melted = /* @__PURE__ */ new Set();
      for (const a of pool) {
        const found = [];
        for (const b of pool) {
          if (b === a || a.host.contains(b.host) || b.host.contains(a.host)) continue;
          const soft = cohesionSoftness(Math.min(a.rest, b.rest));
          if (soft <= 0) continue;
          const gap = Math.max(Math.abs(b.x - a.x) - a.hx - b.hx, Math.abs(b.y - a.y) - a.hy - b.hy);
          const k = soft * (1 - smooth(0.5, 1, gap / soft));
          if (k > 0.05) found.push({ b, gap, k, join: (1 - smooth(soft / 4, soft / 2, gap)) * clamp2(COHESION.light) });
        }
        found.sort((p, q) => p.gap - q.gap);
        const values = [];
        const hosts = [];
        for (const { b, k, join } of found.slice(0, NEAR)) {
          nearValues(a, b, k, join, values);
          hosts.push(b.host);
        }
        const was = nears.get(a.v);
        if ((was?.length ?? 0) !== values.length || values.some((x, i) => x !== was[i])) changed.add(a.v);
        if (values.length) {
          nears.set(a.v, values);
          melted.add(a.v);
        } else nears.delete(a.v);
        const before = a.v.near ?? [];
        if (before.length !== hosts.length || hosts.some((h) => !before.includes(h))) {
          a.v.near = hosts.length ? hosts : void 0;
          regrouped.add(a.v);
        }
      }
      for (const v of [...nears.keys()]) {
        if (melted.has(v)) continue;
        nears.delete(v);
        changed.add(v);
      }
      return { changed, regrouped };
    };
    const PART = { grain: 32, most: 0.85 };
    const partOf = (v, m, dpr, devW, devH, skip) => {
      const r = m.refraction;
      if (!r?.part || skip || (r.blur ?? 0) > 0 || (r.radial ?? 0) > 0 || r.bezel && r.bezel.depth > 0 || r.magnify <= -1) return null;
      if (m.blob || m.droplet && m.droplet.r > 0 || m.droplets?.length) return null;
      if (v.button === true && COHESION.on && nears.get(v)?.length) return null;
      const unit = m.unit;
      const s = r.magnify >= 0 ? 1 : 1 / (1 + r.magnify);
      const hx = Math.max(m.hx, unit / 2) + 2;
      const hy = Math.max(m.hy, unit / 2) + 2;
      const push = Math.abs(r.refract) * (1 + 0.35 * Math.abs(r.dispersion)) * unit;
      const lod = Math.max(r.blurCenter, r.blurEdge) + Math.log2(Math.max(unit * dpr / 2.27, 1e-3));
      const reach = 2 ** (Math.ceil(Math.max(lod, 0)) + 2) + 4;
      const span = (lo, hi, size) => {
        const from = Math.max(0, Math.floor(clamp2(lo * dpr, 0, size) - reach));
        const to = Math.min(size, Math.ceil(clamp2(hi * dpr, 0, size) + reach));
        const length = Math.min(size, Math.ceil((to - from) / PART.grain) * PART.grain);
        return [Math.max(0, Math.min(from, size - length)), length];
      };
      const [x, w] = span(m.cx + Math.min(0, s * (m.bodyX - hx)) - push, m.cx + Math.max(0, s * (m.bodyX + hx)) + push, devW);
      const [y, h] = span(m.cy - s * hy - push, m.cy + s * hy + push, devH);
      return w * h < PART.most * devW * devH ? { x, y, w, h } : null;
    };
    const holds = (held2, part) => !held2 || !!part && held2.x <= part.x && held2.y <= part.y && held2.x + held2.w >= part.x + part.w && held2.y + held2.h >= part.y + part.h;
    const SHOWN = { pad: 3, most: 0.85 };
    const shownOf = (m, dpr, devW, devH, melted, halo) => {
      if (melted || halo || m.blob || m.droplet && m.droplet.r > 0 || m.droplets?.length) return null;
      const unit = m.unit;
      const hx = Math.max(m.hx / unit, 0.5);
      const hy = Math.max(m.hy / unit, 0.5);
      let side = hx;
      let up2 = hy;
      let down2 = hy;
      if (m.shadow * m.strength > 0) {
        const soft = m.shadowSoftness;
        const off2 = m.shadowOffset;
        if (!(soft > 0) || !Number.isFinite(off2)) return null;
        side = hx + 1.5 * soft;
        up2 = hy + Math.max(0, soft - off2, 1.5 * soft - 1.6 * off2);
        down2 = hy + Math.max(0, soft + off2, 1.5 * soft + 1.6 * off2);
      }
      const k = unit * dpr;
      const cx = (m.cx + m.bodyX) / unit;
      const cy = m.cy / unit;
      const x0 = Math.max(0, Math.floor((cx - side) * k) - SHOWN.pad);
      const x1 = Math.min(devW, Math.ceil((cx + side) * k) + SHOWN.pad);
      const y0 = Math.max(0, Math.floor((cy - up2) * k) - SHOWN.pad);
      const y1 = Math.min(devH, Math.ceil((cy + down2) * k) + SHOWN.pad);
      if (!(x1 > x0 && y1 > y0)) return null;
      return (x1 - x0) * (y1 - y0) < SHOWN.most * devW * devH ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : null;
    };
    const draw = (v, refresh, repaint, read2, kept = false, lightOnly = false) => {
      const m = read2 !== void 0 ? read2 : v.lens(refresh);
      let on6 = shown.get(v);
      if (!on6) shown.set(v, on6 = { sent: [], box: "" });
      if (!m || m.width < 2 || m.height < 2) {
        v.ctx.clearRect(0, 0, v.canvas.width, v.canvas.height);
        on6.sent.length = 0;
        return;
      }
      const box = `${m.left}|${m.top}|${m.width}|${m.height}`;
      if (box !== on6.box) {
        on6.box = box;
        const st = v.canvas.style;
        st.left = `${m.left}px`;
        st.top = `${m.top}px`;
        st.width = `${m.width}px`;
        st.height = `${m.height}px`;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const devW = Math.max(2, Math.round(m.width * dpr));
      const devH = Math.max(2, Math.round(m.height * dpr));
      if (v.canvas.width !== devW || v.canvas.height !== devH) {
        v.canvas.width = devW;
        v.canvas.height = devH;
        on6.sent.length = 0;
      }
      const unit = m.unit;
      const r = m.refraction;
      let fresh = true;
      let p;
      let layers;
      const fronted = !!r && r.paint.length > 1;
      const skip = backSkipOf(m, dpr);
      const part = r?.part ? partOf(v, m, dpr, devW, devH, skip) : null;
      if (r) {
        p = painted.get(v);
        if (!p) painted.set(v, p = { back: { tex: null, w: 0, h: 0 }, front: { tex: null, w: 0, h: 0 }, w: 0, h: 0, skip: 0, at: 0, held: null, near: -Infinity });
        const now = performance.now();
        const sized2 = p.w === devW && p.h === devH && p.skip === skip;
        const held2 = holds(p.held, part);
        if (pointer.active && Math.abs(pointer.x - m.screenX) <= m.width / 2 + POINTER_NEAR.reach && Math.abs(pointer.y - m.screenY) <= m.height / 2 + POINTER_NEAR.reach) p.near = now;
        const away = lightOnly && now - p.near > POINTER_NEAR.after;
        fresh = !repaint && sized2 && held2 && (kept || away || now - p.at < REPAINT_EVERY);
        if (!fresh) {
          const bw = skip ? Math.max(2, Math.ceil(devW / 2 ** skip)) : devW;
          const bh = skip ? Math.max(2, Math.ceil(devH / 2 ** skip)) : devH;
          const l = layersFor(bw, bh, fronted ? devW : 0, fronted ? devH : 0);
          l.back.ctx.setTransform(1, 0, 0, 1, 0, 0);
          l.back.ctx.clearRect(0, 0, bw, bh);
          if (skip) l.back.ctx.setTransform(bw / m.width, 0, 0, bh / m.height, 0, 0);
          else l.back.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          if (fronted && l.front) {
            l.front.ctx.setTransform(1, 0, 0, 1, 0, 0);
            l.front.ctx.clearRect(0, 0, devW, devH);
            l.front.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          }
          fresh = r.paint(l.back.ctx, (l.front ?? front).ctx) === false && sized2 && held2;
          if (!fresh) {
            layers = l;
            p.w = devW;
            p.h = devH;
            p.skip = skip;
            p.at = now;
          }
        }
      }
      sent.length = names.length = sizes.length = 0;
      const clear = r ? clamp2((1 - r.frost) / 0.4) : 0;
      const mirror = m.strength * Math.max(0, m.tune?.mirror ?? 1) * clear;
      const f = mirror > 1e-3 ? m.reflection : void 0;
      if (refresh && m.reflection && !f) {
        const idle = mirrored.get(v);
        if (idle) idle.due = true;
      }
      let picture;
      let begun = false;
      let seen;
      let share = -1;
      if (f) {
        let a = mirrored.get(v);
        if (!a) {
          if (MIRROR.fade > 0) mixerOf();
          mirrored.set(
            v,
            a = {
              pic: { tex: null, w: 0, h: 0 },
              was: { tex: null, w: 0, h: 0 },
              next: { tex: null, w: 0, h: 0 },
              since: 0,
              over: 0,
              even: false,
              dx: 0,
              dy: 0,
              glance: null,
              w: 0,
              h: 0,
              at: 0,
              left: 0,
              top: 0,
              reach: 0,
              due: true,
              timer: 0,
              busy: false
            }
          );
        }
        seen = a;
        const taken = a;
        const reach = clamp2(f.height * MIRROR.reach, MIRROR.reachMin, Math.max(MIRROR.reachMin, MIRROR.reachMax));
        const aw = Math.max(2, Math.ceil((m.width + 2 * reach) * AROUND_SCALE));
        const ah = Math.max(2, Math.ceil((m.height + 2 * reach) * AROUND_SCALE));
        const now = performance.now();
        if (refresh || f.live && repaint || a.w !== aw || a.h !== ah || a.reach !== reach) a.due = true;
        if (a.due && a.w && v.around === "moving" && !f.live) {
        } else if (a.due && a.w && busy && !f.live && now - a.at < AROUND_WAIT) {
          a.busy = true;
        } else if (a.due && a.w && now - a.at < AROUND_EVERY) {
          if (!a.timer)
            a.timer = window.setTimeout(
              () => {
                taken.timer = 0;
                if (mirrored.get(v) !== taken) return;
                v.repaint = true;
                wake2();
              },
              AROUND_EVERY - (now - a.at)
            );
        } else if (a.due) {
          a.due = false;
          if (around.canvas.width !== aw || around.canvas.height !== ah) {
            around.canvas.width = aw;
            around.canvas.height = ah;
          }
          const c = around.ctx;
          c.setTransform(1, 0, 0, 1, 0, 0);
          c.clearRect(0, 0, aw, ah);
          c.setTransform(AROUND_SCALE, 0, 0, AROUND_SCALE, reach * AROUND_SCALE, reach * AROUND_SCALE);
          f.paint(c, reach);
          picture = a;
          if (a.since && now - a.since >= a.over) settle(a);
          const over2 = Math.max(0, f.live ? Math.min(MIRROR.fade, AROUND_EVERY) : MIRROR.fade);
          const same = a.pic.tex !== null && a.w === aw && a.h === ah && a.reach === reach;
          const glanced = over2 > 0 ? glanceOf(around.canvas) : null;
          if (same && glanced && a.glance && unlike(glanced, a.glance) && mixerOf()) {
            begun = true;
            a.since = now;
            a.over = over2;
            a.even = !!f.live;
            a.dx = (m.left - a.left) * AROUND_SCALE / aw;
            a.dy = -(m.top - a.top) * AROUND_SCALE / ah;
          } else if (!same) a.since = 0;
          a.glance = glanced;
          a.w = aw;
          a.h = ah;
          a.at = now;
          a.left = m.left;
          a.top = m.top;
          a.reach = reach;
          pictured.push(a);
          fresh = false;
        }
        if (a.since) {
          fresh = false;
          const t = (now - a.since) / a.over;
          share = t >= 1 ? 1 : a.even ? t : 0.5 - 0.5 * Math.cos(Math.PI * t);
          if (t < 1) turning.add(v);
        }
        set2("uAroundBox", (a.left - m.left - a.reach) / unit, (a.top - m.top - a.reach) / unit, a.w / AROUND_SCALE / unit, a.h / AROUND_SCALE / unit);
        set2("uAroundScale", AROUND_SCALE * unit);
        set2("uReach", reach / unit);
      } else {
        set2("uAroundBox", 0, 0, 1, 1);
        set2("uAroundScale", 1);
        set2("uReach", 0);
      }
      set2("uTextured", r ? 1 : 0);
      set2("uRefract", r?.refract ?? 0);
      set2("uMag", r?.magnify ?? 0);
      set2("uDisp", r?.dispersion ?? 0);
      set2("uBlurCenter", r?.blurCenter ?? 0);
      set2("uBlurEdge", r?.blurEdge ?? 0);
      set2("uBlurShift", Math.log2(Math.max(unit * dpr / 2.27, 1e-3)));
      set2("uFrost", r?.frost ?? 0);
      set2("uLive", r?.live ? 1 : 0);
      set2("uShadowless", m.share === "glass" ? 1 : 0);
      const hole = typeof m.share === "object" ? m.share : void 0;
      set2("uHole", (hole?.left ?? 0) * dpr, (hole?.top ?? 0) * dpr, (hole?.right ?? 0) * dpr, (hole?.bottom ?? 0) * dpr);
      set2("uBackSkip", skip);
      set2("uFrostBlur", Math.max(0, r?.blur ?? 0) / unit);
      set2("uFrostMix", clamp2(r?.blurMix ?? 1));
      const radial = Math.max(0, r?.radial ?? 0);
      set2("uRadial", radial * window.innerWidth / unit, radial * window.innerHeight / unit);
      const bezel = r?.bezel && r.bezel.depth > 0 ? r.bezel : void 0;
      set2("uBezel", bezel ? bezel.depth / unit : 0, bezel ? bezel.bend / unit : 0, bezel ? clamp2(bezel.zoom ?? 1, 0.25, 8) : 1, bezel ? Math.max(0, bezel.split ?? 0) : 0);
      set2("uBezelShine", bezel ? clamp2(bezel.shine ?? 0) : 0);
      set2("uCssPx", 1 / unit);
      set2("uSize", devW, devH);
      set2("uUnit", unit * dpr);
      set2("uDevicePx", 1 / (unit * dpr));
      set2("uCenter", m.cx / unit, m.cy / unit);
      set2("uHalf", Math.max(m.hx / unit, 0.5), Math.max(m.hy / unit, 0.5));
      const radius = Math.max(0, Math.min(m.radius, m.hx - 0.5, m.hy - 0.5) / unit);
      set2("uRadius", radius);
      const band = r ? bezel ? bezel.depth / unit : m.band ?? 0 : 0;
      set2("uBand", band);
      const field = (corner) => Math.min(Math.max(corner, band), Math.max(0, (Math.min(m.hx, m.hy) - 0.5) / unit));
      set2("uFieldRadius", field(radius));
      const [tl, tr, br, bl] = m.corners ? m.corners.map((corner) => Math.max(0, Math.min(corner, m.hx - 0.5, m.hy - 0.5) / unit)) : [radius, radius, radius, radius];
      set2("uCorners", tl, tr, br, bl);
      set2("uFieldCorners", field(tl), field(tr), field(br), field(bl));
      set2("uBodyX", m.bodyX / unit);
      set2("uDrop", (m.droplet?.x ?? 0) / unit, (m.droplet?.r ?? 0) / unit, (m.droplet?.k ?? 0) / unit);
      const drops = m.droplets;
      const dropCount = drops ? Math.min(DROP_NAMES.length, drops.length) : 0;
      set2("uDropCount", dropCount);
      for (let i = 0; i < dropCount; i++) set2(DROP_NAMES[i], drops[i].x / unit, drops[i].y / unit, drops[i].r / unit, drops[i].k / unit);
      const blob = m.blob;
      set2("uBlob", (blob?.x ?? 0) / unit, (blob?.y ?? 0) / unit, (blob?.hx ?? 0) / unit, (blob?.hy ?? 0) / unit);
      set2("uBlobShape", (blob?.r ?? 0) / unit, (blob?.k ?? 0) / unit);
      set2("uBlobNeck", (blob?.neck?.x ?? 0) / unit, (blob?.neck?.w ?? 0) / unit);
      set2("uBlobFade", blob?.fade?.amount ?? 0, blob?.fade?.reach ?? 0.5);
      const mat = blob?.material;
      set2("uBlobMat", clamp2(mat?.frost ?? 0), Math.max(0, mat?.blur ?? 0) / unit, Math.max(0.05, mat?.bendCurve ?? 1.6), 0.35 * Math.max(0.05, mat?.bendDepth ?? 1));
      set2("uBlobLine", Math.max(0, mat?.borderWidth ?? 0) / unit, clamp2(mat?.borderAlpha ?? 0), mat ? 1 : 0, clamp2(mat?.borderShade ?? 1));
      const look = mat?.color ?? m.color;
      set2("uBlobLook", look[0], look[1], look[2], Math.max(0, mat?.saturation ?? m.tune?.saturation ?? 1));
      set2("uBevel", Math.max(m.bevel, 2));
      const k = m.tune ?? {};
      set2("uRim", 0.55 * m.strength * (k.rim ?? 1));
      set2("uCaustic", 0.08 * m.strength * (k.caustic ?? 1));
      set2("uInner", 0.1 * m.strength * (k.inner ?? 1));
      set2("uTopRefl", 0.3 * m.strength * (k.reflection ?? 1));
      set2("uTopBase", 0.02 * m.strength * (k.reflection ?? 1));
      set2("uRimWidth", Math.max(0.05, k.rimWidth ?? 1));
      set2("uFresnel", 0.02 * (k.fresnel ?? 1));
      const reached = m.reflection ? clamp2(m.reflection.height * MIRROR.reach, MIRROR.reachMin, Math.max(MIRROR.reachMin, MIRROR.reachMax)) : 0;
      const deep = Math.max(0.01, MIRROR.depth) * Math.max(1, Math.min(m.hx, m.hy, reached || Infinity)) / unit;
      set2("uMirror", clamp2(MIRROR.line) * mirror, MIRROR.band * mirror, deep, clamp2(MIRROR.dim));
      set2("uSoft", Math.max(0, MIRROR.soft) * reached / unit);
      const shares = Math.max(MIRROR.near + MIRROR.mid + MIRROR.far, 1e-3);
      set2("uSeen", MIRROR.near / shares, MIRROR.mid / shares, MIRROR.far / shares, Math.max(0, MIRROR.gain));
      set2("uBounce", Math.max(0, MIRROR.bounce), clamp2(MIRROR.tint) * clear);
      set2("uFall", Math.max(0.05, MIRROR.fall));
      set2("uUnder", Math.max(0, MIRROR.under), Math.max(MIRROR.under + 1e-3, MIRROR.underFull));
      set2("uBendCurve", Math.max(0.05, k.bendCurve ?? 1.6));
      set2("uEdgeBand", 0.35 * Math.max(0.05, k.bendDepth ?? 1));
      set2("uSaturation", Math.max(0, k.saturation ?? 1));
      set2("uFrostEdge", Math.max(0.05, k.frostEdge ?? 1));
      set2("uShadow", m.shadow * m.strength);
      set2("uShadowSoft", m.shadowSoftness);
      set2("uShadowOffset", m.shadowOffset);
      set2("uShadowFlush", m.shadowFlush ? 1 : 0);
      set2("uSurface", ...m.surface);
      set2("uColor", ...m.color);
      set2("uEdgeClear", m.edgeClear);
      set2("uBorder", ...m.border ?? m.color);
      const outlined = m.outline && m.outline.alpha > 0 ? Math.max(0, m.outline.width) : 0;
      set2("uBorderWidth", m.border ? (Math.max(0, m.borderWidth ?? 1) + outlined) / unit : 0);
      set2("uOutline", ...m.outline?.color ?? m.color, outlined ? clamp2(m.outline.alpha) : 0);
      set2("uOutlineWidth", outlined / unit);
      set2("uBorderAlpha", clamp2(m.borderAlpha ?? 1));
      const { aim, mix: lightMix } = aimOf(m);
      set2("uLightDir", Math.cos(aim), Math.sin(aim));
      set2("uLightMix", lightMix);
      const glow = m.glow ?? flashOf(v);
      set2("uGlow", (glow?.x ?? 0) / unit, (glow?.y ?? 0) / unit, (glow?.r ?? 0) / unit, Math.max(0, glow?.amount ?? 0));
      set2("uGlowHalo", glow?.halo ? glow.halo.around === "blob" && blob ? 2 : 1 : 0, clamp2(glow?.halo?.amount ?? 0));
      set2("uGlowBlob", clamp2(glow?.blob ?? 1));
      let lit = lights.get(v);
      const shared = m.lightOf && m.lightOf !== v ? lights.get(m.lightOf) : void 0;
      if (shared) {
        lit = { ...shared, x: shared.x + shared.sx - shared.bodyX - m.screenX, y: shared.y + shared.sy - m.screenY };
      } else if (LIGHT3.on && m.pointerLight !== false) {
        if (!lit) {
          const host3 = hostOf(v);
          lit = { glow: { x: 0, v: 0 }, x: 0, y: 0, press: false, key: false, free: !!host3 && getComputedStyle(host3).pointerEvents === "none", sx: 0, sy: 0, hx: 0, hy: 0, bodyX: 0, blob: null, onBlob: false };
          lights.set(v, lit);
        }
        lit.sx = m.screenX + m.bodyX;
        lit.sy = m.screenY;
        lit.hx = m.hx;
        lit.hy = m.hy;
        lit.bodyX = m.bodyX;
        lit.blob = blob ? { x: blob.x, y: blob.y, hx: blob.hx, hy: blob.hy } : null;
        const press = lit.press || beam.id !== -1 && under(v, lit) && innermost(v);
        if (press !== lit.press) {
          relit = true;
          if (press) {
            lit.x = beam.x - m.screenX;
            lit.y = beam.y - m.screenY;
            lit.onBlob = onBlob(lit) && (Math.abs(beam.x - lit.sx) > lit.hx || Math.abs(beam.y - lit.sy) > lit.hy);
          }
        }
        lit.press = press;
      }
      const light = lit ? shineOf(lit, m) : null;
      if (light) set2("uLight", light[0] / unit, light[1] / unit, light[2] / unit, light[3]);
      else set2("uLight", 0, 0, 1, 0);
      const near2 = v.button === true && COHESION.on ? nears.get(v) : void 0;
      const count = near2 ? Math.min(NEAR, near2.length / NEAR_VALUES) : 0;
      set2("uNearCount", count);
      if (count) set2("uNearFade", Math.max(0.01, COHESION.lightFade));
      for (let i = 0; i < count; i++) {
        const names2 = NEAR_NAMES[i];
        for (let j = 0; j < names2.length; j++) {
          const at = i * NEAR_VALUES + j * 4;
          set2(names2[j], near2[at], near2[at + 1], near2[at + 2], near2[at + 3]);
        }
        set2(NEAR_PAIR[i], near2[i * NEAR_VALUES + NEAR_VALUES - 2], near2[i * NEAR_VALUES + NEAR_VALUES - 1]);
      }
      if (fresh && on6.sent.length === sent.length && sent.every((value, i) => value === on6.sent[i])) return;
      on6.sent = sent.slice();
      if (glCanvas.width < devW || glCanvas.height < devH) {
        glCanvas.width = Math.max(glCanvas.width, devW);
        glCanvas.height = Math.max(glCanvas.height, devH);
      }
      gl.viewport(0, 0, devW, devH);
      gl.activeTexture(gl.TEXTURE0);
      if (p && layers) p.held = upload(p.back, layers.back.canvas, true, part);
      else gl.bindTexture(gl.TEXTURE_2D, p?.back.tex ?? blank.back);
      gl.activeTexture(gl.TEXTURE1);
      if (p && layers?.front && fronted) upload(p.front, layers.front.canvas, false);
      else gl.bindTexture(gl.TEXTURE_2D, fronted && p?.front.tex || blank.front);
      if (picture && begun) {
        ;
        [picture.pic, picture.was] = [picture.was, picture.pic];
        gl.activeTexture(gl.TEXTURE5);
        upload(picture.next, around.canvas, true);
      } else if (picture) {
        gl.activeTexture(picture.since ? gl.TEXTURE5 : gl.TEXTURE2);
        upload(picture.since ? picture.next : picture.pic, around.canvas, true);
      }
      if (seen?.since) {
        if (share >= 1) settle(seen);
        else mix(seen, share, devW, devH);
      }
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, seen?.pic.tex || blank.back);
      send();
      const sigma = r && !blob?.material ? Math.max(0, r.blur ?? 0) * Math.min(1, Math.max(0.05, k.frostEdge ?? 1)) * dpr : 0;
      const texel = sigma >= FROST_PASS.sigma && 4 * m.hx * m.hy * dpr * dpr >= FROST_PASS.area ? Math.min(FROST_PASS.most, Math.floor(sigma / FROST_PASS.texel)) : 0;
      const fw = texel >= 2 ? Math.ceil(devW / texel) + 1 : 0;
      const fh = texel >= 2 ? Math.ceil(devH / texel) + 1 : 0;
      if (texel >= 2 && frostRoom(fw, fh)) {
        const sx = 1 / (texel * frostPic.w);
        const sy = 1 / (texel * frostPic.h);
        gl.activeTexture(gl.TEXTURE3);
        gl.bindTexture(gl.TEXTURE_2D, blank.front);
        gl.bindFramebuffer(gl.FRAMEBUFFER, frostPic.fbo);
        gl.invalidateFramebuffer(gl.FRAMEBUFFER, [gl.COLOR_ATTACHMENT0]);
        gl.viewport(0, 0, fw, fh);
        gl.uniform4f(frostPassAt, 1, texel, sx, sy);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, devW, devH);
        gl.bindTexture(gl.TEXTURE_2D, frostPic.tex);
        gl.uniform4f(frostPassAt, 2, texel, sx, sy);
        frostPassHeld = 2;
      } else if (frostPassHeld) {
        gl.uniform4f(frostPassAt, 0, 1, 0, 0);
        frostPassHeld = 0;
      }
      const only = shownOf(m, dpr, devW, devH, count, !!glow?.halo);
      if (only) {
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(only.x, devH - only.y - only.h, only.w, only.h);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      v.ctx.clearRect(0, 0, devW, devH);
      if (only) {
        gl.disable(gl.SCISSOR_TEST);
        v.ctx.drawImage(glCanvas, only.x, glCanvas.height - devH + only.y, only.w, only.h, only.x, only.y, only.w, only.h);
      } else v.ctx.drawImage(glCanvas, 0, glCanvas.height - devH, devW, devH, 0, 0, devW, devH);
      v.drawn?.();
    };
    const drivers = /* @__PURE__ */ new Set();
    const stepDrivers = (dt) => {
      let moving = false;
      for (const step2 of [...drivers]) {
        if (step2(dt)) moving = true;
        else drivers.delete(step2);
      }
      return moving;
    };
    let coasting = false;
    let coastedAt = 0;
    const coast = (now) => {
      const dt = coastedAt ? Math.min((now - coastedAt) / 1e3, 1 / 30) : 1 / 60;
      coastedAt = now;
      coasting = stepDrivers(dt);
      if (coasting) requestAnimationFrame(coast);
      else coastedAt = 0;
    };
    const startCoast = () => {
      if (coasting || !drivers.size) return;
      coasting = true;
      requestAnimationFrame(coast);
    };
    let raf2 = 0;
    let last3 = 0;
    const frame2 = (now) => {
      raf2 = 0;
      if (dead) return;
      const dt = last3 ? Math.min((now - last3) / 1e3, 1 / 30) : 1 / 60;
      last3 = now;
      const still = reduced2.matches;
      const target = pointer.active && !still ? 1 : 0;
      const before = pointer.mix;
      pointer.mix += (target - pointer.mix) * Math.min(1, dt * 6);
      if (Math.abs(pointer.mix - target) < 2e-3) pointer.mix = target;
      const relight = pointer.moved || pointer.mix !== before;
      pointer.moved = false;
      let running2 = pointer.mix !== target;
      busy = ranLast || running2;
      if (stepDrivers(dt)) running2 = busy = true;
      const melting = COHESION.on;
      if (!melting && nears.size) {
        for (const v of nears.keys()) {
          v.near = void 0;
          v.dirty = true;
        }
        nears.clear();
      }
      const due = [];
      let walked = false;
      let waiting2 = false;
      let regroup = meltsChanged;
      meltsChanged = false;
      for (const v of views) {
        const stepped = v.step(dt, still);
        const pulled = stepPull(v, dt, still);
        const moving = stepped || pulled;
        const lit = stepLight(v, dt, still);
        const flashing = stepFlash(v, dt, still);
        const glowing = lit || flashing;
        if (moving || glowing) running2 = busy = true;
        const melts = melting && v.button === true;
        if (melts && v.visible !== shownButtons.has(v)) regroup = true;
        let fading = turning.delete(v);
        if (!v.visible) continue;
        const again = v.repaint === true;
        if (v.around === "changed") {
          const a = mirrored.get(v);
          if (a && walked) waiting2 = true;
          else {
            v.around = void 0;
            if (a) walked = fading = a.due = true;
          }
        }
        if (moving || glowing || v.dirty || again || relight || fading) {
          const kept = !(moving || glowing || v.dirty || again || relight);
          const refresh = v.dirty;
          v.dirty = false;
          v.repaint = false;
          const lightOnly = !(moving || glowing || refresh || again);
          if (melts) due.push({ v, refresh, repaint: moving || refresh || again, kept, lightOnly });
          else draw(v, refresh, moving || refresh || again, void 0, kept, lightOnly);
        }
      }
      if (melting && (due.length || regroup)) {
        const lensOf = /* @__PURE__ */ new Map();
        for (const d of due) lensOf.set(d.v, d.v.lens(d.refresh));
        const { changed, regrouped } = cohere(lensOf);
        for (const d of due) draw(d.v, d.refresh, d.repaint || regrouped.has(d.v), lensOf.get(d.v), d.kept, d.lightOnly && !changed.has(d.v) && !regrouped.has(d.v));
        for (const v of changed) if (v.visible && !due.some((d) => d.v === v)) draw(v, false, regrouped.has(v), lensOf.get(v));
      }
      if (relit) running2 = true;
      relit = false;
      if (running2) for (const a of pictured) a.busy = true;
      pictured.length = 0;
      ranLast = running2;
      if (running2) wake2();
      else {
        if (!raf2) last3 = 0;
        let again = false;
        for (const [v, a] of mirrored) {
          if (!a.busy) continue;
          a.busy = false;
          a.due = true;
          a.at = 0;
          v.repaint = true;
          again = true;
        }
        if (again) wake2();
      }
      if (turning.size || waiting2) wake2();
    };
    const wake2 = () => {
      if (!raf2 && !dead) raf2 = requestAnimationFrame(frame2);
    };
    const invalidateAll = () => {
      for (const v of views) v.dirty = true;
      wake2();
    };
    const AROUND_REST = 120;
    const scrolling = { at: 0, timer: 0, boxes: /* @__PURE__ */ new Set(), beside: /* @__PURE__ */ new Set() };
    const rested = () => {
      const left = AROUND_REST - (performance.now() - scrolling.at);
      if (left > 1) {
        scrolling.timer = window.setTimeout(rested, left);
        return;
      }
      scrolling.timer = 0;
      scrolling.boxes.clear();
      let any = false;
      for (const v of scrolling.beside) {
        if (!views.has(v)) continue;
        v.around = "changed";
        any = true;
      }
      scrolling.beside.clear();
      if (any) wake2();
    };
    window.addEventListener(
      "scroll",
      (e) => {
        const box = e.target instanceof Element ? e.target : null;
        if (!box || !mirrored.size) return;
        if (!scrolling.boxes.has(box)) {
          scrolling.boxes.add(box);
          let b;
          for (const [v, a] of mirrored) {
            if (!v.visible || !a.w || scrolling.beside.has(v) || box.contains(v.canvas)) continue;
            b ??= box.getBoundingClientRect();
            const c = v.canvas.getBoundingClientRect();
            if (!(b.right > c.left - a.reach && b.left < c.right + a.reach && b.bottom > c.top - a.reach && b.top < c.bottom + a.reach)) continue;
            scrolling.beside.add(v);
            v.around = "moving";
          }
        }
        scrolling.at = e.timeStamp;
        if (!scrolling.timer) scrolling.timer = window.setTimeout(rested, AROUND_REST);
      },
      { passive: true, capture: true }
    );
    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
        pointer.moved = true;
        wake2();
      },
      { passive: true }
    );
    document.documentElement.addEventListener("pointerleave", () => {
      pointer.active = false;
      pointer.moved = true;
      wake2();
    });
    window.addEventListener(
      "pointerdown",
      (e) => {
        if (!PULL2.on || e.button !== 0 || reduced2.matches || !(e.target instanceof Node) || HANDED_ON2.has(e)) return;
        let held2 = null;
        let heldHost = null;
        for (const v of views) {
          const host3 = hostOf(v);
          if (v.pull !== true || !host3 || !host3.contains(e.target) || host3.matches(':disabled, [data-disabled], [aria-disabled="true"]')) continue;
          if (pulls.get(v)?.by) return;
          if (!heldHost || heldHost.contains(host3)) {
            held2 = v;
            heldHost = host3;
          }
        }
        if (!held2 || !heldHost) return;
        const p = pulledOf(held2);
        if (!p.moved) {
          const own = getComputedStyle(heldHost).translate;
          p.own = !own || own === "none" ? null : own.split(" ");
        }
        const at = restOf(heldHost, p);
        p.by = { id: e.pointerId, x: e.clientX, y: e.clientY, nowX: e.clientX, nowY: e.clientY, cx: at.x, cy: at.y, lastX: at.x, lastY: at.y, size: Math.max(heldHost.offsetWidth, heldHost.offsetHeight) };
        p.driftX = p.driftY = 0;
        held2.held = true;
        wake2();
      },
      { passive: true, capture: true }
    );
    window.addEventListener(
      "pointermove",
      (e) => {
        for (const p of pulls.values()) {
          if (p.by?.id !== e.pointerId) continue;
          p.by.nowX = e.clientX;
          p.by.nowY = e.clientY;
          wake2();
        }
      },
      { passive: true, capture: true }
    );
    const unhold = (e) => {
      for (const [v, p] of pulls) {
        if (p.by?.id !== e.pointerId) continue;
        letGo(v, p);
        wake2();
      }
    };
    window.addEventListener("pointerup", unhold, { passive: true, capture: true });
    window.addEventListener("pointercancel", unhold, { passive: true, capture: true });
    const lightMoved = () => {
      pointer.moved = true;
      wake2();
    };
    window.addEventListener(
      "pointermove",
      (e) => {
        if (!LIGHT3.on || e.pointerId !== beam.id) return;
        beam.x = e.clientX;
        beam.y = e.clientY;
        beam.over = e.target;
        lightMoved();
      },
      { passive: true, capture: true }
    );
    window.addEventListener(
      "pointerdown",
      (e) => {
        if (!LIGHT3.on || e.button !== 0 || HANDED_ON2.has(e)) return;
        beam.x = e.clientX;
        beam.y = e.clientY;
        beam.over = e.target;
        beam.id = e.pointerId;
        lightMoved();
      },
      { passive: true, capture: true }
    );
    const lift = (e) => {
      if (e.pointerId !== beam.id) return;
      beam.id = -1;
      for (const s of lights.values()) s.press = false;
      lightMoved();
    };
    window.addEventListener("pointerup", lift, { passive: true, capture: true });
    window.addEventListener("pointercancel", lift, { passive: true, capture: true });
    window.addEventListener(
      "pointerdown",
      (e) => {
        if (e.button !== 0 || HANDED_ON2.has(e) || !(e.target instanceof Node)) return;
        const choice = e.target instanceof Element ? e.target.closest(CHOICES) : null;
        const chosen = choice && !choice.matches('[data-disabled], [aria-disabled="true"]') ? choice : null;
        let hit = null;
        let hitHost = null;
        for (const v of views) {
          const host3 = hostOf(v);
          if (!host3 || host3.matches(':disabled, [data-disabled], [aria-disabled="true"]')) continue;
          if (v.button === true ? !(v.pressArea ?? host3).contains(e.target) : !chosen || v.choices === false || !v.visible || !host3.contains(chosen)) continue;
          if (!hitHost || hitHost.contains(host3)) {
            hit = v;
            hitHost = host3;
          }
        }
        const f = hit && flash(hit, e.clientX, e.clientY, hit.button === true ? void 0 : chosen ?? void 0);
        if (f) f.by = e.pointerId;
      },
      { passive: true, capture: true }
    );
    const unflash = (e) => {
      for (const f of flashes.values()) {
        if (f.by !== e.pointerId) continue;
        f.by = -1;
        wake2();
      }
    };
    window.addEventListener("pointerup", unflash, { passive: true, capture: true });
    window.addEventListener("pointercancel", unflash, { passive: true, capture: true });
    const flashKey = (e) => {
      if (e.key !== " " && e.key !== "Enter") return;
      const down2 = e.type === "keydown";
      if (down2 && e.repeat) return;
      if (!down2) {
        for (const f of flashes.values()) f.key = false;
        return wake2();
      }
      const focused = document.activeElement;
      if (!focused) return;
      const choice = focused.closest(CHOICES);
      const chosen = choice && !choice.matches('[data-disabled], [aria-disabled="true"]') ? choice : null;
      let surface = null;
      let surfaceHost = null;
      for (const v of views) {
        const host3 = hostOf(v);
        if (!host3 || host3.matches(':disabled, [data-disabled], [aria-disabled="true"]')) continue;
        if (v.button === true) {
          if (!focused.contains(v.canvas)) continue;
          const f = flash(v);
          if (f) f.key = true;
        } else if (chosen && v.choices !== false && v.visible && host3.contains(chosen) && (!surfaceHost || surfaceHost.contains(host3))) {
          surface = v;
          surfaceHost = host3;
        }
      }
      if (surface && chosen) {
        const r = chosen.getBoundingClientRect();
        const f = flash(surface, r.left + r.width / 2, r.top + r.height / 2, chosen);
        if (f) f.key = true;
      }
      wake2();
    };
    window.addEventListener("keydown", flashKey, true);
    window.addEventListener("keyup", flashKey, true);
    window.addEventListener(
      "focusout",
      () => {
        for (const f of flashes.values()) f.key = false;
        wake2();
      },
      true
    );
    const key = (e) => {
      if (e.key !== " " && e.key !== "Enter") return;
      const down2 = e.type === "keydown";
      if (down2 && (!LIGHT3.on || e.repeat)) return;
      const focused = document.activeElement;
      for (const [v, s] of lights) {
        const held2 = down2 && !s.free && !!focused && focused.contains(v.canvas);
        if (held2 && !s.key && !s.press) {
          s.x = s.bodyX;
          s.y = 0;
        }
        s.key = held2;
      }
      wake2();
    };
    window.addEventListener("keydown", key, true);
    window.addEventListener("keyup", key, true);
    window.addEventListener(
      "focusout",
      () => {
        for (const s of lights.values()) s.key = false;
        wake2();
      },
      true
    );
    new MutationObserver(invalidateAll).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"]
    });
    new MutationObserver(invalidateAll).observe(document.body, { attributes: true, attributeFilter: ["data-theme"], subtree: true });
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", invalidateAll);
    window.addEventListener("resize", invalidateAll, { passive: true });
    glCanvas.addEventListener("webglcontextlost", () => {
      dead = true;
      for (const v of views) {
        v.lost();
        v.ctx.clearRect(0, 0, v.canvas.width, v.canvas.height);
      }
      for (const [v, p] of pulls) {
        const host3 = hostOf(v);
        v.held = false;
        if (host3 && p.moved) host3.style.translate = "";
        if (host3 && p.scaled) host3.style.scale = "";
      }
      pulls.clear();
      startCoast();
      engine = void 0;
    });
    return {
      add: (v) => {
        views.add(v);
        meltsChanged = true;
        wake2();
      },
      remove: (v) => {
        views.delete(v);
        lights.delete(v);
        flashes.delete(v);
        if (v.button === true) {
          meltsChanged = true;
          wake2();
        }
        nears.delete(v);
        shownButtons.delete(v);
        v.near = void 0;
        const pulled = pulls.get(v);
        if (pulled) {
          pulls.delete(v);
          v.held = false;
          const host3 = hostOf(v);
          if (host3 && pulled.moved) host3.style.translate = "";
          if (host3 && pulled.scaled) host3.style.scale = "";
        }
        const a = mirrored.get(v);
        if (a) {
          mirrored.delete(v);
          turning.delete(v);
          clearTimeout(a.timer);
          gl.deleteTexture(a.pic.tex);
          gl.deleteTexture(a.was.tex);
          gl.deleteTexture(a.next.tex);
        }
        const p = painted.get(v);
        if (!p) return;
        painted.delete(v);
        gl.deleteTexture(p.back.tex);
        gl.deleteTexture(p.front.tex);
      },
      wake: wake2,
      light: (v, how) => {
        if (v.button === true || how?.press) flash(v, void 0, void 0, void 0, how?.on, how?.press === true && v.button !== true, how?.brief);
        else flash(v, void 0, void 0, how?.on ?? hostOf(v) ?? void 0, void 0, false, how?.brief);
      },
      lit: (v) => (flashes.get(v)?.glow.x ?? 0) > 4e-3 || (lights.get(v)?.glow.x ?? 0) > 4e-3,
      drive: (step2) => {
        drivers.add(step2);
        if (dead) startCoast();
        else wake2();
        return () => void drivers.delete(step2);
      },
      resolveColor
    };
  }
  var engine;
  function getGlassEngine() {
    if (typeof window === "undefined") return null;
    if (engine === void 0) engine = createEngine();
    return engine;
  }

  // engine/src/effects/olt/popup/layer.ts
  var SETTLE = { after: 120, apart: 50 };
  var settleFrom = 0;
  var movedAt = 0;
  function whenSettled(hold, take) {
    const settle = () => {
      const wait = Math.max(settleFrom, movedAt + SETTLE.after) - performance.now();
      if (wait > 0) return hold(window.setTimeout(settle, wait));
      settleFrom = performance.now() + SETTLE.apart;
      hold(0);
      take();
    };
    hold(window.setTimeout(settle, SETTLE.after));
  }
  var GLASS_CSS = `
${TEMPO_CSS}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;
  function injectGlassStyles() {
    if (typeof document === "undefined" || document.getElementById("liquid-glass-css")) return;
    const el4 = document.createElement("style");
    el4.id = "liquid-glass-css";
    el4.textContent = GLASS_CSS;
    document.head.appendChild(el4);
  }

  // engine/src/effects/olt/popup/popup.ts
  var DESIGN_HEIGHT2 = 120;
  var TINT = 0.6;
  var CARD = { tint: 0.6, darkTint: 0.6, dark: [0, 0, 0], blur: 10.25, frostMix: 0.89, frostEdge: 1.15, saturation: 1.5, bendCurve: 12, bendDepth: 0.7 };
  var FILLED = 0.92;
  var LIVE_LINE = 0.6;
  var LIVE_EDGE = { rim: 0.3, inner: 0.35, reflection: 0.4, caustic: 0.3 };
  var LINE = { alpha: 0.08, darkAlpha: 0.79, width: 0.3 };
  var SURFACE_CARD = {
    tint: CARD.tint,
    blur: CARD.blur,
    optics: {
      borderColor: "#000000",
      borderAlpha: LINE.alpha,
      borderWidth: LINE.width,
      frostMix: CARD.frostMix,
      frostEdge: CARD.frostEdge,
      saturation: CARD.saturation,
      bendDepth: CARD.bendDepth,
      bendCurve: CARD.bendCurve,
      dark: { tintColor: "#000000", borderColor: "#ffffff", borderAlpha: LINE.darkAlpha }
    }
  };
  var TRIGGER_PAD = 16;
  var SEAM_OVERLAP = 1;
  var PAD2 = 28;
  var PAD_BOTTOM = 56;
  var TUNE = GOOEY;
  var ITEMS = ":is([role=option],[role=menuitem],[data-glass-item])";
  var PICKS = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])";
  var LIST = ":is([role=listbox],[role=menu],[data-glass-list])";
  var LIST_OUT = 0.07;
  var RIDE = ["--glass-ride-x", "--glass-ride-y", "--glass-zoom", "--glass-clip", "--glass-soft"];
  var ATTACH = { omega: 28, zeta: 1 };
  var LET_GO = { omega: 16, zeta: 1 };
  var NEAR_EDGE = 0.3;
  var PRESS_SCALE2 = 1.08;
  var HOVER_SCALE2 = 1.04;
  var HOVER_GROW = 0.08;
  var MAX_GROW_PX2 = 6;
  var SETTLE2 = 0.16;
  var SETTLE_GLOW = 0.7;
  var CONTENT_GLOW = { lift: 0.55, bloom: 7, alpha: 0.65 };
  var LETTER = { duration: 0.4, gap: 0.01, blur: 10 };
  var MAX_STRETCH = 1.06;
  var SOFT_MIN = 2;
  var softBlur = (soft, digits) => soft * (window.devicePixelRatio || 1) >= SOFT_MIN ? `blur(${soft.toFixed(digits)}px)` : "";
  function fitIn(g, ox, oy, w, h) {
    const r = Math.min(g.r, g.hx, g.hy);
    const inside = (k) => {
      const dx = Math.abs(ox * k) + w * k;
      const dy = Math.abs(oy * k) + h * k;
      if (dx > g.hx + 0.5 || dy > g.hy + 0.5) return false;
      const qx = dx - (g.hx - r);
      const qy = dy - (g.hy - r);
      return qx <= 0 || qy <= 0 || qx * qx + qy * qy <= (r + 0.5) * (r + 0.5);
    };
    if (inside(1)) return 1;
    let lo = 0.2;
    let hi = 1;
    for (let i = 0; i < 12; i++) {
      const mid = (lo + hi) / 2;
      if (inside(mid)) lo = mid;
      else hi = mid;
    }
    return lo;
  }
  var CSS2 = `
${TEMPO_CSS}
${[...RIDE, "--glass-list-lit"].map((name) => `@property ${name}{syntax:'*';inherits:false}`).join("\n")}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]){--glass-in:clamp(0,calc((var(--glass-items,0) - var(--glass-i,0) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
[data-glass-popup] :is([role=option],[role=menuitem],[data-glass-item])[data-disabled]{--glass-base:.4}
[data-glass-popup][data-glass-arriving] :is([role=listbox],[role=menu],[data-glass-list]){overflow:hidden}
[data-glass-popup][data-glass-off] :is([role=listbox],[role=menu],[data-glass-list]){transition:opacity .16s ease}
[data-glass-popup][data-glass-off]:is([data-starting-style],[data-ending-style]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:0}
[data-glass-anchor]>:not(canvas){translate:0 var(--glass-sway-y,0px);scale:var(--glass-sway-sx,1) var(--glass-sway-sy,1);filter:var(--glass-lit,none)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){translate:var(--glass-ride-x,0px) var(--glass-ride-y,0px);scale:var(--glass-zoom,1);clip-path:var(--glass-clip,none);filter:var(--glass-list-lit,) var(--glass-soft,)}
[data-glass-anchor][data-glass-morphing]>:not(canvas){filter:var(--glass-lit,) blur(var(--glass-label-blur,0px)) opacity(var(--glass-label,1))}
[data-glass-hold]{position:absolute;width:0;height:0;opacity:1;pointer-events:none}
[data-glass-card-shadow]{position:absolute;inset:0;z-index:-2;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 20px 48px oklch(0 0 0 / .105),0 3px 10px oklch(0 0 0 / .045)}
[data-glass-popup][data-glass-tone=dark]>[data-glass-card-shadow]{box-shadow:0 22px 55px oklch(0 0 0 / .34)}
[data-glass-popup][data-glass-off]>[data-glass-card-shadow]{opacity:1!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${LETTER.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${LETTER.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${LETTER.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`;
  var newPage = () => ({ canvas: document.createElement("canvas"), ctx: null, key: "", at: 0, stale: true, fill: "", size: "", left: 0, top: 0, sx: 0, sy: 0, pinned: [], rigid: false, scrolled: false, timer: 0 });
  function createMorph(matchWidth, opening, from) {
    let tempo;
    const quick = () => tempoOf(tempo) === "quick";
    const morphs = opening === "morph";
    const grows = opening === "grow";
    const way = from === "bottom" ? -1 : 1;
    let engine2 = null;
    let host3 = null;
    let content = null;
    let holdEl = null;
    let triggerView = null;
    let panelView = null;
    const open = { x: 0, v: 0 };
    const bridge = { x: 0, v: 0 };
    const recoil = { x: 0, v: 0 };
    const cross = { x: 0, v: 0 };
    const calm = { x: 0, v: 0 };
    let waited = 0;
    const drop = { x: 0, v: 0 };
    let lingered = 0;
    let landed = false;
    const swPress = { x: 0, v: 0 };
    const swX = { x: 0, v: 0 };
    const swY = { x: 0, v: 0 };
    const swScale = { x: 1, v: 0 };
    const glow = { x: 0, v: 0 };
    const glowSpread = { x: 0, v: 0 };
    const glowAt = { x: 0, y: 0 };
    let glowHold = 0;
    let glowWide = false;
    let glowList = false;
    let label2 = "";
    const setLabel = (next) => {
      if (label2 === next) return;
      label2 = next;
      if (!host3) return;
      if (next) host3.dataset.glassLabel = next;
      else delete host3.dataset.glassLabel;
    };
    let glowSmall = 0;
    const smallness = (width, height) => 1 - smooth(2, 2.4, width / Math.max(height, 1));
    const glowTune = () => {
      const wideSet = morphs ? MORPH_GLOW : GLOW;
      const smallSet = morphs ? MORPH_GLOW_SMALL : GLOW_SMALL;
      if (glowSmall <= 0) return wideSet;
      if (glowSmall >= 1) return smallSet;
      const mixed = { ...wideSet };
      for (const key of Object.keys(mixed)) mixed[key] = lerp2(wideSet[key], smallSet[key], glowSmall);
      return mixed;
    };
    let glowLevel = 0;
    let hovered = false;
    let pressed = false;
    let byKey = false;
    let wasOpen = false;
    let settle = 0;
    let wasShut = true;
    let moving = false;
    let joined = false;
    let wasJoined = false;
    let pushed = false;
    let snapped = false;
    let rec = [];
    let recT = 0;
    let rewind = null;
    let panelDrawn = false;
    let ready = false;
    let dir = 1;
    let surface = [1, 1, 1];
    let tint = [1, 1, 1];
    let cover = TINT;
    let cardCover = CARD.tint;
    let liveOn = false;
    let liveEl = null;
    let cardBlur = CARD.blur;
    let cardSat = CARD.saturation;
    let cardTint = [1, 1, 1];
    let lightTone = true;
    let panelRadius = 24;
    const isOpen = () => !!content && content.hasAttribute("data-open") && !content.hasAttribute("data-ending-style");
    const release = () => holdEl?.getAnimations().forEach((a) => a.finish());
    let reveal = 0;
    let out2 = 0;
    let lastPlace = -1;
    let placed = -1;
    const stepItems = (goal, dt, still, fixed) => {
      if (!content) return false;
      if (grows) {
        const follows = still ? goal : smooth(MENU.contentFrom, Math.max(MENU.contentTo, MENU.contentFrom + 0.01), clamp2(open.x));
        out2 = !still && !goal ? Math.min(follows, Math.max(0, out2 - dt / Math.max(MENU.closeFade, 0.01))) : follows;
        reveal = out2 > 0 ? 99 : 0;
      } else if (morphs) {
        const follows = still ? goal : smooth(0, Math.max(MORPH.contentFade, 0.01), clamp2(calm.x));
        out2 = !still && !goal && MORPH.closeSoft > 0.5 ? Math.min(follows, Math.max(0, out2 - dt / Math.max(MORPH.closeFade, 0.01))) : follows;
        reveal = out2 > 0 ? 99 : 0;
      } else if (fixed !== void 0) {
        reveal = fixed;
        out2 = Math.max(0, out2 - dt / LIST_OUT);
      } else if (still) {
        reveal = goal ? 99 : 0;
        out2 = goal;
      } else if (goal) {
        out2 = 1;
        if (open.x > TUNE.itemsAt) reveal = Math.min(reveal + dt, 99);
      } else {
        out2 = Math.max(0, out2 - dt / LIST_OUT);
        if (!out2) reveal = 0;
      }
      const st = content.style;
      const put = (name, value) => {
        if (st.getPropertyValue(name) !== value) st.setProperty(name, value);
      };
      const items = content.querySelectorAll(ITEMS);
      const count = items.length;
      if (reveal === 0) lastPlace = -1;
      else if (lastPlace < 0 || count !== placed) {
        lastPlace = 0;
        placed = count;
        for (const el4 of items) lastPlace = Math.max(lastPlace, parseFloat(el4.style.getPropertyValue("--glass-i") || getComputedStyle(el4).getPropertyValue("--glass-i")) || 0);
      }
      const fade = Math.max(TUNE.itemsFade, 0.01);
      put("--glass-items", (lastPlace < 0 ? reveal : Math.min(reveal, Math.max(lastPlace, count) * TUNE.itemsGap + fade)).toFixed(3));
      put("--glass-out", out2.toFixed(3));
      put("--glass-gap", String(TUNE.itemsGap));
      put("--glass-fade", String(fade));
      const arriving = !morphs && !grows && (!!goal || fixed !== void 0) && reveal < count * TUNE.itemsGap + TUNE.itemsFade;
      if (arriving !== "glassArriving" in content.dataset) {
        if (arriving) content.dataset.glassArriving = "";
        else delete content.dataset.glassArriving;
      }
      return morphs || grows ? false : goal ? arriving : out2 > 0;
    };
    const written = /* @__PURE__ */ new WeakMap();
    const write2 = (el4, name, value) => {
      let last3 = written.get(el4);
      if (!last3) written.set(el4, last3 = {});
      if (last3[name] === value) return;
      last3[name] = value;
      el4.style.setProperty(name, value);
    };
    let listEl = null;
    const listOf = () => listEl?.isConnected && content?.contains(listEl) ? listEl : listEl = content?.querySelector(LIST) ?? null;
    const panelRect = () => {
      const c = content?.getBoundingClientRect();
      return c && c.width > 2 && c.height > 2 ? c : null;
    };
    let rebounding = false;
    const rebound = () => {
      if (!morphs || !host3 || MORPH.closeSoft > 0.5) return;
      const c = panelRect();
      const a = host3.getBoundingClientRect();
      const from2 = c ? c.top + c.height / 2 - (a.top + a.height / 2) : 0;
      recoil.x = 0;
      recoil.v = (from2 < -4 ? 1 : -1) * MORPH.kick * MORPH.closeKick / Math.max(MORPH.weight, 0.1);
      rebounding = recoil.v !== 0;
    };
    const dirty = () => {
      if (triggerView) triggerView.dirty = true;
      if (panelView) panelView.dirty = true;
      engine2?.wake();
    };
    const light = (x, y, gain = 1, inList = false, wide = !inList && !isOpen()) => {
      if (!host3 || grows && inList) return;
      if (grows) wide = false;
      const r = host3.getBoundingClientRect();
      if (glow.x < 0.08) glowSpread.x = glowSpread.v = 0;
      const reach = inList ? Infinity : 0.5;
      glowAt.x = x === void 0 ? 0 : clamp2(x - (r.left + r.width / 2), -r.width * reach, r.width * reach);
      glowAt.y = y === void 0 ? 0 : clamp2(y - (r.top + r.height / 2), -r.height * reach, r.height * reach);
      glowSmall = smallness(host3.offsetWidth, host3.offsetHeight);
      const tune = glowTune();
      glowLevel = Math.min(Math.max(glow.x, 0) + gain * (inList ? tune.select : 1), tune.stack);
      glowWide = wide;
      glowList = inList;
      glowHold = tune.hold;
    };
    const stepGlow = (dt) => {
      const opening2 = glowWide && isOpen();
      const tune = glowTune();
      const on6 = opening2 ? open.x < tune.coverUntil : pressed || triggerView?.held === true || glowHold > 0;
      glowHold = Math.max(0, glowHold - dt);
      const a = stepSpring3(glow, on6 ? glowLevel : 0, { omega: on6 ? tune.riseSpeed : opening2 ? tune.coverFadeSpeed : tune.fadeSpeed, zeta: 1 }, dt);
      const b = stepSpring3(glowSpread, on6 || glow.x > 4e-3 ? 1 : 0, { omega: tune.spreadSpeed, zeta: 1 }, dt);
      return glowHold > 0 || a || b && glow.x > 4e-3;
    };
    const maxScale = () => 1 + 2 * MAX_GROW_PX2 / Math.max(host3?.offsetWidth ?? 1, 1);
    const stepSwell = (dt, still) => {
      if (!host3) return false;
      const shut = !isOpen() && open.x < 4e-3;
      if (still) {
        swPress.x = swX.x = swY.x = swPress.v = swX.v = swY.v = swScale.v = 0;
        swScale.x = 1;
        glow.x = glow.v = glowSpread.x = glowSpread.v = glowHold = 0;
        if (triggerView) triggerView.grow = 1;
        settle = 0;
        wasShut = shut;
        setLabel("");
        return false;
      }
      if (shut && !wasShut) {
        if (!(morphs && MORPH.closeSoft > 0.5)) settle = SETTLE2;
        if (morphs && MORPH.closeSoft <= 0.5 && glow.x < SETTLE_GLOW) light(void 0, void 0, SETTLE_GLOW - Math.max(glow.x, 0), false, false);
        if (morphs) setLabel("in");
      }
      if (!shut) setLabel("");
      wasShut = shut;
      const greeting = settle > 0;
      settle = Math.max(0, settle - dt);
      const hov = (hovered || greeting) && shut ? 1 : 0;
      if (triggerView) triggerView.pull = shut;
      const down2 = (pressed || triggerView?.held === true) && shut;
      const target = down2 ? Math.min(PRESS_SCALE2, maxScale()) : hov ? Math.min(HOVER_SCALE2, maxScale()) : 1;
      const a = stepSpring3(swPress, down2 ? 1 : 0, SPRINGS2.press, dt);
      const b = stepSpring3(swX, hov, SPRINGS2.hoverX, dt);
      const c = stepSpring3(swY, hov, SPRINGS2.hoverY, dt);
      const d = stepSpring3(swScale, target, SPRINGS2.press, dt);
      if (triggerView) triggerView.grow = swScale.x;
      const e = stepGlow(dt);
      return a || b || c || d || e || greeting;
    };
    const surfaceGlass = () => ({
      frost: cardCover,
      blur: cardBlur,
      bendCurve: CARD.bendCurve,
      bendDepth: CARD.bendDepth,
      borderAlpha: liveOn ? LIVE_LINE : lightTone ? LINE.alpha : LINE.darkAlpha,
      borderWidth: LINE.width,
      color: cardTint,
      saturation: cardSat,
      borderShade: lightTone ? 0 : 1
    });
    const measure = () => {
      if (!host3) return null;
      const r = host3.getBoundingClientRect();
      const sc = Math.max(0.5, Number(swScale.x.toFixed(4)));
      const stretch = { x: triggerView?.pulled?.sx ?? 1, y: triggerView?.pulled?.sy ?? 1 };
      const a = sc === 1 && stretch.x === 1 && stretch.y === 1 ? r : new DOMRect(r.left + (r.width - host3.offsetWidth) / 2, r.top + (r.height - host3.offsetHeight) / 2, host3.offsetWidth, host3.offsetHeight);
      if (a.width < 2 || a.height < 2) return null;
      glowSmall = smallness(a.width, a.height);
      const sk = lerp2(1, Math.min(PRESS_SCALE2, maxScale()), clamp2(swPress.x, -0.12, 1.15));
      const grow = a.height * HOVER_GROW;
      const c = panelRect();
      const b = clamp2(bridge.x, 0, 1.1);
      const thrown = Math.round(recoil.x * 128) / 128;
      const rc = morphs ? 0 : thrown;
      if (c) dir = c.top < a.top ? -1 : 1;
      const hold = c ? b * smooth(0, 0.6, clamp2(open.x)) : 0;
      const body = {
        cx: a.left + a.width / 2,
        // (A morphing control is thrown down by its own weight at the press, before its surface comes out.)
        cy: a.top + a.height / 2 + dir * (TUNE.triggerSag * hold - TUNE.triggerJolt * rc) + (morphs ? way * MORPH.throw * thrown : 0),
        hx: (a.width / 2 * sk + grow * swX.x) * stretch.x - 1.5 * hold + 3.2 * rc,
        hy: (a.height / 2 * sk + grow * swY.x) * stretch.y + hold - 2 * rc
      };
      let blob;
      let out3 = 0;
      joined = false;
      if (c && !morphs && !grows) {
        const y = clamp2(open.x, -0.04, 1.08);
        const t2 = clamp2(y);
        const edge2 = dir < 0 ? a.top : a.bottom;
        const panelNear = dir < 0 ? c.bottom : c.top;
        const panelFar = dir < 0 ? c.top : c.bottom;
        const jolt = dir * TUNE.panelJolt * rc * smooth(0, 0.35, t2);
        const near2 = lerp2(edge2 - dir * 6, panelNear - dir * TUNE.neckPull * b, smooth(0, NEAR_EDGE, t2)) + jolt;
        const far = lerp2(edge2 - dir, panelFar, y) + jolt * 0.5;
        const hx = lerp2(a.width * 0.3, c.width / 2, y) * (1 - 0.012 * rc);
        const hy = Math.max(Math.abs(far - near2) / 2, 0.5);
        out3 = smooth(0, 48, dir * (far - edge2));
        const small = 1 - smooth(2, 2.4, a.width / a.height);
        const k = Math.max(lerp2(TUNE.neckSoftness, TUNE.smallNeckSoftness, small) * b * smooth(0, 90, dir * (far - edge2)), 0.05);
        joined = k > 2 * Math.max(dir * (near2 - (body.cy + dir * body.hy)), 0);
        blob = {
          x: lerp2(body.cx, c.left + c.width / 2, t2) - body.cx,
          y: (near2 + far) / 2 - body.cy,
          hx,
          hy,
          // Still attached, the panel is rounder: surface tension lets go as the neck does.
          r: Math.min(lerp2(panelRadius, panelRadius * 1.8, b), hx, hy),
          k,
          // The bridge spans the whole trigger at first and gathers into a neck at its middle. On a
          // small control a neck that narrow would stand out as a ridge: there it is no thinner
          // than the control's height allows, and the softness fades towards its far edge.
          neck: { x: 0, w: Math.max(a.width * lerp2(0.2, 0.6, clamp2(b)), small * a.height * lerp2(TUNE.smallNeck, TUNE.smallNeckWide, clamp2(b))) },
          fade: { amount: clamp2(TUNE.smallEdgeFade) * small, reach: TUNE.smallEdgeReach },
          // One surface from start to finish: the card's glass, melted into the control's at the neck.
          material: surfaceGlass()
        };
      }
      let morph;
      if (c && morphs && content) {
        const tall = Math.abs(c.height - a.height) >= Math.abs(c.width - a.width);
        const lead = open.x;
        const follow = cross.x;
        const lean = clamp2(1 - MORPH.pinch * (lead - follow), 0.5, 1.3);
        const hx = Math.max(lerp2(lerp2(Math.min(body.hx, body.hy), body.hx, clamp2(MORPH.seed)), c.width / 2, tall ? follow : lead) * (tall ? lean : 1), 1);
        const hy = Math.max(lerp2(body.hy, c.height / 2, tall ? lead : follow) * (tall ? 1 : lean), 1);
        const cx = lerp2(body.cx, c.left + c.width / 2, tall ? follow : lead);
        const cy = lerp2(body.cy, c.top + c.height / 2, tall ? lead : follow) - way * MORPH.drop * (clamp2(lead) - Math.min(drop.x, clamp2(lead)));
        const r2 = Math.min(lerp2(Math.min(hx, hy), panelRadius, smooth(Math.min(MORPH.cornersFrom, 0.99), 1, clamp2(calm.x))), hx, hy);
        const list = listOf();
        out3 = smooth(0, 48, 2 * Math.max(hx - body.hx, hy - body.hy));
        blob = { x: cx - body.cx, y: cy - body.cy, hx, hy, r: r2, k: MORPH.gooey > 0.5 ? Math.max(MORPH.softness, 0.05) : 0.05, material: surfaceGlass() };
        const fx = hx / (c.width / 2);
        const fy = hy / (c.height / 2);
        const even = Math.sqrt(fx * fy);
        morph = {
          cx,
          cy,
          hx,
          hy,
          r: r2,
          // The content is as large as the glass is far along (MORPH.zoom of that: 0 keeps it full size),
          // side by side: it takes the swing of each, as far as its text can stretch without showing it.
          zoomX: lerp2(1, clamp2(even * clamp2(fx / even, 1 / MAX_STRETCH, MAX_STRETCH), 0.1, 1.5), clamp2(MORPH.zoom)),
          zoomY: lerp2(1, clamp2(even * clamp2(fy / even, 1 / MAX_STRETCH, MAX_STRETCH), 0.1, 1.5), clamp2(MORPH.zoom)),
          list: list && { L: c.left + content.clientLeft + list.offsetLeft, T: c.top + content.clientTop + list.offsetTop, W: list.offsetWidth, H: list.offsetHeight }
        };
      }
      let grown;
      if (c && grows && content) {
        const p = open.x;
        const apartY = c.top >= a.bottom - 0.5 || c.bottom <= a.top + 0.5;
        const apartX = c.left >= a.right - 0.5 || c.right <= a.left + 0.5;
        const offX = Math.abs(c.left + c.width / 2 - body.cx) / Math.max(c.width, 1);
        const offY = Math.abs(c.top + c.height / 2 - body.cy) / Math.max(c.height, 1);
        const alongY = apartY === apartX ? offY >= offX : apartY;
        const ease = (leads) => p >= 1 ? p : leads ? 1 - (1 - Math.max(p, 0)) ** MENU.lead : Math.max(p, 0) ** MENU.follow;
        const px = ease(!alongY);
        const py = ease(alongY);
        const hx = Math.max(lerp2(body.hx, c.width / 2, px), 0.5);
        const hy = Math.max(lerp2(body.hy, c.height / 2, py), 0.5);
        const cx = lerp2(body.cx, c.left + c.width / 2, px);
        const cy = lerp2(body.cy, c.top + c.height / 2, py);
        const half = Math.min(hx, hy);
        const far = clamp2(p);
        const own = lerp2(Math.min(body.hx, body.hy), Math.min(panelRadius, half), far);
        const round = Math.min(half, Math.max(own, 2 * MENU.round * half));
        const r2 = Math.min(half, lerp2(own, round, 1 - smooth(MENU.roundFrom, Math.max(MENU.roundUntil, MENU.roundFrom + 0.01), far)));
        const list = listOf();
        out3 = smooth(0, 48, 2 * Math.max(hx - body.hx, hy - body.hy));
        blob = { x: cx - body.cx, y: cy - body.cy, hx, hy, r: r2, k: 0.05, material: surfaceGlass() };
        grown = { cx, cy, hx, hy, r: r2, list: list && { L: c.left + content.clientLeft + list.offsetLeft, T: c.top + content.clientTop + list.offsetTop, W: list.offsetWidth, H: list.offsetHeight } };
      }
      const t = clamp2(open.x);
      const card = !c ? 0 : grows ? smooth(MENU.frostFrom, Math.max(MENU.frostTo, MENU.frostFrom + 0.01), t) : morphs ? smooth(MORPH.frostFrom, Math.max(MORPH.frostTo, MORPH.frostFrom + 0.01), clamp2(calm.x)) : (1 - smooth(0, 0.35, clamp2(b))) * smooth(0.35, 0.8, t);
      const sway = { y: body.cy - (a.top + a.height / 2), sx: 1 + (3.2 * rc - 1.5 * hold) / (a.width / 2), sy: 1 + (hold - 2 * rc) / (a.height / 2) };
      const ride = c ? 0.75 * dir * TUNE.panelJolt * rc * smooth(0, 0.35, clamp2(open.x)) : 0;
      const tune = glowTune();
      const wide = glowWide && blob && tune.cover > 0 ? smooth(0, 1, t) : 0;
      const spreading = clamp2(glowSpread.x);
      const carried = morphs && glowList && MORPH.closeSoft > 0.5 && !isOpen();
      const home = carried ? 1 - smooth(0, 1, t) : 0;
      const reach = a.height * sc * (glowList ? tune.selectReach + tune.selectSpread * spreading : tune.reach + tune.spread * spreading);
      const lit = glow.x > 4e-3 ? {
        x: lerp2(lerp2(glowAt.x, 0, home), blob?.x ?? 0, wide),
        y: lerp2(lerp2(glowAt.y - sway.y, 0, home), blob?.y ?? 0, wide),
        r: lerp2(lerp2(reach, Math.min(reach, a.height * sc * MORPH.closeGlowReach), home), Math.max(reach, 2 * tune.cover * Math.hypot(blob?.hx ?? 0, blob?.hy ?? 0)), wide),
        amount: Math.max(0, glow.x) * tune.amount * (glowList && !carried ? smooth(Math.min(tune.selectLeave, 0.99), 1, t) : 1),
        blob: glowWide || glowList ? 1 : 0,
        spill: tune.halo
      } : void 0;
      const edge = { hostLeft: host3.clientLeft, hostTop: host3.clientTop, left: content?.clientLeft ?? 0, top: content?.clientTop ?? 0 };
      const onPanel = !!morph && panelDrawn && (t >= 4e-3 || isOpen());
      const dpr = window.devicePixelRatio || 1;
      const snap = (v) => Math.round(v * dpr) / dpr;
      const seam = { left: snap(a.left), top: snap(a.top), right: snap(a.right), bottom: snap(a.bottom) };
      const whole = !!grown && card >= 0.999 && t >= MENU.labelTo;
      return { a, c, sc, stretch, seam, body, blob, t, card, out: out3, sway, ride, lit, edge, morph, grow: grown, onPanel, parted: grows ? whole : morphs ? !!blob && card >= 0.999 : card > 0 && !joined };
    };
    let measured = null;
    let fresh = false;
    const shape = () => {
      if (!fresh) {
        fresh = true;
        measured = measure();
        queueMicrotask(() => fresh = false);
      }
      return measured;
    };
    const carry = (s) => {
      const set2 = (el4, name, value, rest2) => {
        if (!el4) return;
        if (value === rest2) el4.style.removeProperty(name);
        else if (el4.style.getPropertyValue(name) !== value) el4.style.setProperty(name, value);
      };
      if (liveEl) {
        const on6 = liveOn && !!s.blob && !!s.c && s.out > 0;
        set2(liveEl, "visibility", on6 ? "visible" : "hidden", "");
        set2(liveEl, "--live-rim", smooth(0.6, 1, s.card).toFixed(2), "");
        if (on6 && s.blob && s.c) {
          const g = s.blob;
          const cx = s.body.cx + g.x;
          const cy = s.body.cy + g.y;
          const cut = [cy - g.hy - s.c.top, s.c.right - (cx + g.hx), s.c.bottom - (cy + g.hy), cx - g.hx - s.c.left];
          set2(liveEl, "clip-path", `inset(${cut.map((v) => `${Math.max(v, 0).toFixed(1)}px`).join(" ")} round ${Math.min(g.r, g.hx, g.hy).toFixed(1)}px)`, "");
        }
      }
      const list = listOf();
      set2(host3, "--glass-sway-y", `${s.sway.y.toFixed(2)}px`, "0.00px");
      set2(host3, "--glass-sway-sx", s.sway.sx.toFixed(4), "1.0000");
      set2(host3, "--glass-sway-sy", s.sway.sy.toFixed(4), "1.0000");
      if (grows) {
        const away = s.grow ? smooth(MENU.labelFrom, Math.max(MENU.labelTo, MENU.labelFrom + 0.01), s.t) : 0;
        if (host3 && away > 0 !== "glassMorphing" in host3.dataset) {
          if (away > 0) host3.dataset.glassMorphing = "";
          else delete host3.dataset.glassMorphing;
        }
        set2(host3, "--glass-label", (1 - away).toFixed(3), "1.000");
        set2(host3, "--glass-label-blur", `${(MENU.labelBlur * away).toFixed(2)}px`, "0.00px");
        const g = s.grow;
        const l2 = g?.list;
        const inset2 = g && l2 ? [g.cy - g.hy - l2.T, l2.L + l2.W - (g.cx + g.hx), l2.T + l2.H - (g.cy + g.hy), g.cx - g.hx - l2.L] : null;
        const cut = !!g && !!inset2 && out2 > 0 && inset2.some((v) => v > 0.5);
        set2(list, "--glass-clip", cut ? `inset(${inset2.map((v) => `${v.toFixed(1)}px`).join(" ")} round ${g.r.toFixed(1)}px)` : "", "");
        const soft2 = out2 > 0 && out2 < 1 ? MENU.contentBlur * (1 - out2) : 0;
        set2(list, "--glass-soft", softBlur(soft2, 1), "");
        return;
      }
      if (!morphs) return set2(list, "--glass-ride-y", `${s.ride.toFixed(2)}px`, "0.00px");
      const gone = smooth(0, MORPH.labelOut, s.t);
      if (host3 && gone > 0 !== "glassMorphing" in host3.dataset) {
        if (gone > 0) host3.dataset.glassMorphing = "";
        else delete host3.dataset.glassMorphing;
      }
      set2(host3, "--glass-label", (1 - gone).toFixed(3), "1.000");
      set2(host3, "--glass-label-blur", `${(MORPH.labelBlur * gone).toFixed(2)}px`, "0.00px");
      const m = s.morph;
      const l = m?.list;
      const litAt = (x2, y2) => {
        if (!s.lit) return "";
        const d = Math.hypot(x2 - s.lit.x, y2 - s.lit.y) / Math.max(s.lit.r, 1);
        const a = s.lit.amount * Math.exp(-d * d);
        if (a < 0.02) return "";
        return `brightness(${(1 + a * CONTENT_GLOW.lift).toFixed(3)}) drop-shadow(0 0 ${(CONTENT_GLOW.bloom * Math.min(a, 1)).toFixed(1)}px rgb(255 255 255 / ${(CONTENT_GLOW.alpha * Math.min(a / 2, 1)).toFixed(3)}))`;
      };
      set2(host3, "--glass-lit", litAt(0, 0), "");
      set2(list, "--glass-list-lit", m && s.lit?.blob ? litAt(m.cx - s.body.cx, m.cy - s.body.cy) : "", "");
      if (!m || !l || !s.c || Math.abs(open.x - 1) < 1e-3 && Math.abs(cross.x - 1) < 1e-3 && calm.x > 0.999 && drop.x > 0.9995) {
        for (const name of RIDE) set2(list, name, "", "");
        return;
      }
      const fit = fitIn(m, (l.L + l.W / 2 - (s.c.left + s.c.width / 2)) * m.zoomX, (l.T + l.H / 2 - (s.c.top + s.c.height / 2)) * m.zoomY, l.W / 2 * m.zoomX, l.H / 2 * m.zoomY);
      const kx = m.zoomX * fit;
      const ky = m.zoomY * fit;
      const lx = l.L + l.W / 2;
      const ly = l.T + l.H / 2;
      const x = m.cx + (lx - (s.c.left + s.c.width / 2)) * kx;
      const y = m.cy + (ly - (s.c.top + s.c.height / 2)) * ky;
      const inset = [l.H / 2 + (m.cy - m.hy - y) / ky, l.W / 2 - (m.cx + m.hx - x) / kx, l.H / 2 - (m.cy + m.hy - y) / ky, l.W / 2 + (m.cx - m.hx - x) / kx];
      const soft = MORPH.contentBlur * (1 - smooth(0, 1, clamp2(calm.x)));
      set2(list, "--glass-ride-x", `${(x - lx).toFixed(2)}px`, "");
      set2(list, "--glass-ride-y", `${(y - ly).toFixed(2)}px`, "");
      set2(list, "--glass-zoom", `${kx.toFixed(4)} ${ky.toFixed(4)}`, "");
      set2(list, "--glass-clip", `inset(${inset.map((v) => `${v.toFixed(1)}px`).join(" ")} round ${(m.r / kx).toFixed(1)}px / ${(m.r / ky).toFixed(1)}px)`, "");
      set2(list, "--glass-soft", softBlur(soft, 2), "");
    };
    const lensFor = (box, s, page, repaint, card = 0) => {
      const unit = s.a.height * s.sc / DESIGN_HEIGHT2;
      return {
        width: box.W,
        height: box.H,
        unit,
        cx: s.body.cx - box.L,
        cy: s.body.cy - box.T,
        hx: s.body.hx,
        hy: s.body.hy,
        radius: 999,
        bodyX: 0,
        blob: s.blob,
        bevel: DESIGN_HEIGHT2 * 0.42,
        // The engine scales the shadow with `strength`, so both leave together as the card arrives.
        shadow: 0.12 * lerp2(0.55, 1, s.t),
        shadowSoftness: 34 * lerp2(0.6, 1, s.t),
        shadowOffset: 22 * lerp2(0.5, 1, s.t),
        strength: 1 - card,
        // (Only the surface is frosted, so its rim's frost can be set for the whole lens.)
        tune: { bendCurve: lerp2(1.6, CARD.bendCurve, card), bendDepth: lerp2(1, CARD.bendDepth, card), saturation: lerp2(1, CARD.saturation, card), frostEdge: CARD.frostEdge, fresnel: 1 - card, ...liveOn ? LIVE_EDGE : null },
        color: card > 0 ? mixRgb(tint, cardTint, card) : tint,
        // (Live, the control wears the surface's line from the start: the two are one glass, one solid, one thin. On solid red the line needs a little more to read the same.)
        border: liveOn ? mixRgb(cardTint, [1, 1, 1], lerp2(0.6, 0.45, card)) : card > 0 ? lightTone ? [0, 0, 0] : [1, 1, 1] : void 0,
        borderAlpha: liveOn ? LIVE_LINE : card > 0 ? card * (lightTone ? LINE.alpha : LINE.darkAlpha) : void 0,
        borderWidth: liveOn ? lerp2(0.8, LINE.width, card) : card > 0 ? LINE.width : void 0,
        surface,
        edgeClear: 0.2,
        cursorLight: card < 0.5,
        // The light may spill past the surface's edge, never past the control's.
        glow: s.lit && (s.blob && !s.parted && s.lit.blob ? { ...s.lit, halo: { around: "blob", amount: s.out * s.lit.spill } } : s.lit),
        refraction: {
          paint: (back) => {
            const fill = rgbCss(surface);
            const recoloured = fill !== page.fill;
            page.fill = fill;
            back.fillStyle = fill;
            back.fillRect(0, 0, box.W, box.H);
            if (liveOn) return recoloured;
            const target = back.canvas;
            const key = `${target.width}:${target.height}:${box.L}:${box.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`;
            const now = performance.now();
            if (!page.ctx) page.ctx = page.canvas.getContext("2d");
            const region = { left: box.L, top: box.T, right: box.L + box.W, bottom: box.T + box.H };
            const rides = page.rigid && page.size === `${target.width}:${target.height}` && Math.abs(box.L - page.left + scrollX - page.sx) < 0.05 && Math.abs(box.T - page.top + scrollY - page.sy) < 0.05 && !page.pinned.some((el4) => {
              const b = el4.getBoundingClientRect();
              return b.width > 0 && b.height > 0 && b.right > region.left && b.left < region.right && b.bottom > region.top && b.top < region.bottom;
            });
            const aged = now - page.at > 120;
            const carried = rides && page.scrolled;
            page.scrolled = false;
            const again = !!page.ctx && (page.stale || key !== page.key && !rides || !moving && aged && !carried);
            clearTimeout(page.timer);
            page.timer = 0;
            if (carried && aged && !again && !moving) {
              whenSettled(
                (timer) => page.timer = timer,
                () => {
                  page.stale = true;
                  if (triggerView) triggerView.repaint = true;
                  if (panelView) panelView.repaint = true;
                  engine2?.wake();
                }
              );
            }
            if (page.ctx && again) {
              page.stale = false;
              page.key = key;
              page.at = now;
              page.size = `${target.width}:${target.height}`;
              page.left = box.L;
              page.top = box.T;
              page.sx = scrollX;
              page.sy = scrollY;
              if (page.canvas.width !== target.width || page.canvas.height !== target.height) {
                page.canvas.width = target.width;
                page.canvas.height = target.height;
              }
              page.ctx.setTransform(1, 0, 0, 1, 0, 0);
              page.ctx.clearRect(0, 0, target.width, target.height);
              page.ctx.setTransform(back.getTransform());
              const found = { pinned: [], touched: false, loose: false };
              drawDom(page.ctx, document.body, {
                origin: { left: box.L, top: box.T },
                region,
                skip: (el4) => el4 === host3 || el4 === content || el4.hasAttribute("data-glass-skip"),
                onStale: () => {
                  page.stale = true;
                  repaint();
                },
                found
              });
              page.pinned = found.pinned;
              page.rigid = !found.loose && !found.touched;
            }
            back.save();
            back.setTransform(1, 0, 0, 1, 0, 0);
            back.drawImage(page.canvas, 0, 0);
            back.restore();
            return again || recoloured;
          },
          refract: 44,
          magnify: 0,
          dispersion: lerp2(0.12, 0, card),
          blurCenter: 0.35,
          blurEdge: 2.2,
          frost: lerp2(cover, cardCover, card),
          blur: cardBlur * card,
          blurMix: CARD.frostMix,
          live: liveOn
        },
        screenX: s.body.cx,
        screenY: s.body.cy
      };
    };
    const mirrorOf = (box, height) => ({
      height,
      paint: (around, reach) => {
        drawAround(around, document.body, { left: box.L, top: box.T, width: box.W, height: box.H }, reach, {
          skip: (el4) => el4 === host3 || el4 === content || el4.hasAttribute("data-glass-skip"),
          onStale: dirty
        });
      }
    });
    const single = (s, box) => s.grow && s.blob ? {
      cx: s.grow.cx - box.L,
      cy: s.grow.cy - box.T,
      hx: s.grow.hx,
      hy: s.grow.hy,
      radius: s.grow.r,
      blob: void 0,
      // (Kept inside the glass: a growing surface has no halo.)
      glow: s.lit && { ...s.lit, x: s.lit.x - s.blob.x, y: s.lit.y - s.blob.y, halo: void 0 },
      // Where this lens is on screen: the engine's light of a press (LIGHT) is measured from here.
      screenX: s.grow.cx,
      screenY: s.grow.cy
    } : null;
    const readColours = () => {
      if (!host3 || !engine2) return;
      const s = engine2.resolveColor(surfaceColorOf(host3.parentElement));
      surface = [s[0], s[1], s[2]];
      let light2 = 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2] > 0.5;
      tint = light2 ? [1, 1, 1] : [0, 0, 0];
      cover = TINT;
      cardCover = light2 ? CARD.tint : CARD.darkTint;
      cardBlur = CARD.blur;
      cardSat = CARD.saturation;
      cardTint = light2 ? [1, 1, 1] : CARD.dark;
      liveOn = "glassLive" in host3.dataset;
      if ("glassFill" in host3.dataset) {
        const had = "glassReady" in host3.dataset;
        if (had) delete host3.dataset.glassReady;
        const fill = engine2.resolveColor(getComputedStyle(host3).backgroundColor);
        if (had) host3.dataset.glassReady = "";
        if (fill[3] > 0.02) {
          tint = [fill[0], fill[1], fill[2]];
          cover = 1;
          const want = parseFloat(host3.dataset.glassCover ?? "");
          cardCover = Number.isFinite(want) ? clamp2(want, 0.05, 1) : FILLED;
          cardTint = tint;
          const wantBlur = parseFloat(host3.dataset.glassBlur ?? ""), wantSat = parseFloat(host3.dataset.glassSat ?? "");
          if (Number.isFinite(wantBlur)) cardBlur = clamp2(wantBlur, 0, 24);
          if (Number.isFinite(wantSat)) cardSat = clamp2(wantSat, 0.5, 3);
          light2 = 0.2126 * tint[0] + 0.7152 * tint[1] + 0.0722 * tint[2] > 0.5;
        }
      }
      if (liveOn) cardBlur = 0;
      lightTone = light2;
      const tone = light2 ? "light" : "dark";
      if (host3.dataset.glassTone !== tone) host3.dataset.glassTone = tone;
      if (content) {
        if (content.dataset.glassTone !== tone) content.dataset.glassTone = tone;
        panelRadius = parseFloat(getComputedStyle(content).borderTopLeftRadius) || 24;
        const width = `${host3.offsetWidth}px`;
        if (matchWidth && content.style.width !== width) content.style.width = width;
      }
    };
    const setTrigger = (canvas) => {
      const el4 = canvas?.parentElement;
      const ctx = canvas?.getContext("2d");
      engine2 = getGlassEngine();
      if (!canvas || !el4 || !ctx || !engine2) return () => {
      };
      const e = engine2;
      host3 = el4;
      el4.dataset.glassAnchor = "";
      if (tempo) el4.dataset.glassTempo = tempo;
      const page = newPage();
      const pages = [page];
      const advance = (dt, still) => {
        const goal = isOpen() ? 1 : 0;
        const live2 = !!panelRect();
        if (still) {
          open.x = cross.x = calm.x = drop.x = goal;
          open.v = cross.v = calm.v = drop.v = bridge.x = bridge.v = recoil.x = recoil.v = 0;
          rebounding = false;
          stepItems(goal, dt, true);
          rec = [];
          rewind = null;
          if (!goal) release();
          return moving = false;
        }
        if (goal && open.x === 0 && !pushed) {
          if (!pressed && !glowHold && glow.x < 0.08) light(void 0, void 0, 1, false, true);
          for (const p of [...pages, panelPage]) if (p) p.stale = true;
          rec = [];
          recT = 0;
        }
        if (grows) {
          pushed = !!goal;
          if (goal && !live2) return moving = true;
          const spring = goal ? { omega: 2 * Math.PI / Math.max(quick() ? QUICK.menu.open : MENU.open, 0.05), zeta: 1 - clamp2(MENU.openBounce, 0, 0.95) } : { omega: 2 * Math.PI / Math.max(quick() ? QUICK.menu.close : MENU.close, 0.05), zeta: 1 - clamp2(MENU.closeBounce, 0, 0.95) };
          moving = stepSpring3(open, goal, spring, dt);
          stepItems(goal, dt, false);
          if (!goal && open.x <= 0.012 && Math.abs(open.v) <= 0.15) {
            open.x = open.v = 0;
            if (!landed) {
              landed = true;
              stepItems(0, dt, true);
              release();
              dirty();
            }
            moving = false;
          } else landed = false;
          return moving;
        }
        if (quick()) {
          const pace = morphs ? QUICK.morph : QUICK.stretch;
          dt *= goal ? pace.open : pace.close;
        }
        if (goal) lingered = 0, rebounding = false;
        else if (morphs && rewind === null && open.x > 4e-3 && lingered < MORPH.closeDelay) {
          lingered += dt;
          return moving = true;
        }
        const soft = morphs && MORPH.closeSoft > 0.5;
        if (!goal && rewind === null && rec.length > 1 && open.x > 4e-3 && !soft) {
          const shown = (content?.querySelectorAll(ITEMS).length ?? 0) * TUNE.itemsGap + TUNE.itemsFade;
          let i = rec.length - 1;
          const rested = (f) => morphs ? Math.abs(f.open - 1) < 0.012 && Math.abs(f.cross - 1) < 0.012 && f.calm > 0.95 && Math.abs(f.rc) < 0.01 && f.drop > 0.995 : f.open >= 0.995 && f.bridge <= 0.02 && f.reveal >= shown;
          while (i > 0 && rested(rec[i])) i--;
          rewind = rec[Math.min(i + 1, rec.length - 1)].t;
        }
        if (goal && rewind !== null) {
          const at = rewind;
          rec = rec.filter((f) => f.t <= at);
          recT = at;
          rewind = null;
          open.v = cross.v = calm.v = bridge.v = recoil.v = 0;
          pushed = open.x > 0.02;
        }
        if (rewind !== null) {
          rewind -= dt * (morphs ? MORPH.closePace : TUNE.closeSpeed / Math.max(TUNE.openSpeed, 0.1));
          if (rewind <= 0) {
            rewind = null;
            rec = [];
            open.x = open.v = cross.x = cross.v = calm.x = calm.v = drop.x = drop.v = bridge.x = bridge.v = recoil.x = recoil.v = 0;
            pushed = snapped = wasJoined = false;
            stepItems(0, dt, true);
            rebound();
            release();
            dirty();
            return moving = rebounding;
          }
          let j = rec.length - 2;
          while (j > 0 && rec[j].t > rewind) j--;
          const f0 = rec[j];
          const f1 = rec[j + 1];
          const u = clamp2((rewind - f0.t) / Math.max(f1.t - f0.t, 1e-4));
          open.x = lerp2(f0.open, f1.open, u);
          bridge.x = lerp2(f0.bridge, f1.bridge, u);
          recoil.x = lerp2(f0.rc, f1.rc, u);
          cross.x = lerp2(f0.cross, f1.cross, u);
          calm.x = lerp2(f0.calm, f1.calm, u);
          drop.x = lerp2(f0.drop, f1.drop, u);
          drop.v = 0;
          open.v = cross.v = calm.v = bridge.v = recoil.v = 0;
          snapped = f0.snapped;
          wasJoined = joined;
          stepItems(0, dt, false, lerp2(f0.reveal, f1.reveal, u));
          return moving = true;
        }
        if (morphs) {
          const back = { omega: soft ? MORPH.closeSpeed : MORPH.openSpeed * 1.5, zeta: 1 };
          const heavy = Math.max(MORPH.weight, 0.1);
          if (goal && !pushed) {
            pushed = true;
            if (open.x > 0.02) waited = Math.max(MORPH.openDelay, MORPH.dropDelay);
            else {
              waited = 0;
              recoil.v += MORPH.kick / heavy;
            }
          }
          if (!goal) pushed = false;
          const held = goal === 1 && waited < MORPH.openDelay;
          if (goal) waited += dt;
          const m12 = held || stepSpring3(open, goal, goal ? { omega: MORPH.openSpeed, zeta: MORPH.openDamping } : back, dt);
          const m22 = held || stepSpring3(cross, goal, goal ? { omega: MORPH.crossSpeed, zeta: MORPH.crossDamping } : back, dt);
          const m32 = held || stepSpring3(calm, goal, goal ? { omega: MORPH.calmSpeed, zeta: 1 } : back, dt);
          const falls = goal === 1 && waited >= MORPH.dropDelay;
          const m5 = goal === 1 && !falls || stepSpring3(drop, falls ? 1 : goal, goal ? { omega: MORPH.dropSpeed, zeta: Math.min(MORPH.dropDamping, 1) } : back, dt);
          let m42 = stepSpring3(recoil, 0, goal || rebounding ? { omega: MORPH.swingSpeed / Math.sqrt(heavy), zeta: Math.min(MORPH.swingDamping, 0.999) } : back, dt);
          if (m42 && Math.abs(recoil.x) < 6e-3 && Math.abs(recoil.v) < 0.02) {
            recoil.x = recoil.v = 0;
            m42 = false;
          }
          stepItems(goal, dt, false);
          if (!goal && Math.max(open.x, cross.x, calm.x) < 4e-3) {
            if (open.x || cross.x || calm.x) {
              rebound();
              m42 = rebounding;
            }
            open.x = open.v = cross.x = cross.v = calm.x = calm.v = drop.x = drop.v = 0;
            if (!m42) {
              recoil.x = recoil.v = 0;
              rebounding = false;
            }
            if (rebounding || !landed) {
              release();
              dirty();
            }
            landed = !rebounding;
            return moving = rebounding;
          }
          landed = false;
          moving = m12 || m22 || m32 || m42 || m5;
          if (goal && moving && rec.length < 1500) {
            recT += dt;
            rec.push({ t: recT, open: open.x, bridge: 0, rc: recoil.x, reveal, snapped: false, cross: cross.x, calm: calm.x, drop: drop.x });
          }
          return moving;
        }
        const weight = Math.max(TUNE.weight, 0.1);
        const kick = TUNE.kick / weight;
        const m1 = stepSpring3(open, goal, goal ? { omega: TUNE.openSpeed, zeta: TUNE.openDamping } : { omega: TUNE.closeSpeed, zeta: 0.7 }, dt);
        const attached = live2 && (goal ? open.x < TUNE.detachAt : true);
        const m2 = stepSpring3(bridge, attached ? 1 : 0, attached || !goal ? ATTACH : snapped ? LET_GO : { omega: TUNE.snapSpeed, zeta: 1 }, dt);
        if (goal && !pushed && open.x > 0.02) {
          pushed = true;
          recoil.v += kick * 0.5;
        }
        if (!goal) pushed = snapped = false;
        if (wasJoined && !joined && goal && !snapped) {
          snapped = true;
          recoil.v += kick;
        }
        if (!wasJoined && joined && !goal) recoil.v += kick * 0.5;
        wasJoined = joined;
        let m3 = stepSpring3(recoil, 0, { omega: TUNE.recoilSpeed / Math.sqrt(weight), zeta: Math.min(TUNE.recoilDamping, 0.999) }, dt);
        if (m3 && Math.abs(recoil.x) < 6e-3 && Math.abs(recoil.v) < 0.02) {
          recoil.x = recoil.v = 0;
          m3 = false;
        }
        const m4 = stepItems(goal, dt, false);
        if (!goal && open.x < 4e-3) release();
        moving = m1 || m2 || m3 || m4;
        if (goal && moving && rec.length < 1500) {
          recT += dt;
          rec.push({ t: recT, open: open.x, bridge: bridge.x, rc: recoil.x, reveal, snapped, cross: 0, calm: 0, drop: 0 });
        }
        return moving;
      };
      const view = {
        canvas,
        ctx,
        dirty: true,
        visible: false,
        // The light around a choice is the engine's on a growing surface; the others bring their own (see `light`).
        choices: grows,
        // Shut, the control is a button, pulled after the pointer that holds it (see stepSwell).
        pull: true,
        grow: 1,
        // The one place the springs advance; the popup's view reports the same answer.
        step: (dt, still) => {
          const now = isOpen();
          const snap = still || now !== wasOpen && byKey;
          wasOpen = now;
          const morphing = advance(dt, snap);
          return stepSwell(dt, snap) || morphing;
        },
        lens: (refresh) => {
          if (refresh) readColours();
          const s = shape();
          if (!s) return null;
          carry(s);
          if (s.onPanel || s.grow && s.parted && panelDrawn) return null;
          const { a } = s;
          const thrownUp = morphs ? Math.ceil(Math.abs(MORPH.throw) * MORPH.kick / (Math.sqrt(Math.max(MORPH.weight, 0.1)) * Math.max(MORPH.swingSpeed, 1))) : 0;
          const longX = Math.ceil(Math.max(0, s.stretch.x - 1) * a.width * 0.5);
          const longY = Math.ceil(Math.max(0, s.stretch.y - 1) * a.height * 0.5);
          const box = {
            L: Math.floor(a.left - TRIGGER_PAD - longX),
            T: Math.floor(a.top - TRIGGER_PAD - thrownUp - longY),
            W: Math.ceil(a.width + 2 * (TRIGGER_PAD + longX)) + 1,
            H: Math.ceil(a.height * 1.8 + 2 * (TRIGGER_PAD + longY) + thrownUp) + 1
          };
          const kx = s.sc * s.stretch.x;
          const ky = s.sc * s.stretch.y;
          write2(canvas, "transform-origin", `${a.left + a.width / 2 - box.L}px ${a.top + a.height / 2 - box.T}px`);
          write2(canvas, "scale", kx === 1 && ky === 1 ? "" : kx === ky ? (1 / kx).toFixed(6) : `${(1 / kx).toFixed(6)} ${(1 / ky).toFixed(6)}`);
          const o = SEAM_OVERLAP;
          const split2 = !!s.c && panelDrawn && !s.parted;
          write2(
            canvas,
            "clip-path",
            split2 ? `inset(${s.seam.top - box.T - o}px ${box.L + box.W - s.seam.right - o}px ${box.T + box.H - s.seam.bottom - o}px ${s.seam.left - box.L - o}px)` : ""
          );
          return {
            ...lensFor(box, s, page, dirty, s.grow ? s.card : 0),
            // What the control's rim mirrors while it is clear glass: the page around it. (Painted in its own fill it mirrors nothing, and neither does the surface: it is unlit.)
            reflection: mirrorOf(box, a.height),
            blob: s.parted ? void 0 : s.blob,
            ...single(s, box),
            share: split2 ? "glass" : void 0,
            left: box.L - a.left - s.edge.hostLeft,
            top: box.T - a.top - s.edge.hostTop
          };
        },
        drawn: () => {
          if (ready) return;
          ready = true;
          el4.dataset.glassReady = "";
        },
        lost: () => {
          ready = false;
          delete el4.dataset.glassReady;
          view.grow = 1;
          delete el4.dataset.glassMorphing;
          if (content) content.dataset.glassOff = "";
          release();
        }
      };
      triggerView = view;
      const off2 = () => el4.matches(":disabled, [aria-disabled='true']");
      const onDown = (ev) => {
        if (off2() || ev.button > 0 || HANDED_ON2.has(ev)) return;
        pressed = true;
        light(ev.clientX, ev.clientY);
        dirty();
      };
      const onUp = () => {
        pressed = false;
        dirty();
      };
      let waiting2 = null;
      const onGate = (ev) => {
        if (HANDED_ON2.has(ev) || ev.button !== 0 || ev.pointerType === "touch" || !(ev.target instanceof Element)) return;
        const control = ev.target.closest("[aria-haspopup]");
        if (!control || !el4.contains(control) || control.matches(":disabled, [data-disabled], [aria-disabled='true']")) return;
        if (control.getAttribute("aria-expanded") === "true" || isOpen()) return;
        ev.stopPropagation();
        waiting2 = { id: ev.pointerId, control };
        onDown(ev);
      };
      const onRelease = (ev) => {
        const held = waiting2;
        if (!held || ev.pointerId !== held.id) return;
        waiting2 = null;
        pressed = false;
        dirty();
        if (ev.type !== "pointerup" || !(ev.target instanceof Node) || !held.control.contains(ev.target)) return;
        const press = new PointerEvent("pointerdown", {
          bubbles: true,
          cancelable: true,
          composed: true,
          view: window,
          pointerId: ev.pointerId,
          pointerType: ev.pointerType,
          isPrimary: ev.isPrimary,
          button: 0,
          buttons: 1,
          // (As a mouse reports a press: one with no pressure reads as an assistive tool's.)
          pressure: 0.5,
          width: ev.width,
          height: ev.height,
          clientX: ev.clientX,
          clientY: ev.clientY,
          screenX: ev.screenX,
          screenY: ev.screenY,
          ctrlKey: ev.ctrlKey,
          shiftKey: ev.shiftKey,
          altKey: ev.altKey,
          metaKey: ev.metaKey
        });
        HANDED_ON2.add(press);
        held.control.dispatchEvent(press);
        dirty();
      };
      const onEnter = (ev) => {
        if (ev.pointerType !== "mouse" || off2()) return;
        hovered = true;
        dirty();
      };
      const onLeave = () => {
        pressed = hovered = false;
        dirty();
      };
      const onKey = () => {
        byKey = true;
      };
      const onPointer2 = () => {
        byKey = false;
      };
      addEventListener("keydown", onKey, { capture: true });
      addEventListener("pointerdown", onPointer2, { capture: true });
      el4.addEventListener("pointerdown", onGate, { capture: true });
      addEventListener("pointerup", onRelease, { capture: true });
      addEventListener("pointercancel", onRelease, { capture: true });
      el4.addEventListener("pointerdown", onDown);
      el4.addEventListener("pointerup", onUp);
      el4.addEventListener("pointercancel", onUp);
      el4.addEventListener("pointerenter", onEnter);
      el4.addEventListener("pointerleave", onLeave);
      const io = new IntersectionObserver(([entry]) => {
        view.visible = entry.isIntersecting;
        dirty();
      });
      io.observe(el4);
      const ro2 = new ResizeObserver(dirty);
      ro2.observe(el4);
      const onScroll = (ev) => {
        if (!(ev.target instanceof Element)) {
          for (const p of [...pages, panelPage]) if (p) p.scrolled = true;
        }
        if (triggerView) triggerView.repaint = true;
        if (panelView) panelView.repaint = true;
        e.wake();
      };
      addEventListener("scroll", onScroll, { passive: true, capture: true });
      e.add(view);
      return () => {
        removeEventListener("keydown", onKey, { capture: true });
        removeEventListener("pointerdown", onPointer2, { capture: true });
        el4.removeEventListener("pointerdown", onGate, { capture: true });
        removeEventListener("pointerup", onRelease, { capture: true });
        removeEventListener("pointercancel", onRelease, { capture: true });
        el4.removeEventListener("pointerdown", onDown);
        el4.removeEventListener("pointerup", onUp);
        el4.removeEventListener("pointercancel", onUp);
        el4.removeEventListener("pointerenter", onEnter);
        el4.removeEventListener("pointerleave", onLeave);
        for (const name of ["--glass-sway-y", "--glass-sway-sx", "--glass-sway-sy", "--glass-label", "--glass-label-blur", "--glass-lit"]) el4.style.removeProperty(name);
        delete el4.dataset.glassAnchor;
        delete el4.dataset.glassMorphing;
        setLabel("");
        pressed = hovered = false;
        e.remove(view);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        io.disconnect();
        ro2.disconnect();
        removeEventListener("scroll", onScroll, { capture: true });
        for (const p of pages) clearTimeout(p.timer);
        delete el4.dataset.glassReady;
        delete el4.dataset.glassTone;
        triggerView = null;
        host3 = null;
      };
    };
    let panelPage = null;
    const setPanel = (canvas, hold, cardShadow, live2 = null) => {
      liveEl = live2;
      const el4 = canvas?.parentElement;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !el4 || !ctx) return () => {
      };
      const e = getGlassEngine();
      if (!e) {
        el4.dataset.glassOff = "";
        return () => {
        };
      }
      engine2 = e;
      content = el4;
      holdEl = hold;
      const page = panelPage = newPage();
      const view = {
        canvas,
        ctx,
        dirty: true,
        // An open surface is drawn from its first frame: the observer below answers a frame late,
        // and a morphing surface is the only canvas its control has by then.
        visible: el4.hasAttribute("data-open"),
        // The light around a choice is the engine's on a growing surface; the others bring their own (see `light`).
        choices: grows,
        step: () => moving,
        lens: (refresh) => {
          if (refresh) readColours();
          const s = shape();
          if (!s?.c || s.t < 4e-3 && !isOpen()) {
            panelDrawn = false;
            return null;
          }
          const { a, c } = s;
          const L = Math.floor(Math.min(a.left, c.left) - PAD2);
          const carried = morphs ? way * MORPH.drop : 0;
          const T = Math.floor(Math.min(a.top, c.top) - PAD2 - Math.max(carried, 0));
          const box = { L, T, W: Math.ceil(Math.max(a.right, c.right) + PAD2 - L), H: Math.ceil(Math.max(a.bottom, c.bottom) + PAD_BOTTOM + Math.max(-carried, 0) - T) };
          const x0 = s.seam.left - L;
          const y0 = s.seam.top - T;
          const share = s.parted || s.morph ? void 0 : { left: x0, top: y0, right: s.seam.right - L, bottom: s.seam.bottom - T };
          if (cardShadow && s.blob) {
            const bx = s.body.cx + s.blob.x;
            const by = s.body.cy + s.blob.y;
            write2(
              cardShadow,
              "inset",
              `${(by - s.blob.hy - c.top - s.edge.top).toFixed(1)}px ${(c.right - bx - s.blob.hx - s.edge.left).toFixed(1)}px ${(c.bottom - by - s.blob.hy - s.edge.top).toFixed(1)}px ${(bx - s.blob.hx - c.left - s.edge.left).toFixed(1)}px`
            );
            write2(cardShadow, "border-radius", `${s.blob.r.toFixed(1)}px`);
            write2(cardShadow, "opacity", s.out.toFixed(3));
          }
          const alone = s.parted && s.blob && !s.grow ? {
            cx: s.body.cx + s.blob.x - box.L,
            cy: s.body.cy + s.blob.y - box.T,
            hx: s.blob.hx,
            hy: s.blob.hy,
            radius: s.blob.r,
            blob: void 0,
            // The same light, seen from the surface's own centre.
            // (A light kept to the control never reaches it.)
            glow: s.lit && s.lit.blob ? { ...s.lit, x: s.lit.x - s.blob.x, y: s.lit.y - s.blob.y, halo: { around: "body", amount: s.out * s.lit.spill } } : void 0,
            // Where this lens is on screen: the engine's light of a press (LIGHT) is measured from here.
            screenX: s.body.cx + s.blob.x,
            screenY: s.body.cy + s.blob.y
          } : {};
          const lightOf = !s.parted && !s.morph && triggerView ? triggerView : void 0;
          if (s.grow) return { ...lensFor(box, s, page, dirty, s.card), ...single(s, box), share, reflection: s.parted ? void 0 : mirrorOf(box, a.height), lightOf, left: L - c.left - s.edge.left, top: T - c.top - s.edge.top };
          return { ...lensFor(box, s, page, dirty, s.parted ? 1 : s.morph ? s.card : 0), ...alone, share, lightOf, left: L - c.left - s.edge.left, top: T - c.top - s.edge.top };
        },
        drawn: () => {
          if (panelDrawn) return;
          panelDrawn = true;
          if (triggerView) triggerView.dirty = true;
        },
        lost: () => {
          el4.dataset.glassOff = "";
        }
      };
      panelView = view;
      const chosen = (item) => !!item && !item.matches("[data-disabled], [aria-disabled='true']");
      const onPick = (ev) => {
        if (ev.button > 0 || !(ev.target instanceof Element) || !chosen(ev.target.closest(PICKS))) return;
        light(ev.clientX, ev.clientY, 1, true);
        dirty();
      };
      const onKey = (ev) => {
        if (ev.key !== "Enter" && ev.key !== " ") return;
        const item = document.activeElement?.closest(PICKS) ?? el4.querySelector(`${ITEMS}[data-highlighted]`);
        if (!chosen(item) || !el4.contains(item)) return;
        const r = item.getBoundingClientRect();
        light(r.left + r.width / 2, r.top + r.height / 2, 1, true);
        dirty();
      };
      el4.addEventListener("pointerdown", onPick);
      el4.addEventListener("keydown", onKey);
      const own = /--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g;
      const mo2 = new MutationObserver((records) => {
        const now = (el4.getAttribute("style") ?? "").replace(own, "");
        if (records.every((r) => r.attributeName === "style")) {
          if (records.some((r) => (r.oldValue ?? "").replace(own, "") !== now)) {
            if (triggerView) triggerView.repaint = true;
            view.repaint = true;
            e.wake();
          }
          return;
        }
        if (isOpen()) view.visible = true;
        dirty();
      });
      mo2.observe(el4, { attributes: true, attributeOldValue: true, attributeFilter: ["data-open", "data-closed", "data-ending-style", "data-side", "style"] });
      const ro2 = new ResizeObserver(dirty);
      ro2.observe(el4);
      const io = new IntersectionObserver(([entry]) => {
        view.visible = entry.isIntersecting;
        dirty();
      });
      io.observe(el4);
      e.add(view);
      dirty();
      return () => {
        e.remove(view);
        el4.removeEventListener("pointerdown", onPick);
        el4.removeEventListener("keydown", onKey);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        mo2.disconnect();
        ro2.disconnect();
        io.disconnect();
        delete el4.dataset.glassTone;
        panelView = null;
        clearTimeout(page.timer);
        panelPage = null;
        panelDrawn = false;
        content = null;
        holdEl = null;
        liveEl = null;
        dirty();
      };
    };
    const setTempo = (next) => {
      tempo = next;
      if (!host3) return;
      if (next) host3.dataset.glassTempo = next;
      else delete host3.dataset.glassTempo;
    };
    return { setTrigger, setPanel, setTempo };
  }

  // engine/src/effects/glassPopup.ts
  var LIST2 = ":is([role=listbox],[role=menu],[data-glass-list])";
  var ROWS = ":is([role=option],[role=menuitem],[data-glass-item])";
  var canvasStyle = "position:absolute;z-index:-1;max-width:none;pointer-events:none;width:0;height:0";
  var live = /* @__PURE__ */ new WeakMap();
  function ensureStyles() {
    injectGlassStyles();
    if (typeof document === "undefined" || document.getElementById("liquid-glass-popup-css")) return;
    const el4 = document.createElement("style");
    el4.id = "liquid-glass-popup-css";
    el4.textContent = CSS2;
    document.head.appendChild(el4);
  }
  var kitPopupOn = () => typeof document !== "undefined" && document.documentElement.dataset.popup === "kit";
  function triggerOf(menu) {
    const t = document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]');
    return t && !t.contains(menu) && !menu.contains(t) ? t : null;
  }
  function attachGlassPopup(menu, trig) {
    if (live.has(menu)) return true;
    if (trig.dataset.glassHost !== void 0) return false;
    if (!menu.querySelector(LIST2) || !getGlassEngine()) return false;
    ensureStyles();
    const popup = createMorph(false, "stretch", "top");
    const mk = (tag, css2) => {
      const e = document.createElement(tag);
      e.setAttribute("aria-hidden", "true");
      if (css2) e.style.cssText = css2;
      return e;
    };
    const tcanvas = mk("canvas", canvasStyle);
    trig.dataset.glassHost = "";
    trig.insertBefore(tcanvas, trig.firstChild);
    const unTrigger = popup.setTrigger(tcanvas);
    const pcanvas = mk("canvas", canvasStyle), hold = mk("span"), shadow = mk("span"), under = mk("span", "position:absolute;inset:0;z-index:-2;visibility:hidden;pointer-events:none");
    under.className = "bt-kit-live";
    hold.dataset.glassHold = "";
    shadow.dataset.glassCardShadow = "";
    menu.dataset.glassPopup = "";
    menu.dataset.glassSkip = "";
    menu.prepend(under);
    menu.prepend(shadow);
    menu.prepend(hold);
    menu.prepend(pcanvas);
    menu.querySelectorAll(ROWS).forEach((r, i) => r.style.setProperty("--glass-i", String(i)));
    const tr = trig.getBoundingClientRect(), mr = menu.getBoundingClientRect();
    menu.dataset.side = mr.top >= tr.top ? "bottom" : "top";
    const unPanel = popup.setPanel(pcanvas, hold, shadow, under);
    menu.dataset.open = "";
    let ended = false;
    const cleanup = () => {
      if (ended) return;
      ended = true;
      mo2.disconnect();
      gone.disconnect();
      unPanel();
      unTrigger();
      tcanvas.remove();
      pcanvas.remove();
      hold.remove();
      shadow.remove();
      under.remove();
      delete trig.dataset.glassHost;
      delete trig.dataset.glassAnchor;
      delete trig.dataset.glassTempo;
      live.delete(menu);
    };
    const mo2 = new MutationObserver(() => {
      if (!menu.hasAttribute("data-leaving") || menu.hasAttribute("data-ending-style")) return;
      delete menu.dataset.open;
      menu.dataset.endingStyle = "";
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const runs = hold.getAnimations();
        const done = () => {
          menu.dataset.glassDone = "";
          menu.dispatchEvent(new Event("glassdone"));
        };
        if (!runs.length) {
          done();
          return;
        }
        void Promise.all(runs.map((a) => a.finished.catch(() => void 0))).then(done);
      }));
    });
    mo2.observe(menu, { attributes: true, attributeFilter: ["data-leaving"] });
    const gone = new MutationObserver(() => {
      if (!menu.isConnected) cleanup();
    });
    gone.observe(document.body, { childList: true, subtree: true });
    live.set(menu, cleanup);
    return true;
  }

  // engine/src/effects/menuUnfold.ts
  var watcher3 = null;
  function unfold(menu) {
    if (menu.hasAttribute("data-unfold") || menu.hasAttribute("data-glass-popup")) return;
    if (kitPopupOn()) {
      const t = triggerOf(menu);
      if (t && attachGlassPopup(menu, t)) return;
    }
    const W2 = menu.offsetWidth, H3 = menu.offsetHeight;
    if (!W2 || !H3) return;
    const trig = document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]');
    const M = menu.getBoundingClientRect();
    if (trig && !trig.contains(menu) && !menu.contains(trig) && M.width > 0) {
      const T = trig.getBoundingClientRect();
      const sx = W2 / M.width, sy = H3 / M.height;
      const w = Math.min(W2, Math.max(40, T.width * sx)), h = Math.min(H3, Math.max(32, T.height * sy));
      const l = Math.min(W2 - w, Math.max(0, (T.left - M.left) * sx));
      const tTop = (T.top - M.top) * sy;
      const r = Math.min(parseFloat(getComputedStyle(trig).borderTopLeftRadius) || h / 2, h / 2, 40);
      const st = menu.style;
      const up2 = tTop > H3 - h;
      let ut0 = 0, ub0 = 0, uy0 = 0;
      if (tTop < 0) {
        ut0 = 0;
        ub0 = H3 - h;
        uy0 = tTop;
      } else if (up2) {
        ut0 = H3 - h;
        ub0 = 0;
        uy0 = (T.bottom - M.bottom) * sy;
      } else {
        ut0 = tTop;
        ub0 = H3 - h - tTop;
      }
      st.setProperty("--ut0", `${ut0}px`);
      st.setProperty("--ur0", `${W2 - w - l}px`);
      st.setProperty("--ub0", `${ub0}px`);
      st.setProperty("--ul0", `${l}px`);
      st.setProperty("--urd0", `${r}px`);
      st.setProperty("--uy0", `${uy0}px`);
      if (up2) menu.setAttribute("data-up", "");
      const t = ut0;
      st.setProperty("--uf", `inset(${t}px ${W2 - w - l}px ${H3 - h - t}px ${l}px round ${r}px)`);
      if (document.documentElement.dataset.neck !== "on" && (trig.hasAttribute("aria-haspopup") || trig.hasAttribute("data-open")) && !trig.closest(".bt-triplay, .bt-btngroup")) trig.setAttribute("data-held", "");
    } else {
      const m = getComputedStyle(menu).transformOrigin.match(/-?[\d.]+/g);
      if (!m || m.length < 2) return;
      const ox = Math.min(W2, Math.max(0, parseFloat(m[0]))), oy = Math.min(H3, Math.max(0, parseFloat(m[1])));
      const w = Math.min(64, W2), h = Math.min(40, H3);
      const l = Math.min(W2 - w, Math.max(0, ox - w / 2)), t = Math.min(H3 - h, Math.max(0, oy - h / 2));
      menu.style.setProperty("--uf", `inset(${t}px ${W2 - w - l}px ${H3 - h - t}px ${l}px round ${Math.min(h, 40) / 2}px)`);
      menu.setAttribute("data-unfold", "melt");
      return;
    }
    menu.setAttribute("data-unfold", "");
  }
  var menusIn = (n) => n instanceof HTMLElement ? n.matches(".bt-menu") ? [n] : [...n.querySelectorAll(".bt-menu")] : [];
  function releaseTriggers() {
    if (document.querySelector(".bt-menu")) return;
    document.querySelectorAll("[data-held]").forEach((e) => e.removeAttribute("data-held"));
  }
  function syncMenuUnfold(enabled) {
    if (typeof document === "undefined") return;
    if (enabled && !watcher3) {
      watcher3 = new MutationObserver((list) => {
        for (const r of list) {
          r.addedNodes.forEach((n) => menusIn(n).forEach((x) => {
            if (x.closest('[data-ui="liquid"]') || document.documentElement.dataset.ui === "liquid") unfold(x);
          }));
          if (r.removedNodes.length) releaseTriggers();
        }
      });
      watcher3.observe(document.body, { childList: true, subtree: true });
    } else if (!enabled && watcher3) {
      watcher3.disconnect();
      watcher3 = null;
      releaseTriggers();
    }
  }

  // engine/src/effects/glassNeck.ts
  var watcher4 = null;
  function trigger() {
    return document.querySelector('[data-open]:not([data-glass-popup]), [aria-haspopup][aria-expanded="true"]');
  }
  var setups = /* @__PURE__ */ new WeakMap();
  var lastSetup = null;
  var current3 = null;
  function visibleRect(menu, M) {
    const cp = getComputedStyle(menu).clipPath;
    const m = /inset\(([^)]*)\)/.exec(cp);
    const out2 = { l: M.left, t: M.top, r: M.right, b: M.bottom };
    if (!m) return out2;
    const parts = m[1].split("round")[0].trim().split(/\s+/);
    const num = (v, whole) => !v ? 0 : v.endsWith("%") ? parseFloat(v) / 100 * whole : parseFloat(v) || 0;
    const [a, b, c, d] = [parts[0], parts[1] ?? parts[0], parts[2] ?? parts[0], parts[3] ?? parts[1] ?? parts[0]];
    out2.t += num(a, M.height);
    out2.r -= num(b, M.width);
    out2.b -= num(c, M.height);
    out2.l += num(d, M.width);
    return out2;
  }
  function neck(menu) {
    if (menu.hasAttribute("data-glass-popup")) return;
    if (menu.hasAttribute("data-leaving")) {
      if (lastSetup && !matchMedia("(prefers-reduced-motion: reduce)").matches) run(menu, lastSetup, "close");
      return;
    }
    const trig = trigger();
    if (!trig || trig.contains(menu) || menu.contains(trig)) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bodyEl = trig.closest(".bt-tabbar, .bt-dock") ?? trig;
    const T = bodyEl.getBoundingClientRect(), TB = trig.getBoundingClientRect();
    requestAnimationFrame(() => {
      if (!menu.isConnected) return;
      const op = menu.offsetParent;
      const OR = op ? op.getBoundingClientRect() : null;
      const M = new DOMRect((OR ? OR.left + op.clientLeft - op.scrollLeft : 0) + menu.offsetLeft, (OR ? OR.top + op.clientTop - op.scrollTop : 0) + menu.offsetTop, menu.offsetWidth, menu.offsetHeight);
      const below = M.top >= T.bottom - 1, above = M.bottom <= T.top + 1;
      if (!below && !above) return;
      const gap = below ? M.top - T.bottom : T.top - M.bottom;
      if (gap > 80) return;
      const setup = { trig, bodyEl, T, TB, M, dir: below ? 1 : -1 };
      setups.set(menu, setup);
      lastSetup = setup;
      run(menu, setup, "open");
    });
  }
  function run(menu, S, mode) {
    if (current3 && current3.menu === menu && current3.mode === mode) return;
    current3?.stop();
    const { bodyEl, trig, T, TB, M, dir } = S;
    const A = bodyEl === trig ? T : TB;
    const pad = 48;
    const L = Math.floor(Math.min(A.left, M.left) - pad), Tp = Math.floor(Math.min(A.top, M.top) - pad);
    const R = Math.ceil(Math.max(A.right, M.right) + pad), B = Math.ceil(Math.max(A.bottom, M.bottom) + pad);
    const W2 = R - L, H3 = B - Tp;
    const cv = document.createElement("canvas");
    cv.width = W2;
    cv.height = H3;
    cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = `position:fixed;left:${L}px;top:${Tp}px;width:${W2}px;height:${H3}px;pointer-events:none;z-index:9`;
    const cx2 = cv.getContext("2d");
    if (!cx2) return;
    const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    const rgba = (el4, fallback) => {
      const c = getComputedStyle(el4).backgroundColor;
      probe.clearRect(0, 0, 1, 1);
      probe.fillStyle = c === "rgba(0, 0, 0, 0)" ? fallback : c;
      probe.fillRect(0, 0, 1, 1);
      return [...probe.getImageData(0, 0, 1, 1).data];
    };
    const mc = rgba(menu, "rgb(120 120 130 / 0.5)");
    let tc = rgba(trig, "rgba(0,0,0,0)");
    if (tc[3] < 40) tc = rgba(bodyEl, "rgb(120 120 130 / 0.5)");
    if (tc[3] < 40) tc = mc;
    const radius = (el4, fallback) => Math.min(parseFloat(getComputedStyle(el4).borderTopLeftRadius) || fallback, 9999);
    const rA = Math.min(radius(trig, 12), A.height / 2, A.width / 2), rM = Math.min(radius(menu, 24), M.height / 2, M.width / 2);
    const acx = A.left + A.width / 2 - L, acy = A.top + A.height / 2 - Tp, ahx = A.width / 2, ahy = A.height / 2;
    const sdBox = (px2, py, cx, cy, hx, hy, r) => {
      const qx = Math.abs(px2 - cx) - hx + r, qy = Math.abs(py - cy) - hy + r;
      return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
    };
    const smin = (a, b, k) => {
      if (k <= 0.05) return Math.min(a, b);
      const h = Math.max(k - Math.abs(a - b), 0) / k;
      return Math.min(a, b) - h * h * k * 0.25;
    };
    const img2 = cx2.createImageData(W2, H3);
    const px = img2.data;
    document.body.appendChild(cv);
    if (bodyEl === trig && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const dx = M.left + M.width / 2 - (T.left + T.width / 2), dy = M.top + M.height / 2 - (T.top + T.height / 2);
      const n = Math.hypot(dx, dy) || 1, ux = Math.abs(dx) / n, uy = Math.abs(dy) / n;
      const origin = `${dx > 0 ? "0%" : dx < 0 ? "100%" : "50%"} ${dy > 0 ? "0%" : dy < 0 ? "100%" : "50%"}`;
      const sx = 1 + 0.1 * ux, sy = 1 + 0.1 * uy;
      trig.animate([{ transform: "none" }, { transform: `scale(${sx}, ${sy})`, offset: 0.35 }, { transform: `scale(${1 - 0.03 * ux}, ${1 - 0.03 * uy})`, offset: 0.7 }, { transform: "none" }], { duration: mode === "open" ? 720 : 360, easing: "ease-out" });
      trig.style.transformOrigin = origin;
    }
    const t0 = performance.now();
    const dur = mode === "open" ? 950 : 460;
    const smooth2 = (a, b, v) => {
      const x = Math.min(1, Math.max(0, (v - a) / (b - a)));
      return x * x * (3 - 2 * x);
    };
    const K2 = 64;
    let stopped = false;
    const stop = () => {
      stopped = true;
      cv.remove();
      if (current3 && current3.cv === cv) current3 = null;
    };
    current3 = { cv, stop, menu, mode };
    const frame2 = (now) => {
      if (stopped) return;
      const e = Math.min(1, (now - t0) / dur);
      if (e >= 1 || !menu.isConnected || mode === "open" && menu.hasAttribute("data-leaving")) {
        stop();
        return;
      }
      const t = mode === "open" ? e : 1 - e;
      const k = K2 * (1 - smooth2(0.2, 1, t)) + 0.05;
      if (mode === "close") cv.style.opacity = String(1 - smooth2(0.82, 1, e));
      const V = visibleRect(menu, menu.getBoundingClientRect());
      const vl = V.l - L, vr = V.r - L, vt = V.t - Tp, vb = V.b - Tp;
      const vcx = (vl + vr) / 2, vcy = (vt + vb) / 2, vhx = Math.max((vr - vl) / 2, 0.5), vhy = Math.max((vb - vt) / 2, 0.5);
      const vR = Math.min(rM, vhx, vhy);
      const rim = 0.8;
      const hl = t < 0.5 ? 0 + t * 2 : 1;
      for (let yy = 0; yy < H3; yy++) for (let xx = 0; xx < W2; xx++) {
        const o = (yy * W2 + xx) * 4;
        const d1 = sdBox(xx + 0.5, yy + 0.5, acx, acy, ahx, ahy, rA);
        if (d1 <= 0 || d1 > k + 2 || xx + 0.5 < acx - ahx || xx + 0.5 > acx + ahx) {
          px[o + 3] = 0;
          continue;
        }
        const d3 = sdBox(xx + 0.5, yy + 0.5, vcx, vcy, vhx, vhy, vR);
        if (d3 <= 0 || d3 > k + 2) {
          px[o + 3] = 0;
          continue;
        }
        const u = smin(d1, d3, k);
        if (u > rim) {
          px[o + 3] = 0;
          continue;
        }
        const inside = Math.min(1, Math.max(0, 0.5 - u));
        const w = d1 / (d1 + d3);
        const lit = 0.16 + 0.9 * Math.exp(-Math.pow((w - hl) / 0.22, 2));
        const edge = Math.max(0, 1 - Math.abs(u + 0.4) / 1.2) * lit;
        const wc = smooth2(0.4, 1, w);
        const cr = tc[0] + (mc[0] - tc[0]) * wc, cg = tc[1] + (mc[1] - tc[1]) * wc, cb = tc[2] + (mc[2] - tc[2]) * wc, ca = tc[3] + (mc[3] - tc[3]) * wc;
        const a = inside * Math.max(ca / 255, 0.62);
        px[o] = cr + (255 - cr) * edge * 0.6;
        px[o + 1] = cg + (255 - cg) * edge * 0.6;
        px[o + 2] = cb + (255 - cb) * edge * 0.6;
        px[o + 3] = Math.round(255 * Math.min(1, a + edge * 0.35 * (inside > 0 ? 1 : 0.6)));
      }
      cx2.putImageData(img2, 0, 0);
      requestAnimationFrame(frame2);
    };
    requestAnimationFrame(frame2);
  }
  function syncGlassNeck(enabled) {
    if (typeof document === "undefined") return;
    if (enabled && !watcher4) {
      watcher4 = new MutationObserver((list) => {
        for (const r of list) {
          if (r.type === "attributes") {
            const m = r.target;
            if (!m.classList.contains("bt-menu")) continue;
            const S = setups.get(m);
            if (m.hasAttribute("data-leaving")) {
              if (S) run(m, S, "close");
            } else if (r.oldValue !== null) {
              if (S) run(m, S, "open");
              else neck(m);
            }
            continue;
          }
          r.addedNodes.forEach((n) => {
            if (!(n instanceof HTMLElement)) return;
            (n.matches(".bt-menu") ? [n] : [...n.querySelectorAll(".bt-menu")]).forEach(neck);
          });
        }
      });
      watcher4.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-leaving"], attributeOldValue: true });
    } else if (!enabled && watcher4) {
      watcher4.disconnect();
      watcher4 = null;
    }
  }

  // engine/src/effects/m3eSlider.ts
  var SELECTOR3 = 'input.bt-range:not([aria-label="Seek"])';
  var insts3 = /* @__PURE__ */ new Map();
  var watcher5 = null;
  var on4 = false;
  function label(el4) {
    const v = Number(el4.value), min = Number(el4.min || 0), max = Number(el4.max || 100);
    if (max <= 1 && min >= 0) return `${Math.round(v / (max || 1) * 100)}%`;
    const step2 = Number(el4.step || 1);
    return step2 < 1 ? v.toFixed(1) : String(Math.round(v));
  }
  function attach3(input) {
    if (insts3.has(input) || !input.parentElement || input.disabled) return;
    const vertical = input.classList.contains("bt-range-v");
    const zero = () => {
      const p0 = input.style.getPropertyValue("--p0").trim();
      return p0.endsWith("%") ? Math.min(1, Math.max(0, parseFloat(p0) / 100)) : 0;
    };
    const centred = !!input.style.getPropertyValue("--p0");
    const parent = input.parentElement;
    const root2 = document.createElement("div");
    root2.className = vertical ? "bt-m3s v" : "bt-m3s";
    if (centred) root2.setAttribute("data-c", "");
    root2.setAttribute("aria-hidden", "true");
    root2.innerHTML = '<i class="i0"></i><i class="a"></i><i class="i"></i><i class="h"></i>';
    const v = document.createElement("b");
    v.className = "bt-m3s-v";
    if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
    input.after(root2);
    const sync = () => {
      const min = Number(input.min || 0), max = Number(input.max || 100);
      const f = max > min ? Math.min(1, Math.max(0, (Number(input.value) - min) / (max - min))) : 0;
      const len = vertical ? input.offsetHeight : input.offsetWidth;
      root2.style.setProperty("--f", String(f));
      root2.style.setProperty(vertical ? "--H" : "--W", `${len}px`);
      root2.style.setProperty("--zp", `${zero() * len}px`);
      v.textContent = label(input);
      const r = input.getBoundingClientRect();
      if (vertical) {
        v.style.left = `${r.left + r.width / 2 - 18}px`;
        v.style.top = `${r.bottom - f * r.height}px`;
      } else {
        v.style.left = `${r.left + f * r.width}px`;
        v.style.top = `${r.top + r.height / 2 - 14 - 8 - 44}px`;
      }
    };
    const layout = () => {
      if (vertical) {
        root2.style.left = `${input.offsetLeft + input.offsetWidth / 2}px`;
        root2.style.top = `${input.offsetTop}px`;
        root2.style.height = `${input.offsetHeight}px`;
      } else {
        root2.style.left = `${input.offsetLeft}px`;
        root2.style.top = `${input.offsetTop + input.offsetHeight / 2}px`;
        root2.style.width = `${input.offsetWidth}px`;
      }
      sync();
    };
    layout();
    const press = () => {
      root2.setAttribute("data-pressed", "");
      v.className = vertical ? "bt-m3s-v vv on" : "bt-m3s-v on";
      if (!v.isConnected) (input.closest("[data-ui]") ?? document.body).appendChild(v);
      sync();
    };
    const release = () => {
      root2.removeAttribute("data-pressed");
      v.className = vertical ? "bt-m3s-v vv" : "bt-m3s-v";
    };
    input.addEventListener("pointerdown", press);
    input.addEventListener("input", sync);
    input.addEventListener("change", sync);
    input.addEventListener("keydown", press);
    input.addEventListener("keyup", release);
    window.addEventListener("pointerup", release, true);
    window.addEventListener("pointercancel", release, true);
    const ro2 = new ResizeObserver(layout);
    ro2.observe(input);
    ro2.observe(parent);
    const mo2 = new MutationObserver(sync);
    mo2.observe(input, { attributes: true, attributeFilter: ["value", "min", "max", "style"] });
    input.setAttribute("data-m3s", "");
    insts3.set(input, { dispose: () => {
      ro2.disconnect();
      mo2.disconnect();
      input.removeEventListener("pointerdown", press);
      input.removeEventListener("input", sync);
      input.removeEventListener("change", sync);
      input.removeEventListener("keydown", press);
      input.removeEventListener("keyup", release);
      window.removeEventListener("pointerup", release, true);
      window.removeEventListener("pointercancel", release, true);
      input.removeAttribute("data-m3s");
      root2.remove();
      v.remove();
      insts3.delete(input);
    } });
  }
  var scan4 = () => {
    for (const [input] of insts3) if (!input.isConnected) insts3.get(input)?.dispose();
    if (on4) document.querySelectorAll(SELECTOR3).forEach((i) => {
      const ui = i.closest("[data-ui]")?.getAttribute("data-ui");
      if (ui && getStyle2(ui)?.effects?.includes("m3e-slider")) attach3(i);
    });
  };
  var near = (e) => {
    document.querySelectorAll('input.bt-range[aria-label="Seek"][data-near]').forEach((i) => {
      if (i !== e.target) i.removeAttribute("data-near");
    });
    const t = e.target;
    if (!(t instanceof HTMLInputElement) || t.getAttribute("aria-label") !== "Seek") return;
    const r = t.getBoundingClientRect();
    const min = Number(t.min || 0), max = Number(t.max || 100);
    const f = max > min ? (Number(t.value) - min) / (max - min) : 0;
    const d = Math.hypot(e.clientX - (r.left + f * r.width), e.clientY - (r.top + r.height / 2));
    if (d <= 14) t.setAttribute("data-near", "");
    else t.removeAttribute("data-near");
  };
  function syncM3eSlider(enabled) {
    if (typeof document === "undefined" || enabled === on4) {
      if (on4) scan4();
      return;
    }
    on4 = enabled;
    if (on4) {
      watcher5 = new MutationObserver(scan4);
      watcher5.observe(document.body, { childList: true, subtree: true });
      window.addEventListener("pointermove", near, true);
      scan4();
    } else {
      watcher5?.disconnect();
      watcher5 = null;
      window.removeEventListener("pointermove", near, true);
      [...insts3.values()].forEach((i) => i.dispose());
    }
  }

  // engine/src/effects/m3eSeek.ts
  var SELECTOR4 = 'input.bt-range[aria-label="Seek"]';
  var NS2 = "http://www.w3.org/2000/svg";
  var H = 32;
  var GAP = 3.2;
  var R_DISC = 5;
  var R_HOVER = 7;
  var R_COOKIE = 8.2;
  var LOBES = 9;
  var LOBE_DEPTH = 0.11;
  var WAVE_LEN = 40;
  var WAVE_AMP = 1.5;
  var WAVE_SPEED = 40;
  var insts4 = /* @__PURE__ */ new Map();
  var watcher6 = null;
  var on5 = false;
  var uid2 = 0;
  var el = (tag, attrs = {}) => {
    const e = document.createElementNS(NS2, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    return e;
  };
  function attach4(input) {
    const parent = input.parentElement;
    if (insts4.has(input) || !parent) return;
    const id = `m3seek${uid2++}`;
    const svg = el("svg", { class: "bt-m3seek", "aria-hidden": "true", height: String(H) });
    const defs = el("defs");
    const mask = el("mask", { id, maskUnits: "userSpaceOnUse" });
    const maskRect = el("rect", { fill: "#fff", x: "-20", y: "-20", height: String(H + 40) });
    const cut = el("path", { fill: "#000", stroke: "#000", "stroke-linejoin": "round" });
    mask.append(maskRect, cut);
    defs.append(mask);
    const bars = el("g", { mask: `url(#${id})` });
    const rest2 = el("path", { class: "rest", fill: "none", "stroke-linecap": "round" });
    const played = el("path", { class: "played", fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" });
    bars.append(rest2, played);
    const handle = el("path", { class: "handle" });
    svg.append(defs, bars, handle);
    if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
    input.after(svg);
    let k = 1;
    const s = { bar: 4, grow: 0, bloom: 0, amp: 0, rot: 0, phase: 0 };
    let lastX = NaN;
    let hover = false, held = null, near2 = false, raf2 = 0, last3 = 0, W2 = 0, locked = 4;
    const playing = () => input.hasAttribute("data-playing");
    const frac = () => {
      const min = Number(input.min || 0), max = Number(input.max || 100);
      return max > min ? Math.min(1, Math.max(0, (Number(input.value) - min) / (max - min))) : 0;
    };
    const layout = () => {
      const sc = parseFloat(getComputedStyle(input).getPropertyValue("--seek-scale"));
      k = Number.isFinite(sc) ? Math.min(3, Math.max(0.5, sc)) : 1;
      svg.setAttribute("height", String(H * k));
      W2 = input.offsetWidth;
      svg.style.left = `${input.offsetLeft}px`;
      svg.style.top = `${input.offsetTop + input.offsetHeight / 2 - H * k / 2}px`;
      svg.setAttribute("width", String(W2));
      svg.setAttribute("viewBox", `0 0 ${W2} ${H * k}`);
      maskRect.setAttribute("width", String(W2 + 40));
      mask.setAttribute("x", "-20");
      mask.setAttribute("y", "-20");
      mask.setAttribute("width", String(W2 + 40));
      mask.setAttribute("height", String(H * k + 40));
    };
    const cookie = (cx, cy, R, depth, rot) => {
      let d = "";
      for (let i = 0; i <= 120; i++) {
        const a = i / 120 * Math.PI * 2;
        const r = R * (1 + depth * Math.cos(LOBES * (a + rot)));
        d += `${i ? "L" : "M"}${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
      }
      return `${d}Z`;
    };
    const draw = () => {
      if (!W2) return;
      const cy = H * k / 2, R = k * (R_DISC + (R_HOVER - R_DISC) * s.grow + (R_COOKIE - R_HOVER) * s.bloom);
      const reach = R * (1 + LOBE_DEPTH * s.bloom);
      const x = Math.min(W2 - reach, Math.max(reach, frac() * W2));
      if (s.bloom > 0.2 && Number.isFinite(lastX)) s.rot += (x - lastX) / R;
      lastX = x;
      const half = s.bar / 2;
      const shape = cookie(x, cy, R, LOBE_DEPTH * s.bloom, s.rot);
      handle.setAttribute("d", shape);
      cut.setAttribute("d", shape);
      cut.setAttribute("stroke-width", String(GAP * k * 2));
      rest2.setAttribute("d", `M${half} ${cy}L${W2 - half} ${cy}`);
      rest2.setAttribute("stroke-width", String(s.bar));
      let d = `M${half} ${cy + s.amp * Math.sin(2 * Math.PI * (half - s.phase) / WAVE_LEN)}`;
      for (let px = half + 3; px < x; px += 3) d += `L${px.toFixed(1)} ${(cy + s.amp * Math.sin(2 * Math.PI * (px - s.phase) / WAVE_LEN)).toFixed(2)}`;
      d += `L${Math.max(x, half)} ${(cy + s.amp * Math.sin(2 * Math.PI * (x - s.phase) / WAVE_LEN)).toFixed(2)}`;
      played.setAttribute("d", d);
      played.setAttribute("stroke-width", String(s.bar));
    };
    const ease = (cur, to, dt, tau) => cur + (to - cur) * (1 - Math.exp(-dt / tau));
    const tick = (t) => {
      raf2 = 0;
      const dt = Math.min(0.05, last3 ? (t - last3) / 1e3 : 0.016);
      last3 = t;
      const targets = { bar: k * (held ? locked : hover && !near2 ? 8 : 4), grow: near2 || held ? 1 : 0, bloom: held ? 1 : 0, amp: playing() ? WAVE_AMP : 0 };
      s.bar = ease(s.bar, targets.bar, dt, 0.05);
      s.grow = ease(s.grow, targets.grow, dt, 0.06);
      s.bloom = ease(s.bloom, targets.bloom, dt, 0.07);
      s.amp = ease(s.amp, targets.amp, dt, 0.2);
      if (playing()) s.phase += dt * WAVE_SPEED;
      draw();
      const settled = Math.abs(s.bar - targets.bar) < 0.02 && Math.abs(s.grow - targets.grow) < 0.01 && Math.abs(s.bloom - targets.bloom) < 0.01 && Math.abs(s.amp - targets.amp) < 0.01;
      if (!settled || playing() || held) raf2 = requestAnimationFrame(tick);
      else last3 = 0;
    };
    const wake2 = () => {
      if (!raf2) raf2 = requestAnimationFrame(tick);
    };
    const enter = () => {
      hover = true;
      wake2();
    };
    const leave = () => {
      hover = false;
      near2 = false;
      wake2();
    };
    const move2 = (e) => {
      const r = input.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + frac() * r.width), e.clientY - (r.top + r.height / 2));
      const n = d <= k * R_COOKIE + 6;
      if (n !== near2) {
        near2 = n;
        wake2();
      }
    };
    const down2 = () => {
      held = "thumb";
      locked = hover && !near2 ? 8 : 4;
      wake2();
    };
    const up2 = () => {
      if (held) {
        held = null;
        wake2();
      }
    };
    input.addEventListener("pointerenter", enter);
    input.addEventListener("pointerleave", leave);
    input.addEventListener("pointermove", move2);
    input.addEventListener("pointerdown", down2);
    input.addEventListener("input", wake2);
    input.addEventListener("change", wake2);
    window.addEventListener("pointerup", up2, true);
    window.addEventListener("pointercancel", up2, true);
    const ro2 = new ResizeObserver(() => {
      layout();
      draw();
    });
    ro2.observe(input);
    ro2.observe(parent);
    const mo2 = new MutationObserver(() => {
      layout();
      wake2();
    });
    mo2.observe(input, { attributes: true, attributeFilter: ["value", "min", "max", "style", "data-playing"] });
    input.setAttribute("data-m3seek", "");
    layout();
    s.amp = playing() ? WAVE_AMP : 0;
    draw();
    wake2();
    insts4.set(input, { dispose: () => {
      cancelAnimationFrame(raf2);
      ro2.disconnect();
      mo2.disconnect();
      input.removeEventListener("pointerenter", enter);
      input.removeEventListener("pointerleave", leave);
      input.removeEventListener("pointermove", move2);
      input.removeEventListener("pointerdown", down2);
      input.removeEventListener("input", wake2);
      input.removeEventListener("change", wake2);
      window.removeEventListener("pointerup", up2, true);
      window.removeEventListener("pointercancel", up2, true);
      input.removeAttribute("data-m3seek");
      svg.remove();
      insts4.delete(input);
    } });
  }
  function shadowRoots(from, out2 = []) {
    from.querySelectorAll("*").forEach((e) => {
      if (e.shadowRoot) {
        out2.push(e.shadowRoot);
        shadowRoots(e.shadowRoot, out2);
      }
    });
    return out2;
  }
  function uiOf(e) {
    for (let n = e; n; ) {
      const u = n.closest("[data-ui]");
      if (u) return u.getAttribute("data-ui");
      const r = n.getRootNode();
      n = r instanceof ShadowRoot ? r.host : null;
    }
    return null;
  }
  var watched = /* @__PURE__ */ new Set();
  var scan5 = () => {
    for (const [input] of insts4) if (!input.isConnected) insts4.get(input)?.dispose();
    if (!on5) return;
    const roots = [document, ...shadowRoots(document)];
    for (const r of roots) if (r instanceof ShadowRoot && !watched.has(r)) {
      watched.add(r);
      watcher6?.observe(r, { childList: true, subtree: true });
    }
    for (const r of roots) r.querySelectorAll(SELECTOR4).forEach((i) => {
      const ui = uiOf(i);
      if (ui && getStyle2(ui)?.effects?.includes("m3e-slider")) attach4(i);
    });
  };
  function syncM3eSeek(enabled) {
    if (typeof document === "undefined" || enabled === on5) {
      if (on5) scan5();
      return;
    }
    on5 = enabled;
    if (on5) {
      watcher6 = new MutationObserver(scan5);
      watcher6.observe(document.body, { childList: true, subtree: true });
      scan5();
    } else {
      watcher6?.disconnect();
      watcher6 = null;
      watched.clear();
      [...insts4.values()].forEach((i) => i.dispose());
    }
  }

  // engine/src/effects/rangeSettle.ts
  var FLAG2 = "__turbothemesRangeSettle";
  var nativeSetter2 = () => Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  var MS = 150;
  var grid = (i) => {
    const g = Number(i.dataset.settle);
    return g > 0 ? g : 0;
  };
  var bounds = (i) => ({ min: i.min === "" ? 0 : Number(i.min), max: i.max === "" ? 100 : Number(i.max) });
  var running = /* @__PURE__ */ new WeakMap();
  function set(i, v) {
    const text = String(Number(v.toFixed(4)));
    if (text === i.value) return;
    const s = nativeSetter2();
    if (s) s.call(i, text);
    else i.value = text;
    i.dispatchEvent(new Event("input", { bubbles: true }));
  }
  function glide(i, to) {
    const { min, max } = bounds(i);
    const target = Math.max(min, Math.min(max, to));
    const from = Number(i.value);
    const prev = running.get(i);
    if (prev) cancelAnimationFrame(prev);
    if (Math.abs(target - from) < 1e-6 || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set(i, target);
      i.dispatchEvent(new Event("change", { bubbles: true }));
      return;
    }
    const t0 = performance.now();
    const step2 = (now) => {
      const k = Math.min(1, (now - t0) / MS), e = 1 - Math.pow(1 - k, 3);
      set(i, from + (target - from) * e);
      if (k < 1) running.set(i, requestAnimationFrame(step2));
      else {
        running.delete(i);
        set(i, target);
        i.dispatchEvent(new Event("change", { bubbles: true }));
      }
    };
    running.set(i, requestAnimationFrame(step2));
  }
  function startRangeSettle() {
    if (typeof document === "undefined") return;
    const w = window;
    if (w[FLAG2]) return;
    w[FLAG2] = true;
    let held = null;
    document.addEventListener("pointerdown", (e) => {
      const t = e.target;
      held = t instanceof HTMLInputElement && t.type === "range" && grid(t) ? t : null;
      if (held) {
        const r = running.get(held);
        if (r) cancelAnimationFrame(r);
      }
    }, true);
    const up2 = () => {
      const i = held;
      held = null;
      if (i && i.isConnected) glide(i, Math.round(Number(i.value) / grid(i)) * grid(i));
    };
    document.addEventListener("pointerup", up2, true);
    document.addEventListener("pointercancel", up2, true);
    document.addEventListener("keydown", (e) => {
      const t = e.target;
      if (!(t instanceof HTMLInputElement) || t.type !== "range" || !grid(t) || e.altKey || e.ctrlKey || e.metaKey) return;
      const d = e.key === "ArrowUp" || e.key === "ArrowRight" ? 1 : e.key === "ArrowDown" || e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const g = grid(t), now = Number(t.value);
      glide(t, (Math.round(now / g) + d) * g);
    }, true);
  }

  // engine/src/effects/all.ts
  function syncAll(styleId) {
    const effects = getStyle2(styleId)?.effects ?? [];
    syncLiquidGlass(effects.includes("liquid-glass"));
    const real = effects.includes("liquid-glass") && document.documentElement.getAttribute("data-glass") === "real";
    syncGlassSlider(real);
    syncGlassControls(real);
    syncMenuUnfold(real);
    syncGlassButtons(real);
    syncGlassNeck(effects.includes("liquid-glass") && document.documentElement.getAttribute("data-neck") === "on");
    startRipple();
    startRangeSettle();
    syncM3eSlider(effects.includes("m3e-slider"));
    syncM3eSeek(effects.includes("m3e-slider"));
  }

  // engine/src/effects/index.ts
  var EFFECTS_API = 1;
  var host2 = { getStyle: (id) => getStyle(id), options: () => options() };
  setHost(host2);
  var remote = null;
  var remoteHash = "";
  function syncEffects(styleId) {
    (remote ? remote.sync : syncAll)(styleId);
  }
  var loadedEffectsHash = () => remoteHash;
  async function useRemoteEffects(code, hash) {
    if (remote && remoteHash === hash) return true;
    let url = "";
    try {
      url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
      const mod = await import(
        /* @vite-ignore */
        url
      );
      if (typeof mod.create !== "function") return false;
      const next = mod.create(host2);
      if (!next || typeof next.sync !== "function") return false;
      (remote ? remote.sync : syncAll)("");
      remote = next;
      remoteHash = hash;
      if (typeof document !== "undefined") next.sync(document.documentElement.dataset.ui ?? "");
      return true;
    } catch {
      return false;
    } finally {
      if (url) setTimeout(() => URL.revokeObjectURL(url), 1e4);
    }
  }
  function dropRemoteEffects() {
    if (remote) {
      remote.sync("");
      remote = null;
      remoteHash = "";
    }
  }

  // engine/src/fonts.ts
  var loaded = /* @__PURE__ */ new Set();
  function ensureFonts(styleId) {
    const o = options();
    if (o.fonts !== "cdn" || typeof document === "undefined") return;
    for (const need2 of getStyle(styleId)?.fonts ?? []) {
      const files = [...need2.weights.map((w) => `${w}`), ...(need2.italic ?? []).map((w) => `${w}-italic`)];
      for (const f of files) {
        const href = `${o.fontsCdn}/@fontsource/${need2.package}@5/${f}.css`;
        if (loaded.has(href)) continue;
        loaded.add(href);
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        link.dataset.turbothemesFont = need2.package;
        document.head.appendChild(link);
      }
    }
  }

  // engine/src/apply.ts
  function followedTheme(a) {
    if (!a.follow || a.theme === "system" || a.theme === "auto") return a.theme;
    const own = getPalette(a.theme), twin = counterpartOf(a.theme);
    const want = prefersDark();
    if (own && own.dark === want) return a.theme;
    const t = twin ? getPalette(twin) : void 0;
    return t && t.dark === want ? twin : a.theme;
  }
  function applyAppearance(a) {
    applyTheme(followedTheme(a));
    const root2 = document.documentElement;
    const d = config().defaults;
    const ui = effectiveUi(a.ui);
    const next = isUiStyle(ui) ? ui : d.ui;
    if (root2.dataset.ui && root2.dataset.ui !== next && typeof requestAnimationFrame === "function") {
      root2.setAttribute("data-switching", "");
      requestAnimationFrame(() => requestAnimationFrame(() => root2.removeAttribute("data-switching")));
    }
    root2.dataset.ui = next;
    root2.dataset.glass = next === "liquid" ? a.glass === "clear" ? "clear" : "real" : next === "expressive" ? "real" : "clear";
    root2.dataset.neck = next === "liquid" || a.neck ? "on" : "off";
    ensureFonts(root2.dataset.ui);
    syncEffects(root2.dataset.ui);
    applyWallpaper(a.theme, { enabled: !!a.wallpaper, darkness: a.wallpaperDarkness ?? 0.3, custom: !!a.wallpaperCustom });
  }
  var watching = false;
  function watchSystemTheme(get2) {
    if (watching || typeof window === "undefined" || !window.matchMedia) return;
    watching = true;
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
      const a = get2();
      if (a.theme === "system" || a.theme === "auto" || a.follow) applyAppearance(a);
    });
  }

  // engine/src/effectsStore.ts
  var KEY = () => storageKey("effects");
  var readStored = () => {
    const raw = safeGet(KEY());
    if (!raw) return null;
    try {
      const s = JSON.parse(raw);
      if (s.api !== EFFECTS_API || typeof s.code !== "string" || hashText(s.code) !== s.hash) {
        safeRemove(KEY());
        return null;
      }
      return s;
    } catch {
      return null;
    }
  };
  async function startStoredEffects() {
    const s = readStored();
    if (s) await useRemoteEffects(s.code, s.hash);
  }
  async function updateEffects(source3, head) {
    try {
      const e = head.effects;
      if (!source3.trusted || !e || e.api !== EFFECTS_API || e.hash === loadedEffectsHash()) return;
      const code = await source3.fetchText(e.file);
      if (hashText(code) !== e.hash) return;
      if (await useRemoteEffects(code, e.hash)) safeSet(KEY(), JSON.stringify({ api: EFFECTS_API, hash: e.hash, code }));
      else {
        dropRemoteEffects();
        safeRemove(KEY());
      }
    } catch {
    }
  }
  var forgetEffects = () => {
    dropRemoteEffects();
    safeRemove(KEY());
  };

  // engine/src/updater.ts
  var ids = (c) => [...c.palettes.map((p) => `colour:${p.id}`), ...c.styles.map((s) => `style:${s.id}`)];
  var fetchBundle = async (source3) => {
    const manifest = JSON.parse(await source3.fetchText("manifest.json"));
    const [catalogText, css2] = await Promise.all([source3.fetchText(manifest.files.catalog), source3.fetchText(manifest.files.css)]);
    return { manifest, catalogText, css: css2 };
  };
  async function checkForUpdates(source3, o = {}) {
    const result = await tryUpdate(source3, o);
    if (result.status !== "engine-too-old" && lastHead) await updateEffects(source3, lastHead);
    if (result.status !== "failed") safeSet(storageKey("themesChecked"), String(Date.now()));
    return result;
  }
  var lastHead = null;
  async function tryUpdate(source3, o) {
    lastHead = null;
    try {
      const head = JSON.parse(await source3.fetchText("manifest.json"));
      lastHead = head;
      if (head.apiVersion > API_VERSION) return { status: "engine-too-old", message: "These themes need a newer turbothemes engine. Update the turbothemes package in this app." };
      if (head.hash === currentBundle().manifest.hash) return { status: "current", message: "Themes are up to date." };
      let got = await fetchBundle(source3);
      if (hashText(got.catalogText + "\n" + got.css) !== got.manifest.hash) {
        await new Promise((r) => setTimeout(r, o.retryDelayMs ?? 1200));
        got = await fetchBundle(source3);
        if (hashText(got.catalogText + "\n" + got.css) !== got.manifest.hash) return { status: "failed", message: "The downloaded themes do not match their checksum. Try again in a minute." };
      }
      const catalog = JSON.parse(got.catalogText);
      const problems = validateCatalog(catalog);
      if (problems.length) return { status: "failed", message: `The downloaded themes are not valid (${problems[0]}). Keeping the current ones.` };
      if (catalog.apiVersion > API_VERSION) return { status: "engine-too-old", message: "These themes need a newer turbothemes engine. Update the turbothemes package in this app." };
      const before = new Set(ids(currentBundle().catalog));
      const after = new Set(ids(catalog));
      const bundle = { manifest: got.manifest, catalog, css: got.css };
      installBundle(bundle, "downloaded");
      store(bundle);
      const added = [...after].filter((x) => !before.has(x)).map((x) => x.split(":")[1]);
      const removed = [...before].filter((x) => !after.has(x)).map((x) => x.split(":")[1]);
      return { status: "updated", message: added.length ? `Themes updated: ${added.length} new.` : "Themes updated.", added, removed };
    } catch (e) {
      return { status: "failed", message: `Could not reach the themes (${e instanceof Error ? e.message : String(e)}).` };
    }
  }
  var lastChecked = () => {
    const v = Number(safeGet(storageKey("themesChecked")));
    return v > 0 ? v : null;
  };
  var checkDue = (everyMs) => {
    const last3 = lastChecked();
    return last3 === null || Date.now() - last3 > everyMs;
  };

  // engine/src/source.ts
  var urlSource = (base, headers) => ({
    describe: base,
    async fetchText(file) {
      const res = await fetch(`${base.replace(/\/$/, "")}/${file}`, { cache: "no-cache", headers });
      if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
      return res.text();
    }
  });
  function githubSource(o = {}) {
    const repo = o.repo ?? "TurboNZL/turboengine", ref = o.ref ?? "main", dir = o.dir ?? "themes/dist";
    const trusted = repo.split("/")[0]?.toLowerCase() === "turbonzl";
    if (!o.token) return { ...urlSource(`https://raw.githubusercontent.com/${repo}/${ref}/${dir}`), describe: `github.com/${repo}@${ref}`, trusted };
    return {
      trusted,
      describe: `github.com/${repo}@${ref} (private)`,
      async fetchText(file) {
        const res = await fetch(`https://api.github.com/repos/${repo}/contents/${dir}/${file}?ref=${encodeURIComponent(ref)}`, {
          cache: "no-cache",
          headers: { Accept: "application/vnd.github.raw+json", Authorization: `Bearer ${o.token}`, "X-GitHub-Api-Version": "2022-11-28" }
        });
        if (!res.ok) throw new Error(`${file}: HTTP ${res.status}${res.status === 404 || res.status === 401 ? " (is the token allowed to read the repository?)" : ""}`);
        return res.text();
      }
    };
  }

  // engine/src/picker.ts
  var merge = (a, p) => p ? { ...a, ...p } : a;
  var css = (h, s, l) => `hsl(${h} ${s}% ${l}%)`;
  var triplet2 = (t) => `hsl(${t})`;
  function swatch(id) {
    const p = getPalette(id);
    if (!p) return null;
    const t = tokens(p);
    const [bh, bs, bl] = p.bg, [ah, as, al] = p.primary;
    return t.bg ? { bg: triplet2(t.bg), surface: triplet2(t.surface), accent: triplet2(t.accent), text: triplet2(t.fg) } : { bg: css(bh, bs, bl), surface: css(bh, bs, Math.min(100, bl + (p.dark ? 4 : 3))), accent: css(ah, as, al), text: p.dark ? css(bh, Math.min(bs, 20), 95) : css(bh, Math.min(bs, 30), 12) };
  }
  function createPicker(engine2, _o = {}) {
    const listeners2 = /* @__PURE__ */ new Set();
    let previewPatch = null;
    let state2 = null;
    const build = () => {
      const appearance = engine2.appearance();
      const shown = merge(appearance, previewPatch);
      return { appearance, shown, previewing: previewPatch !== null, revision: getRevision() };
    };
    const emit = () => {
      state2 = null;
      listeners2.forEach((fn) => fn());
    };
    engine2.onAppearance(() => {
      previewPatch = null;
      emit();
    });
    subscribe(emit);
    const self = {
      getState: () => state2 ??= build(),
      subscribe(fn) {
        listeners2.add(fn);
        return () => {
          listeners2.delete(fn);
        };
      },
      themes(filter = "all") {
        const ok = (t) => filter === "all" || t.dark === null || filter === "dark" === t.dark;
        return listThemes().filter(ok).map((t) => ({ id: t.id, label: t.label, note: t.note, dark: t.dark, pair: t.pair, colors: t.dark === null ? null : swatch(t.id) }));
      },
      styles: () => listStyles().map((s) => ({ id: s.id, label: s.label, description: s.description ?? "", font: s.font ?? "system-ui", effects: s.effects, isAuto: s.id === "auto" })),
      set(patch) {
        engine2.apply(merge(engine2.appearance(), patch));
      },
      preview(patch) {
        previewPatch = patch;
        engine2.preview(patch ? merge(engine2.appearance(), patch) : null);
        emit();
      },
      matchingTheme(styleId) {
        const a = engine2.appearance();
        const id = styleId ?? a.ui;
        const m = listStyles().find((s) => s.id === effectiveUi(id));
        const mt = m?.matching;
        if (!mt) return null;
        return resolveTheme(a.theme).dark ? mt.dark ?? mt.light : mt.light;
      },
      useMatchingTheme() {
        const t = self.matchingTheme();
        if (t) self.set({ theme: t });
      },
      device: () => deviceLook(),
      wallpaper: {
        hasCustom: () => getCustomImage() !== null,
        getCustom: () => getCustomImage(),
        async setCustom(file) {
          await saveCustomWallpaper(file);
          self.set({ wallpaper: true, wallpaperCustom: true });
        },
        clearCustom() {
          clearCustomWallpaper();
          self.set({ wallpaperCustom: false });
        }
      },
      checkForUpdates: () => engine2.update(),
      version: () => engine2.version(),
      resetThemes() {
        engine2.resetToBuiltin();
        emit();
      },
      resetLook() {
        self.set({ ...defaultLook(), glass: "real", wallpaper: false });
      }
    };
    return self;
  }

  // engine/src/select.ts
  var SEARCH_FROM = 12;
  var SVG = "http://www.w3.org/2000/svg";
  function icon(d) {
    const s = document.createElementNS(SVG, "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("width", "14");
    s.setAttribute("height", "14");
    s.setAttribute("class", "ico");
    s.setAttribute("fill", "none");
    s.setAttribute("stroke", "currentColor");
    s.setAttribute("stroke-width", "2.2");
    s.setAttribute("stroke-linecap", "round");
    s.setAttribute("stroke-linejoin", "round");
    s.setAttribute("aria-hidden", "true");
    const p = document.createElementNS(SVG, "path");
    p.setAttribute("d", d);
    s.append(p);
    return s;
  }
  var chevron = () => icon("m6 9 6 6 6-6");
  var check = () => icon("M20 6 9 17l-5-5");
  function el2(tag, props = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v === void 0 || v === false) continue;
      if (v === true) n.setAttribute(k, "");
      else n.setAttribute(k, v);
    }
    for (const k of kids) if (k) n.append(k);
    return n;
  }
  function rows(sel) {
    const out2 = [];
    const add = (o) => {
      if (!o.hidden) out2.push({ value: o.value, label: o.textContent ?? o.value, disabled: o.disabled });
    };
    for (const c of Array.from(sel.children)) {
      if (c instanceof HTMLOptGroupElement) {
        out2.push({ value: "", label: c.label, disabled: true, heading: true });
        Array.from(c.children).forEach((o) => add(o));
      } else if (c instanceof HTMLOptionElement) add(c);
    }
    return out2;
  }
  function enhanceSelect(sel) {
    if (sel.dataset.themed || sel.multiple || sel.size > 1) return;
    sel.dataset.themed = "1";
    const label2 = el2("span", { class: "ts-label" });
    const btn2 = el2("button", { type: "button", class: `${sel.className} bt-select themed-select`.trim(), "aria-haspopup": "listbox", "aria-expanded": "false" }, label2, chevron());
    sel.classList.add("ts-native");
    sel.tabIndex = -1;
    sel.setAttribute("aria-hidden", "true");
    sel.after(btn2);
    const sync = () => {
      const opt = sel.options[sel.selectedIndex];
      label2.textContent = opt?.textContent ?? "";
      label2.classList.toggle("hint", !opt);
      btn2.disabled = sel.disabled;
      btn2.hidden = sel.hidden;
      const name = sel.getAttribute("aria-label");
      if (name) btn2.setAttribute("aria-label", name);
      btn2.className = `${sel.className.replace("ts-native", "")} bt-select themed-select`.replace(/\s+/g, " ").trim();
    };
    const valueProp = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value");
    Object.defineProperty(sel, "value", { configurable: true, get: () => valueProp.get.call(sel), set: (v) => {
      valueProp.set.call(sel, v);
      sync();
    } });
    const indexProp = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "selectedIndex");
    Object.defineProperty(sel, "selectedIndex", { configurable: true, get: () => indexProp.get.call(sel), set: (v) => {
      indexProp.set.call(sel, v);
      sync();
    } });
    new MutationObserver(sync).observe(sel, { childList: true, subtree: true, attributes: true, characterData: true });
    sel.addEventListener("change", sync);
    sync();
    let menu = null;
    let list = [];
    let shown = [];
    let hi = 0;
    let query = "";
    let search = null;
    const choosable = () => shown.map((r, i) => r.heading || r.disabled ? -1 : i).filter((i) => i >= 0);
    const close = (refocus = false) => {
      menu?.remove();
      menu = null;
      btn2.setAttribute("aria-expanded", "false");
      window.removeEventListener("pointerdown", away, true);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
      if (refocus) btn2.focus();
    };
    const away = (e) => {
      if (!menu?.contains(e.target) && !btn2.contains(e.target)) close();
    };
    const choose = (r) => {
      if (!r || r.disabled || r.heading) return;
      if (sel.value !== r.value) {
        sel.value = r.value;
        sel.dispatchEvent(new Event("input", { bubbles: true }));
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      }
      close(true);
    };
    function place() {
      if (!menu) return;
      const r = btn2.getBoundingClientRect();
      const dock = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--dock-h")) || 0;
      const below = window.innerHeight - dock - r.bottom - 12;
      const above = r.top - 12;
      const up2 = below < 200 && above > below;
      const w = Math.max(r.width, 176);
      menu.style.minWidth = `${w}px`;
      menu.style.maxHeight = `${Math.max(140, Math.min(340, up2 ? above : below))}px`;
      menu.style.left = `${Math.max(8, Math.min(r.left, window.innerWidth - w - 8))}px`;
      menu.style.top = up2 ? `${Math.max(8, r.top - menu.offsetHeight - 6)}px` : `${r.bottom + 6}px`;
    }
    const mark = (i, scroll = true) => {
      const ok = choosable();
      if (!ok.length) return;
      hi = ok.includes(i) ? i : ok.reduce((best, c) => Math.abs(c - i) < Math.abs(best - i) ? c : best, ok[0]);
      const kids = Array.from(menu?.querySelector(".ts-list")?.children ?? []);
      kids.forEach((n, k) => n.classList.toggle("bt-select-hi", k === hi && n.classList.contains("ts-option")));
      if (scroll) kids[hi]?.scrollIntoView({ block: "nearest" });
    };
    const draw = () => {
      if (!menu) return;
      const q = query.trim().toLowerCase();
      shown = q ? list.filter((r) => !r.heading && r.label.toLowerCase().includes(q)) : list;
      const body = menu.querySelector(".ts-list");
      body.replaceChildren(
        ...shown.length ? shown.map((r, i) => {
          if (r.heading) return el2("div", { class: "ts-heading", role: "presentation" }, document.createTextNode(r.label));
          const chosen = r.value === sel.value;
          const row = el2("button", { type: "button", class: "ts-option", role: "option", "aria-selected": String(chosen), disabled: r.disabled }, el2("span", { class: "ts-text" }, document.createTextNode(r.label)), chosen ? check() : null);
          row.addEventListener("pointerenter", () => mark(i, false));
          row.addEventListener("click", () => choose(r));
          return row;
        }) : [el2("div", { class: "ts-none hint" }, document.createTextNode("Nothing matches"))]
      );
      mark(Math.max(0, shown.findIndex((r) => !r.heading && r.value === sel.value)));
      place();
    };
    const key = (e) => {
      const ok = choosable(), at = ok.indexOf(hi);
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        close(true);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        mark(ok[Math.min(ok.length - 1, at + 1)] ?? hi);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        mark(ok[Math.max(0, at - 1)] ?? hi);
      } else if (e.key === "Home") {
        e.preventDefault();
        mark(ok[0] ?? 0);
      } else if (e.key === "End") {
        e.preventDefault();
        mark(ok[ok.length - 1] ?? 0);
      } else if (e.key === "Enter" || e.key === " " && !search) {
        e.preventDefault();
        choose(shown[hi]);
      } else if (e.key === "Tab") close();
      else if (!search && e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
        const k = e.key.toLowerCase();
        const next = ok.find((i) => i > hi && shown[i].label.toLowerCase().startsWith(k));
        const any = next ?? ok.find((i) => shown[i].label.toLowerCase().startsWith(k));
        if (any !== void 0) mark(any);
      }
    };
    const open = () => {
      if (menu || btn2.disabled) return;
      list = rows(sel);
      query = "";
      search = list.filter((r) => !r.heading).length > SEARCH_FROM ? el2("input", { class: "input ts-search", type: "text", placeholder: "Search\u2026", "aria-label": "Search the list", autocomplete: "off", spellcheck: "false" }) : null;
      menu = el2("div", { class: `bt-menu bt-popover themed-select-menu tk-pop${sel.closest("turbo-themes-picker") ? " ts-in-picker" : ""}`, role: "listbox", "aria-label": sel.getAttribute("aria-label") ?? void 0 }, search ? el2("div", { class: "ts-searchbox" }, search) : null, el2("div", { class: "ts-list" }));
      menu.addEventListener("keydown", key);
      search?.addEventListener("input", () => {
        query = search.value;
        draw();
      });
      document.body.append(menu);
      btn2.setAttribute("aria-expanded", "true");
      draw();
      window.addEventListener("pointerdown", away, true);
      window.addEventListener("resize", place);
      window.addEventListener("scroll", place, true);
      menu.tabIndex = -1;
      (search ?? menu).focus({ preventScroll: true });
    };
    btn2.addEventListener("click", () => menu ? close() : open());
    btn2.addEventListener("keydown", (e) => {
      if (!menu && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
        e.preventDefault();
        open();
      }
    });
    sel.focus = () => btn2.focus();
  }
  function enhanceSelects(root2 = document) {
    const all = () => root2.querySelectorAll("select.input:not([data-themed])").forEach(enhanceSelect);
    all();
    const r = root2;
    if (r.__selectWatch) return;
    r.__selectWatch = true;
    new MutationObserver(all).observe(root2 === document ? document.documentElement : root2, { childList: true, subtree: true });
  }

  // engine/src/picker-element.ts
  var SECTIONS = ["ui", "theme", "wallpaper", "updates"];
  var W = 760;
  var H2 = 430;
  var PW = 340;
  var PH = 680;
  var COVERS = ["#6d28d9", "#0e7490", "#b45309", "#be185d"];
  var STYLE_ID2 = "turbothemes-picker-css";
  var CSS3 = `
turbo-themes-picker { display: block; color: hsl(var(--fg)); container-type: inline-size; }
turbo-themes-picker .tt-panel { display: grid; gap: 1rem; padding: 1rem; box-sizing: border-box; max-width: 100%; }
turbo-themes-picker .tt-main { display: grid; gap: 1rem; min-width: 0; }
turbo-themes-picker .tt-view { position: sticky; top: 0; z-index: 1; align-self: start; justify-self: center; width: 100%; max-width: 19rem; padding: 0.25rem 0 0.5rem;
  background: hsl(var(--bg) / 0.9); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
@container (min-width: 44rem) {
  turbo-themes-picker .tt-main.tt-has-preview { grid-template-columns: minmax(0, 1fr) minmax(0, 25rem); gap: 1.5rem; }
  turbo-themes-picker .tt-main.tt-has-preview > .tt-view { order: 2; top: 0.75rem; max-width: none; padding: 0; background: transparent; backdrop-filter: none; -webkit-backdrop-filter: none; }
}
@container (max-width: 43.99rem) {
  turbo-themes-picker .tt-main.tt-has-preview { grid-template-columns: minmax(0, 1fr) 8.75rem; gap: 0.75rem; align-items: start; }
  turbo-themes-picker .tt-main.tt-has-preview > .tt-view { order: 2; top: 0.5rem; max-width: none; padding: 0; background: transparent; backdrop-filter: none; -webkit-backdrop-filter: none; }
  turbo-themes-picker .tt-main.tt-has-preview .tt-about { font-size: 0.6875rem; min-height: 0; }
  turbo-themes-picker .tt-main.tt-has-preview { --tt-pad: 0.35rem; }
  turbo-themes-picker .tt-main.tt-has-preview .tt-tile { padding-left: 0.3rem; padding-right: 0.3rem; font-size: 0.8125rem; min-width: 0; }
}
turbo-themes-picker .tt-frame-box { width: 100%; overflow: hidden; border-radius: var(--radius, 8px); }
turbo-themes-picker .tt-frame-box > iframe { display: block; border: 0; pointer-events: none; transform-origin: 0 0; }
turbo-themes-picker .tt-about { margin: 0.4rem 0 0; min-height: 3.2em; font: 0.75rem/1.35 system-ui, sans-serif; color: hsl(var(--muted)); }
turbo-themes-picker .tt-about b { color: hsl(var(--fg)); font-weight: 600; }
turbo-themes-picker .tt-choices { display: grid; gap: 1.25rem; min-width: 0; align-content: start; font: 0.875rem/1.35 system-ui, sans-serif; overflow-anchor: none; }
turbo-themes-picker .tt-sec { display: grid; gap: 0.5rem; min-width: 0; }
turbo-themes-picker .tt-sec > h3 { margin: 0; font-size: 0.875rem; font-weight: 600; }
turbo-themes-picker .tt-sec > .tt-sub { margin: -0.4rem 0 0; font-size: 0.75rem; color: hsl(var(--muted)); }
turbo-themes-picker .tt-row { display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center; }
turbo-themes-picker .tt-tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.375rem; }
@container (min-width: 30rem) { turbo-themes-picker .tt-tiles { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
turbo-themes-picker .tt-tile { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; height: 2.75rem; min-width: 0; padding: 0 0.75rem; text-align: left; cursor: pointer;
  font: 500 0.875rem/1 system-ui, sans-serif; color: inherit; background: hsl(var(--raised) / 0.4); border: 1px solid hsl(var(--line)); border-radius: 0.5rem; transition: border-color 0.15s; }
turbo-themes-picker .tt-tile > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
turbo-themes-picker .tt-tile:hover, turbo-themes-picker .tt-tile:focus-visible { border-color: hsl(var(--accent)); outline: none; }
turbo-themes-picker .tt-tile[aria-checked="true"] { border-color: hsl(var(--accent)); box-shadow: 0 0 0 1px hsl(var(--accent)); }
turbo-themes-picker .tt-check { flex: none; color: hsl(var(--accent)); }
turbo-themes-picker .tt-pill { display: inline-flex; align-items: center; gap: 0.25rem; height: 2rem; box-sizing: border-box; padding: 0.125rem; border: 1px solid hsl(var(--line)); border-radius: 9999px;
  background: transparent; color: inherit; cursor: pointer; font: 0.75rem/1 system-ui, sans-serif; }
turbo-themes-picker .tt-pill > span { display: inline-flex; align-items: center; gap: 0.25rem; height: 100%; padding: 0 0.625rem; border-radius: 9999px; color: hsl(var(--muted)); transition: background-color 0.15s, color 0.15s; }
turbo-themes-picker .tt-pill > span.tt-on { background: hsl(var(--accent)); color: hsl(var(--accent-fg, var(--bg))); }
turbo-themes-picker .tt-pill:focus-visible, turbo-themes-picker .tt-follow:focus-visible { outline: 2px solid hsl(var(--accent)); outline-offset: 2px; }
turbo-themes-picker .tt-follow { height: 2rem; padding: 0 0.75rem; cursor: pointer; font: 500 0.75rem/1 system-ui, sans-serif; color: inherit; background: hsl(var(--raised) / 0.4); border: 1px solid hsl(var(--line)); border-radius: 0.5rem; }
turbo-themes-picker .tt-follow[aria-pressed="true"] { background: hsl(var(--accent)); border-color: hsl(var(--accent)); color: hsl(var(--accent-fg, var(--bg))); }
turbo-themes-picker .tt-swatches { display: flex; flex-wrap: wrap; align-content: flex-start; gap: 0.75rem; min-height: 3.5rem; padding: 0.25rem; }
turbo-themes-picker .tt-swatch { position: relative; flex: none; width: 2.25rem; height: 2.25rem; padding: 0; overflow: hidden; cursor: pointer; border-radius: 9999px; border: 2px solid hsl(var(--line));
  background: linear-gradient(90deg, var(--sw-a) 50%, var(--sw-b) 50%); transition: box-shadow 0.15s, border-color 0.15s; }
turbo-themes-picker .tt-swatch:hover, turbo-themes-picker .tt-swatch:focus-visible { border-color: hsl(var(--accent)); outline: none; }
turbo-themes-picker .tt-swatch[aria-checked="true"] { border-color: hsl(var(--fg)); box-shadow: 0 0 0 2px hsl(var(--bg)), 0 0 0 4px hsl(var(--accent)); }
turbo-themes-picker .tt-more { border: 1px solid hsl(var(--line)); border-radius: var(--radius, 8px); padding: 0.75rem 1rem; font: 0.875rem/1.35 system-ui, sans-serif; }
turbo-themes-picker .tt-more > summary { font-weight: 600; }
turbo-themes-picker .tt-more-body { display: grid; gap: 1.25rem; margin-top: 0.75rem; }
turbo-themes-picker .tt-hint { margin: 0; color: hsl(var(--muted)); font-size: 0.75rem; }
turbo-themes-picker label.tt-inline { display: flex; align-items: center; gap: 0.5rem; }
turbo-themes-picker label.tt-field { display: grid; gap: 0.25rem; }
turbo-themes-picker label.tt-field > span { display: flex; justify-content: space-between; }
turbo-themes-picker input[type="range"] { width: 100%; }
turbo-themes-picker .tt-float { position: fixed; right: 1rem; bottom: 1rem; z-index: 2147483000; display: grid; justify-items: end; gap: 0.5rem; }
turbo-themes-picker .tt-float .tt-pop { width: min(30rem, calc(100vw - 2rem)); max-height: min(40rem, calc(100vh - 6rem)); overflow: auto; }
turbo-themes-picker .tt-float .tt-pop[hidden] { display: none; }
`;
  var MOCK_CSS = `
html, body { margin: 0; background: transparent; }
.tt-mock { position: relative; width: ${W}px; height: ${H2}px; display: flex; flex-direction: column; overflow: hidden; user-select: none; pointer-events: none;
  background: hsl(var(--bg)); color: hsl(var(--fg)); border: 1px solid hsl(var(--line)); box-sizing: border-box; font-size: 14px; line-height: 1.35; }
.tt-mock * { box-sizing: border-box; }
.tt-mock .m-top { display: flex; flex: none; align-items: center; gap: 12px; padding: 10px 16px; }
.tt-mock .m-name { font-size: 16px; font-weight: 700; }
.tt-mock .m-search { flex: 1; padding-top: 6px; padding-bottom: 6px; color: hsl(var(--muted)); }
.tt-mock .m-mid { display: flex; flex: 1; min-height: 0; }
.tt-mock .m-side { display: flex; flex: none; flex-direction: column; gap: 4px; width: 144px; padding: 8px; }
.tt-mock .bt-nav { padding: 6px 12px; font-weight: 500; }
.tt-mock .m-body { flex: 1; min-width: 0; padding: 16px; overflow: hidden; display: grid; gap: 12px; align-content: start; }
.tt-mock .m-head { display: flex; align-items: center; justify-content: space-between; }
.tt-mock h2 { margin: 0; font-size: 20px; font-weight: 700; }
.tt-mock .m-btns { display: flex; gap: 6px; }
.tt-mock.tt-tall { width: ${PW}px; height: ${PH}px; }
.tt-mock .m-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.tt-mock .m-tabs { flex: none; display: flex; justify-content: space-around; padding: 8px 6px 14px; position: static; }
.tt-mock .m-tabs .bt-tab { font-size: 13px; padding: 6px 8px; }
.tt-mock .m-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.tt-mock .m-cover { aspect-ratio: 5 / 3; border-radius: var(--radius); }
.tt-mock .m-cap { margin-top: 6px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tt-mock .card { overflow: hidden; }
.tt-mock .bt-row { display: flex; align-items: center; gap: 12px; padding: 8px 12px; }
.tt-mock .m-grow { flex: 1; min-width: 0; }
.tt-mock .m-small { font-size: 12px; color: hsl(var(--muted)); }
.tt-mock .m-num { font-weight: 700; color: hsl(var(--top, var(--accent))); font-variant-numeric: tabular-nums; }
.tt-mock .bt-menu { position: absolute; right: 24px; top: 160px; width: 144px; padding: 4px 0; }
.tt-mock .bt-menu > div { padding: 6px 12px; }
.tt-mock .bt-menu > div:first-child { background: hsl(var(--accent) / 0.2); }
.tt-mock .m-bar { display: flex; flex: none; align-items: center; gap: 12px; padding: 10px 16px; }
.tt-mock .m-bar.m-float { margin: 0 12px 12px; border-radius: 30px; }
.tt-mock .m-art { width: 36px; height: 36px; flex: none; border-radius: var(--radius); }
.tt-mock .m-now { width: 144px; min-width: 0; }
.tt-mock .m-bar .bt-range { flex: 1; min-width: 0; height: 4px; }
`;
  var el3 = (tag, props = {}, ...kids) => {
    const { class: cls, ...rest2 } = props;
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    Object.assign(n, rest2);
    for (const k of kids) if (k) n.append(k);
    return n;
  };
  var SVG2 = "http://www.w3.org/2000/svg";
  var ICONS = {
    check: ["M20 6 9 17l-5-5"],
    moon: ["M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"],
    sun: ["M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z", "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"]
  };
  function icon2(name, size = 12, cls = "") {
    const s = document.createElementNS(SVG2, "svg");
    for (const [k, v] of Object.entries({ viewBox: "0 0 24 24", width: String(size), height: String(size), fill: "none", stroke: "currentColor", "stroke-width": "2.2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" })) s.setAttribute(k, v);
    if (cls) s.setAttribute("class", cls);
    for (const d of ICONS[name]) {
      const p = document.createElementNS(SVG2, "path");
      p.setAttribute("d", d);
      s.append(p);
    }
    return s;
  }
  var Base = typeof HTMLElement !== "undefined" ? HTMLElement : class {
  };
  var TurboThemesPicker = class extends Base {
    picker;
    off = [];
    busy = false;
    open = false;
    moreOpen = false;
    message = "";
    /** which colours the swatches show; follows the kept colour until the user flips the switch */
    tone = null;
    /** what the preview shows instead of the kept look, while the pointer or focus is on a choice */
    hover = { theme: null, ui: null };
    seen = null;
    frame = null;
    about = null;
    connectedCallback() {
      if (!document.getElementById(STYLE_ID2)) {
        const s = el3("style");
        s.id = STYLE_ID2;
        s.textContent = CSS3;
        document.head.appendChild(s);
      }
      this.picker = getEngine().picker();
      this.off.push(this.picker.subscribe(() => {
        const st = this.picker.getState();
        if (this.busy || this.seen && this.seen.app === st.appearance && this.seen.rev === st.revision) return;
        this.render();
      }));
      const close = (e) => {
        if (this.open && this.hasAttribute("floating") && !this.contains(e.target) && !e.target.closest?.(".themed-select-menu.ts-in-picker")) {
          this.open = false;
          this.render();
        }
      };
      document.addEventListener("pointerdown", close, true);
      this.off.push(() => document.removeEventListener("pointerdown", close, true));
      if (typeof MutationObserver !== "undefined") {
        const mo2 = new MutationObserver(() => this.copyStyles());
        mo2.observe(document.head, { childList: true, subtree: true, characterData: true });
        this.off.push(() => mo2.disconnect());
      }
      if (typeof ResizeObserver !== "undefined") {
        const ro2 = new ResizeObserver(() => this.fit());
        ro2.observe(this);
        this.off.push(() => ro2.disconnect());
      }
      this.render();
    }
    disconnectedCallback() {
      this.off.forEach((f) => f());
      this.off = [];
    }
    static get observedAttributes() {
      return ["sections", "floating"];
    }
    attributeChangedCallback() {
      if (this.isConnected && this.picker) this.render();
    }
    wanted() {
      const a = this.getAttribute("sections");
      if (!a) return [...SECTIONS];
      return a.split(",").map((x) => x.trim()).filter((x) => SECTIONS.includes(x));
    }
    changed(patch) {
      this.hover = { theme: null, ui: null };
      this.picker.set(patch);
      this.dispatchEvent(new CustomEvent("tt-change", { detail: this.picker.getState().appearance, bubbles: true }));
    }
    render() {
      const st = this.picker.getState();
      this.seen = { app: st.appearance, rev: st.revision };
      const body = this.panel();
      this.replaceChildren();
      if (!this.hasAttribute("floating")) this.append(body);
      else {
        const pop = el3("div", { class: "card tt-pop" }, body);
        pop.hidden = !this.open;
        const btn2 = el3("button", { class: "btn", type: "button", textContent: this.getAttribute("label") ?? "Appearance" });
        btn2.setAttribute("aria-expanded", String(this.open));
        btn2.addEventListener("click", () => {
          this.open = !this.open;
          this.render();
        });
        this.append(el3("div", { class: "tt-float" }, pop, btn2));
      }
      this.startFrame();
      enhanceSelects(this);
    }
    panel() {
      const secs = this.wanted();
      const root2 = el3("div", { class: "tt-panel" });
      const withPreview = secs.includes("ui") || secs.includes("theme");
      this.frame = null;
      this.about = null;
      if (withPreview) {
        const choices = el3("div", { class: "tt-choices" });
        if (secs.includes("ui")) choices.append(this.lookSection());
        if (secs.includes("theme")) choices.append(this.colourSection());
        root2.append(el3("div", { class: "tt-main tt-has-preview" }, this.previewBox(), choices));
      }
      const extra = [];
      if (secs.includes("wallpaper")) extra.push(this.wallpaperSection());
      if (secs.includes("updates")) extra.push(this.updatesSection());
      if (extra.length && withPreview) {
        const d = el3("details", { class: "tt-more" }, el3("summary", { textContent: "Theme updates and test options" }), el3("div", { class: "tt-more-body" }, ...extra));
        d.open = this.moreOpen;
        d.addEventListener("toggle", () => {
          this.moreOpen = d.open;
        });
        root2.append(d);
      } else if (extra.length) root2.append(el3("div", { class: "tt-choices" }, ...extra));
      return root2;
    }
    // ---- the preview -------------------------------------------------------------------------------------------------------------------
    previewBox() {
      const frame2 = el3("iframe", { title: "Preview", tabIndex: -1 });
      frame2.setAttribute("aria-hidden", "true");
      frame2.style.width = `${W}px`;
      frame2.style.height = `${H2}px`;
      this.frame = frame2;
      const box = el3("div", { class: "tt-frame-box" }, frame2);
      box.setAttribute("role", "img");
      box.setAttribute("aria-label", "Preview of the selected look");
      this.about = el3("p", { class: "tt-about" });
      this.about.setAttribute("aria-live", "polite");
      this.describe();
      return el3("div", { class: "tt-view" }, box, this.about);
    }
    /** Writes the mock into the iframe once the iframe is in the page. */
    startFrame() {
      const d = this.frame?.contentDocument;
      if (!d) return;
      d.open();
      d.write("<!doctype html><html><head></head><body></body></html>");
      d.close();
      const own = d.createElement("style");
      own.textContent = MOCK_CSS;
      own.setAttribute("data-own", "");
      d.head.appendChild(own);
      this.copyStyles();
      d.body.appendChild(this.mock(d));
      this.drawPreview();
      this.fit();
    }
    /** The iframe gets a copy of every stylesheet of the page (but the picker's own), so the mock wears the real look. */
    copyStyles() {
      const d = this.frame?.contentDocument;
      if (!d?.head) return;
      d.head.querySelectorAll("[data-copy]").forEach((n) => n.remove());
      const own = d.head.querySelector("[data-own]");
      document.head.querySelectorAll('style, link[rel="stylesheet"]').forEach((n) => {
        if (n.id === STYLE_ID2) return;
        const c = n.cloneNode(true);
        c.setAttribute("data-copy", "");
        d.head.insertBefore(c, own);
      });
    }
    shape = "wide";
    wantShape() {
      return this.clientWidth > 0 && this.clientWidth < 704 ? "tall" : "wide";
    }
    fit() {
      const f = this.frame;
      const box = f?.parentElement;
      if (!f || !box) return;
      const want = this.wantShape();
      if (want !== this.shape) {
        this.shape = want;
        const d = f.contentDocument;
        if (d?.body) {
          d.body.replaceChildren(this.mock(d));
          this.drawPreview();
        }
      }
      const tall = this.shape === "tall", w = tall ? PW : W, h = tall ? PH : H2;
      f.style.width = `${w}px`;
      f.style.height = `${h}px`;
      const scale = Math.min(1, Math.max(0.2, (box.clientWidth || w * 0.4) / w));
      f.style.transform = `scale(${scale})`;
      box.style.height = `${Math.round(h * scale)}px`;
    }
    /** What the preview shows: the choice under the pointer, else the kept one. Hover changes only the preview, never the page. */
    drawPreview() {
      const d = this.frame?.contentDocument;
      if (!d?.documentElement) return;
      const a = this.picker.getState().appearance;
      const theme = this.hover.theme ?? a.theme;
      const ui = effectiveUi(this.hover.ui ?? a.ui);
      const def = resolveTheme(theme);
      const h = d.documentElement;
      h.setAttribute("data-theme", def.id);
      h.setAttribute("data-ui", ui);
      h.setAttribute("data-mode", def.dark ? "dark" : "light");
      const g = document.documentElement.getAttribute("data-glass");
      if (g) h.setAttribute("data-glass", g);
      else h.removeAttribute("data-glass");
      h.removeAttribute("style");
      for (const [k, v] of Object.entries(themeStyle(theme))) h.style.setProperty(k, String(v));
      d.querySelector(".m-bar")?.classList.toggle("m-float", ui === "liquid");
      this.describe();
    }
    describe() {
      if (!this.about) return;
      const id = this.hover.ui ?? this.picker.getState().appearance.ui;
      const s = this.picker.styles().find((x) => x.id === id);
      this.about.replaceChildren();
      if (s) this.about.append(el3("b", { textContent: `${s.label}.` }), ` ${s.description}${s.isAuto ? ` On this device that is ${this.picker.device().name}.` : ""}`);
    }
    setHover(p) {
      this.hover = { ...this.hover, ...p };
      this.drawPreview();
    }
    /** A small generic app: a top bar, a list of pages, tiles, a card of rows, a menu and a bar with a slider. It names no app. */
    mock(d) {
      if (this.shape === "tall") return this.mockTall(d);
      const m = (tag, cls = "", text) => {
        const n = d.createElement(tag);
        if (cls) n.className = cls;
        if (text) n.textContent = text;
        return n;
      };
      const top = m("div", "bt-top m-top");
      top.append(m("span", "m-name", "App"), m("div", "input m-search", "Search"), m("span", "btn btn-accent", "Add"));
      const side = m("div", "bt-side bt-shell m-side");
      ["Home", "Library", "Explore", "Stats"].forEach((p, i) => {
        const n = m("span", "bt-nav", p);
        if (i === 1) n.setAttribute("aria-current", "page");
        side.append(n);
      });
      const btns = m("div", "m-btns");
      btns.append(m("span", "btn btn-accent", "Open"), m("span", "btn", "Share"));
      const head = m("div", "m-head");
      head.append(m("h2", "", "Library"), btns);
      const grid2 = m("div", "m-grid");
      ["First", "Second", "Third", "Fourth"].forEach((t, i) => {
        const cover = m("div", "m-cover");
        cover.style.background = `linear-gradient(135deg, ${COVERS[i]}, ${COVERS[(i + 1) % 4]}99)`;
        const c = m("div");
        c.append(cover, m("div", "m-cap", t));
        grid2.append(c);
      });
      const card = m("div", "card");
      [["First item", "A short note", "9.4"], ["Second item", "Another note", "8.7"]].forEach(([t, s, n], i) => {
        const text = m("div", "m-grow");
        text.append(m("div", "", t), m("div", "m-small", s));
        const row = m("div", i === 0 ? "bt-row bt-row-current" : "bt-row");
        row.append(text, m("span", "chip", "Tag"), m("span", "m-num", n));
        card.append(row);
      });
      const body = m("div", "m-body");
      body.append(head, grid2, card);
      const menu = m("div", "bt-menu");
      ["Open", "Add to list", "Edit"].forEach((t) => menu.append(m("div", "", t)));
      const mid = m("div", "m-mid");
      mid.append(side, body, menu);
      const art = m("div", "m-art");
      art.style.background = `linear-gradient(135deg, ${COVERS[0]}, ${COVERS[1]})`;
      const now = m("div", "m-now");
      now.append(m("div", "", "First item"), m("div", "m-small", "A short note"));
      const range = m("input", "bt-range");
      range.type = "range";
      range.value = "42";
      range.tabIndex = -1;
      range.style.setProperty("--p", "42%");
      const bar = m("div", "bt-top m-bar");
      bar.append(art, now, range, m("span", "btn btn-accent", "Pause"));
      const root2 = m("div", "tt-mock");
      root2.append(top, mid, bar);
      return root2;
    }
    /** The same generic app as a phone: a top bar, a heading, tiles and a card of rows, and a bottom tab bar. */
    mockTall(d) {
      const m = (tag, cls = "", text) => {
        const n = d.createElement(tag);
        if (cls) n.className = cls;
        if (text) n.textContent = text;
        return n;
      };
      const top = m("div", "bt-top m-top");
      top.append(m("span", "m-name", "App"), m("div", "input m-search", "Search"));
      const head = m("div", "m-head");
      head.append(m("h2", "", "Library"), m("span", "btn btn-accent", "Open"));
      const grid2 = m("div", "m-grid m-grid-2");
      ["First", "Second", "Third", "Fourth"].forEach((t, i) => {
        const cover = m("div", "m-cover");
        cover.style.background = `linear-gradient(135deg, ${COVERS[i]}, ${COVERS[(i + 1) % 4]}99)`;
        const c = m("div");
        c.append(cover, m("div", "m-cap", t));
        grid2.append(c);
      });
      const card = m("div", "card");
      [["First item", "A short note", "9.4"], ["Second item", "Another note", "8.7"], ["Third item", "One more", "8.1"]].forEach(([t, s, n], i) => {
        const text = m("div", "m-grow");
        text.append(m("div", "", t), m("div", "m-small", s));
        const row = m("div", i === 0 ? "bt-row bt-row-current" : "bt-row");
        row.append(text, m("span", "m-num", n));
        card.append(row);
      });
      const body = m("div", "m-body");
      body.append(head, grid2, card);
      const bar = m("div", "bt-tabbar bt-shell m-tabs");
      ["Home", "Library", "Explore", "Stats"].forEach((p, i) => {
        const n = m("span", "bt-tab", p);
        if (i === 1) n.setAttribute("aria-current", "page");
        bar.append(n);
      });
      const root2 = m("div", "tt-mock tt-tall");
      root2.append(top, body, bar);
      return root2;
    }
    // ---- the choices -------------------------------------------------------------------------------------------------------------------
    section(title, sub, ...kids) {
      const s = el3("div", { class: "tt-sec" }, el3("h3", { textContent: title }), sub ? el3("p", { class: "tt-sub", textContent: sub }) : null);
      for (const k of kids) if (k) s.append(k);
      return s;
    }
    tile(label2, selected, onClick, onEnter, onLeave) {
      const b = el3("button", { class: "tt-tile", type: "button" }, el3("span", { textContent: label2 }));
      if (selected) b.append(icon2("check", 14, "tt-check"));
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", String(selected));
      b.addEventListener("click", onClick);
      b.addEventListener("mouseenter", onEnter);
      b.addEventListener("focus", onEnter);
      b.addEventListener("mouseleave", onLeave);
      b.addEventListener("blur", onLeave);
      return b;
    }
    lookSection() {
      const p = this.picker, cur = p.getState().appearance;
      const grid2 = el3("div", { class: "tt-tiles", role: "radiogroup" });
      grid2.setAttribute("aria-label", "Look");
      grid2.addEventListener("mouseleave", () => this.setHover({ ui: null }));
      for (const s of p.styles()) grid2.append(this.tile(s.label, s.id === legacyUi(cur.ui), () => this.changed({ ui: s.id }), () => this.setHover({ ui: s.id }), () => this.setHover({ ui: null })));
      const ui = effectiveUi(cur.ui);
      const glass = ui === "liquid" ? this.glassRow(cur.glass ?? "real") : null;
      return this.section("Look", "The shape, type and motion of everything. Hover to preview, click to keep.", grid2, glass, this.matchingButton());
    }
    glassRow(v) {
      const sw = el3("button", { class: "tt-pill", type: "button" });
      sw.setAttribute("role", "switch");
      sw.setAttribute("aria-checked", String(v === "real"));
      sw.setAttribute("aria-label", "Real glass");
      for (const g of ["clear", "real"]) sw.append(el3("span", { class: v === g ? "tt-on" : "", textContent: g === "clear" ? "Clear glass" : "Real glass" }));
      sw.addEventListener("click", () => this.changed({ glass: v === "real" ? "clear" : "real" }));
      return el3("div", { class: "tt-row" }, sw);
    }
    /** Some looks come with colours made for them. The button names no colour: colours have no names. */
    matchingButton() {
      const m = this.picker.matchingTheme();
      if (!m || m === this.picker.getState().appearance.theme) return null;
      const b = el3("button", { class: "tt-follow", type: "button", textContent: "Use the colours made for this look" });
      b.addEventListener("click", () => {
        this.hover = { theme: null, ui: null };
        this.picker.useMatchingTheme();
        this.dispatchEvent(new CustomEvent("tt-change", { detail: this.picker.getState().appearance, bubbles: true }));
      });
      b.addEventListener("mouseenter", () => this.setHover({ theme: m }));
      b.addEventListener("focus", () => this.setHover({ theme: m }));
      b.addEventListener("mouseleave", () => this.setHover({ theme: null }));
      b.addEventListener("blur", () => this.setHover({ theme: null }));
      return el3("div", { class: "tt-row" }, b);
    }
    colourSection() {
      const p = this.picker, cur = p.getState().appearance;
      const all = p.themes();
      const tone = this.tone ?? (resolveTheme(cur.theme).dark === false ? "light" : "dark");
      const flip = () => {
        const next = tone === "dark" ? "light" : "dark";
        this.tone = next;
        const twin = all.find((t) => t.id === cur.theme)?.pair;
        if (twin && all.find((t) => t.id === twin)?.dark === (next === "dark")) this.changed({ theme: twin });
        else this.render();
      };
      const sw = el3("button", { class: "tt-pill", type: "button" });
      sw.setAttribute("role", "switch");
      sw.setAttribute("aria-checked", String(tone === "light"));
      sw.setAttribute("aria-label", "Light colours");
      for (const t of ["dark", "light"]) sw.append(el3("span", { class: tone === t ? "tt-on" : "" }, icon2(t === "dark" ? "moon" : "sun"), t === "dark" ? "Dark" : "Light"));
      sw.addEventListener("click", flip);
      const follow = el3("button", { class: "tt-follow", type: "button", textContent: "Follow my device's light or dark" });
      follow.setAttribute("aria-pressed", String(!!cur.follow || cur.theme === "system"));
      follow.addEventListener("click", () => this.changed({ follow: !(cur.follow || cur.theme === "system"), ...cur.theme === "system" ? { theme: all.find((t) => t.dark === prefersDark() && t.colors)?.id ?? cur.theme } : {} }));
      const wrap = el3("div", { class: "tt-swatches", role: "radiogroup" });
      wrap.setAttribute("aria-label", "Colours");
      wrap.addEventListener("mouseleave", () => this.setHover({ theme: null }));
      all.filter((t) => !!t.colors && t.dark === (tone === "dark")).forEach((t, i) => wrap.append(this.swatch(t, i + 1, t.id === cur.theme)));
      return this.section("Colours", "Any colour works with any look.", el3("div", { class: "tt-row" }, sw, follow), wrap);
    }
    /** A round swatch with no text and no name: the colour's background and accent. */
    swatch(t, n, selected) {
      const b = el3("button", { class: "tt-swatch", type: "button" });
      b.setAttribute("role", "radio");
      b.setAttribute("aria-label", `Colour ${n}`);
      b.setAttribute("aria-checked", String(selected));
      b.dataset.theme = t.id;
      b.style.setProperty("--sw-a", t.colors.bg);
      b.style.setProperty("--sw-b", t.colors.accent);
      b.addEventListener("click", () => this.changed({ theme: t.id }));
      b.addEventListener("mouseenter", () => this.setHover({ theme: t.id }));
      b.addEventListener("focus", () => this.setHover({ theme: t.id }));
      b.addEventListener("blur", () => this.setHover({ theme: null }));
      return b;
    }
    wallpaperSection() {
      const p = this.picker, a = p.getState().appearance;
      const on6 = el3("input", { type: "checkbox", checked: !!a.wallpaper });
      on6.addEventListener("change", () => this.changed({ wallpaper: on6.checked }));
      const check2 = el3("label", { class: "tt-inline" }, on6, "Show a wallpaper");
      const pct = Math.round((a.wallpaperDarkness ?? 0.3) * 100);
      const value = el3("span", { class: "tt-hint", textContent: `${pct}%` });
      const dark = el3("input", { type: "range", min: "0", max: "90", value: String(pct), class: "bt-range bt-hit" });
      dark.style.setProperty("--p", `${pct / 90 * 100}%`);
      dark.setAttribute("aria-label", "Wallpaper darkness");
      dark.addEventListener("input", () => {
        const v = Number(dark.value);
        value.textContent = `${v}%`;
        dark.style.setProperty("--p", `${v / 90 * 100}%`);
        this.busy = true;
        this.changed({ wallpaperDarkness: v / 100 });
        this.busy = false;
      });
      const file = el3("input", { type: "file", accept: "image/*", hidden: true });
      file.addEventListener("change", async () => {
        const f = file.files?.[0];
        if (!f) return;
        try {
          await p.wallpaper.setCustom(f);
          this.message = "";
        } catch (e) {
          this.message = e instanceof Error ? e.message : "Could not load that image";
          this.render();
        }
      });
      const load = el3("label", { class: "btn" }, p.wallpaper.hasCustom() ? "Choose another picture" : "Use my own picture", file);
      const row = el3("div", { class: "tt-row" }, load);
      if (p.wallpaper.hasCustom()) {
        const own = el3("button", { class: "btn", type: "button", textContent: a.wallpaperCustom ? "Use the theme wallpaper" : "Use my picture" });
        own.addEventListener("click", () => this.changed({ wallpaperCustom: !a.wallpaperCustom }));
        const rm = el3("button", { class: "btn", type: "button", textContent: "Remove my picture" });
        rm.addEventListener("click", () => p.wallpaper.clearCustom());
        row.append(own, rm);
      }
      return this.section(
        "Wallpaper",
        null,
        check2,
        a.wallpaper ? el3("label", { class: "tt-field" }, el3("span", {}, "Darkness", value), dark) : null,
        a.wallpaper ? row : null,
        this.message ? el3("p", { class: "tt-hint", textContent: this.message }) : null
      );
    }
    updatesSection() {
      const p = this.picker, v = p.version();
      const status = el3("span", { class: "tt-hint", textContent: `${v.origin === "downloaded" ? "Downloaded" : "Built-in"} themes ${v.hash}` });
      const btn2 = el3("button", { class: "btn", type: "button", textContent: "Check for newer themes" });
      btn2.addEventListener("click", async () => {
        btn2.disabled = true;
        status.textContent = "Checking\u2026";
        const r = await p.checkForUpdates();
        status.textContent = r.message;
        btn2.disabled = false;
      });
      return this.section("Theme updates", null, el3("div", { class: "tt-row" }, btn2, status));
    }
  };
  function definePicker() {
    if (typeof customElements === "undefined" || customElements.get("turbo-themes-picker")) return;
    customElements.define("turbo-themes-picker", TurboThemesPicker);
  }

  // engine/src/index.ts
  var source2 = githubSource();
  var last2 = null;
  var subscribed = false;
  var persisting = false;
  var appearanceListeners = /* @__PURE__ */ new Set();
  var DEFAULT_EVERY = 6 * 60 * 60 * 1e3;
  function start(o = {}) {
    setOptions({ ...o.storagePrefix ? { storagePrefix: o.storagePrefix } : {}, ...o.fonts ? { fonts: o.fonts } : {}, ...o.lens !== void 0 ? { lens: o.lens } : {} });
    if (o.host) setHostInfo(o.host);
    if (o.source !== void 0) source2 = o.source;
    const stored = loadStored();
    if (stored) installBundle(stored, "downloaded");
    else installBundle(BUILTIN, "builtin");
    void startStoredEffects();
    persisting = !!o.persist;
    const saved = persisting ? readSaved() : null;
    const initial = saved ?? o.appearance ?? (persisting ? defaultLook() : void 0);
    if (initial) {
      last2 = initial;
      applyAppearance(initial);
    }
    if (typeof window !== "undefined") watchSystemTheme(() => last2 ?? defaultLook());
    if (!subscribed) {
      subscribed = true;
      subscribe(() => {
        if (last2) applyAppearance(last2);
      });
    }
    const update = async () => {
      if (!source2) return { status: "failed", message: "Online updates are switched off in this app." };
      return checkForUpdates(source2);
    };
    if (o.autoUpdate !== false && source2 && typeof window !== "undefined") {
      const every = o.checkEveryMs ?? DEFAULT_EVERY;
      const run2 = () => {
        if (checkDue(every)) void update();
      };
      if (typeof requestIdleCallback === "function") requestIdleCallback(run2, { timeout: 5e3 });
      else setTimeout(run2, 2e3);
      window.addEventListener("online", run2);
    }
    const engine2 = {
      apply(a) {
        last2 = a;
        applyAppearance(a);
        if (persisting) safeSet(storageKey("appearance"), JSON.stringify(a));
        appearanceListeners.forEach((fn) => fn(a));
      },
      appearance: () => last2 ?? defaultLook(),
      preview(a) {
        const t = a ?? last2;
        if (t) applyAppearance(t);
      },
      onAppearance(fn) {
        appearanceListeners.add(fn);
        return () => {
          appearanceListeners.delete(fn);
        };
      },
      picker: () => createPicker(engine2),
      update,
      resetToBuiltin() {
        forgetStored();
        forgetEffects();
        installBundle(BUILTIN, "builtin");
      },
      setSource(s) {
        source2 = s;
      },
      packs: {
        list: listPacks,
        async add(input, token) {
          const ref = parsePackRef(input);
          if (!ref) return { ok: false, message: "That does not look like a GitHub repository (use owner/repo)." };
          const r = await installPack(token ? { ...ref, token } : ref, currentBundle().catalog);
          if (r.ok) reinstall();
          return r;
        },
        remove(repo) {
          const ok = removePack(repo);
          if (ok) reinstall();
          return ok;
        },
        async refresh(token) {
          const out2 = [];
          for (const p of listPacks()) out2.push(await installPack({ repo: p.repo, ref: p.ref, dir: p.dir, ...token ? { token } : {} }, currentBundle().catalog));
          reinstall();
          return out2;
        }
      },
      version: () => ({ hash: currentBundle().manifest.hash, built: currentBundle().manifest.built, origin: bundleSource(), checkedAt: lastChecked(), source: source2 ? source2.describe : "off" })
    };
    globalThis.__turbothemesEngine = engine2;
    if (o.picker) definePicker();
    return engine2;
  }
  var getEngine = () => {
    const e = globalThis.__turbothemesEngine;
    if (!e) throw new Error("turbothemes: call start() before using <turbo-themes-picker>.");
    return e;
  };
  function readSaved() {
    try {
      const a = JSON.parse(safeGet(storageKey("appearance")) ?? "null");
      return a && typeof a.theme === "string" && typeof a.ui === "string" ? { ...a, ui: legacyUi(a.ui) } : null;
    } catch {
      return null;
    }
  }
  return __toCommonJS(index_exports);
})();
