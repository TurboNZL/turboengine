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
    OFFICIAL_PACKS: () => OFFICIAL_PACKS,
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
      group: spec.group ?? "colour",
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
      ...s.palettes.map((p) => ({ id: p.id, label: p.label, dark: p.dark, note: p.note, group: p.group, pair: s.pairs.get(p.id) }))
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
  var effectiveUi = (ui) => ui === "auto" ? config().defaults.ui : ui;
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
  var builtin_default = { "manifest": { "apiVersion": 2, "hash": "rdifth50xt", "built": "2026-12-10T07:45:40.327Z", "files": { "catalog": "themes.json", "css": "themes.css" } }, "catalog": { "apiVersion": 2, "palettes": [{ "id": "purple", "label": "Purple", "mode": "dark", "bg": [270, 20, 7], "primary": [271, 91, 65], "motif": "waves", "group": "own", "pair": "purple-light", "note": "TurboMusic's own look, dark: the logo's purple note on near-black", "order": 2 }, { "id": "coral", "label": "Coral", "mode": "dark", "bg": [200, 22, 9], "primary": [11, 84, 64], "motif": "dots", "group": "own", "pair": "coral-light", "note": "TurboPantry's own look, dark: deep enamel blue-slate with a tomato-coral accent (chosen to be easy on the eyes in a kitchen at night, not copied from the logo)", "order": 4 }, { "id": "blue", "label": "Blue", "mode": "dark", "bg": [232, 16, 8], "primary": [221, 83, 62], "motif": "dots", "group": "own", "pair": "blue-light", "note": "TurboConfig Loader's own look, dark: control-room graphite with a studio-blue accent, calm enough to leave open next to OBS", "order": 5 }, { "id": "purple-light", "label": "Purple light", "mode": "light", "bg": [270, 30, 97], "primary": [271, 81, 53], "motif": "waves", "group": "own", "pair": "purple", "note": "TurboMusic's own look, light", "order": 22 }, { "id": "blue-light", "label": "Blue light", "mode": "light", "bg": [220, 25, 97], "primary": [222, 75, 42], "motif": "dots", "group": "own", "pair": "blue", "note": "TurboConfig Loader's own look, light: cool paper with a deeper studio blue", "order": 23 }, { "id": "coral-light", "label": "Coral light", "mode": "light", "bg": [38, 42, 96], "primary": [9, 72, 44], "motif": "dots", "group": "own", "pair": "coral", "note": "TurboPantry's own look, light: warm linen paper with a deep tomato accent", "order": 24 }, { "id": "cyan", "label": "Cyan", "mode": "dark", "bg": [0, 0, 0], "primary": [190, 90, 50], "motif": "stars", "step": 1.4, "group": "colour", "order": 130, "pair": "cyan-light" }, { "id": "violet", "label": "Violet", "mode": "dark", "bg": [240, 21, 11], "primary": [267, 84, 78], "fg": "226 64% 88%", "mutedFg": "228 24% 72%", "motif": "hills", "step": 1.1, "group": "colour", "order": 160, "pair": "violet-light" }, { "id": "neon-green", "label": "Neon green", "mode": "dark", "bg": "#04150a", "primary": "#35ff74", "onPrimary": "141 68% 5%", "fg": "#35ff74", "mutedFg": "#1fb350", "motif": "grid", "overrides": { "card": "#072214", "secondary": "#0a2e1a", "muted": "#0a2e1a", "accent": "#0f3d22", "border": "#12652f", "input": "#0a2e1a" }, "group": "inspired", "order": 380, "pair": "neon-green-light" }, { "id": "orange", "label": "Orange", "mode": "dark", "bg": "#000000", "primary": "#ee4d22", "onPrimary": "0 0% 100%", "fg": "#ffffff", "mutedFg": "#9a9a9a", "motif": "waves", "overrides": { "card": "#0f0f0f", "secondary": "#1a1a1a", "muted": "#1a1a1a", "accent": "#2a2a2a", "border": "#262626", "input": "#1d1d1d" }, "group": "inspired", "order": 410, "pair": "orange-light" }, { "id": "lavender-light", "label": "Lavender light", "mode": "light", "bg": "#fef7ff", "primary": "#6750a4", "fg": "#1d1b20", "mutedFg": "#49454f", "motif": "dots", "overrides": { "card": "#f7f2fa", "secondary": "#e8def8", "muted": "#ece6f0", "accent": "#e8def8", "border": "#cac4d0", "input": "#79747e" }, "group": "platform", "order": 510, "pair": "lavender" }, { "id": "lavender", "label": "Lavender", "mode": "dark", "bg": "#141218", "primary": "#d0bcff", "onPrimary": "#381e72", "fg": "#e6e0e9", "mutedFg": "#cac4d0", "motif": "dots", "overrides": { "card": "#211f26", "secondary": "#4a4458", "muted": "#2b2930", "accent": "#4a4458", "border": "#49454f", "input": "#938f99" }, "group": "platform", "order": 520, "pair": "lavender-light" }, { "id": "yellow", "label": "Yellow", "mode": "dark", "bg": "#0a0a0a", "primary": "#ffff64", "onPrimary": "0 0% 0%", "fg": "#ffffff", "mutedFg": "#a0a0a0", "motif": "dots", "overrides": { "card": "#141414", "secondary": "#1e1e1e", "muted": "#1e1e1e", "accent": "#2a2a2a", "border": "#2c2c2c", "input": "#ffffff" }, "group": "inspired", "order": 540, "pair": "yellow-light" }, { "id": "green", "label": "Green", "mode": "dark", "bg": "#000000", "primary": "#1ed760", "onPrimary": "0 0% 0%", "fg": "#ffffff", "mutedFg": "#b3b3b3", "motif": "waves", "overrides": { "card": "#121212", "secondary": "#1f1f1f", "muted": "#1f1f1f", "accent": "#2a2a2a", "border": "#2a2a2a", "input": "#242424" }, "group": "inspired", "order": 550, "pair": "green-light" }, { "id": "red", "label": "Red", "mode": "dark", "bg": "#0f0f0f", "primary": "#ff0033", "onPrimary": "0 0% 100%", "fg": "#f1f1f1", "mutedFg": "#aaaaaa", "motif": "rays", "overrides": { "card": "#0f0f0f", "secondary": "#272727", "muted": "#272727", "accent": "#3f3f3f", "border": "#303030", "input": "#121212" }, "group": "inspired", "order": 560, "pair": "red-light" }, { "id": "cyan-light", "label": "Cyan light", "bg": [190, 30, 97], "primary": [190, 90, 34], "motif": "stars", "mode": "light", "group": "colour", "pair": "cyan", "order": 1130 }, { "id": "violet-light", "label": "Violet light", "bg": [267, 40, 97], "primary": [267, 60, 48], "motif": "hills", "mode": "light", "group": "colour", "pair": "violet", "order": 1160 }, { "id": "neon-green-light", "label": "Neon green light", "bg": "#f1fff5", "primary": "#0c8a36", "fg": "#04150a", "onPrimary": "0 0% 100%", "motif": "grid", "mode": "light", "group": "inspired", "pair": "neon-green", "order": 1380 }, { "id": "orange-light", "label": "Orange light", "bg": "#f5f5f5", "primary": "#d63e14", "fg": "#111111", "onPrimary": "0 0% 100%", "motif": "waves", "mode": "light", "group": "inspired", "pair": "orange", "order": 1410 }, { "id": "yellow-light", "label": "Yellow light", "bg": "#ffffff", "primary": "#ffee3a", "fg": "#0a0a0a", "onPrimary": "0 0% 0%", "motif": "dots", "mode": "light", "group": "inspired", "pair": "yellow", "order": 1540 }, { "id": "green-light", "label": "Green light", "bg": "#ffffff", "primary": "#169c46", "fg": "#121212", "onPrimary": "0 0% 100%", "motif": "waves", "mode": "light", "group": "inspired", "pair": "green", "order": 1550 }, { "id": "red-light", "label": "Red light", "bg": "#ffffff", "primary": "#e6002e", "fg": "#0f0f0f", "onPrimary": "0 0% 100%", "motif": "rays", "mode": "light", "group": "inspired", "pair": "red", "order": 1560 }], "styles": [{ "id": "liquid", "label": "Liquid Glass", "description": "Apple's Liquid Glass: translucent floating bars that bend the light behind them, rim highlights, springy press and morphing menus.", "font": "SF Pro", "effects": ["liquid-glass"], "order": 120 }, { "id": "holo", "label": "Wired", "description": "Ice Cream Sandwich to KitKat: black and cyan, square flat controls, an action bar with a blue rule, underlined tabs and fields, blue-titled dialogs in Roboto.", "font": "Roboto", "fonts": [{ "package": "roboto", "weights": [400, 500, 700] }], "order": 130 }, { "id": "zune", "label": "Groove", "description": "Black with huge light lowercase titles, boxless content, white outlined controls and one orange accent that marks where you are.", "font": "Segoe UI Light", "fonts": [{ "package": "open-sans", "weights": [300] }], "order": 230 }, { "id": "spotify", "label": "Jam", "description": "Black canvas with floating rounded dark panels, bold muted navigation, green pill buttons, tiles that lighten on hover and a white round play button.", "font": "Figtree", "fonts": [{ "package": "albert-sans", "weights": [400, 500, 600, 700, 800] }], "order": 280 }, { "id": "ytmusic", "label": "Play", "description": "Flat near-black pages, pill chips and search, rounded thumbnails, a rounded grey highlight on the current page and a red progress bar.", "font": "Roboto", "fonts": [{ "package": "roboto", "weights": [400, 500, 700] }], "order": 290 }, { "id": "expressive", "label": "Expressive", "effects": ["m3e-slider"], "description": "Material 3 Expressive: oversized rounded shapes that squash to a square on press, springy motion, chunky controls, bold type and strong tonal colour in Roboto Flex-style weights.", "font": "Roboto", "fonts": [{ "package": "roboto", "weights": [400, 500, 700] }], "order": 330 }], "config": { "defaults": { "theme": "purple", "ui": "liquid" }, "system": { "dark": "purple", "light": "purple-light" }, "choices": { "theme": [{ "id": "system", "label": "System", "note": "Follows your device" }], "ui": [] }, "fallbackDevice": { "name": "Liquid Glass", "ui": "liquid", "light": "purple-light", "dark": "purple" }, "devices": [] } }, "css": `[data-ui=liquid]{--wf-order: -1}[data-ui=liquid] .bt-wf{padding-left:.75rem}[data-ui=liquid] .bt-wf-title{text-align:center;margin-right:3.6rem}[data-ui=liquid] .bt-wf-btns{gap:8px}[data-ui=liquid] .bt-wf-close{order:-1}[data-ui=liquid] .bt-wf-btn{--wf-r: 9999px;position:relative;width:12px;height:12px;padding:0;color:transparent;--wf-glyph: #995700;--wf-border: .5px solid #e1a73e;--wf-bg: #febc2e;--wf-hover: #febc2e;--wf-active: #c49a22}[data-ui=liquid] .bt-wf-btn[aria-label=Maximise],[data-ui=liquid] .bt-wf-btn[aria-label=Restore]{--wf-glyph: #006500;--wf-border: .5px solid #2dac2f;--wf-bg: #28c840;--wf-hover: #28c840;--wf-active: #1f9a30}[data-ui=liquid] .bt-wf-close{--wf-glyph: #4d0000;--wf-border: .5px solid #e2463f;--wf-bg: #ff5f57;--wf-close-hover: #ff5f57;--wf-close-active: #bf4943}[data-ui=liquid] .bt-wf-btn svg{display:none}[data-ui=liquid] .bt-wf-btn:after{content:"";position:absolute;inset:0;margin:auto;width:8px;height:8px;background:var(--wf-glyph);opacity:0;transition:opacity .08s;-webkit-mask:var(--glyph) center / contain no-repeat;mask:var(--glyph) center / contain no-repeat}[data-ui=liquid] .bt-wf-btns:hover .bt-wf-btn:after,[data-ui=liquid] .bt-wf-btns:focus-within .bt-wf-btn:after{opacity:.85}[data-ui=liquid] .bt-wf-btn{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M1 4h6' stroke='%23000' stroke-width='1.2' stroke-linecap='round'/%3E%3C/svg%3E")}[data-ui=liquid] .bt-wf-close{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M1.3 1.3l5.4 5.4M6.7 1.3L1.3 6.7' stroke='%23000' stroke-width='1.2' stroke-linecap='round'/%3E%3C/svg%3E")}[data-ui=liquid] .bt-wf-btn[aria-label=Maximise]{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M.8 .8h3.6L.8 4.4zM7.2 7.2H3.6l3.6-3.6z'/%3E%3C/svg%3E")}[data-ui=liquid] .bt-wf-btn[aria-label=Restore]{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M1 4.2h2.8V1.4zM7 3.8H4.2v2.8z'/%3E%3C/svg%3E")}[data-ui=liquid]{--radius: 22px;--ctl-r: 9999px;--card-r: 24px;--win-r: 34px;--menu-r: 24px;--nav-r: 18px;--in-r: 14px;--in-px: .9rem;--font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Inter", system-ui, sans-serif;--dur: .18s;--ease: cubic-bezier(.32, .72, 0, 1);--spring: cubic-bezier(.34, 1.56, .64, 1);--lg-fill: hsl(var(--surface) / .34);--lg-fill-strong: hsl(var(--surface) / .6);--lg-window-fill: hsl(var(--surface) / .95);--lg-sheen: linear-gradient(140deg, rgb(255 255 255 / .14), rgb(255 255 255 / .015) 44%, rgb(255 255 255 / .06));--lg-shadow: 0 12px 38px rgb(0 0 0 / .36), 0 2px 8px rgb(0 0 0 / .24);--lg-rim: inset 0 0 0 .5px rgb(255 255 255 / .14);--lg-blur: 14px;--lg-blur-sm: 8px;--lg-sat: 1.7;--lg-bright: 1.05;--lg-dim: transparent;--lg-hover: rgb(255 255 255 / .12);--lg-press: rgb(255 255 255 / .2);--btn-fg: inherit;--btn-weight: 600;--in-bg: hsl(var(--raised) / .5);--in-border: .5px solid rgb(255 255 255 / .14);--in-shadow: inset 0 1px 2px rgb(0 0 0 / .18);--in-hover-border: rgb(255 255 255 / .28);--in-focus-border: hsl(var(--accent));--in-focus-shadow: 0 0 0 4px hsl(var(--accent) / .32);--card-bg: hsl(var(--surface) / .46);--card-border: .5px solid rgb(255 255 255 / .1);--card-shadow: 0 6px 24px rgb(0 0 0 / .16);--backdrop: rgb(0 0 0 / .34);--dialog-anim: lg-open .38s cubic-bezier(.22, 1, .36, 1) both;--menu-anim: lg-menu .3s cubic-bezier(.22, 1, .36, 1) both;--tb-bg: transparent;--tb-border: 0 solid transparent;--tb-pad: 1.2rem 1.5rem .4rem;--tb-size: 1.2rem;--tb-weight: 700;--close-size: 2rem;--close-pad: 0;--close-bg: rgb(255 255 255 / .13);--close-r: 9999px;--close-hover-bg: rgb(255 255 255 / .24);--bar-border: .5px solid rgb(255 255 255 / .1);--row-hover: rgb(255 255 255 / .07);--row-current: hsl(var(--accent) / .16);--nav-hover-bg: rgb(255 255 255 / .08);--nav-active-fg: hsl(var(--fg));--rng-appearance: none;--rng-h: 6px;--rng-track: rgb(255 255 255 / .2);--rng-fill: hsl(var(--accent));--rng-tw: 1.75rem;--rng-th: 1.1rem;--rng-tr: 9999px;--rng-thumb: linear-gradient(#fff, #eceef4);--rng-ts: 0 2px 8px rgb(0 0 0 / .4), inset 0 0 0 .5px rgb(0 0 0 / .1);--chk-size: 1.2rem;--chk-r: 7px;--chk-border: .5px solid rgb(255 255 255 / .3);--chk-bg: linear-gradient(140deg, rgb(255 255 255 / .2), rgb(255 255 255 / .06));--chk-shadow: inset 0 .5px 0 rgb(255 255 255 / .4), 0 1px 3px rgb(0 0 0 / .25);--chk-on-bg: linear-gradient(140deg, hsl(var(--accent) / .95), hsl(var(--accent) / .7));--chk-on-border: hsl(var(--accent) / .6);--chk-focus: 0 0 0 4px hsl(var(--accent) / .32)}[data-ui=liquid][data-mode=light]{--lg-fill: hsl(var(--surface) / .46);--lg-fill-strong: hsl(var(--surface) / .74);--lg-window-fill: hsl(var(--surface) / .95);--lg-sheen: linear-gradient(140deg, rgb(255 255 255 / .6), rgb(255 255 255 / .1) 46%, rgb(255 255 255 / .32));--lg-shadow: 0 12px 34px rgb(40 52 90 / .2), 0 1px 5px rgb(40 52 90 / .14);--lg-rim: inset 0 0 0 .5px rgb(255 255 255 / .75), inset 0 0 0 1px rgb(40 52 90 / .07);--lg-sat: 1.9;--lg-bright: 1.04;--lg-hover: rgb(255 255 255 / .5);--lg-press: rgb(255 255 255 / .75);--in-bg: hsl(var(--surface) / .55);--in-border: .5px solid rgb(0 0 0 / .1);--in-shadow: inset 0 1px 2px rgb(40 52 90 / .1);--in-hover-border: rgb(0 0 0 / .22);--card-bg: hsl(var(--surface) / .62);--card-border: .5px solid rgb(255 255 255 / .7);--card-shadow: 0 6px 22px rgb(40 52 90 / .12);--backdrop: rgb(20 28 50 / .28);--close-bg: rgb(0 0 0 / .07);--close-hover-bg: rgb(0 0 0 / .14);--bar-border: .5px solid rgb(0 0 0 / .08);--row-hover: rgb(0 0 0 / .05);--nav-hover-bg: rgb(0 0 0 / .05);--rng-track: rgb(0 0 0 / .14);--rng-thumb: linear-gradient(#fff, #f4f5f9);--chk-border: .5px solid rgb(0 0 0 / .25);--chk-bg: linear-gradient(140deg, #fff, rgb(255 255 255 / .5))}html[data-glass=clear][data-ui=liquid]{--lg-fill: hsl(var(--surface) / .05);--lg-fill-strong: hsl(var(--surface) / .2);--lg-window-fill: hsl(var(--surface) / .62);--lg-blur: 2px;--lg-blur-sm: 1px;--lg-sat: 1.25;--lg-bright: 1;--lg-dim: rgb(0 0 0 / .22)}html[data-glass=clear][data-ui=liquid][data-mode=light]{--lg-dim: rgb(0 0 0 / .12)}html.lg-inactive[data-ui=liquid]{--lg-sat: 1.05;--lg-blur: 12px;--lg-shadow: 0 6px 18px rgb(0 0 0 / .18)}html.lg-inactive[data-ui=liquid] .bt-shell{opacity:.86}html[data-ui=liquid]:not([data-wallpaper=on]) body{background-color:hsl(var(--bg));background-attachment:fixed;background-image:radial-gradient(60rem 40rem at 6% -8%,hsl(var(--accent) / .4),transparent 62%),radial-gradient(52rem 38rem at 98% 6%,hsl(var(--top) / .3),transparent 60%),radial-gradient(56rem 40rem at 62% 112%,hsl(var(--bad) / .18),transparent 62%),radial-gradient(40rem 30rem at 30% 60%,hsl(var(--good) / .1),transparent 60%)}html[data-ui=liquid][data-mode=light]:not([data-wallpaper=on]) body{background-image:radial-gradient(60rem 40rem at 6% -8%,hsl(var(--accent) / .46),transparent 62%),radial-gradient(52rem 38rem at 98% 6%,hsl(var(--top) / .38),transparent 60%),radial-gradient(56rem 40rem at 62% 112%,hsl(var(--bad) / .22),transparent 62%),radial-gradient(40rem 30rem at 30% 60%,hsl(var(--good) / .16),transparent 60%)}:is(html,div)[data-ui=liquid] .bt-side,:is(html,div)[data-ui=liquid] .bt-player,:is(html,div)[data-ui=liquid] .bt-tabbar,:is(html,div)[data-ui=liquid] .bt-menu,:is(html,div)[data-ui=liquid] .bt-window{background:var(--lg-spec, none) center / 100% 100% no-repeat,var(--lg-sheen),var(--lg-fill);-webkit-backdrop-filter:blur(var(--lg-blur)) saturate(var(--lg-sat));backdrop-filter:blur(var(--lg-blur)) var(--lg-filter, saturate(1)) saturate(var(--lg-sat)) brightness(var(--lg-bright));border:0;box-shadow:var(--lg-shadow),var(--lg-rim),inset 0 0 0 999px var(--lg-dim)}:is(html,div)[data-ui=liquid] .bt-window{background:var(--lg-spec, none) center / 100% 100% no-repeat,var(--lg-sheen),var(--lg-window-fill, var(--lg-fill-strong));box-shadow:0 30px 80px #00000073,0 4px 14px #00000040,var(--lg-rim),inset 0 0 0 999px var(--lg-dim)}:is(html,div)[data-ui=liquid] .bt-backdrop{animation:bt-fade .3s ease-out both}:is(html,div)[data-ui=liquid] .bt-menu{padding:6px;background:var(--lg-spec, none) center / 100% 100% no-repeat,var(--lg-sheen),var(--lg-fill-strong)}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]){width:100%;border-radius:calc(var(--menu-r) - 8px);padding-inline:.8rem}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem]:hover:not(:disabled),[role=menuitem]:focus-visible,[role=option]:hover:not(:disabled),[role=option].bt-select-hi){background:radial-gradient(circle at var(--mx, 50%) var(--my, 50%),var(--lg-press),var(--lg-hover) 70%);color:inherit;box-shadow:inset 0 0 0 .5px #ffffff2e}:is(html,div)[data-ui=liquid] .bt-window .bt-body{background:none}:is(html,div)[data-ui=liquid] .bt-footer{border-top:var(--bar-border)}:is(html,div)[data-ui=liquid] .bt-side.bt-shell{margin:12px 0 12px 12px;border-radius:30px;padding:12px;animation:lg-bar-in .42s var(--ease) both}:is(html,div)[data-ui=liquid] .bt-player.bt-shell{position:fixed;z-index:30;left:12px;right:12px;bottom:12px;border-radius:30px;overflow:hidden}:is(html,div)[data-ui=liquid] .bt-player.bt-shell>div:last-child{padding-block:.4rem}:is(html,div)[data-ui=liquid] .bt-tabbar.bt-shell{position:fixed;z-index:31;left:12px;right:12px;bottom:12px;border-radius:9999px;padding:4px 6px}:is(html,div)[data-ui=liquid] .bt-tab{position:relative;z-index:1;border-radius:9999px;transition:color var(--dur) var(--ease)}:is(html,div)[data-ui=liquid] .bt-tab[aria-current=page]{background:none}:is(html,div)[data-ui=liquid] .bt-ind{display:block;position:absolute;left:0;top:0;z-index:0;pointer-events:none;width:var(--ind-w, 0);height:var(--ind-h, 0);opacity:var(--ind-o, 0);transform:translate3d(var(--ind-x, 0),var(--ind-y, 0),0);border-radius:var(--nav-r);background:var(--lg-sheen),#ffffff21;box-shadow:inset 0 0 0 .5px #ffffff3d,0 2px 10px #00000024;will-change:transform}:is(html,div)[data-ui=liquid] [data-ind-ready]>.bt-ind{transition:transform .42s cubic-bezier(.22,1,.36,1),width .46s var(--spring),height .46s var(--spring),opacity .16s ease}:is(html,div)[data-ui=liquid] .bt-tabbar .bt-ind{border-radius:9999px}[data-ui=liquid][data-mode=light] .bt-ind{background:var(--lg-sheen),#ffffffbf;box-shadow:inset 0 0 0 .5px #0000000f,0 2px 10px #28345a24}@media(min-width:768px){:is(html,div)[data-ui=liquid] .bt-player.bt-shell{left:calc(14rem + 24px)}}@media(max-width:767.98px){:is(html,div)[data-ui=liquid] .bt-player.bt-shell{bottom:calc(12px + 3.9rem)}}:is(html,div)[data-ui=liquid] main{padding-bottom:1.5rem}:is(html,div)[data-ui=liquid] main.has-player{padding-bottom:7.25rem}@media(max-width:767.98px){:is(html,div)[data-ui=liquid] main{padding-bottom:6rem}:is(html,div)[data-ui=liquid] main.has-player{padding-bottom:11.75rem}}:is(html,div)[data-ui=liquid] .bt-top.bt-shell{background:none;border:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;isolation:isolate}:is(html,div)[data-ui=liquid] .bt-scrim{display:block;position:fixed;z-index:5;left:0;right:0;top:0;height:5.25rem;pointer-events:none;background:linear-gradient(hsl(var(--bg) / .7),hsl(var(--bg) / 0));-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);-webkit-mask-image:linear-gradient(#000 55%,transparent);mask-image:linear-gradient(#000 55%,transparent)}:is(html,div)[data-ui=liquid][data-mode=light] .bt-scrim,[data-mode=light] [data-ui=liquid] .bt-scrim{background:linear-gradient(#ffffff80,#fff0)}:is(html,div)[data-ui=liquid] .bt-side.bt-shell{position:relative;z-index:6}:is(html,div)[data-ui=liquid] .bt-top .input{border-radius:9999px;border:0;padding-block:.55rem;background:var(--lg-sheen),var(--lg-fill);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:var(--lg-shadow),var(--lg-rim)}:is(html,div)[data-ui=liquid] .bt-top .input:focus{box-shadow:var(--lg-shadow),0 0 0 1.5px #fff6;border-color:#fff6}:is(html,div)[data-ui=liquid] .btn,:is(html,div)[data-ui=liquid] .btn:hover,:is(html,div)[data-ui=liquid] .btn:active{--lg-btn-fill: var(--lg-fill);background:var(--lg-sheen),var(--lg-btn-fill);border:0;color:inherit;text-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:0 3px 12px #00000029,var(--lg-rim);transition:transform .36s var(--spring),box-shadow .24s var(--ease)}:is(html,div)[data-ui=liquid] .btn:not(.absolute):not(.fixed){position:relative;isolation:isolate}:is(html,div)[data-ui=liquid] .btn:before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;opacity:0;background:radial-gradient(circle at var(--mx, 50%) var(--my, 50%),rgb(255 255 255 / .5),rgb(255 255 255 / .12) 55%,transparent 80%);transition:opacity .26s var(--ease)}:is(html,div)[data-ui=liquid] .btn:hover:before{opacity:.55}:is(html,div)[data-ui=liquid] .btn:active:before{opacity:1;transition-duration:90ms}:is(html,div)[data-ui=liquid] .btn:active{transform:scale(.93);transition:transform .1s ease-out,box-shadow .14s;box-shadow:0 1px 4px #0003,var(--lg-rim)}:is(html,div)[data-ui=liquid] .btn:focus-visible{outline:none;box-shadow:0 0 0 4px hsl(var(--accent) / .4),var(--lg-rim)}:is(html,div)[data-ui=liquid] .btn.btn-accent,:is(html,div)[data-ui=liquid] .btn.btn-accent:hover,:is(html,div)[data-ui=liquid] .btn.btn-accent:active{--lg-btn-fill: linear-gradient(160deg, hsl(var(--accent) / .92), hsl(var(--accent) / .66));color:hsl(var(--accent-fg));box-shadow:0 4px 16px hsl(var(--accent) / .35),0 1px 3px #0003,var(--lg-rim)}:is(html,div)[data-ui=liquid] .btn.btn-ghost:not(:hover):not(:focus-visible):not(:active){background:none;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}:is(html,div)[data-ui=liquid] .btn:disabled{opacity:.4}:is(html,div)[data-ui=liquid] .bt-nav,:is(html,div)[data-ui=liquid] .bt-nav:hover{transition:background-color var(--dur) var(--ease),transform .42s var(--spring)}:is(html,div)[data-ui=liquid] .bt-nav:active{transform:scale(.96)}:is(html,div)[data-ui=liquid] .bt-nav{position:relative;z-index:1}:is(html,div)[data-ui=liquid] .bt-nav[aria-current=page]{background:none;box-shadow:none}:is(html,div)[data-ui=liquid] :is(html,div)[data-ui=liquid] .card{background:var(--lg-sheen),var(--card-bg);border:0;box-shadow:var(--card-shadow),var(--lg-rim),inset 0 .5px #ffffff4d;-webkit-backdrop-filter:none;backdrop-filter:none}:is(html,div)[data-ui=liquid] .card .card{background:var(--lg-sheen),hsl(var(--surface) / .3);-webkit-backdrop-filter:none;backdrop-filter:none}:is(html,div)[data-ui=liquid] textarea.input{border-radius:18px}:is(html,div)[data-ui=liquid] .chip{background:#ffffff1a;box-shadow:inset 0 0 0 .5px #ffffff1f}[data-ui=liquid][data-mode=light] .chip{background:#0000000d;box-shadow:inset 0 0 0 .5px #0000000f}html[data-ui=liquid] ::selection{background:hsl(var(--accent) / .4)}@media(prefers-reduced-transparency:reduce){[data-ui=liquid]{--lg-fill: hsl(var(--surface) / .96);--lg-fill-strong: hsl(var(--surface));--lg-sheen: none;--card-bg: hsl(var(--surface))}:is(html,div)[data-ui=liquid] .bt-side,:is(html,div)[data-ui=liquid] .bt-player,:is(html,div)[data-ui=liquid] .bt-tabbar,:is(html,div)[data-ui=liquid] .bt-menu,:is(html,div)[data-ui=liquid] .bt-window,:is(html,div)[data-ui=liquid] .btn,:is(html,div)[data-ui=liquid] .card,:is(html,div)[data-ui=liquid] .bt-top .input,:is(html,div)[data-ui=liquid] .bt-backdrop{-webkit-backdrop-filter:none;backdrop-filter:none}}[data-ui=liquid]{--player-in: lg-bar-in .42s var(--ease) both;--player-out: lg-bar-out .26s cubic-bezier(.5, 0, .75, 0) both;--player-ms: .26s;--pop-out: lg-menu-out .2s cubic-bezier(.5, 0, .75, 0) both;--pop-ms: .2s}[data-ui=liquid]{--page-in: bt-page-glass .34s cubic-bezier(.22, 1, .36, 1) backwards}:is(html,div)[data-ui=liquid] .bt-cover[data-kind=artist]{border-radius:min(30px,28%)!important}@keyframes lg-open{0%{opacity:0;transform:scale(.72);-webkit-backdrop-filter:none;backdrop-filter:none}38%{opacity:1}68%{transform:scale(1.018)}99%{-webkit-backdrop-filter:none;backdrop-filter:none}to{opacity:1;transform:none;-webkit-backdrop-filter:blur(var(--lg-blur)) saturate(var(--lg-sat));backdrop-filter:blur(var(--lg-blur)) var(--lg-filter, saturate(1)) saturate(var(--lg-sat)) brightness(var(--lg-bright))}}@keyframes lg-menu{0%{opacity:0;transform:scale(.6)}30%{opacity:1}70%{transform:scale(1.012)}to{opacity:1;transform:none}}@keyframes lg-pill{0%{transform:scale(.82);opacity:.2}60%{transform:scale(1.04);opacity:1}to{transform:none}}@keyframes lg-bar-out{0%{opacity:1;transform:none}to{opacity:0;transform:translateY(18px) scale(.97)}}@keyframes lg-bar-in{0%{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}@keyframes lg-menu-out{0%{opacity:1;transform:none}to{opacity:0;transform:scale(.7)}}@keyframes bt-page-glass{0%{opacity:0}to{opacity:1}}:is(html,div)[data-ui=liquid] .bt-menu[data-lens-pending]{visibility:hidden!important;animation-play-state:paused!important}:is(html,div)[data-ui=liquid] .bt-range{--rng-h: 8px;--rng-track: rgb(255 255 255 / .15)}:is(html,div)[data-ui=liquid] .bt-range::-webkit-slider-runnable-track{box-shadow:inset 0 1px 2.5px #00000061,inset 0 -1px #fff3}:is(html,div)[data-ui=liquid] .bt-range::-webkit-slider-thumb{background:linear-gradient(180deg,#fff,#e9ecf4);border:1px solid rgb(255 255 255 / .7);box-shadow:0 4px 12px #00000057,inset 0 1.5px #fffffff2,inset 0 -2px 5px #ffffff47,inset 1.5px 0 2px #fff6,inset -1.5px 0 2px #fff6;transition:transform .38s var(--spring),background .22s var(--ease),box-shadow .22s var(--ease)}:is(html,div)[data-ui=liquid] .bt-range:active::-webkit-slider-thumb{transform:scale(1.2);background:linear-gradient(180deg,#ffffff57,#ffffff1a);-webkit-backdrop-filter:blur(.5px) saturate(2.2) brightness(1.25);backdrop-filter:blur(.5px) saturate(2.2) brightness(1.25);border-color:#ffffff8c;box-shadow:0 6px 16px #00000047,inset 0 1.5px #ffffffe6,inset 0 -2px 6px #ffffff4d,inset 0 0 0 1px #fff6}:is(html,div)[data-ui=liquid] .bt-range::-moz-range-thumb{background:linear-gradient(180deg,#fff,#e9ecf4);border:1px solid rgb(255 255 255 / .7)}:is(html,div)[data-ui=liquid] :is([tabindex="-1"],.bt-popover,.bt-menu,.bt-window,.bt-shell):focus{outline:none}:is(html,div)[data-ui=liquid] :focus-visible{outline:2px solid hsl(var(--accent) / .75);outline-offset:2px}html[data-glass=real][data-ui=liquid]{--lg-bright: 1;--lg-fill: hsl(var(--surface) / .05);--lg-fill-strong: hsl(var(--surface) / .2);--lg-window-fill: hsl(var(--surface) / .62);--lg-blur: 2px;--lg-blur-sm: 1px;--lg-sat: 1.25;--lg-dim: rgb(0 0 0 / .22);--menu-r: 28px;--win-r: 28px;--card-r: 24px;--font: "Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif}html[data-glass=real][data-ui=liquid][data-mode=light]{--lg-dim: rgb(0 0 0 / .12)}html[data-glass=real][data-ui=liquid] .bt-menu{padding:10px 12px;--lg-blur: 1px}html[data-glass=real][data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]){min-height:36px;padding-inline:10px;gap:12px;font-size:13.5px;font-weight:450;border-radius:12px}html[data-glass=real][data-ui=liquid] .bt-menu :is([role=menuitem]:hover:not(:disabled),[role=menuitem]:focus-visible,[role=option]:hover:not(:disabled),[role=option].bt-select-hi){background:var(--lg-hover);box-shadow:none}html[data-glass=real][data-ui=liquid] .bt-menu hr,html[data-glass=real][data-ui=liquid] .bt-menu [role=separator]{margin:6px 10px;border:0;height:1px;background:#ffffff1f}html[data-glass=real][data-ui=liquid][data-mode=light] .bt-menu hr,html[data-glass=real][data-ui=liquid][data-mode=light] .bt-menu [role=separator]{background:#0000001a}html[data-glass=real][data-ui=liquid] .bt-menu [data-destructive],html[data-glass=real][data-ui=liquid] .bt-menu .text-bad{color:#ff6b6b}html[data-glass=real][data-ui=liquid][data-mode=light] .bt-menu [data-destructive],html[data-glass=real][data-ui=liquid][data-mode=light] .bt-menu .text-bad{color:red}html[data-glass=real][data-ui=liquid] .btn,html[data-glass=real][data-ui=liquid] .btn:hover,html[data-glass=real][data-ui=liquid] .btn:active{--lg-btn-fill: rgb(255 255 255 / .13);box-shadow:inset 0 0 0 .5px #ffffff4d,inset 0 1px #ffffff2e,0 1px 2px #00000040}html[data-glass=real][data-ui=liquid][data-mode=light] .btn,html[data-glass=real][data-ui=liquid][data-mode=light] .btn:hover,html[data-glass=real][data-ui=liquid][data-mode=light] .btn:active{--lg-btn-fill: rgb(255 255 255 / .9);box-shadow:0 1px 2px #0000001a,0 6px 18px #00000014,inset 0 0 0 .5px #0000000f}html[data-glass=real][data-ui=liquid] .btn.btn-ghost:not(:hover):not(:focus-visible):not(:active){--lg-btn-fill: transparent;background:none;box-shadow:none}html[data-ui=liquid] .btn:is([aria-expanded=true],[data-open]){transform:scale(.95)}html[data-glass=real][data-ui=liquid] .bt-range{--rng-h: 12px;--rng-tw: 2.6rem;--rng-th: 1.4rem;--rng-track: rgb(255 255 255 / .2)}html[data-glass=real][data-ui=liquid][data-mode=light] .bt-range{--rng-track: rgb(0 0 0 / .12)}html[data-glass=real][data-ui=liquid] .bt-range:not(.bt-range-v)::-webkit-slider-runnable-track{box-shadow:none;background:radial-gradient(circle calc(var(--rng-h) / 2) at var(--p, 0%) 50%,var(--rng-fill) 98%,transparent 100%) no-repeat,linear-gradient(to right,var(--rng-fill) var(--p, 0%),transparent var(--p, 0%)),var(--rng-track)}html[data-glass=real][data-ui=liquid] .bt-range::-webkit-slider-thumb{background:#fff;border:0;box-shadow:0 2px 8px #0000004d,inset 0 0 0 .5px #0000001a}html[data-glass=real][data-ui=liquid] .bt-range:active::-webkit-slider-thumb{transform:scale(1.3);background:var(--lg-thumb-spec, none) center / 100% 100% no-repeat,linear-gradient(180deg,#ffffff1a,#00000047 50%,#ffffff1a);-webkit-backdrop-filter:blur(.4px) saturate(1.5);backdrop-filter:var(--lg-thumb-filter, none) blur(.4px) saturate(1.5) brightness(1.05);box-shadow:0 14px 28px #0000004d,inset 0 0 0 .5px #ffffff80}html[data-glass=real][data-ui=liquid] .btn.btn-accent,html[data-glass=real][data-ui=liquid] .btn.btn-accent:hover,html[data-glass=real][data-ui=liquid] .btn.btn-accent:active,html[data-glass=real][data-ui=liquid][data-mode=light] .btn.btn-accent,html[data-glass=real][data-ui=liquid][data-mode=light] .btn.btn-accent:hover{--lg-btn-fill: linear-gradient(160deg, hsl(var(--accent) / .95), hsl(var(--accent) / .75));color:hsl(var(--accent-fg));box-shadow:inset 0 0 0 .5px #ffffff4d,0 4px 14px hsl(var(--accent) / .3)}html[data-glass=real][data-ui=liquid] .bt-range[data-gs]{background:none!important;box-shadow:none!important}html[data-glass=real][data-ui=liquid] .bt-range[data-gs]::-webkit-slider-runnable-track{background:none!important;box-shadow:none!important}html[data-glass=real][data-ui=liquid] .bt-range[data-gs]::-webkit-slider-thumb{opacity:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important}html[data-glass=real][data-ui=liquid] .bt-range[data-gs]::-moz-range-thumb,html[data-glass=real][data-ui=liquid] .bt-range[data-gs]::-moz-range-track{opacity:0!important;background:none!important}html[data-glass=real][data-ui=liquid] .bt-range[data-gs]:focus{outline:none!important}[data-ui=liquid] input[type=checkbox][data-gc]{background:none!important;border-color:transparent!important;box-shadow:none!important}[data-ui=liquid] input[type=checkbox][data-gc]:after,[data-ui=liquid] input[type=checkbox][data-gc]:before{display:none!important}[data-ui=liquid] input[type=checkbox][data-gc=switch]{width:2.55rem;height:1.2rem;border-radius:9999px}@property --ut{syntax: "<length>"; inherits: false; initial-value: 0px;}@property --ur{syntax: "<length>"; inherits: false; initial-value: 0px;}@property --ub{syntax: "<length>"; inherits: false; initial-value: 0px;}@property --ul{syntax: "<length>"; inherits: false; initial-value: 0px;}@property --urd{syntax: "<length>"; inherits: false; initial-value: 28px;}@property --uy{syntax: "<length>"; inherits: false; initial-value: 0px;}@property --ua{syntax: "<angle>"; inherits: false; initial-value: 0deg;}@property --uo{syntax: "<number>"; inherits: false; initial-value: 0;}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]:not([data-unfold=melt]){clip-path:inset(var(--ut) var(--ur) var(--ub) var(--ul) round var(--urd));translate:0 var(--uy);animation:lg-u-down-a .6s linear(0,.22 5%,.55 12%,.84 20%,1.03 31%,1.05 39%,1.012 53%,.997 68%,1) both,lg-u-down-b .6s linear(0,.4 6%,.8 13%,1.07 24%,1.06 33%,1.01 48%,1) both,lg-u-fade .16s linear both!important}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold][data-up]:not([data-unfold=melt]){animation-name:lg-u-up-a,lg-u-up-b,lg-u-fade!important}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]:not([data-unfold=melt]):after{content:"";position:absolute;inset:var(--ut) var(--ur) var(--ub) var(--ul);border-radius:var(--urd);padding:1.5px;pointer-events:none;z-index:3;background:conic-gradient(from var(--ua),transparent 0 52%,rgb(255 255 255 / .95) 74%,transparent 94%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);opacity:var(--uo);animation:lg-u-rim .76s cubic-bezier(.3,.6,.3,1) both}@keyframes lg-u-down-a{0%{--ut: var(--ut0);--uy: var(--uy0);--ul: var(--ul0);--ur: var(--ur0);--urd: var(--urd0)}to{--ut: 0px;--uy: 0px;--ul: 0px;--ur: 0px;--urd: 28px}}@keyframes lg-u-down-b{0%{--ub: var(--ub0)}to{--ub: 0px}}@keyframes lg-u-up-a{0%{--ub: var(--ub0);--uy: var(--uy0);--ul: var(--ul0);--ur: var(--ur0);--urd: var(--urd0)}to{--ub: 0px;--uy: 0px;--ul: 0px;--ur: 0px;--urd: 28px}}@keyframes lg-u-up-b{0%{--ut: var(--ut0)}to{--ut: 0px}}@keyframes lg-u-fade{0%{opacity:.55}to{opacity:1}}@keyframes lg-u-rim{0%{--ua: 210deg;--uo: .95}70%{--uo: .8}to{--ua: 560deg;--uo: 0}}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>*{animation:lg-item .3s cubic-bezier(.22,1,.36,1) backwards}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>:nth-child(1){animation-delay:.11s}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>:nth-child(2){animation-delay:.14s}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>:nth-child(3){animation-delay:.17s}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>:nth-child(4){animation-delay:.2s}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>:nth-child(5){animation-delay:.23s}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>:nth-child(n+6){animation-delay:.26s}@keyframes lg-item{0%{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold],html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold]>*{animation:none!important}}html[data-ui=liquid][data-glass=real] .btn:active,html[data-ui=liquid][data-glass=real] .btn:is([aria-expanded=true],[data-open]){transform:none}html[data-glass=real][data-ui=liquid] .bt-menu[data-leaving]{pointer-events:none}html[data-glass=real][data-ui=liquid] .bt-menu[data-leaving][data-unfold]:not([data-unfold=melt]){animation:lg-f-down-a .25s cubic-bezier(.4,0,.2,1) both,lg-f-down-b .25s cubic-bezier(.3,0,.15,1) both,lg-f-fade .27s linear both!important}html[data-glass=real][data-ui=liquid] .bt-menu[data-leaving][data-unfold][data-up]:not([data-unfold=melt]){animation-name:lg-f-up-a,lg-f-up-b,lg-f-fade!important}html[data-glass=real][data-ui=liquid] .bt-menu[data-leaving][data-unfold]:not([data-unfold=melt]):after{animation:lg-f-rim .25s ease-in both}html[data-glass=real][data-ui=liquid] .bt-menu[data-leaving]:not([data-unfold]){animation:lg-fold .28s cubic-bezier(.5,0,.75,0) both!important}html[data-glass=real][data-ui=liquid] .bt-menu[data-leaving]>*{animation:lg-item-out .14s ease-in both!important}@keyframes lg-f-down-a{0%{--ut: 0px;--uy: 0px;--ul: 0px;--ur: 0px;--urd: 28px}to{--ut: var(--ut0);--uy: var(--uy0);--ul: var(--ul0);--ur: var(--ur0);--urd: var(--urd0)}}@keyframes lg-f-down-b{0%{--ub: 0px}to{--ub: var(--ub0)}}@keyframes lg-f-up-a{0%{--ub: 0px;--uy: 0px;--ul: 0px;--ur: 0px;--urd: 28px}to{--ub: var(--ub0);--uy: var(--uy0);--ul: var(--ul0);--ur: var(--ur0);--urd: var(--urd0)}}@keyframes lg-f-up-b{0%{--ut: 0px}to{--ut: var(--ut0)}}@keyframes lg-f-fade{0%,80%{opacity:1}to{opacity:.3}}@keyframes lg-f-rim{0%{--ua: 560deg;--uo: 0}30%{--uo: .8}to{--ua: 200deg;--uo: .9}}@keyframes lg-fold{0%{clip-path:inset(0 round 28px);opacity:1}70%{opacity:1}to{clip-path:var(--uf, inset(45% 45% 45% 45% round 20px));opacity:0}}@keyframes lg-item-out{to{opacity:0;filter:blur(4px)}}@media(prefers-reduced-motion:reduce){html[data-glass=real][data-ui=liquid] .bt-menu[data-leaving]{display:none}}html[data-glass=real][data-ui=liquid] .bt-range-v{--rng-tw: 1.6rem;--rng-th: .85rem}html[data-glass=real][data-ui=liquid] .bt-range-v::-webkit-slider-thumb{background:#fff;border:0;box-shadow:0 1px 4px #00000059,inset 0 0 0 .5px #00000014}html[data-glass=real][data-ui=liquid] .bt-range-v::-moz-range-thumb{background:#fff;border:0;box-shadow:0 1px 4px #00000059}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]){position:relative;isolation:isolate;transition:none!important}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]):is(:hover,:focus-visible,.bt-select-hi):not(:disabled){background:transparent!important;box-shadow:none!important}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]):before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--lg-hover);box-shadow:inset 0 0 0 .5px #ffffff24;opacity:0;transition:opacity .28s cubic-bezier(.3,.7,.3,1);pointer-events:none}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]):is(:hover,:focus-visible,.bt-select-hi):not(:disabled):before{opacity:1;transition-duration:.12s}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold=melt]{animation:lg-melt .56s linear(0,.32 8%,.78 18%,1.05 32%,1.035 44%,.992 58%,1.004 74%,1) both!important}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold=melt]>*{animation:lg-item .34s cubic-bezier(.22,1,.36,1) backwards;animation-delay:calc(90ms + var(--i, 0) * 22ms)}html[data-glass=real][data-ui=liquid] .bt-menu[data-unfold=melt]>:nth-child(n){animation-delay:.11s}@keyframes lg-melt{0%{transform:scale(.16,.1);opacity:.35;filter:blur(7px);border-radius:40px}40%{filter:blur(0);opacity:1}to{transform:none;opacity:1;filter:none}}[data-ui=liquid][data-glass=real] .bt-tile{transition:transform .42s cubic-bezier(.34,1.56,.64,1);will-change:transform}@media(hover:hover){[data-ui=liquid][data-glass=real] .bt-tile:hover{transform:translateY(-3px) scale(1.025)}[data-ui=liquid][data-glass=real] .bt-tile:active{transform:scale(.985)}}@media(prefers-reduced-motion:reduce){[data-ui=liquid][data-glass=real] .bt-tile{transition:none}[data-ui=liquid][data-glass=real] .bt-tile:hover{transform:none}}:is(html,div)[data-ui=liquid] .card:has(>.divide-y){background:var(--lg-sheen),color-mix(in srgb,hsl(var(--fg)) 7%,transparent);-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5)}:is(html,div)[data-ui=liquid] .bt-sortctl>.bt-select{background:var(--btn-bg);border:var(--btn-border);box-shadow:var(--btn-shadow)}html[data-ui=liquid] .bt-select,html[data-ui=liquid] .bt-sortctl>.bt-select{background:#ffffff21;border:0;box-shadow:inset 0 0 0 .5px #ffffff4d,inset 0 1px #ffffff2e,0 1px 2px #00000040}html[data-ui=liquid][data-mode=light] .bt-select,html[data-ui=liquid][data-mode=light] .bt-sortctl>.bt-select{background:#ffffffe6;box-shadow:0 1px 2px #0000001a,0 6px 18px #00000014,inset 0 0 0 .5px #0000000f}html[data-ui=liquid] .bt-menu{--lg-fill: hsl(var(--surface) / .5);--lg-fill-strong: hsl(var(--surface) / .5);--lg-blur: 6px}html[data-glass=real][data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]){border-radius:calc(var(--menu-r, 28px) - 10px)}@property --rl{syntax: "<angle>"; inherits: false; initial-value: 0deg;}html[data-ui=liquid] :is(.bt-side,.bt-player,.bt-tabbar).bt-shell:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;padding:1px;background:conic-gradient(from var(--rl),transparent 0deg,rgb(255 255 255 / .55) 40deg,transparent 90deg,transparent 200deg,rgb(255 255 255 / .22) 250deg,transparent 300deg);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);animation:lg-rimlight 9s linear infinite}html[data-ui=liquid][data-mode=light] :is(.bt-side,.bt-player,.bt-tabbar).bt-shell:after{background:conic-gradient(from var(--rl),transparent 0deg,rgb(255 255 255 / .95) 40deg,transparent 90deg,transparent 200deg,rgb(255 255 255 / .5) 250deg,transparent 300deg)}@keyframes lg-rimlight{to{--rl: 360deg}}@media(prefers-reduced-motion:reduce){html[data-ui=liquid] :is(.bt-side,.bt-player,.bt-tabbar).bt-shell:after{animation:none}}[data-ui=holo] .bt-wf-close:is(:hover,:focus-visible){background:color-mix(in srgb,currentColor 22%,transparent);color:inherit}[data-ui=holo] .bt-wf-btn{--wf-r: 9999px;width:1.7rem;height:1.7rem}[data-ui=holo]{--page-in: bt-fade .12s linear backwards}[data-ui=holo]{--radius: 2px;--ctl-r: 2px;--card-r: 2px;--win-r: 2px;--menu-r: 2px;--nav-r: 0;--chip-r: 2px;--in-r: 0;--font: Roboto, "Noto Sans", "Droid Sans", "Segoe UI", system-ui, sans-serif;--title-font: var(--font);--dur: .15s;--ease: cubic-bezier(.4, 0, .2, 1);--btn-bg: color-mix(in srgb, hsl(var(--fg)) 14%, hsl(var(--surface)));--btn-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--btn-weight: 400;--btn-hover-bg: color-mix(in srgb, hsl(var(--fg)) 20%, hsl(var(--surface)));--btn-hover-border: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--btn-accent-bg: color-mix(in srgb, hsl(var(--fg)) 14%, hsl(var(--surface)));--btn-accent-fg: hsl(var(--fg));--btn-accent-border: 1px solid hsl(var(--accent));--btn-accent-border-color: hsl(var(--accent));--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--accent)) 25%, hsl(var(--surface)));--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--in-bg: transparent;--in-border: 0 solid transparent;--in-shadow: inset 0 -1px 0 color-mix(in srgb, hsl(var(--fg)) 45%, transparent);--in-hover-border: transparent;--in-focus-border: transparent;--in-focus-shadow: inset 0 -2px 0 hsl(var(--accent)), 0 1px 0 hsl(var(--accent) / .5);--in-px: .25rem;--card-bg: hsl(var(--surface));--card-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--backdrop: rgb(0 0 0 / .6);--win-bg: hsl(var(--surface));--win-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--win-shadow: 0 6px 24px rgb(0 0 0 / .6);--dialog-anim: bt-pop .16s cubic-bezier(.4, 0, .2, 1);--tb-bg: transparent;--tb-fg: hsl(var(--accent));--tb-border: 2px solid hsl(var(--accent));--tb-pad: .9rem 1.1rem .45rem;--tb-size: 1.35rem;--tb-weight: 300;--tb-justify: flex-start;--close-fg: hsl(var(--muted));--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--close-r: 2px;--close-margin: 0 0 0 auto;--bar-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--menu-bg: hsl(var(--surface));--menu-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 16%, transparent);--pop-shadow: 0 4px 12px rgb(0 0 0 / .55);--menu-anim: bt-fade .12s linear;--menu-hi-bg: color-mix(in srgb, hsl(var(--accent)) 35%, transparent);--menu-hi-fg: inherit;--side-bg: hsl(var(--bg));--top-bg: hsl(var(--surface));--top-shadow: inset 0 -2px 0 hsl(var(--accent));--player-bg: hsl(var(--surface));--player-shadow: inset 0 2px 0 hsl(var(--accent));--nav-hover-bg: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--nav-active-bg: color-mix(in srgb, hsl(var(--accent)) 14%, transparent);--nav-active-fg: hsl(var(--accent));--nav-active-shadow: inset 3px 0 0 hsl(var(--accent));--row-hover: color-mix(in srgb, hsl(var(--accent)) 16%, transparent);--row-current: color-mix(in srgb, hsl(var(--accent)) 24%, transparent);--panel-tb-fg: hsl(var(--accent));--panel-tb-margin: 0 0 .5rem;--panel-tb-pad: 0 0 .4rem;--panel-tb-bg: transparent;--chk-size: 1.2rem;--chk-r: 2px;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 55%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--accent));--chk-on-bg: transparent;--chk-on-border: hsl(var(--accent));--chk-on-fg: hsl(var(--accent));--chk-radio-on-bg: transparent;--chk-dot: hsl(var(--accent));--chk-focus: 0 0 0 3px hsl(var(--accent) / .3);--rng-appearance: none;--rng-h: 2px;--rng-r: 0;--rng-track: color-mix(in srgb, hsl(var(--fg)) 28%, transparent);--rng-fill: hsl(var(--accent));--rng-tw: .9rem;--rng-th: .9rem;--rng-tr: 9999px;--rng-thumb: hsl(var(--accent));--rng-ts: 0 0 0 6px hsl(var(--accent) / .25)}[data-ui=holo] .btn:active:not(:disabled){background:hsl(var(--accent));color:hsl(var(--accent-fg))}[data-ui=holo] .bt-titlebar svg{display:none}[data-ui=holo] .bt-tab[aria-current=page]{box-shadow:inset 0 -3px hsl(var(--accent))}[data-ui=holo] .bt-top .input{box-shadow:inset 0 -1px color-mix(in srgb,hsl(var(--fg)) 45%,transparent)}[data-ui=zune]{--radius: 0px;--ctl-r: 0px;--card-r: 0px;--win-r: 0px;--menu-r: 0px;--nav-r: 0px;--chip-r: 0px;--in-r: 0px;--font: "Segoe UI", "Open Sans", system-ui, sans-serif;--title-font: "Segoe UI Light", "Segoe UI", "Open Sans", system-ui, sans-serif;--dur: .18s;--ease: cubic-bezier(.1, .9, .2, 1);--btn-bg: transparent;--btn-fg: hsl(var(--fg));--btn-weight: 400;--btn-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 70%, transparent);--btn-shadow: none;--btn-hover-bg: color-mix(in srgb, hsl(var(--fg)) 16%, transparent);--btn-hover-border: hsl(var(--fg));--btn-hover-shadow: none;--btn-active-shadow: none;--btn-active-transform: scale(.97);--btn-accent-bg: hsl(var(--accent));--btn-accent-fg: hsl(var(--accent-fg));--btn-accent-border: 2px solid hsl(var(--accent));--btn-accent-border-color: hsl(var(--accent));--btn-accent-shadow: none;--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--accent)) 88%, white);--btn-accent-hover-shadow: none;--btn-accent-text-shadow: none;--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--in-bg: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--in-border: 2px solid transparent;--in-shadow: none;--in-hover-border: color-mix(in srgb, hsl(var(--fg)) 60%, transparent);--in-focus-border: hsl(var(--accent));--in-focus-shadow: none;--in-px: .75rem;--card-bg: transparent;--card-border: 0 solid transparent;--card-shadow: none;--backdrop: rgb(0 0 0 / .7);--win-bg: hsl(var(--surface));--win-border: 0 solid transparent;--win-shadow: 0 20px 60px rgb(0 0 0 / .7);--dialog-anim: bt-fade .2s ease-out;--tb-bg: transparent;--tb-fg: hsl(var(--fg));--tb-border: 0 solid transparent;--tb-pad: 1rem 1.4rem .4rem;--tb-size: 2rem;--tb-weight: 300;--tb-justify: space-between;--tb-text-shadow: none;--close-fg: hsl(var(--fg));--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 15%, transparent);--close-hover-fg: hsl(var(--fg));--close-r: 0;--bar-border: 0 solid transparent;--menu-bg: hsl(var(--surface));--menu-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 30%, transparent);--pop-shadow: 0 8px 24px rgb(0 0 0 / .6);--menu-anim: bt-fade .1s ease-out;--menu-hi-bg: hsl(var(--accent));--menu-hi-fg: hsl(var(--accent-fg));--side-bg: transparent;--side-shadow: none;--top-bg: transparent;--top-shadow: none;--player-bg: hsl(var(--surface));--player-shadow: none;--nav-hover-bg: transparent;--nav-active-bg: transparent;--nav-active-fg: hsl(var(--accent));--nav-active-shadow: none;--row-hover: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--row-current: color-mix(in srgb, hsl(var(--accent)) 26%, transparent);--panel-tb-fg: hsl(var(--accent));--panel-tb-margin: 0 0 .5rem;--panel-tb-pad: 0;--chk-size: 1.1rem;--chk-r: 0;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 70%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--accent));--chk-focus: 0 0 0 2px color-mix(in srgb, hsl(var(--accent)) 40%, transparent);--chk-on-bg: hsl(var(--accent));--chk-on-border: hsl(var(--accent));--chk-on-fg: hsl(var(--accent-fg));--chk-radio-on-bg: hsl(var(--accent));--chk-dot: hsl(var(--accent-fg));--rng-appearance: none;--rng-h: 3px;--rng-r: 0;--rng-track: color-mix(in srgb, hsl(var(--fg)) 28%, transparent);--rng-fill: hsl(var(--accent));--rng-tw: .5rem;--rng-th: 1.5rem;--rng-tr: 0;--rng-thumb: hsl(var(--fg));--rng-tb: 0 solid transparent;--rng-ts: none}[data-ui=zune] :is(h1,h2,h3,.bt-brand,.bt-titlebar h2,.bt-panel-title){font-family:var(--title-font);font-weight:300;letter-spacing:-.01em}[data-ui=zune] h1{font-size:3rem;line-height:1;margin-bottom:.5rem}[data-ui=zune] h2{font-size:1.6rem}[data-ui=zune] .bt-nav{font-family:var(--title-font);font-weight:300;font-size:1.15rem;padding-top:.3rem;padding-bottom:.3rem;color:hsl(var(--muted))}[data-ui=zune] .bt-nav[aria-current=page]{color:hsl(var(--accent))}[data-ui=zune] .card{background:hsl(var(--raised) / .55)}[data-ui=zune] .bt-cover{border-radius:0}[data-ui=zune]{--page-in: bt-fade .22s ease-out backwards}[data-ui=spotify]{--radius: 8px;--ctl-r: 9999px;--card-r: 8px;--win-r: 12px;--menu-r: 4px;--nav-r: 6px;--chip-r: 9999px;--in-r: 9999px;--font: "Albert Sans", "Circular Std", "Spotify Mix", "Helvetica Neue", Helvetica, Arial, sans-serif;--title-font: var(--font);--dur: .15s;--ease: ease-out;--btn-bg: transparent;--btn-fg: hsl(var(--fg));--btn-weight: 700;--btn-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 45%, transparent);--btn-shadow: none;--btn-hover-bg: transparent;--btn-hover-border: hsl(var(--fg));--btn-active-transform: scale(.97);--btn-accent-bg: hsl(var(--accent));--btn-accent-fg: #000;--btn-accent-border: 0 solid transparent;--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--accent)) 86%, white);--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--in-bg: hsl(var(--raised));--in-border: 1px solid transparent;--in-hover-border: color-mix(in srgb, hsl(var(--fg)) 30%, transparent);--in-focus-border: hsl(var(--fg));--in-focus-shadow: none;--in-px: 1rem;--card-bg: hsl(var(--raised));--card-border: 0 solid transparent;--card-shadow: none;--backdrop: rgb(0 0 0 / .7);--win-bg: hsl(var(--raised));--win-border: 0 solid transparent;--win-shadow: 0 16px 40px rgb(0 0 0 / .6);--dialog-anim: bt-pop .16s ease-out;--tb-bg: transparent;--tb-border: 0 solid transparent;--tb-pad: 1.25rem 1.5rem .25rem;--tb-size: 1.35rem;--tb-weight: 800;--tb-justify: space-between;--close-r: 9999px;--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--bar-border: 0 solid transparent;--menu-bg: hsl(var(--raised));--menu-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--pop-shadow: 0 16px 24px rgb(0 0 0 / .5);--menu-anim: bt-fade .1s ease-out;--menu-hi-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--side-bg: hsl(var(--surface));--side-shadow: none;--top-bg: transparent;--top-shadow: none;--player-bg: hsl(var(--bg));--player-shadow: none;--nav-hover-bg: transparent;--nav-active-bg: transparent;--nav-active-fg: hsl(var(--fg));--row-hover: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--row-current: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--chk-size: 1.1rem;--chk-r: 4px;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 60%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--fg));--chk-focus: 0 0 0 3px color-mix(in srgb, hsl(var(--accent)) 35%, transparent);--chk-on-bg: hsl(var(--accent));--chk-on-border: hsl(var(--accent));--chk-on-fg: #000;--chk-radio-on-bg: hsl(var(--accent));--chk-dot: #000;--rng-appearance: none;--rng-h: 4px;--rng-r: 9999px;--rng-border: 0 solid transparent;--rng-track: color-mix(in srgb, hsl(var(--fg)) 28%, transparent);--rng-fill: hsl(var(--fg));--rng-tw: 12px;--rng-th: 12px;--rng-tr: 9999px;--rng-thumb: hsl(var(--fg));--rng-tb: 0 solid transparent;--rng-ts: 0 2px 4px rgb(0 0 0 / .5)}[data-ui=spotify] .bt-shell{-webkit-backdrop-filter:none;backdrop-filter:none}[data-ui=spotify] .bt-side.bt-shell{margin:8px 0 0 8px;border-radius:8px}@media(min-width:768px){[data-ui=spotify] main{margin:8px 8px 0 0;border-radius:8px;background:hsl(var(--surface))}}[data-ui=spotify] main{background:hsl(var(--surface))}[data-ui=spotify] .bt-top{background:linear-gradient(to bottom,color-mix(in srgb,hsl(var(--accent)) 14%,hsl(var(--surface))),hsl(var(--surface)))}[data-ui=spotify] .bt-nav{font-weight:700;color:hsl(var(--muted))}[data-ui=spotify] .bt-nav:hover,[data-ui=spotify] .bt-nav[aria-current=page]{color:hsl(var(--fg))}[data-ui=spotify] .bt-brand{font-weight:800}[data-ui=spotify] main h1{font-weight:800;font-size:2rem;letter-spacing:-.02em}[data-ui=spotify] .chip{background:hsl(var(--raised));font-weight:500}[data-ui=spotify] .bt-tile,[data-ui=spotify] .bt-cap{transition:background-color var(--dur) var(--ease)}[data-ui=spotify] .bt-tile{padding:12px;border-radius:8px;background:transparent}[data-ui=spotify] .bt-tile:hover{background:hsl(var(--hover))}[data-ui=spotify] .bt-cover{border-radius:6px;box-shadow:0 8px 24px #00000080}[data-ui=spotify] .bt-cover[data-kind=artist]{border-radius:9999px}[data-ui=spotify] .bt-player .btn-accent{background:hsl(var(--fg));color:hsl(var(--bg));border-radius:9999px}[data-ui=spotify] .bt-player .btn-accent:hover{transform:scale(1.06);background:hsl(var(--fg))}[data-ui=spotify] .bt-range:hover{--rng-fill: hsl(var(--accent))}[data-ui=ytmusic]{--radius: 12px;--ctl-r: 18px;--card-r: 12px;--win-r: 16px;--menu-r: 12px;--nav-r: 10px;--chip-r: 8px;--in-r: 9999px;--font: "Roboto", "YouTube Sans", Arial, sans-serif;--title-font: var(--font);--dur: .12s;--ease: ease-out;--btn-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--btn-fg: hsl(var(--fg));--btn-weight: 500;--btn-border: 0 solid transparent;--btn-shadow: none;--btn-hover-bg: color-mix(in srgb, hsl(var(--fg)) 18%, transparent);--btn-active-transform: none;--btn-accent-bg: hsl(var(--fg));--btn-accent-fg: hsl(var(--bg));--btn-accent-border: 0 solid transparent;--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--fg)) 82%, hsl(var(--bg)));--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--in-bg: hsl(var(--surface));--in-border: 1px solid hsl(var(--line));--in-hover-border: hsl(var(--line));--in-focus-border: #3ea6ff;--in-focus-shadow: none;--in-px: 1rem;--in-py: .5rem;--card-bg: transparent;--card-border: 1px solid hsl(var(--line));--card-shadow: none;--backdrop: rgb(0 0 0 / .6);--win-bg: hsl(var(--raised));--win-border: 0 solid transparent;--win-shadow: 0 16px 40px rgb(0 0 0 / .5);--dialog-anim: bt-pop .15s ease-out;--tb-bg: transparent;--tb-border: 0 solid transparent;--tb-pad: 1.1rem 1.5rem .2rem;--tb-size: 1.25rem;--tb-weight: 700;--tb-justify: space-between;--close-r: 9999px;--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--bar-border: 0 solid transparent;--menu-bg: hsl(var(--raised));--menu-border: 0 solid transparent;--pop-shadow: 0 4px 32px rgb(0 0 0 / .5);--menu-anim: bt-fade .1s ease-out;--menu-hi-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--side-bg: hsl(var(--bg));--side-shadow: none;--top-bg: hsl(var(--bg));--top-shadow: none;--player-bg: hsl(var(--raised));--player-shadow: 0 -1px 0 hsl(var(--line));--nav-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--nav-active-bg: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--nav-active-fg: hsl(var(--fg));--row-hover: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--row-current: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--chk-size: 1.1rem;--chk-r: 3px;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 55%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--fg));--chk-focus: 0 0 0 3px color-mix(in srgb, #3ea6ff 40%, transparent);--chk-on-bg: hsl(var(--fg));--chk-on-border: hsl(var(--fg));--chk-on-fg: hsl(var(--bg));--chk-radio-on-bg: hsl(var(--fg));--chk-dot: hsl(var(--bg));--rng-appearance: none;--rng-h: 3px;--rng-r: 0;--rng-border: 0 solid transparent;--rng-track: color-mix(in srgb, hsl(var(--fg)) 25%, transparent);--rng-fill: hsl(var(--accent));--rng-tw: 13px;--rng-th: 13px;--rng-tr: 9999px;--rng-thumb: hsl(var(--accent));--rng-tb: 0 solid transparent;--rng-ts: none}[data-ui=ytmusic] .bt-shell{-webkit-backdrop-filter:none;backdrop-filter:none}[data-ui=ytmusic] .bt-nav{font-weight:400;font-size:.875rem;padding-block:.6rem}[data-ui=ytmusic] .bt-nav[aria-current=page]{font-weight:500}[data-ui=ytmusic] .bt-brand{font-weight:700;letter-spacing:-.02em}[data-ui=ytmusic] .chip{background:color-mix(in srgb,hsl(var(--fg)) 10%,transparent);font-weight:500}[data-ui=ytmusic] .chip[class*=bg-accent]{background:hsl(var(--fg));color:hsl(var(--bg))}[data-ui=ytmusic] .bt-top .input{background:hsl(var(--bg))}[data-ui=ytmusic] .bt-cover{border-radius:12px}[data-ui=ytmusic] .bt-cover[data-kind=artist]{border-radius:9999px}[data-ui=ytmusic] .bt-tile{background:transparent;border:0}[data-ui=ytmusic] .card{background:hsl(var(--surface))}[data-ui=ytmusic] main h1{font-weight:700;font-size:1.75rem}[data-ui=expressive] .bt-wf-close:is(:hover,:focus-visible){background:color-mix(in srgb,currentColor 22%,transparent);color:inherit}[data-ui=expressive] .bt-wf-btn{--wf-r: 9999px;width:1.9rem;height:1.9rem}[data-ui=expressive]{--radius: 20px;--ctl-r: 9999px;--card-r: 28px;--win-r: 28px;--menu-r: 16px;--nav-r: 9999px;--font: "Roboto Flex", Roboto, "Noto Sans", system-ui, sans-serif;--ex-fast: linear(0, .0338, .1199, .2381, .3719, .5083, .6378, .7541, .8534, .9342, .9965, 1.0416, 1.0713, 1.0881, 1.0945, 1.0931, 1.0861, 1.0756, 1.0632, 1.0502, 1.0377, 1.0263, 1.0164, 1.0082, 1.0018, .9971, .9939, .992, .9911, .9911, .9916, .9925, .9937, .9949, .9961, .9972, 1);--ex-fast-ms: .35s;--ex-def: linear(0, .0224, .0793, .1579, .2484, .3432, .4372, .5266, .6089, .6829, .748, .804, .8514, .8908, .9229, .9485, .9686, .984, .9953, 1.0035, 1.009, 1.0125, 1.0144, 1.0151, 1.015, 1.0143, 1.0132, 1.0118, 1.0104, 1.009, 1.0076, 1.0063, 1.0051, 1.0041, 1.0032, 1.0025, 1);--ex-def-ms: .5s;--ex-slow: linear(0, .0222, .0788, .157, .247, .3415, .4352, .5244, .6067, .6807, .7458, .802, .8496, .8891, .9214, .9473, .9676, .9831, .9947, 1.003, 1.0087, 1.0123, 1.0143, 1.0151, 1.015, 1.0143, 1.0133, 1.012, 1.0105, 1.0091, 1.0077, 1.0064, 1.0053, 1.0042, 1.0033, 1.0025, 1);--ex-slow-ms: .65s;--ex-eff: linear(0, .0244, .0835, .1616, .2479, .3354, .4196, .4981, .5694, .6331, .6891, .7379, .78, .8161, .8467, .8727, .8945, .9128, .9281, .9408, .9514, .9601, .9674, .9733, .9782, .9822, .9855, .9882, .9904, .9922, .9937, .9949, .9959, .9967, .9973, .9978, 1);--ex-eff-ms: .2s;--dur: var(--ex-fast-ms);--ease: var(--ex-fast);--ex-inner: 8px;--ex-gap: 2px;--btn-bg: color-mix(in srgb, hsl(var(--accent)) 14%, hsl(var(--surface)));--btn-border: 0 solid transparent;--btn-fg: hsl(var(--fg));--btn-weight: 600;--btn-hover-bg: color-mix(in srgb, hsl(var(--accent)) 24%, hsl(var(--surface)));--btn-hover-border: transparent;--btn-active-transform: scale(.97);--btn-accent-bg: hsl(var(--accent));--btn-accent-border: 0 solid transparent;--btn-accent-hover-shadow: 0 2px 8px 2px rgb(0 0 0 / .22);--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--in-bg: color-mix(in srgb, hsl(var(--accent)) 9%, hsl(var(--surface)));--in-border: 0 solid transparent;--in-shadow: none;--in-hover-border: transparent;--in-focus-border: transparent;--in-focus-shadow: 0 0 0 2px hsl(var(--accent));--in-r: 20px;--in-px: 1.25rem;--in-py: .9rem;--chk-size: 1.3rem;--chk-r: 8px;--chk-border: 2px solid hsl(var(--muted));--chk-bg: transparent;--chk-hover-border: hsl(var(--fg));--card-bg: color-mix(in srgb, hsl(var(--accent)) 8%, hsl(var(--surface)));--card-border: 0 solid transparent;--card-shadow: none;--win-bg: color-mix(in srgb, hsl(var(--accent)) 10%, hsl(var(--surface)));--win-border: 0 solid transparent;--win-shadow: 0 12px 32px 6px rgb(0 0 0 / .3);--dialog-anim: bt-pop var(--ex-def-ms) var(--ex-def);--tb-border: 0 solid transparent;--tb-pad: 1.75rem 1.75rem .75rem;--tb-size: 1.75rem;--tb-weight: 500;--close-r: 9999px;--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--bar-border: 0 solid transparent;--menu-bg: color-mix(in srgb, hsl(var(--accent)) 9%, hsl(var(--surface)));--menu-border: 0 solid transparent;--pop-shadow: 0 6px 16px 2px rgb(0 0 0 / .22);--menu-anim: ex-menu-in var(--ex-def-ms) var(--ex-def) both;--menu-hi-bg: color-mix(in srgb, hsl(var(--accent)) 20%, transparent);--side-bg: color-mix(in srgb, hsl(var(--accent)) 7%, hsl(var(--surface)));--top-bg: color-mix(in srgb, hsl(var(--accent)) 10%, hsl(var(--bg)));--top-shadow: none;--player-bg: color-mix(in srgb, hsl(var(--accent)) 14%, hsl(var(--surface)));--nav-hover-bg: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--nav-active-bg: color-mix(in srgb, hsl(var(--accent)) 32%, hsl(var(--surface)));--row-hover: color-mix(in srgb, hsl(var(--accent)) 12%, transparent);--rng-appearance: none;--rng-h: 1rem;--rng-track: color-mix(in srgb, hsl(var(--accent)) 26%, hsl(var(--surface)));--rng-tw: .3rem;--rng-th: 2.2rem;--rng-tr: 9999px;--rng-thumb: hsl(var(--accent));--rng-ts: none;--rng-tb: 0 solid transparent}[data-ui=expressive] .btn{transition:border-radius var(--dur) var(--ease),background var(--dur) var(--ease),transform var(--dur) var(--ease);min-height:2.5rem;padding-inline:1.25rem}[data-ui=expressive] .btn:active{border-radius:14px}[data-ui=expressive] .btn.btn-accent{padding-inline:1.5rem}[data-ui=expressive] :is(h1,h2){font-weight:700;letter-spacing:-.01em}[data-ui=expressive] .bt-nav{min-height:3rem;font-weight:600;transition:border-radius var(--dur) var(--ease),background var(--dur) var(--ease)}[data-ui=expressive] .bt-nav:active{border-radius:16px}[data-ui=expressive] .card{transition:border-radius var(--dur) var(--ease),transform var(--dur) var(--ease)}[data-ui=expressive] .bt-tile:hover{transform:scale(1.02)}[data-ui=expressive]{--player-in: bt-slide-in .48s cubic-bezier(.34, 1.56, .64, 1) both;--player-out: bt-slide-out .22s cubic-bezier(.3, 0, .8, .15) both;--player-ms: .22s;--pop-out: bt-fade-out .16s cubic-bezier(.3, 0, .8, .15) both;--pop-ms: .16s;--page-in: bt-expressive-in .38s cubic-bezier(.34, 1.56, .64, 1) backwards}@keyframes bt-expressive-in{0%{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){[data-ui=expressive]{--page-in: none;--dialog-anim: none}[data-ui=expressive] .btn,[data-ui=expressive] .bt-nav,[data-ui=expressive] .card{transition:none}}[data-ui=expressive] .btn{transition:border-radius var(--ex-fast-ms) var(--ex-fast),padding var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff),transform var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .btn:active{transform:none}[data-ui=expressive] .btn:is([aria-pressed=true],.is-on){border-radius:12px;background:hsl(var(--accent));color:hsl(var(--accent-fg))!important}[data-ui=expressive] .bt-btngroup{gap:var(--ex-gap)!important}[data-ui=expressive] .bt-btngroup>.btn{border-radius:var(--ex-inner)!important}[data-ui=expressive] .bt-btngroup>.btn:first-child{border-radius:var(--ex-outer) var(--ex-inner) var(--ex-inner) var(--ex-outer)!important}[data-ui=expressive] .bt-btngroup>.btn:last-child{border-radius:var(--ex-inner) var(--ex-outer) var(--ex-outer) var(--ex-inner)!important}[data-ui=expressive] .bt-btngroup>.btn:active{padding-inline:1.55rem;border-radius:12px!important}[data-ui=expressive] .bt-btngroup>.btn:last-child:active{padding-inline:.7rem!important}@property --gap{syntax: "<length>"; inherits: true; initial-value: .55rem;}@property --d{syntax: "<length>"; inherits: true; initial-value: .5rem;}[data-ui=expressive] .bt-range{--rng-h: 1rem;--d: .5rem;--x: clamp(var(--d), var(--p, 0%), calc(100% - var(--d)))}[data-ui=expressive] .bt-range::-webkit-slider-runnable-track{background:linear-gradient(to right,var(--rng-fill) 0 calc(var(--x) - var(--d) - .3rem),transparent calc(var(--x) - var(--d) - .3rem) calc(var(--x) + var(--d) + .3rem),var(--rng-track) calc(var(--x) + var(--d) + .3rem));border-radius:9999px}[data-ui=expressive] .bt-range::-moz-range-track{background:linear-gradient(to right,var(--rng-fill) 0 calc(var(--x) - var(--d) - .3rem),transparent calc(var(--x) - var(--d) - .3rem) calc(var(--x) + var(--d) + .3rem),var(--rng-track) calc(var(--x) + var(--d) + .3rem));border-radius:9999px}[data-ui=expressive] .bt-range[aria-label=Seek]{--rng-h: 1.1rem;--gap: .45rem}[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-runnable-track{background:linear-gradient(to right,var(--rng-fill) calc(var(--x) - var(--gap)),transparent calc(var(--x) - var(--gap)) calc(var(--x) + var(--gap)),var(--rng-track) calc(var(--x) + var(--gap)));border-radius:0;-webkit-mask-image:linear-gradient(to right,transparent var(--x),#000 var(--x)),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='18'%3E%3Cpath d='M-14 9 Q-7 2 0 9 T14 9 T28 9 T42 9' fill='none' stroke='black' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E"),linear-gradient(to right,#000 calc(var(--x) - var(--gap)),transparent calc(var(--x) - var(--gap)));mask-image:linear-gradient(to right,transparent var(--x),#000 var(--x)),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='18'%3E%3Cpath d='M-14 9 Q-7 2 0 9 T14 9 T28 9 T42 9' fill='none' stroke='black' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E"),linear-gradient(to right,#000 calc(var(--x) - var(--gap)),transparent calc(var(--x) - var(--gap)));mask-size:100% 4px,40px 10px,100% 100%;mask-repeat:no-repeat,repeat-x,no-repeat;mask-position:0 center,0 0,0 0;mask-composite:add,intersect;-webkit-mask-composite:source-over,source-in;animation:ex-wave 1s linear infinite}[data-ui=expressive] .bt-range[aria-label=Seek]{--gap: .72rem;--d: .45rem;background:radial-gradient(circle var(--d) at var(--x) 50%,var(--rng-fill) calc(var(--d) - 1.1px),transparent var(--d)) center / 100% 1.6rem no-repeat;transition:--gap .32s var(--ex-def, cubic-bezier(.34,1.3,.64,1)),--d .32s var(--ex-def, cubic-bezier(.34,1.3,.64,1))}[data-ui=expressive] .bt-range[aria-label=Seek]:active{--d: .62rem;--gap: .06rem}[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-thumb{width:0;height:1.6rem;margin-top:-.25rem;background:transparent;box-shadow:none;border:0}[data-ui=expressive] .bt-range[aria-label=Seek]::-moz-range-track{background:var(--rng-fill)}[data-ui=expressive] .bt-tile .bt-cover{transition:border-radius var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-tile:hover .bt-cover{border-radius:28px}[data-ui=expressive] .bt-tile{transition:transform var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-row{transition:border-radius var(--ex-def-ms) var(--ex-def),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-row:hover{border-radius:16px}[data-ui=expressive] .bt-nav[aria-current=page]{font-weight:600}[data-ui=expressive] .bt-nav{font-weight:500;transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-menu:not(.bt-popover)>*{transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-menu:not(.bt-popover)>*:hover{border-radius:12px}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-runnable-track{animation:none}}[data-ui=expressive] .bt-player{margin:0 .75rem .5rem;border-radius:28px;overflow:hidden;border-top:0}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){background:color-mix(in srgb,hsl(var(--accent)) 16%,hsl(var(--surface)));border-radius:9999px}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play):hover{background:color-mix(in srgb,hsl(var(--accent)) 26%,hsl(var(--surface)))}[data-ui=expressive] .bt-play{border-radius:9999px!important;min-width:3rem;min-height:3rem;padding:0!important;transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff),transform var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .bt-play[data-playing]{border-radius:16px!important}[data-ui=expressive] .bt-play:active{border-radius:12px!important;transform:scale(.96)}[data-ui=expressive] .bt-ptitle{font-weight:600}[data-ui=expressive] h1{font-size:clamp(1.9rem,4vw,2.6rem);line-height:1.1;font-weight:800}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-play{transition:none}}[data-ui=expressive]{--ex-pc: oklch(from hsl(var(--accent)) .4 .1 h);--ex-on-pc: oklch(from hsl(var(--accent)) .93 .05 h);--ex-sc: oklch(from hsl(var(--accent)) .38 .035 calc(h - 25) );--ex-on-sc: oklch(from hsl(var(--accent)) .93 .05 calc(h - 25) );--ex-tc: oklch(from hsl(var(--accent)) .39 .04 calc(h + 30) );--ex-on-tc: oklch(from hsl(var(--accent)) .94 .05 calc(h + 30) );--ex-s0: oklch(from hsl(var(--accent)) .18 .008 h);--ex-s1: oklch(from hsl(var(--accent)) .225 .011 h);--ex-s2: oklch(from hsl(var(--accent)) .27 .014 h);--ex-s3: oklch(from hsl(var(--accent)) .32 .018 h)}[data-ui=expressive][data-mode=light]{--ex-pc: oklch(from hsl(var(--accent)) .9 .06 h);--ex-on-pc: oklch(from hsl(var(--accent)) .26 .1 h);--ex-sc: oklch(from hsl(var(--accent)) .91 .025 calc(h - 25) );--ex-on-sc: oklch(from hsl(var(--accent)) .28 .08 calc(h - 25) );--ex-tc: oklch(from hsl(var(--accent)) .92 .03 calc(h + 30) );--ex-on-tc: oklch(from hsl(var(--accent)) .28 .08 calc(h + 30) );--ex-s0: oklch(from hsl(var(--accent)) .975 .004 h);--ex-s1: oklch(from hsl(var(--accent)) .95 .007 h);--ex-s2: oklch(from hsl(var(--accent)) .925 .011 h);--ex-s3: oklch(from hsl(var(--accent)) .9 .015 h)}[data-ui=expressive]{--radius: 24px;--card-r: 32px;--win-r: 36px;--menu-r: 22px;--nav-r: 9999px;--in-r: 28px;--btn-bg: var(--ex-sc);--btn-fg: var(--ex-on-sc);--btn-hover-bg: color-mix(in oklab, var(--ex-sc) 82%, var(--ex-on-sc));--btn-accent-bg: hsl(var(--accent));--btn-accent-fg: hsl(var(--accent-fg));--in-bg: var(--ex-s2);--card-bg: var(--ex-s1);--win-bg: var(--ex-s1);--menu-bg: var(--ex-s2);--menu-hi-bg: color-mix(in oklab, var(--ex-pc) 70%, transparent);--side-bg: var(--ex-s0);--top-bg: var(--ex-s0);--player-bg: var(--ex-s2);--nav-active-bg: var(--ex-pc);--nav-active-fg: var(--ex-on-pc);--nav-hover-bg: color-mix(in oklab, var(--ex-pc) 40%, transparent);--row-hover: color-mix(in oklab, var(--ex-sc) 55%, transparent);--rng-track: var(--ex-s3);--rng-fill: hsl(var(--accent));--font: "Roboto Flex Variable", "Roboto Flex", Roboto, "Noto Sans", system-ui, sans-serif;--pop-shadow: 0 10px 28px 2px rgb(0 0 0 / .28)}html[data-ui=expressive] body{background-color:var(--ex-s0)}[data-ui=expressive] :is(h1,h2,h3){font-stretch:125%;font-variation-settings:"wdth" 125;font-optical-sizing:auto}[data-ui=expressive] h1{font-size:clamp(2.6rem,7vw,4.6rem);line-height:.98;font-weight:850;letter-spacing:-.025em;text-transform:none}[data-ui=expressive] h2{font-size:1.6rem;font-weight:760;letter-spacing:-.01em}[data-ui=expressive] .bt-ptitle,[data-ui=expressive] .bt-nav{font-stretch:108%}[data-ui=expressive] .btn{min-height:2.9rem;padding-inline:1.4rem;font-weight:650}[data-ui=expressive] .btn.btn-accent{min-height:3.2rem;padding-inline:1.9rem}[data-ui=expressive] .btn-ghost{--btn-bg: transparent;--btn-fg: inherit;background:transparent}[data-ui=expressive] .btn-ghost:hover{background:color-mix(in oklab,var(--ex-pc) 55%,transparent)}[data-ui=expressive] .bt-nav{min-height:3.2rem;padding-inline:1.1rem}[data-ui=expressive] .bt-nav[aria-current=page]{background:var(--ex-pc);color:var(--ex-on-pc)}[data-ui=expressive] .bt-tile .bt-cover{border-radius:22px}[data-ui=expressive] .bt-tile:hover .bt-cover{border-radius:38px}[data-ui=expressive] .bt-tile .bt-cap-t{font-weight:700}[data-ui=expressive] .bt-player{border-radius:36px;margin:0 .9rem .7rem;background:var(--ex-s2);box-shadow:0 8px 30px -6px #00000080}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){background:var(--ex-sc);color:var(--ex-on-sc);width:2.9rem;height:2.9rem;min-height:0;padding:0;border-radius:9999px}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play):hover{background:color-mix(in oklab,var(--ex-sc) 80%,var(--ex-on-sc))}[data-ui=expressive] .bt-play{flex:none;width:3.6rem;height:3.6rem;min-height:0;background:hsl(var(--accent));color:hsl(var(--accent-fg));transition:width var(--ex-fast-ms) var(--ex-fast),border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff),transform var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .bt-play[data-playing]{width:5rem;border-radius:24px!important}[data-ui=expressive] .bt-play svg{width:1.6rem;height:1.6rem}[data-ui=expressive] .bt-side.bt-shell{margin:.75rem 0 .75rem .75rem;border-radius:32px;background:var(--ex-s1);border:0;padding:.75rem}[data-ui=expressive] .bt-side.bt-shell .bt-nav{margin-block:1px}@keyframes ex-menu-in{0%{opacity:0;transform:scale(.86,.5)}to{opacity:1;transform:none}}@keyframes ex-item-in{0%{opacity:0;transform:scale(.72) translateY(-6px)}to{opacity:1;transform:none}}[data-ui=expressive] .bt-menu{transform-origin:var(--origin, 50% 0)}[data-ui=expressive] .bt-menu:not(.bt-popover)>*{animation:ex-item-in var(--ex-def-ms) var(--ex-def) backwards}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(1){animation-delay:20ms}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(2){animation-delay:40ms}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(3){animation-delay:60ms}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(4){animation-delay:80ms}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(5){animation-delay:.1s}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(6){animation-delay:.12s}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(7){animation-delay:.14s}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(8){animation-delay:.16s}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(9){animation-delay:.18s}[data-ui=expressive] .bt-menu:not(.bt-popover)>:nth-child(10){animation-delay:.2s}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-menu,[data-ui=expressive] .bt-menu:not(.bt-popover)>*{animation:none}}[data-ui=expressive] .bt-player .bt-cover:not([data-kind=artist]),[data-ui=expressive] .bt-now-cover{border-radius:20px}[data-ui=expressive] .bt-btngroup{gap:2px!important}[data-ui=expressive] .bt-btngroup{--ex-outer: 1.25rem}[data-ui=expressive] .bt-now-transport{gap:2px}[data-ui=expressive] .bt-now-transport .btn{min-height:4rem;padding:0 1.6rem;background:var(--ex-sc);color:var(--ex-on-sc)}[data-ui=expressive] .bt-now-transport .btn:first-child{border-radius:2rem .5rem .5rem 2rem!important}[data-ui=expressive] .bt-now-transport .btn:last-child{border-radius:.5rem 2rem 2rem .5rem!important}[data-ui=expressive] .bt-now-transport .bt-now-play{min-width:8.5rem;background:hsl(var(--accent));color:hsl(var(--accent-fg));border-radius:2rem!important;transition:border-radius var(--ex-fast-ms) var(--ex-fast),min-width var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-now-transport .bt-now-play[data-playing]{border-radius:1rem!important;min-width:10rem}[data-ui=expressive] .bt-now-transport .bt-now-play:active{border-radius:.75rem!important}[data-ui=expressive] .bt-now .text-2xl,[data-ui=expressive] .bt-now h2{font-variation-settings:"wdth" 115}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-now-transport .bt-now-play{transition:none}}[data-ui=expressive] .bt-row:not(.bt-row-flat){border-color:transparent!important;margin-block:1px;background:var(--ex-s2);border-radius:8px}[data-ui=expressive] .bt-row:not(.bt-row-flat):hover{background:color-mix(in oklab,var(--ex-s2) 82%,hsl(var(--accent)));border-radius:18px}[data-ui=expressive] .bt-row:not(.bt-row-flat):first-child{border-top-left-radius:24px;border-top-right-radius:24px}[data-ui=expressive] .bt-row:not(.bt-row-flat):last-child{border-bottom-left-radius:24px;border-bottom-right-radius:24px}[data-ui="expressive"] .bt-row:not(.bt-row-flat)[data-selected],[data-ui="expressive"] .bt-row:not(.bt-row-flat)-current{background:var(--ex-pc);color:var(--ex-on-pc)}[data-ui=expressive] .bt-tile .bt-cover:not([data-kind=artist]){border-radius:28px;transition:border-radius var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-tile:hover .bt-cover:not([data-kind=artist]){border-radius:20px}[data-ui=expressive] .bt-range:not(.bt-range-v)::-webkit-slider-thumb{width:0;height:1.6rem;margin-top:calc((var(--rng-h) - 1.6rem) / 2);background:transparent;box-shadow:none;border:0}[data-ui=expressive] .bt-range:not(.bt-range-v)::-moz-range-thumb{width:0;height:1.6rem;background:transparent;border:0}[data-ui=expressive] .bt-range-v{--rng-h: 1rem}[data-ui=expressive] .bt-range-v::-webkit-slider-runnable-track{height:auto;width:var(--rng-h);border-radius:9999px;background:linear-gradient(to top,var(--rng-fill) 0 calc(var(--p, 50%) - .7rem),transparent calc(var(--p, 50%) - .7rem) calc(var(--p, 50%) + .7rem),var(--rng-track) calc(var(--p, 50%) + .7rem) 100%)}[data-ui=expressive] .bt-range-v::-moz-range-track{height:auto;width:var(--rng-h);border-radius:9999px;background:linear-gradient(to top,var(--rng-fill) 0 calc(var(--p, 50%) - .7rem),transparent calc(var(--p, 50%) - .7rem) calc(var(--p, 50%) + .7rem),var(--rng-track) calc(var(--p, 50%) + .7rem) 100%)}[data-ui=expressive] .bt-range-v::-webkit-slider-thumb{width:1.2rem;height:1.2rem;border-radius:9999px;margin-top:0;margin-left:calc((var(--rng-h) - 1.2rem) / 2);background:var(--rng-fill);box-shadow:none}[data-ui=expressive] .bt-range-v:active::-webkit-slider-thumb{width:1.2rem;height:1.2rem}[data-ui=expressive] .bt-range-v::-moz-range-thumb{width:1.2rem;height:1.2rem;border-radius:9999px;border:0;background:var(--rng-fill)}[data-ui=expressive]{--ex-cookie: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpolygon points='98.20,50.00 98.01,51.68 97.47,53.32 96.62,54.90 95.54,56.40 94.32,57.81 93.05,59.15 91.84,60.43 90.77,61.69 89.90,62.97 89.28,64.30 88.90,65.72 88.74,67.25 88.76,68.90 88.86,70.66 88.97,72.50 89.00,74.37 88.87,76.22 88.50,77.97 87.86,79.58 86.92,80.98 85.70,82.15 84.23,83.06 82.57,83.72 80.77,84.18 78.93,84.47 77.10,84.68 75.34,84.88 73.72,85.16 72.23,85.58 70.90,86.20 69.70,87.05 68.59,88.12 67.54,89.39 66.49,90.81 65.39,92.29 64.21,93.74 62.92,95.06 61.51,96.18 59.99,96.99 58.37,97.47 56.69,97.58 54.97,97.33 53.27,96.77 51.60,95.96 50.00,95.00 48.46,93.98 46.99,93.01 45.57,92.18 44.16,91.55 42.74,91.16 41.28,91.04 39.74,91.15 38.11,91.45 36.40,91.86 34.61,92.29 32.77,92.64 30.93,92.83 29.14,92.77 27.44,92.42 25.90,91.74 24.54,90.74 23.39,89.45 22.44,87.93 21.69,86.24 21.07,84.47 20.55,82.71 20.05,81.02 19.49,79.46 18.82,78.07 17.98,76.87 16.94,75.83 15.69,74.93 14.25,74.11 12.68,73.32 11.03,72.50 9.39,71.59 7.86,70.55 6.53,69.36 5.45,68.00 4.71,66.49 4.31,64.85 4.25,63.12 4.51,61.34 5.02,59.56 5.68,57.81 6.42,56.13 7.12,54.51 7.69,52.96 8.07,51.46 8.20,50.00 8.07,48.54 7.69,47.04 7.12,45.49 6.42,43.87 5.68,42.19 5.02,40.44 4.51,38.66 4.25,36.88 4.31,35.15 4.71,33.51 5.45,32.00 6.53,30.64 7.86,29.45 9.39,28.41 11.03,27.50 12.68,26.68 14.25,25.89 15.69,25.07 16.94,24.17 17.98,23.13 18.82,21.93 19.49,20.54 20.05,18.98 20.55,17.29 21.07,15.53 21.69,13.76 22.44,12.07 23.39,10.55 24.54,9.26 25.90,8.26 27.44,7.58 29.14,7.23 30.93,7.17 32.77,7.36 34.61,7.71 36.40,8.14 38.11,8.55 39.74,8.85 41.28,8.96 42.74,8.84 44.16,8.45 45.57,7.82 46.99,6.99 48.46,6.02 50.00,5.00 51.60,4.04 53.27,3.23 54.97,2.67 56.69,2.42 58.37,2.53 59.99,3.01 61.51,3.82 62.92,4.94 64.21,6.26 65.39,7.71 66.49,9.19 67.54,10.61 68.59,11.88 69.70,12.95 70.90,13.80 72.23,14.42 73.72,14.84 75.34,15.12 77.10,15.32 78.93,15.53 80.77,15.82 82.57,16.28 84.23,16.94 85.70,17.85 86.92,19.02 87.86,20.42 88.50,22.03 88.87,23.78 89.00,25.63 88.97,27.50 88.86,29.34 88.76,31.10 88.74,32.75 88.90,34.28 89.28,35.70 89.90,37.03 90.77,38.31 91.84,39.57 93.05,40.85 94.32,42.19 95.54,43.60 96.62,45.10 97.47,46.68 98.01,48.32'/%3E%3C/svg%3E")}@media(max-width:767px){[data-ui=expressive] .bt-pbar{gap:.5rem;padding-inline:.6rem}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){width:2.2rem;height:2.2rem}[data-ui=expressive] .bt-play{min-width:2.7rem;min-height:2.7rem}[data-ui=expressive] .bt-play[data-playing]{min-width:3.6rem}[data-ui=expressive] .bt-pbar>div:nth-child(2){gap:.25rem}}[data-ui=expressive] .bt-tabbar{border-top:0;border-radius:28px 28px 0 0;background:var(--ex-s1);box-shadow:0 -6px 20px -10px #00000080}@media(max-width:767px){[data-ui=expressive] .bt-player .bt-cover{width:2.8rem;height:2.8rem}[data-ui=expressive] .bt-play[data-playing]{min-width:3.1rem}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){width:2rem;height:2rem}}@property --ph{syntax: "<number>"; inherits: true; initial-value: 0;}[data-ui=expressive] .bt-range[aria-label=Seek]{--ge: max(var(--cr), calc(var(--L) + var(--lr)));--rg: .3rem;--cap: 2px;--xc: calc(var(--x) - var(--ge) - var(--rg) - var(--cap));--xi: calc(var(--x) + var(--ge) + var(--rg) + var(--bar) / 2)}[data-ui=expressive] .bt-range[aria-label=Seek]:not([data-playing]){--cap: calc(var(--bar) / 2)}[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-runnable-track{--wave: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='10'%3E%3Cpath d='M-20 5 Q-10 2 0 5 Q10 8 20 5 Q30 2 40 5 Q50 8 60 5' fill='none' stroke='black' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E");-webkit-mask-image:radial-gradient(circle var(--cap) at var(--xc) calc(50% + 1.5px*sin(calc(var(--ph) / 40 * 1turn))),#000 calc(var(--cap) - .6px),transparent var(--cap)),radial-gradient(circle calc(var(--bar) / 2) at var(--xi) 50%,#000 calc(var(--bar) / 2 - .6px),transparent calc(var(--bar) / 2)),linear-gradient(to right,transparent var(--xi),#000 var(--xi)),linear-gradient(#000,#000),var(--wave),linear-gradient(to right,#000 calc(var(--xc) - .4px),transparent calc(var(--xc) - .4px));mask-image:radial-gradient(circle var(--cap) at var(--xc) calc(50% + 1.5px*sin(calc(var(--ph) / 40 * 1turn))),#000 calc(var(--cap) - .6px),transparent var(--cap)),radial-gradient(circle calc(var(--bar) / 2) at var(--xi) 50%,#000 calc(var(--bar) / 2 - .6px),transparent calc(var(--bar) / 2)),linear-gradient(to right,transparent var(--xi),#000 var(--xi)),linear-gradient(#000,#000),var(--wave),linear-gradient(to right,#000 calc(var(--xc) - .4px),transparent calc(var(--xc) - .4px));mask-size:auto,auto,100% var(--bar),var(--xc) 0px,40px 10px,100% 100%;-webkit-mask-size:auto,auto,100% var(--bar),var(--xc) 0px,40px 10px,100% 100%;mask-repeat:no-repeat,no-repeat,no-repeat,no-repeat,repeat-x,no-repeat;-webkit-mask-repeat:no-repeat,no-repeat,no-repeat,no-repeat,repeat-x,no-repeat;mask-position:0 0,0 0,0 center,0 center,calc(var(--xc) + var(--ph) * 1px) center,0 0;-webkit-mask-position:0 0,0 0,0 center,0 center,calc(var(--xc) + var(--ph) * 1px) center,0 0;mask-composite:add,add,add,add,intersect,add;-webkit-mask-composite:source-over,source-over,source-over,source-over,source-in,source-over;transition:mask-size .52s var(--ex-def),-webkit-mask-size .52s var(--ex-def);animation:ex-wave 1s linear infinite}[data-ui=expressive] .bt-range[aria-label=Seek]:not([data-playing])::-webkit-slider-runnable-track{mask-size:auto,auto,100% var(--bar),var(--xc) var(--bar),40px .5px,100% 100%;-webkit-mask-size:auto,auto,100% var(--bar),var(--xc) var(--bar),40px .5px,100% 100%;animation:ex-wave 1s linear 1}@keyframes ex-wave{to{--ph: 40}}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-runnable-track{animation:none;transition:none}}[data-ui=expressive] .btn{--ex-r: 1.25rem;border-radius:var(--ex-r);transition:border-radius var(--ex-fast-ms) var(--ex-fast),transform var(--ex-fast-ms) var(--ex-fast),box-shadow var(--ex-eff-ms) var(--ex-eff),background-color var(--ex-eff-ms) var(--ex-eff),padding var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .btn.btn-accent{--ex-r: 1.25rem}[data-ui=expressive] .btn.btn-ghost{--ex-r: 50%}[data-ui=expressive] .btn:hover{border-radius:calc(var(--ex-r) * .72);transform:translateY(-1px);box-shadow:0 2px 6px #00000038,inset 0 0 0 99rem hsl(var(--fg) / .07)}[data-ui=expressive] .btn:active{border-radius:calc(var(--ex-r) * .36);transform:translateY(0) scale(.95);box-shadow:inset 0 0 0 99rem hsl(var(--fg) / .12)}[data-ui=expressive] .btn:is([aria-pressed=true],.is-on){border-radius:calc(var(--ex-r) * .55)}[data-ui=expressive] .btn:is([aria-pressed=true],.is-on):hover{border-radius:calc(var(--ex-r) * .7)}[data-ui=expressive] .bt-nav{border-radius:1.5rem;transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-nav:hover{border-radius:1.1rem}[data-ui=expressive] .bt-nav:active{border-radius:.6rem}[data-ui=expressive] .btn:is([data-open],[aria-expanded=true]){border-radius:calc(var(--ex-r) * .36);transform:translateY(0) scale(.95);box-shadow:inset 0 0 0 99rem hsl(var(--fg) / .12)}[data-ui=expressive] .bt-btngroup>.btn:is([data-open],[aria-expanded=true]){border-radius:6px!important;transform:none}[data-ui=expressive] .bt-play{transition:border-radius var(--ex-slow-ms) var(--ex-slow),width var(--ex-slow-ms) var(--ex-slow),transform var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-play:not([data-playing]){border-radius:1.8rem!important}[data-ui=expressive] .bt-play:not([data-playing]):hover{border-radius:1.3rem!important}[data-ui=expressive] .bt-play[data-playing]{border-radius:1.1rem!important}[data-ui=expressive] .bt-play[data-playing]:hover{border-radius:1.5rem!important}[data-ui=expressive] .bt-play:active{border-radius:.7rem!important;transform:scale(.94)}[data-ui=expressive] .bt-btngroup>.btn:hover{border-radius:12px!important}[data-ui=expressive] .bt-btngroup>.btn:first-child:hover{border-radius:var(--ex-outer) 12px 12px var(--ex-outer)!important}[data-ui=expressive] .bt-btngroup>.btn:last-child:hover{border-radius:12px var(--ex-outer) var(--ex-outer) 12px!important}[data-ui=expressive] .bt-btngroup>.btn:active,[data-ui=expressive] .bt-btngroup>.btn:first-child:active,[data-ui=expressive] .bt-btngroup>.btn:last-child:active{border-radius:6px!important;transform:none}@media(max-width:767px){[data-ui=expressive] .bt-player{margin:0 8px 2px;border-radius:28px 28px 8px 8px}[data-ui=expressive] .bt-tabbar{margin:0 8px 8px;border-radius:8px 8px 28px 28px;box-shadow:none;background:var(--ex-s2)}}[data-ui=expressive][data-layout=dock] .bt-player{margin:0 8px 2px;border-radius:28px 28px 8px 8px}[data-ui=expressive][data-layout=dock] .bt-tabbar{margin:0 8px 8px;border-radius:8px 8px 28px 28px;box-shadow:none;background:var(--ex-s2)}@keyframes ex-pop{0%{opacity:0;transform:scale(.86) translateY(10px)}to{opacity:1;transform:none}}[data-ui=expressive] .bt-tile{animation:ex-pop var(--ex-def-ms) var(--ex-def) both}[data-ui=expressive] .bt-tile:nth-child(2){animation-delay:40ms}[data-ui=expressive] .bt-tile:nth-child(3){animation-delay:80ms}[data-ui=expressive] .bt-tile:nth-child(4){animation-delay:.12s}[data-ui=expressive] .bt-tile:nth-child(5){animation-delay:.16s}[data-ui=expressive] .bt-tile:nth-child(6){animation-delay:.2s}[data-ui=expressive] .bt-tile:nth-child(n+7){animation-delay:.24s}[data-ui=expressive] .bt-tile:hover .bt-cover:not([data-kind=artist]){border-radius:40% 40% 28px 28px/28px}[data-ui=expressive] .bt-tile:active .bt-cover:not([data-kind=artist]){border-radius:14px;transform:scale(.97)}[data-ui=expressive] .chip{border-radius:9999px;transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color .2s}[data-ui=expressive] .chip:hover{border-radius:12px}[data-ui=expressive] .chip:active{border-radius:8px;transform:scale(.96)}[data-ui=expressive] input[type=checkbox]{transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color .16s}[data-ui=expressive] input[type=checkbox]:checked{border-radius:40%}[data-ui=expressive] input[type=checkbox]:active{border-radius:30%;transform:scale(.88)}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-tile{animation:none}}[data-ui=expressive]:not([data-glass=real]){--ex-cont: color-mix(in oklab, var(--ex-s3) 70%, black)}[data-ui=expressive]:not([data-glass=real]) .bt-player .btn{background:transparent;color:inherit}[data-ui=expressive]:not([data-glass=real]) .bt-player .bt-play{background:hsl(var(--accent));color:hsl(var(--accent-fg))}[data-ui=expressive]:not([data-glass=real]) .bt-row:not(.bt-row-flat){background:var(--ex-s2);border-radius:22px!important;margin-block:3px}[data-ui=expressive]:not([data-glass=real]) .bt-row:not(.bt-row-flat):hover{border-radius:26px!important}[data-ui=expressive]:not([data-glass=real]) .bt-btngroup{background:var(--ex-cont);padding:4px;border-radius:9999px;gap:4px!important;--ex-inner: 1rem;--ex-outer: 9999px}[data-ui=expressive]:not([data-glass=real]) .bt-btngroup>.btn{background:var(--ex-s3);color:var(--ex-on-sc);min-height:3rem}[data-ui=expressive]:not([data-glass=real]) .bt-btngroup>.btn:is([aria-pressed=true],.is-on),[data-ui=expressive]:not([data-glass=real]) .bt-btngroup>.bt-play{background:hsl(var(--accent));color:hsl(var(--accent-fg))!important}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport{gap:6px;align-items:center}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport .btn:not(.bt-now-play){min-width:5.5rem;min-height:4.25rem;border-radius:9999px!important;background:var(--ex-s3)}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport .bt-now-play,[data-ui=expressive]:not([data-glass=real]) .bt-now-transport .bt-now-play[data-playing]{min-width:7rem;min-height:4.25rem;border-radius:1.6rem!important}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport .bt-now-play:active{border-radius:1rem!important}[data-ui=expressive]:not([data-glass=real]) .chip{padding:.45rem 1rem;background:transparent;box-shadow:inset 0 0 0 1px hsl(var(--fg) / .28)}[data-ui=expressive]:not([data-glass=real]) .chip:is([aria-selected=true],[aria-pressed=true],.is-on,[data-selected]){background:var(--ex-sc);box-shadow:none}[data-ui=expressive]:not([data-glass=real]) .bt-tab[aria-current=page],[data-ui=expressive]:not([data-glass=real]) .bt-nav[aria-current=page]{background:var(--ex-sc);color:var(--ex-on-sc);border-radius:9999px}[data-ui=expressive]:not([data-glass=real]) h1{font-weight:800;letter-spacing:-.01em}@property --bar{syntax: "<length>"; inherits: true; initial-value: 4px;}@property --cr{syntax: "<length>"; inherits: true; initial-value: .45rem;}@property --L{syntax: "<length>"; inherits: true; initial-value: 0px;}@property --lr{syntax: "<length>"; inherits: true; initial-value: .1px;}@property --hw{syntax: "<length>"; inherits: true; initial-value: 4px;}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn{--tp-r: 1.4rem;--tp-s: 6px;--tp-l: var(--tp-r);--tp-rr: var(--tp-r);border-radius:var(--tp-l) var(--tp-rr) var(--tp-rr) var(--tp-l)!important;transform:none}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn:hover{--tp-r: 1.1rem}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn:first-child{--tp-rr: var(--tp-s)}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn:not(:first-child):not(:last-child){--tp-l: var(--tp-s);--tp-rr: var(--tp-s)}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn:last-child{--tp-l: var(--tp-s)}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn:not(:first-child):not(:last-child):is(:hover,:active,[aria-pressed=true]){--tp-l: var(--tp-r);--tp-rr: var(--tp-r)}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn:first-child:has(+.btn:not(:last-child):is(:hover,:active,[aria-pressed=true])){--tp-rr: var(--tp-r)}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn:not(:first-child):not(:last-child):is(:hover,:active,[aria-pressed=true])+.btn.btn:last-child{--tp-l: var(--tp-r)}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn:last-child:is([data-open],[aria-expanded=true]){padding-inline:1.25rem!important}[data-ui=expressive] .bt-triplay>.btn:last-child svg{transition:transform var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-triplay>.btn:last-child:is([data-open],[aria-expanded=true]) svg{transform:rotate(180deg)}[data-ui=expressive] .bt-range[aria-label=Seek]{--bar: 4px;--cr: var(--d);--L: 0px;--lr: .1px;transition:--gap .32s cubic-bezier(.34,1.3,.64,1),--d .32s cubic-bezier(.34,1.3,.64,1),--cr .36s var(--ex-def),--L .36s var(--ex-def),--lr .36s var(--ex-def);background:radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * 1) calc(50% + var(--L) * 0),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * .766) calc(50% + var(--L) * .643),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * .174) calc(50% + var(--L) * .985),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * -.5) calc(50% + var(--L) * .866),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * -.94) calc(50% + var(--L) * .342),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * -.94) calc(50% + var(--L) * -.342),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * -.5) calc(50% + var(--L) * -.866),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * .174) calc(50% + var(--L) * -.985),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * .766) calc(50% + var(--L) * -.643),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle var(--cr) at var(--x) 50%,var(--rng-fill) calc(var(--cr) - 1px),transparent var(--cr)) center / 100% 1.6rem no-repeat;background-size:100% 1.6rem;background-repeat:no-repeat;background-position:center}[data-ui=expressive] .bt-range[aria-label=Seek]:hover:not(:active){--bar: 8px}[data-ui=expressive] .bt-range[aria-label=Seek][data-near]:not(:active){--cr: calc(var(--d) * .8);--L: calc(var(--d) * .7);--lr: calc(var(--d) * .46)}[data-ui=expressive] .bt-range[aria-label=Seek]:active{--bar: 8px}[data-ui=expressive] svg.animate-spin{--ex-poly-soft-burst: polygon(57.7333% 16.7%, 58.3417% 17.5417%, 59.1% 18.2167%, 59.9917% 18.7%, 60.9583% 18.9667%, 61.975% 19.0083%, 62.9917% 18.8083%, 63.9583% 18.4333%, 64.9167% 18.05%, 65.8667% 17.6667%, 66.8167% 17.2833%, 67.7667% 16.9%, 68.7167% 16.525%, 69.6667% 16.1417%, 70.625% 15.7583%, 71.675% 15.4833%, 72.7083% 15.4667%, 73.6917% 15.6833%, 74.5917% 16.1083%, 75.3667% 16.7167%, 75.9917% 17.4833%, 76.4333% 18.3833%, 76.65% 19.4%, 76.6333% 20.4667%, 76.5583% 21.4833%, 76.475% 22.5083%, 76.4% 23.5333%, 76.325% 24.55%, 76.25% 25.575%, 76.175% 26.6%, 76.1% 27.6167%, 76.1% 28.6583%, 76.3333% 29.65%, 76.7917% 30.5417%, 77.4417% 31.3083%, 78.2583% 31.9167%, 79.2167% 32.325%, 80.225% 32.575%, 81.2167% 32.8167%, 82.2167% 33.0583%, 83.2083% 33.3%, 84.2083% 33.5417%, 85.2% 33.7833%, 86.2% 34.025%, 87.2083% 34.275%, 88.2083% 34.6833%, 89.0417% 35.2917%, 89.6833% 36.0583%, 90.1333% 36.9333%, 90.3833% 37.8917%, 90.4% 38.8833%, 90.1833% 39.8667%, 89.725% 40.8083%, 89.0583% 41.6417%, 88.3917% 42.4167%, 87.725% 43.2%, 87.0583% 43.975%, 86.3917% 44.75%, 85.725% 45.5333%, 85.0583% 46.3083%, 84.3917% 47.0917%, 83.7833% 47.9417%, 83.4083% 48.8917%, 83.2667% 49.8833%, 83.3583% 50.8833%, 83.6833% 51.85%, 84.2417% 52.725%, 84.9083% 53.5083%, 85.5833% 54.2917%, 86.25% 55.0667%, 86.9167% 55.8417%, 87.5833% 56.625%, 88.25% 57.4%, 88.9167% 58.1833%, 89.5917% 58.9917%, 90.1083% 59.9167%, 90.375% 60.8917%, 90.4% 61.8833%, 90.2083% 62.85%, 89.8% 63.75%, 89.1917% 64.5417%, 88.4% 65.1833%, 87.4417% 65.6417%, 86.4167% 65.9083%, 85.4167% 66.15%, 84.425% 66.3917%, 83.425% 66.6333%, 82.4333% 66.875%, 81.4333% 67.1167%, 80.4417% 67.3583%, 79.4417% 67.6%, 78.45% 67.9667%, 77.6% 68.5333%, 76.9167% 69.2667%, 76.4167% 70.1417%, 76.1333% 71.1083%, 76.0833% 72.15%, 76.1583% 73.1667%, 76.2333% 74.1917%, 76.3083% 75.2167%, 76.3833% 76.2333%, 76.4583% 77.2583%, 76.5417% 78.2833%, 76.6167% 79.3%, 76.6667% 80.3583%, 76.5% 81.3917%, 76.1083% 82.3167%, 75.5167% 83.1167%, 74.7667% 83.7667%, 73.8917% 84.2333%, 72.925% 84.4917%, 71.9% 84.5333%, 70.85% 84.3167%, 69.875% 83.9333%, 68.925% 83.55%, 67.975% 83.1667%, 67.0167% 82.7833%, 66.0667% 82.4%, 65.1167% 82.0167%, 64.1667% 81.6333%, 63.2083% 81.25%, 62.2% 81.0083%, 61.175% 81%, 60.1917% 81.2167%, 59.2833% 81.65%, 58.4917% 82.2833%, 57.85% 83.1%, 57.3083% 83.9667%, 56.7583% 84.8417%, 56.2167% 85.7083%, 55.6667% 86.575%, 55.125% 87.4417%, 54.575% 88.3083%, 54.0333% 89.175%, 53.4417% 90.0583%, 52.6833% 90.7833%, 51.8083% 91.2917%, 50.8583% 91.5917%, 49.8667% 91.6667%, 48.8833% 91.525%, 47.95% 91.175%, 47.1% 90.6%, 46.3917% 89.8083%, 45.825% 88.9333%, 45.2833% 88.0583%, 44.7333% 87.1917%, 44.1917% 86.325%, 43.6417% 85.4583%, 43.1% 84.5917%, 42.55% 83.725%, 42% 82.85%, 41.3083% 82.0833%, 40.4833% 81.5%, 39.55% 81.1333%, 38.55% 80.975%, 37.525% 81.05%, 36.525% 81.3667%, 35.575% 81.7417%, 34.625% 82.125%, 33.675% 82.5083%, 32.725% 82.8917%, 31.775% 83.275%, 30.825% 83.6583%, 29.875% 84.0417%, 28.8667% 84.4%, 27.825% 84.55%, 26.8083% 84.4417%, 25.8667% 84.1167%, 25.0167% 83.6%, 24.3083% 82.9083%, 23.775% 82.0667%, 23.4417% 81.1083%, 23.35% 80.05%, 23.425% 79.0167%, 23.5% 77.9917%, 23.575% 76.9667%, 23.65% 75.95%, 23.725% 74.925%, 23.8% 73.9%, 23.875% 72.8833%, 23.9417% 71.85%, 23.825% 70.825%, 23.475% 69.875%, 22.925% 69.0417%, 22.1833% 68.35%, 21.2917% 67.8417%, 20.2917% 67.5333%, 19.2917% 67.2917%, 18.3% 67.05%, 17.3% 66.8083%, 16.3083% 66.5667%, 15.3083% 66.325%, 14.3167% 66.0833%, 13.3167% 65.8417%, 12.2833% 65.5333%, 11.3667% 65.0167%, 10.6333% 64.3333%, 10.075% 63.5%, 9.7333% 62.5833%, 9.6% 61.6%, 9.6917% 60.6083%, 10.0333% 59.6417%, 10.625% 58.7417%, 11.2917% 57.9583%, 11.9583% 57.1833%, 12.625% 56.4%, 13.2917% 55.625%, 13.9583% 54.8417%, 14.625% 54.0667%, 15.2917% 53.2917%, 15.9583% 52.4917%, 16.45% 51.5833%, 16.7083% 50.6%, 16.7333% 49.6%, 16.525% 48.6167%, 16.0833% 47.6917%, 15.4333% 46.8667%, 14.7667% 46.0917%, 14.1% 45.3083%, 13.4333% 44.5333%, 12.7667% 43.75%, 12.1% 42.975%, 11.4333% 42.2%, 10.7667% 41.4167%, 10.1333% 40.55%, 9.7417% 39.5917%, 9.6% 38.6%, 9.6833% 37.6167%, 9.9833% 36.675%, 10.4917% 35.825%, 11.1917% 35.1%, 12.075% 34.55%, 13.1% 34.2%, 14.1% 33.9583%, 15.0917% 33.7167%, 16.0917% 33.475%, 17.0833% 33.2333%, 18.0833% 32.9917%, 19.0833% 32.75%, 20.075% 32.5083%, 21.0833% 32.2333%, 22.0083% 31.7667%, 22.775% 31.1083%, 23.375% 30.3%, 23.7667% 29.375%, 23.9417% 28.3667%, 23.8917% 27.3333%, 23.8167% 26.3083%, 23.7417% 25.2833%, 23.6667% 24.2583%, 23.5917% 23.2417%, 23.5167% 22.2167%, 23.4417% 21.1917%, 23.3667% 20.175%, 23.4% 19.1%, 23.6833% 18.1167%, 24.1833% 17.25%, 24.85% 16.525%, 25.675% 15.9667%, 26.6% 15.6%, 27.6% 15.4417%, 28.6417% 15.5333%, 29.6667% 15.8667%, 30.6167% 16.25%, 31.5667% 16.6333%, 32.5167% 17.0167%, 33.4667% 17.3917%, 34.425% 17.775%, 35.375% 18.1583%, 36.325% 18.5417%, 37.3083% 18.8917%, 38.325% 19.0167%, 39.3333% 18.9083%, 40.2833% 18.5833%, 41.1417% 18.05%, 41.8667% 17.3167%, 42.4333% 16.45%, 42.9833% 15.5833%, 43.525% 14.7167%, 44.075% 13.85%, 44.6167% 12.9833%, 45.1667% 12.1167%, 45.7083% 11.25%, 46.2583% 10.375%, 46.2583% 10.375%, 46.9333% 9.5417%, 47.7583% 8.925%, 48.675% 8.5167%, 49.65% 8.3333%, 50.6417% 8.3667%, 51.6083% 8.6083%, 52.5083% 9.075%, 53.2917% 9.7583%, 53.9167% 10.625%, 54.4583% 11.4917%, 55.0083% 12.3583%, 55.55% 13.225%, 56.1% 14.0917%, 56.6417% 14.9667%, 57.1917% 15.8333%) padding-box;--ex-poly-9-sided-cookie: polygon(59.4917% 12.65%, 60.2083% 13.175%, 60.9583% 13.6417%, 61.7333% 14.0667%, 62.5333% 14.4417%, 63.3583% 14.7583%, 64.2% 15.0167%, 65.0583% 15.225%, 65.925% 15.375%, 66.8083% 15.475%, 67.65% 15.5083%, 68.6917% 15.525%, 69.4833% 15.5667%, 70.3833% 15.6667%, 71.2667% 15.8333%, 72.1333% 16.05%, 72.975% 16.325%, 73.7917% 16.65%, 74.5833% 17.0333%, 75.35% 17.4583%, 76.0833% 17.9333%, 76.7833% 18.45%, 77.4417% 19.0083%, 78.075% 19.6167%, 78.6583% 20.2583%, 79.2083% 20.9417%, 79.7083% 21.6583%, 80.1667% 22.4083%, 80.575% 23.2%, 80.9333% 24.0083%, 81.2417% 24.8583%, 81.4917% 25.725%, 81.6583% 26.4833%, 81.85% 27.5083%, 82.05% 28.3417%, 82.3% 29.1833%, 82.6167% 30.0167%, 82.975% 30.8167%, 83.3917% 31.5917%, 83.8583% 32.3417%, 84.3667% 33.0583%, 84.925% 33.7417%, 85.5333% 34.3917%, 86.1667% 34.9833%, 86.95% 35.6583%, 87.5167% 36.175%, 88.15% 36.825%, 88.7333% 37.5167%, 89.2667% 38.2333%, 89.75% 38.975%, 90.175% 39.7417%, 90.55% 40.5417%, 90.875% 41.35%, 91.1417% 42.1833%, 91.3583% 43.025%, 91.5167% 43.8833%, 91.6167% 44.75%, 91.6667% 45.6167%, 91.6583% 46.4917%, 91.5917% 47.3667%, 91.4667% 48.2333%, 91.2833% 49.1%, 91.05% 49.9583%, 90.75% 50.8083%, 90.3917% 51.6417%, 90.0333% 52.3417%, 89.525% 53.2583%, 89.1333% 54%, 88.775% 54.8083%, 88.4667% 55.6417%, 88.2167% 56.4833%, 88.025% 57.3417%, 87.8833% 58.2167%, 87.8% 59.0917%, 87.7833% 59.975%, 87.8167% 60.8583%, 87.9083% 61.7417%, 88.0667% 62.725%, 88.1833% 63.4917%, 88.2583% 64.4%, 88.275% 65.3%, 88.2333% 66.1917%, 88.1333% 67.075%, 87.975% 67.9417%, 87.7667% 68.7917%, 87.5% 69.625%, 87.175% 70.4417%, 86.8083% 71.225%, 86.3833% 71.9917%, 85.9167% 72.725%, 85.4% 73.425%, 84.8417% 74.1%, 84.2417% 74.7333%, 83.5917% 75.325%, 82.9% 75.8833%, 82.175% 76.4%, 81.4083% 76.8583%, 80.6083% 77.2833%, 79.8417% 77.6167%, 78.95% 77.9583%, 78.125% 78.2833%, 77.3167% 78.6667%, 76.5417% 79.0917%, 75.8% 79.575%, 75.0917% 80.0917%, 74.4167% 80.6667%, 73.7833% 81.275%, 73.1917% 81.925%, 72.6417% 82.6167%, 72.1333% 83.35%, 71.6417% 84.15%, 71.1917% 84.8917%, 70.7% 85.6083%, 70.1417% 86.325%, 69.5417% 86.9833%, 68.9083% 87.6083%, 68.2417% 88.1833%, 67.5333% 88.7083%, 66.8% 89.1833%, 66.0417% 89.6083%, 65.25% 89.9917%, 64.45% 90.3167%, 63.6167% 90.5917%, 62.775% 90.8083%, 61.9167% 90.975%, 61.05% 91.0833%, 60.175% 91.1417%, 59.2917% 91.1417%, 58.4% 91.075%, 57.5167% 90.9583%, 56.6333% 90.775%, 55.7667% 90.5417%, 54.9917% 90.2833%, 54.075% 89.9667%, 53.2167% 89.725%, 52.35% 89.55%, 51.475% 89.425%, 50.6% 89.3583%, 49.7167% 89.3417%, 48.8417% 89.3917%, 47.9583% 89.4917%, 47.0917% 89.6583%, 46.2333% 89.875%, 45.425% 90.1333%, 44.4583% 90.4667%, 43.6833% 90.7%, 42.8% 90.9%, 41.9167% 91.0417%, 41.0333% 91.125%, 40.15% 91.15%, 39.2667% 91.1167%, 38.3917% 91.025%, 37.5333% 90.875%, 36.6833% 90.675%, 35.85% 90.4167%, 35.0333% 90.1083%, 34.2417% 89.75%, 33.475% 89.3417%, 32.725% 88.8833%, 32.0167% 88.375%, 31.3333% 87.8167%, 30.6833% 87.2167%, 30.0667% 86.5667%, 29.5% 85.8667%, 28.9667% 85.1333%, 28.5583% 84.4833%, 28.0333% 83.6083%, 27.55% 82.875%, 27.0167% 82.1667%, 26.4333% 81.5%, 25.8167% 80.875%, 25.1583% 80.2917%, 24.4583% 79.75%, 23.725% 79.2583%, 22.9667% 78.8167%, 22.1667% 78.4167%, 21.3917% 78.0833%, 20.4083% 77.7167%, 19.6917% 77.4167%, 18.875% 77.0167%, 18.1% 76.5667%, 17.3583% 76.075%, 16.65% 75.5333%, 15.9917% 74.95%, 15.375% 74.3333%, 14.7917% 73.675%, 14.2667% 72.9833%, 13.775% 72.2583%, 13.3417% 71.5083%, 12.95% 70.725%, 12.6167% 69.925%, 12.3333% 69.1%, 12.1% 68.25%, 11.9167% 67.3917%, 11.8% 66.5167%, 11.7333% 65.625%, 11.7333% 64.725%, 11.7917% 63.825%, 11.8833% 63.05%, 12.0583% 62.0083%, 12.1583% 61.175%, 12.2167% 60.2917%, 12.2167% 59.4083%, 12.1583% 58.525%, 12.0333% 57.65%, 11.8667% 56.7917%, 11.6333% 55.9417%, 11.35% 55.1%, 11.0083% 54.2833%, 10.6083% 53.4917%, 10.1167% 52.6167%, 9.7583% 51.9333%, 9.375% 51.1083%, 9.0583% 50.2667%, 8.7917% 49.4083%, 8.5917% 48.5417%, 8.45% 47.675%, 8.3667% 46.8%, 8.3333% 45.925%, 8.3583% 45.0583%, 8.4417% 44.1917%, 8.5833% 43.3333%, 8.775% 42.4833%, 9.025% 41.65%, 9.325% 40.825%, 9.6833% 40.025%, 10.0917% 39.25%, 10.5583% 38.4917%, 11.0667% 37.7667%, 11.6333% 37.0667%, 12.25% 36.4083%, 12.8417% 35.85%, 13.6083% 35.1833%, 14.2417% 34.6167%, 14.8667% 33.9833%, 15.4417% 33.3083%, 15.9667% 32.6%, 16.45% 31.8667%, 16.8833% 31.1%, 17.2667% 30.3083%, 17.5917% 29.4833%, 17.875% 28.6417%, 18.0917% 27.7833%, 18.2833% 26.8333%, 18.4417% 26.0333%, 18.6667% 25.1667%, 18.9583% 24.3083%, 19.2917% 23.4833%, 19.6833% 22.6917%, 20.125% 21.925%, 20.6083% 21.1917%, 21.1417% 20.5%, 21.7167% 19.8417%, 22.3333% 19.225%, 22.9833% 18.6417%, 23.6667% 18.1083%, 24.3917% 17.6167%, 25.1417% 17.175%, 25.925% 16.7833%, 26.7333% 16.4333%, 27.5667% 16.1417%, 28.425% 15.9083%, 29.3% 15.725%, 30.2% 15.6%, 31.0583% 15.5333%, 31.9417% 15.5167%, 32.875% 15.4917%, 33.7583% 15.4167%, 34.6333% 15.2833%, 35.5% 15.1%, 36.35% 14.8583%, 37.175% 14.5583%, 37.9833% 14.2083%, 38.7667% 13.8%, 39.525% 13.35%, 40.2583% 12.8417%, 40.9583% 12.2917%, 40.9583% 12.2917%, 41.7% 11.6917%, 42.375% 11.2%, 43.1333% 10.7167%, 43.925% 10.2917%, 44.7333% 9.9167%, 45.5583% 9.6%, 46.4% 9.3417%, 47.25% 9.1333%, 48.1083% 8.9833%, 48.975% 8.8917%, 49.8417% 8.85%, 50.7167% 8.875%, 51.5833% 8.9417%, 52.45% 9.075%, 53.3% 9.2583%, 54.15% 9.5%, 54.975% 9.8%, 55.7917% 10.15%, 56.5833% 10.5583%, 57.3583% 11.025%, 58.1083% 11.5417%, 58.7167% 12.025%) padding-box;--ex-poly-pentagon: polygon(59.3167% 12.6083%, 60.0167% 13.1167%, 60.7167% 13.625%, 61.4167% 14.1333%, 62.1167% 14.65%, 62.8167% 15.1583%, 63.5167% 15.6667%, 64.225% 16.175%, 64.925% 16.6833%, 65.625% 17.1917%, 66.325% 17.7%, 67.025% 18.2083%, 67.725% 18.725%, 68.425% 19.2333%, 69.1333% 19.7417%, 69.8333% 20.25%, 70.5333% 20.7583%, 71.2333% 21.2667%, 71.9333% 21.775%, 72.6333% 22.2833%, 73.3333% 22.8%, 74.0417% 23.3083%, 74.7417% 23.8167%, 75.4417% 24.325%, 76.1417% 24.8333%, 76.8417% 25.3417%, 77.5417% 25.85%, 78.2417% 26.3667%, 78.95% 26.875%, 79.65% 27.3833%, 80.35% 27.8917%, 81.05% 28.4%, 81.75% 28.9083%, 82.45% 29.4167%, 83.15% 29.925%, 83.85% 30.4417%, 84.5583% 30.95%, 85.2583% 31.4583%, 85.9583% 32.0083%, 86.625% 32.6%, 87.25% 33.2083%, 87.8333% 33.8583%, 88.375% 34.5333%, 88.8833% 35.225%, 89.35% 35.95%, 89.775% 36.6917%, 90.1583% 37.4583%, 90.5% 38.2417%, 90.8% 39.0417%, 91.0583% 39.8583%, 91.2667% 40.6833%, 91.4333% 41.525%, 91.5583% 42.3667%, 91.6333% 43.225%, 91.6667% 44.0833%, 91.65% 44.95%, 91.5833% 45.8167%, 91.475% 46.6833%, 91.3167% 47.5417%, 91.1% 48.4083%, 90.8417% 49.2583%, 90.575% 50.075%, 90.3083% 50.9%, 90.0417% 51.725%, 89.775% 52.55%, 89.5083% 53.375%, 89.2417% 54.2%, 88.9667% 55.025%, 88.7% 55.85%, 88.4333% 56.675%, 88.1667% 57.5%, 87.9% 58.325%, 87.6333% 59.1417%, 87.3667% 59.9667%, 87.0917% 60.7917%, 86.825% 61.6167%, 86.5583% 62.4417%, 86.2917% 63.2667%, 86.025% 64.0917%, 85.7583% 64.9167%, 85.4917% 65.7417%, 85.2167% 66.5667%, 84.95% 67.3917%, 84.6833% 68.2083%, 84.4167% 69.0333%, 84.15% 69.8583%, 83.8833% 70.6833%, 83.6167% 71.5083%, 83.35% 72.3333%, 83.075% 73.1583%, 82.8083% 73.9833%, 82.5417% 74.8083%, 82.275% 75.6333%, 82.0083% 76.4583%, 81.7417% 77.275%, 81.475% 78.1%, 81.2% 78.925%, 80.925% 79.7583%, 80.6083% 80.5917%, 80.25% 81.4%, 79.85% 82.175%, 79.4083% 82.925%, 78.9333% 83.65%, 78.4167% 84.3417%, 77.8667% 85%, 77.2833% 85.625%, 76.675% 86.225%, 76.025% 86.7833%, 75.35% 87.3083%, 74.65% 87.7917%, 73.925% 88.2417%, 73.175% 88.6583%, 72.4% 89.025%, 71.6083% 89.35%, 70.8% 89.6417%, 69.9667% 89.8833%, 69.1167% 90.0833%, 68.2583% 90.2333%, 67.3833% 90.3333%, 66.5% 90.3917%, 65.6167% 90.4%, 64.75% 90.4%, 63.8833% 90.4%, 63.0167% 90.4%, 62.15% 90.4%, 61.2833% 90.4%, 60.4167% 90.4%, 59.55% 90.4%, 58.6833% 90.4%, 57.8167% 90.4%, 56.95% 90.4%, 56.0833% 90.4%, 55.2167% 90.4%, 54.35% 90.4%, 53.4833% 90.4%, 52.6167% 90.4%, 51.75% 90.4%, 50.8833% 90.4%, 50.0167% 90.4%, 49.15% 90.4%, 48.2833% 90.4%, 47.4167% 90.4%, 46.55% 90.4%, 45.6833% 90.4%, 44.8167% 90.4%, 43.95% 90.4%, 43.0833% 90.4%, 42.2167% 90.4%, 41.35% 90.4%, 40.4833% 90.4%, 39.6167% 90.4%, 38.75% 90.4%, 37.8833% 90.4%, 37.0167% 90.4%, 36.15% 90.4%, 35.2833% 90.4%, 34.4167% 90.4%, 33.5333% 90.3917%, 32.65% 90.3417%, 31.775% 90.2333%, 30.9083% 90.0833%, 30.0667% 89.8917%, 29.2333% 89.65%, 28.425% 89.3667%, 27.625% 89.0417%, 26.85% 88.6667%, 26.1% 88.2583%, 25.375% 87.8083%, 24.675% 87.325%, 24% 86.8%, 23.35% 86.2417%, 22.7333% 85.65%, 22.15% 85.025%, 21.6% 84.3667%, 21.0833% 83.675%, 20.6083% 82.95%, 20.1667% 82.2%, 19.7583% 81.425%, 19.4% 80.625%, 19.0833% 79.7917%, 18.8083% 78.9583%, 18.5417% 78.1333%, 18.275% 77.3083%, 18% 76.4833%, 17.7333% 75.6583%, 17.4667% 74.8333%, 17.2% 74.0167%, 16.9333% 73.1917%, 16.6667% 72.3667%, 16.4% 71.5417%, 16.125% 70.7167%, 15.8583% 69.8917%, 15.5917% 69.0667%, 15.325% 68.2417%, 15.0583% 67.4167%, 14.7917% 66.5917%, 14.525% 65.7667%, 14.25% 64.95%, 13.9833% 64.125%, 13.7167% 63.3%, 13.45% 62.475%, 13.1833% 61.65%, 12.9167% 60.825%, 12.65% 60%, 12.3833% 59.175%, 12.1083% 58.35%, 11.8417% 57.525%, 11.575% 56.7%, 11.3083% 55.8833%, 11.0417% 55.0583%, 10.775% 54.2333%, 10.5083% 53.4083%, 10.2333% 52.5833%, 9.9667% 51.7583%, 9.7% 50.9333%, 9.4333% 50.1083%, 9.1667% 49.2833%, 8.9083% 48.4333%, 8.6917% 47.575%, 8.5333% 46.7167%, 8.4167% 45.85%, 8.35% 44.9833%, 8.3333% 44.1167%, 8.3583% 43.2583%, 8.4333% 42.4%, 8.5583% 41.55%, 8.725% 40.7167%, 8.9333% 39.8833%, 9.1917% 39.075%, 9.4833% 38.275%, 9.825% 37.4917%, 10.2083% 36.725%, 10.6333% 35.975%, 11.1% 35.2583%, 11.6% 34.5583%, 12.15% 33.8833%, 12.7333% 33.2333%, 13.3583% 32.6167%, 14.0167% 32.0333%, 14.7167% 31.4833%, 15.4167% 30.9667%, 16.1167% 30.4583%, 16.825% 29.95%, 17.525% 29.4417%, 18.225% 28.925%, 18.925% 28.4167%, 19.625% 27.9083%, 20.325% 27.4%, 21.025% 26.8917%, 21.7333% 26.3833%, 22.4333% 25.875%, 23.1333% 25.3667%, 23.8333% 24.85%, 24.5333% 24.3417%, 25.2333% 23.8333%, 25.9333% 23.325%, 26.6333% 22.8167%, 27.3417% 22.3083%, 28.0417% 21.8%, 28.7417% 21.2917%, 29.4417% 20.775%, 30.1417% 20.2667%, 30.8417% 19.7583%, 31.5417% 19.25%, 32.25% 18.7417%, 32.95% 18.2333%, 33.65% 17.725%, 34.35% 17.2083%, 35.05% 16.7%, 35.75% 16.1917%, 36.45% 15.6833%, 37.1583% 15.175%, 37.8583% 14.6667%, 38.5583% 14.1583%, 39.2583% 13.65%, 39.9583% 13.1333%, 40.6583% 12.625%, 40.6583% 12.625%, 41.4% 12.125%, 42.15% 11.6667%, 42.925% 11.25%, 43.7167% 10.8833%, 44.525% 10.5667%, 45.3417% 10.2917%, 46.175% 10.0583%, 47.0083% 9.875%, 47.8583% 9.7417%, 48.7083% 9.6417%, 49.5583% 9.6%, 50.4083% 9.6%, 51.2667% 9.6417%, 52.1167% 9.7333%, 52.9583% 9.8667%, 53.8% 10.05%, 54.625% 10.2833%, 55.4417% 10.55%, 56.25% 10.875%, 57.0417% 11.2417%, 57.8167% 11.65%, 58.575% 12.1083%) padding-box;--ex-poly-pill: polygon(62.075% 8.875%, 62.9083% 9.0333%, 63.7333% 9.2083%, 64.5667% 9.4%, 65.3833% 9.6167%, 66.2% 9.8583%, 67.0167% 10.1083%, 67.825% 10.3833%, 68.625% 10.675%, 69.4167% 10.9917%, 70.2083% 11.325%, 70.9917% 11.6833%, 71.7667% 12.0583%, 72.5417% 12.45%, 73.3% 12.8583%, 74.0583% 13.2917%, 74.8% 13.75%, 75.5333% 14.2167%, 76.2667% 14.7167%, 76.9833% 15.225%, 77.6917% 15.7583%, 78.3833% 16.3083%, 79.075% 16.8833%, 79.75% 17.4667%, 80.4083% 18.0833%, 81.0667% 18.7083%, 81.7% 19.3583%, 82.3167% 20.0167%, 82.9167% 20.6917%, 83.4917% 21.375%, 84.05% 22.0667%, 84.5917% 22.775%, 85.1083% 23.4833%, 85.6083% 24.2083%, 86.0917% 24.9417%, 86.55% 25.6833%, 86.9917% 26.4333%, 87.4083% 27.1917%, 87.8083% 27.9583%, 88.1917% 28.7333%, 88.55% 29.5167%, 88.8917% 30.3%, 89.2167% 31.1%, 89.5167% 31.9%, 89.8% 32.7%, 90.0583% 33.5167%, 90.3% 34.3333%, 90.525% 35.15%, 90.725% 35.975%, 90.9083% 36.8%, 91.075% 37.6333%, 91.2167% 38.4667%, 91.3417% 39.3%, 91.4417% 40.1417%, 91.525% 40.9833%, 91.5917% 41.825%, 91.6333% 42.6667%, 91.6583% 43.5083%, 91.6667% 44.3583%, 91.65% 45.2%, 91.6167% 46.0417%, 91.5667% 46.8833%, 91.4917% 47.725%, 91.4% 48.5667%, 91.2833% 49.4083%, 91.15% 50.2417%, 91% 51.075%, 90.825% 51.9%, 90.6333% 52.725%, 90.4167% 53.55%, 90.1833% 54.3667%, 89.9333% 55.1833%, 89.6667% 55.9917%, 89.375% 56.7917%, 89.0583% 57.5917%, 88.7333% 58.3833%, 88.3833% 59.1667%, 88.0083% 59.9417%, 87.6167% 60.7167%, 87.2083% 61.475%, 86.7833% 62.2333%, 86.3333% 62.975%, 85.8583% 63.7167%, 85.375% 64.4417%, 84.8667% 65.1667%, 84.3333% 65.875%, 83.7917% 66.575%, 83.2167% 67.2583%, 82.6333% 67.9417%, 82.025% 68.6083%, 81.4% 69.2583%, 80.775% 69.8833%, 80.1667% 70.4917%, 79.5583% 71.1%, 78.95% 71.7167%, 78.3333% 72.325%, 77.725% 72.9333%, 77.1167% 73.5417%, 76.5083% 74.1583%, 75.8917% 74.7667%, 75.2833% 75.375%, 74.675% 75.9833%, 74.0667% 76.6%, 73.45% 77.2083%, 72.8417% 77.8167%, 72.2333% 78.425%, 71.625% 79.0417%, 71.0083% 79.65%, 70.4% 80.2583%, 69.7917% 80.8667%, 69.1583% 81.4917%, 68.5083% 82.1167%, 67.8333% 82.725%, 67.1583% 83.3083%, 66.4667% 83.875%, 65.7667% 84.4167%, 65.0583% 84.9417%, 64.3333% 85.45%, 63.6083% 85.9333%, 62.8667% 86.4%, 62.1167% 86.85%, 61.3667% 87.275%, 60.6% 87.6833%, 59.825% 88.0667%, 59.05% 88.4333%, 58.2583% 88.7833%, 57.4667% 89.1083%, 56.675% 89.4167%, 55.8667% 89.7083%, 55.0583% 89.975%, 54.2417% 90.225%, 53.425% 90.45%, 52.6% 90.6583%, 51.775% 90.85%, 50.95% 91.0167%, 50.1167% 91.1667%, 49.275% 91.3%, 48.4417% 91.4083%, 47.6% 91.5%, 46.7583% 91.575%, 45.9167% 91.625%, 45.075% 91.6583%, 44.225% 91.6667%, 43.3833% 91.6583%, 42.5417% 91.6333%, 41.7% 91.5833%, 40.8583% 91.5167%, 40.0167% 91.425%, 39.175% 91.325%, 38.3417% 91.1917%, 37.5083% 91.05%, 36.675% 90.8833%, 35.85% 90.6917%, 35.025% 90.4917%, 34.2083% 90.2667%, 33.3917% 90.0167%, 32.5833% 89.75%, 31.775% 89.4667%, 30.975% 89.1667%, 30.1833% 88.8417%, 29.4% 88.5%, 28.6167% 88.1333%, 27.8417% 87.75%, 27.075% 87.3417%, 26.325% 86.925%, 25.575% 86.4833%, 24.8333% 86.0167%, 24.1% 85.5333%, 23.375% 85.0333%, 22.6667% 84.5083%, 21.9583% 83.9667%, 21.2667% 83.4083%, 20.5917% 82.825%, 19.9167% 82.225%, 19.2583% 81.6%, 18.6167% 80.9667%, 17.9917% 80.3083%, 17.3833% 79.6417%, 16.7917% 78.9667%, 16.225% 78.275%, 15.675% 77.5833%, 15.15% 76.875%, 14.6333% 76.15%, 14.15% 75.425%, 13.675% 74.6833%, 13.225% 73.9417%, 12.8% 73.1833%, 12.3917% 72.425%, 12% 71.65%, 11.625% 70.875%, 11.275% 70.0917%, 10.9417% 69.3%, 10.6333% 68.5%, 10.3417% 67.7%, 10.0667% 66.8917%, 9.8167% 66.075%, 9.5833% 65.2583%, 9.375% 64.4333%, 9.1833% 63.6083%, 9.0083% 62.7833%, 8.85% 61.95%, 8.7167% 61.1167%, 8.6083% 60.275%, 8.5083% 59.4333%, 8.4417% 58.5917%, 8.3833% 57.75%, 8.35% 56.9083%, 8.3333% 56.0667%, 8.3417% 55.2167%, 8.3667% 54.375%, 8.4083% 53.5333%, 8.4667% 52.6917%, 8.5583% 51.85%, 8.6583% 51.0167%, 8.7833% 50.175%, 8.925% 49.3417%, 9.0833% 48.5083%, 9.2667% 47.6833%, 9.475% 46.8583%, 9.6917% 46.0417%, 9.9333% 45.225%, 10.2% 44.4083%, 10.475% 43.6083%, 10.7833% 42.8083%, 11.1% 42.0083%, 11.4417% 41.225%, 11.8% 40.4417%, 12.1833% 39.6667%, 12.5833% 38.9%, 13% 38.1417%, 13.4417% 37.3917%, 13.9% 36.65%, 14.3833% 35.9167%, 14.875% 35.1917%, 15.4% 34.475%, 15.9333% 33.775%, 16.4917% 33.0833%, 17.075% 32.4%, 17.6667% 31.725%, 18.2833% 31.0667%, 18.9167% 30.425%, 19.525% 29.8083%, 20.1417% 29.2%, 20.75% 28.5917%, 21.3583% 27.9833%, 21.9667% 27.3667%, 22.5833% 26.7583%, 23.1917% 26.15%, 23.8% 25.5417%, 24.4083% 24.925%, 25.025% 24.3167%, 25.6333% 23.7083%, 26.2417% 23.1%, 26.85% 22.4833%, 27.4667% 21.875%, 28.075% 21.2667%, 28.6833% 20.6583%, 29.2917% 20.0417%, 29.9083% 19.4333%, 30.5167% 18.825%, 30.5167% 18.825%, 31.1667% 18.1917%, 31.825% 17.575%, 32.5% 16.9833%, 33.1833% 16.4083%, 33.8833% 15.85%, 34.5833% 15.3167%, 35.3% 14.8%, 36.025% 14.3083%, 36.7583% 13.825%, 37.5083% 13.375%, 38.2583% 12.9333%, 39.0167% 12.5167%, 39.7833% 12.125%, 40.5583% 11.7417%, 41.3417% 11.3917%, 42.1333% 11.05%, 42.925% 10.7333%, 43.725% 10.4333%, 44.5333% 10.1583%, 45.35% 9.9%, 46.1667% 9.6583%, 46.9833% 9.4417%, 47.8083% 9.2417%, 48.6417% 9.0583%, 49.4667% 8.9%, 50.3% 8.7583%, 51.1417% 8.6417%, 51.9833% 8.5417%, 52.8167% 8.4583%, 53.6667% 8.4%, 54.5083% 8.3583%, 55.35% 8.3333%, 56.1917% 8.3333%, 57.0417% 8.35%, 57.8833% 8.3917%, 58.725% 8.45%, 59.5667% 8.525%, 60.4% 8.625%, 61.2417% 8.7417%) padding-box;--ex-poly-sunny: polygon(59.45% 14.4333%, 60.1167% 15.0167%, 60.7833% 15.6%, 61.6083% 16.3083%, 62.225% 16.8%, 62.8917% 17.2167%, 63.7% 17.575%, 64.5417% 17.825%, 65.2417% 17.9333%, 66.2% 18.0167%, 67.2% 18.0833%, 68.0833% 18.1417%, 68.975% 18.2%, 69.8583% 18.2667%, 70.7417% 18.325%, 71.6333% 18.3833%, 72.5167% 18.4417%, 72.5167% 18.4417%, 73.775% 18.5333%, 74.825% 18.6167%, 75.7083% 18.7167%, 76.4417% 18.85%, 77.0833% 19.025%, 77.7417% 19.3%, 78.5083% 19.75%, 79.2% 20.2917%, 79.8167% 20.925%, 80.35% 21.6333%, 80.775% 22.4167%, 81.0167% 23.0333%, 81.1833% 23.6917%, 81.3083% 24.45%, 81.4% 25.3583%, 81.4917% 26.45%, 81.575% 27.6583%, 81.6333% 28.5417%, 81.6917% 29.425%, 81.75% 30.3167%, 81.8167% 31.2%, 81.875% 32.0833%, 81.9333% 32.9667%, 82.0083% 34.0167%, 82.0833% 34.9083%, 82.2167% 35.6167%, 82.4917% 36.4583%, 82.875% 37.2583%, 83.2833% 37.8833%, 83.8083% 38.5333%, 84.5167% 39.35%, 85.1% 40.0167%, 85.6833% 40.6833%, 86.2667% 41.35%, 86.85% 42.025%, 87.4333% 42.6917%, 88.0167% 43.3583%, 88.775% 44.225%, 89.5083% 45.0833%, 90.1083% 45.8167%, 90.5833% 46.45%, 90.95% 47.0333%, 91.2167% 47.6%, 91.4833% 48.4417%, 91.6333% 49.3167%, 91.6667% 50.2%, 91.5833% 51.075%, 91.375% 51.9417%, 91.1083% 52.6583%, 90.8% 53.225%, 90.3917% 53.8333%, 89.8667% 54.5083%, 89.2083% 55.2833%, 88.4083% 56.2083%, 87.7667% 56.95%, 87.1833% 57.6167%, 86.6% 58.2833%, 86.0167% 58.95%, 85.4333% 59.625%, 84.85% 60.2917%, 84.225% 61%, 83.55% 61.7833%, 83.1083% 62.375%, 82.6917% 63.1%, 82.3583% 63.9167%, 82.15% 64.7167%, 82.05% 65.45%, 81.9667% 66.5167%, 81.9083% 67.4333%, 81.85% 68.3167%, 81.7833% 69.2%, 81.725% 70.0833%, 81.6667% 70.975%, 81.6083% 71.8583%, 81.5417% 72.8583%, 81.45% 74.0667%, 81.3667% 75.0667%, 81.2583% 75.9083%, 81.1167% 76.6167%, 80.9333% 77.2333%, 80.6% 77.9417%, 80.125% 78.7%, 79.5583% 79.375%, 78.9083% 79.9667%, 78.1833% 80.475%, 77.4083% 80.8667%, 76.8167% 81.075%, 76.1417% 81.225%, 75.3417% 81.3417%, 74.3917% 81.4333%, 73.25% 81.5167%, 72.125% 81.5917%, 71.2417% 81.6583%, 70.3583% 81.7167%, 69.475% 81.775%, 68.5833% 81.8333%, 67.7% 81.9%, 66.8167% 81.9583%, 65.7333% 82.0333%, 64.9167% 82.1167%, 64.175% 82.2833%, 63.3417% 82.5833%, 62.5583% 82.9917%, 61.975% 83.4%, 61.275% 83.9917%, 60.4917% 84.6667%, 59.825% 85.25%, 59.1583% 85.8417%, 58.4833% 86.425%, 57.8167% 87.0083%, 57.15% 87.5917%, 56.4833% 88.175%, 55.55% 88.9833%, 54.7333% 89.6833%, 54.025% 90.25%, 53.4% 90.6917%, 52.825% 91.025%, 52.2% 91.3%, 51.3417% 91.5417%, 50.4667% 91.6583%, 49.5833% 91.6667%, 48.7083% 91.55%, 47.85% 91.3167%, 47.2083% 91.05%, 46.6333% 90.7167%, 46.0167% 90.275%, 45.3167% 89.7167%, 44.5% 89.025%, 43.5583% 88.2083%, 42.8917% 87.625%, 42.225% 87.0417%, 41.5583% 86.4583%, 40.8833% 85.875%, 40.2167% 85.2917%, 39.55% 84.7083%, 38.775% 84.0333%, 38.0583% 83.4333%, 37.4917% 83.025%, 36.7083% 82.6083%, 35.875% 82.3%, 35.125% 82.125%, 34.325% 82.0333%, 33.2417% 81.9583%, 32.3583% 81.9%, 31.4667% 81.8417%, 30.5833% 81.7833%, 29.7% 81.7167%, 28.8083% 81.6583%, 27.925% 81.6%, 26.825% 81.525%, 25.675% 81.4417%, 24.7083% 81.35%, 23.9083% 81.2333%, 23.225% 81.0833%, 22.625% 80.8833%, 21.8667% 80.5%, 21.1333% 80%, 20.475% 79.4167%, 19.9% 78.7417%, 19.425% 77.9917%, 19.0833% 77.275%, 18.8917% 76.6583%, 18.75% 75.9583%, 18.6417% 75.125%, 18.55% 74.1333%, 18.4667% 72.9417%, 18.3917% 71.9167%, 18.3333% 71.025%, 18.275% 70.1417%, 18.2167% 69.2583%, 18.1583% 68.375%, 18.0917% 67.4833%, 18.0333% 66.6%, 17.95% 65.5083%, 17.8583% 64.7583%, 17.6583% 63.975%, 17.3333% 63.15%, 16.9167% 62.4083%, 16.4833% 61.825%, 15.825% 61.0583%, 15.1917% 60.3333%, 14.6083% 59.6667%, 14.025% 58.9917%, 13.4417% 58.325%, 12.8583% 57.6583%, 12.2667% 56.9917%, 11.65% 56.275%, 10.8333% 55.3417%, 10.175% 54.55%, 9.6333% 53.875%, 9.2167% 53.2667%, 8.9083% 52.6917%, 8.6333% 52%, 8.425% 51.1333%, 8.3333% 50.2583%, 8.3583% 49.375%, 8.5% 48.5%, 8.7667% 47.65%, 9.0333% 47.075%, 9.3917% 46.4917%, 9.8583% 45.8583%, 10.4417% 45.1333%, 11.175% 44.2833%, 11.9417% 43.4%, 12.525% 42.7333%, 13.1083% 42.0667%, 13.6917% 41.3917%, 14.275% 40.725%, 14.8583% 40.0583%, 15.4417% 39.3917%, 16.15% 38.5833%, 16.6917% 37.9167%, 17.1% 37.3083%, 17.4917% 36.5083%, 17.7667% 35.6667%, 17.9083% 34.9583%, 17.9917% 34.0833%, 18.0583% 33.025%, 18.1167% 32.1417%, 18.1833% 31.2583%, 18.2417% 30.3667%, 18.3% 29.4833%, 18.3583% 28.6%, 18.425% 27.7083%, 18.5% 26.525%, 18.5917% 25.425%, 18.6833% 24.5%, 18.8083% 23.7333%, 18.9667% 23.075%, 19.2% 22.4667%, 19.625% 21.6833%, 20.1417% 20.9667%, 20.75% 20.3333%, 21.4417% 19.7833%, 22.2083% 19.325%, 22.8833% 19.0333%, 23.5083% 18.8583%, 24.2417% 18.725%, 25.1083% 18.625%, 26.15% 18.5333%, 27.4% 18.45%, 28.3083% 18.3917%, 29.2% 18.325%, 30.0833% 18.2667%, 30.9667% 18.2083%, 31.8583% 18.15%, 32.7417% 18.0833%, 33.725% 18.0167%, 34.7083% 17.9417%, 35.4083% 17.8333%, 36.2417% 17.5917%, 37.0583% 17.2417%, 37.7333% 16.825%, 38.3417% 16.35%, 39.175% 15.6333%, 39.8417% 15.05%, 40.5083% 14.4667%, 41.175% 13.8833%, 41.85% 13.3%, 42.5167% 12.7167%, 43.1833% 12.1333%, 43.9833% 11.4417%, 44.875% 10.6667%, 45.6333% 10.0333%, 46.2917% 9.5333%, 46.8833% 9.1417%, 47.45% 8.85%, 48.225% 8.5833%, 49.0917% 8.4%, 49.975% 8.3333%, 50.85% 8.3917%, 51.725% 8.5667%, 52.5083% 8.8333%, 53.075% 9.1167%, 53.6667% 9.5%, 54.325% 10%, 55.075% 10.6167%, 55.9583% 11.3833%, 56.775% 12.0917%, 57.4417% 12.675%, 58.1083% 13.2583%, 58.775% 13.85%) padding-box;--ex-poly-4-sided-cookie: polygon(61.525% 10.1833%, 62.5833% 9.75%, 63.6333% 9.3833%, 64.6833% 9.075%, 65.7333% 8.8167%, 66.7833% 8.6167%, 67.825% 8.4667%, 68.8583% 8.375%, 69.8833% 8.3333%, 70.9% 8.3417%, 71.9% 8.4%, 72.9% 8.5083%, 73.8833% 8.6667%, 74.85% 8.8583%, 75.8083% 9.1083%, 76.7417% 9.3917%, 77.6667% 9.725%, 78.5667% 10.0917%, 79.45% 10.5%, 80.3083% 10.95%, 81.15% 11.4333%, 81.9667% 11.9583%, 82.7583% 12.5167%, 83.525% 13.1083%, 84.2667% 13.7333%, 84.9833% 14.3833%, 85.6667% 15.075%, 86.3167% 15.7833%, 86.9333% 16.525%, 87.525% 17.3%, 88.0833% 18.0917%, 88.6% 18.9083%, 89.0833% 19.75%, 89.525% 20.6167%, 89.9333% 21.5%, 90.3% 22.4%, 90.6333% 23.325%, 90.9167% 24.2667%, 91.15% 25.2167%, 91.35% 26.1917%, 91.5% 27.175%, 91.6% 28.1667%, 91.6583% 29.175%, 91.6667% 30.1917%, 91.6167% 31.225%, 91.525% 32.2583%, 91.375% 33.2917%, 91.1667% 34.3417%, 90.9083% 35.3917%, 90.5917% 36.4417%, 90.2167% 37.5%, 89.7917% 38.5417%, 89.3833% 39.4667%, 88.9833% 40.3917%, 88.5833% 41.325%, 88.1917% 42.2667%, 87.85% 43.225%, 87.55% 44.1917%, 87.3% 45.175%, 87.1% 46.1667%, 86.9417% 47.1583%, 86.8333% 48.1583%, 86.7667% 49.1583%, 86.7583% 50.1583%, 86.7833% 51.1667%, 86.8667% 52.1667%, 86.9917% 53.1667%, 87.1583% 54.1583%, 87.375% 55.1417%, 87.6417% 56.1167%, 87.9583% 57.0833%, 88.3167% 58.0417%, 88.7083% 58.975%, 89.1167% 59.9083%, 89.5167% 60.8333%, 89.9333% 61.7917%, 90.3417% 62.8417%, 90.7% 63.9%, 91% 64.95%, 91.2417% 66%, 91.425% 67.0417%, 91.5583% 68.0833%, 91.6417% 69.1083%, 91.6667% 70.1333%, 91.6417% 71.15%, 91.575% 72.15%, 91.4583% 73.15%, 91.2917% 74.125%, 91.0833% 75.0917%, 90.825% 76.0417%, 90.525% 76.975%, 90.1917% 77.8917%, 89.8083% 78.7917%, 89.3917% 79.6667%, 88.9333% 80.525%, 88.4333% 81.3583%, 87.9083% 82.1667%, 87.3417% 82.9583%, 86.7417% 83.7167%, 86.1083% 84.45%, 85.45% 85.1583%, 84.75% 85.8333%, 84.0333% 86.475%, 83.2833% 87.0917%, 82.5083% 87.6667%, 81.7083% 88.2167%, 80.8833% 88.725%, 80.0333% 89.2%, 79.1667% 89.6333%, 78.275% 90.0333%, 77.3667% 90.3917%, 76.4417% 90.7083%, 75.5% 90.975%, 74.5417% 91.2083%, 73.5667% 91.3917%, 72.575% 91.5333%, 71.575% 91.625%, 70.5667% 91.6667%, 69.55% 91.6583%, 68.525% 91.6%, 67.4833% 91.4917%, 66.4417% 91.325%, 65.4% 91.1083%, 64.35% 90.8333%, 63.2917% 90.5%, 62.2417% 90.1167%, 61.225% 89.6917%, 60.3% 89.2833%, 59.375% 88.8833%, 58.4417% 88.4833%, 57.4917% 88.1%, 56.5333% 87.7667%, 55.5583% 87.4833%, 54.575% 87.25%, 53.5917% 87.0583%, 52.5917% 86.9083%, 51.5917% 86.8167%, 50.5917% 86.7583%, 49.5833% 86.7583%, 48.5833% 86.8%, 47.5833% 86.8917%, 46.5833% 87.025%, 45.5917% 87.2083%, 44.6083% 87.4417%, 43.6333% 87.7167%, 42.675% 88.0417%, 41.725% 88.4083%, 40.7917% 88.8167%, 39.8667% 89.2167%, 38.9333% 89.6167%, 37.95% 90.0417%, 36.8917% 90.4417%, 35.8417% 90.7833%, 34.7833% 91.0667%, 33.7417% 91.2917%, 32.7% 91.4667%, 31.6583% 91.5833%, 30.6333% 91.65%, 29.6083% 91.6667%, 28.6% 91.6333%, 27.6% 91.55%, 26.6083% 91.4167%, 25.6333% 91.2417%, 24.6667% 91.025%, 23.725% 90.7583%, 22.7917% 90.45%, 21.8833% 90.1%, 20.9917% 89.7083%, 20.1167% 89.275%, 19.2667% 88.8083%, 18.4333% 88.3083%, 17.6333% 87.7667%, 16.85% 87.1917%, 16.1% 86.5833%, 15.375% 85.95%, 14.675% 85.275%, 14.0083% 84.575%, 13.3667% 83.85%, 12.7667% 83.0917%, 12.1917% 82.3083%, 11.6583% 81.5%, 11.15% 80.675%, 10.6917% 79.8167%, 10.2583% 78.95%, 9.875% 78.05%, 9.525% 77.1417%, 9.225% 76.2083%, 8.9583% 75.2583%, 8.7417% 74.3%, 8.5667% 73.3167%, 8.4417% 72.3333%, 8.3667% 71.325%, 8.3333% 70.3167%, 8.35% 69.2917%, 8.425% 68.2667%, 8.55% 67.225%, 8.725% 66.1833%, 8.9583% 65.1333%, 9.2417% 64.0833%, 9.5917% 63.0333%, 9.9917% 61.975%, 10.4083% 60.9917%, 10.8167% 60.0667%, 11.2167% 59.1417%, 11.6167% 58.2083%, 11.9833% 57.2583%, 12.3083% 56.2917%, 12.575% 55.3167%, 12.8083% 54.3333%, 12.9833% 53.3417%, 13.1167% 52.3417%, 13.2% 51.3417%, 13.2417% 50.3417%, 13.2333% 49.3333%, 13.1833% 48.3333%, 13.0833% 47.3333%, 12.9333% 46.3417%, 12.7333% 45.35%, 12.4917% 44.3667%, 12.2083% 43.3917%, 11.875% 42.4333%, 11.4917% 41.4833%, 11.0833% 40.5583%, 10.6833% 39.6333%, 10.2833% 38.7083%, 9.85% 37.6833%, 9.4667% 36.625%, 9.1417% 35.575%, 8.875% 34.525%, 8.6583% 33.4833%, 8.5% 32.4417%, 8.3917% 31.4%, 8.3417% 30.375%, 8.3417% 29.3583%, 8.3833% 28.35%, 8.475% 27.35%, 8.6167% 26.3667%, 8.8083% 25.3917%, 9.0417% 24.4333%, 9.3167% 23.4917%, 9.6333% 22.5667%, 10% 21.6583%, 10.4% 20.7667%, 10.8333% 19.9%, 11.3083% 19.0583%, 11.825% 18.2333%, 12.375% 17.4333%, 12.9583% 16.6583%, 13.575% 15.9167%, 14.2167% 15.1917%, 14.9% 14.5083%, 15.6% 13.8417%, 16.3417% 13.2167%, 17.1% 12.6167%, 17.8917% 12.0583%, 18.7% 11.525%, 19.5417% 11.0333%, 20.4% 10.575%, 21.275% 10.1583%, 22.175% 9.7833%, 23.0917% 9.45%, 24.025% 9.15%, 24.9833% 8.9%, 25.95% 8.6917%, 26.925% 8.5333%, 27.9167% 8.4167%, 28.925% 8.35%, 29.9417% 8.3333%, 30.9667% 8.3667%, 31.9917% 8.45%, 33.0333% 8.5833%, 34.075% 8.775%, 35.125% 9.025%, 36.175% 9.325%, 37.2333% 9.6833%, 38.2833% 10.1%, 39.2333% 10.5083%, 40.1667% 10.9167%, 41.0917% 11.3167%, 42.025% 11.7167%, 42.9833% 12.0667%, 43.95% 12.375%, 44.925% 12.6417%, 45.9167% 12.8583%, 46.9083% 13.025%, 47.9083% 13.1417%, 48.9083% 13.2167%, 49.9083% 13.25%, 50.9167% 13.225%, 51.9167% 13.1583%, 52.9167% 13.05%, 53.9083% 12.8917%, 54.9% 12.6833%, 55.875% 12.425%, 56.8417% 12.125%, 57.8% 11.7833%, 58.7417% 11.3917%, 59.675% 10.9833%, 60.6% 10.5833%, 61.525% 10.1833%) padding-box;--ex-poly-oval: polygon(68.575% 8.3583%, 69.3417% 8.4%, 70.1% 8.4583%, 70.85% 8.5333%, 71.6% 8.625%, 72.3333% 8.7417%, 73.0583% 8.8667%, 73.7833% 9.0167%, 74.4917% 9.1833%, 75.1917% 9.3667%, 75.8833% 9.575%, 76.5583% 9.7917%, 77.2333% 10.0333%, 77.8917% 10.2917%, 78.5417% 10.5667%, 79.175% 10.8667%, 79.8% 11.1833%, 80.4167% 11.5167%, 81.025% 11.8667%, 81.6083% 12.2417%, 82.1917% 12.625%, 82.7583% 13.0417%, 83.3083% 13.4667%, 83.85% 13.9167%, 84.375% 14.3833%, 84.8833% 14.8667%, 85.375% 15.375%, 85.8583% 15.8917%, 86.3083% 16.425%, 86.75% 16.9667%, 87.1667% 17.525%, 87.5667% 18.1%, 87.95% 18.6833%, 88.3083% 19.275%, 88.6583% 19.8833%, 88.975% 20.5083%, 89.2833% 21.1417%, 89.5667% 21.7833%, 89.8417% 22.4417%, 90.0917% 23.1%, 90.3167% 23.775%, 90.5333% 24.4667%, 90.725% 25.1583%, 90.9% 25.8667%, 91.0583% 26.575%, 91.2% 27.3%, 91.3167% 28.0333%, 91.425% 28.775%, 91.5083% 29.525%, 91.575% 30.275%, 91.625% 31.0417%, 91.65% 31.8167%, 91.6667% 32.5917%, 91.6583% 33.375%, 91.6417% 34.1667%, 91.6% 34.9667%, 91.5417% 35.7667%, 91.4667% 36.575%, 91.375% 37.3917%, 91.2667% 38.2083%, 91.1417% 39.0333%, 91% 39.8583%, 90.8333% 40.6917%, 90.6583% 41.5333%, 90.4583% 42.3667%, 90.25% 43.2167%, 90.0167% 44.0583%, 89.775% 44.9083%, 89.5083% 45.7583%, 89.2333% 46.6083%, 88.9333% 47.4667%, 88.625% 48.325%, 88.2917% 49.1833%, 87.9417% 50.0417%, 87.5833% 50.9%, 87.2083% 51.7583%, 86.8083% 52.625%, 86.4% 53.4833%, 85.9667% 54.3417%, 85.525% 55.2%, 85.0667% 56.0583%, 84.5917% 56.9167%, 84.1% 57.775%, 83.5917% 58.625%, 83.0667% 59.475%, 82.525% 60.325%, 81.975% 61.175%, 81.4% 62.0167%, 80.8167% 62.8583%, 80.2167% 63.6917%, 79.6% 64.525%, 78.9667% 65.3583%, 78.3167% 66.1833%, 77.65% 67%, 76.975% 67.8167%, 76.2833% 68.625%, 75.575% 69.4333%, 74.85% 70.225%, 74.1083% 71.0167%, 73.3583% 71.8083%, 72.5833% 72.5833%, 72.5833% 72.5833%, 71.8083% 73.3583%, 71.0167% 74.1083%, 70.225% 74.85%, 69.4333% 75.575%, 68.625% 76.2833%, 67.8167% 76.975%, 67% 77.65%, 66.1833% 78.3167%, 65.3583% 78.9667%, 64.525% 79.6%, 63.6917% 80.2167%, 62.8583% 80.8167%, 62.0167% 81.4%, 61.175% 81.975%, 60.325% 82.525%, 59.475% 83.0667%, 58.625% 83.5917%, 57.775% 84.1%, 56.9167% 84.5917%, 56.0583% 85.0667%, 55.2% 85.525%, 54.3417% 85.9667%, 53.4833% 86.4%, 52.625% 86.8083%, 51.7583% 87.2083%, 50.9% 87.5833%, 50.0417% 87.9417%, 49.1833% 88.2917%, 48.325% 88.625%, 47.4667% 88.9333%, 46.6083% 89.2333%, 45.7583% 89.5083%, 44.9083% 89.775%, 44.0583% 90.0167%, 43.2167% 90.25%, 42.3667% 90.4583%, 41.5333% 90.6583%, 40.6917% 90.8333%, 39.8583% 91%, 39.0333% 91.1417%, 38.2083% 91.2667%, 37.3917% 91.375%, 36.575% 91.4667%, 35.7667% 91.5417%, 34.9667% 91.6%, 34.1667% 91.6417%, 33.375% 91.6583%, 32.5917% 91.6667%, 31.8167% 91.65%, 31.0417% 91.625%, 30.275% 91.575%, 29.525% 91.5083%, 28.775% 91.425%, 28.0333% 91.3167%, 27.3% 91.2%, 26.575% 91.0583%, 25.8667% 90.9%, 25.1583% 90.725%, 24.4667% 90.5333%, 23.775% 90.3167%, 23.1% 90.0917%, 22.4417% 89.8417%, 21.7833% 89.5667%, 21.1417% 89.2833%, 20.5083% 88.975%, 19.8833% 88.6583%, 19.275% 88.3083%, 18.6833% 87.95%, 18.1% 87.5667%, 17.525% 87.1667%, 16.9667% 86.75%, 16.425% 86.3083%, 15.8917% 85.8583%, 15.375% 85.375%, 14.8667% 84.8833%, 14.3833% 84.375%, 13.9167% 83.85%, 13.4667% 83.3083%, 13.0417% 82.7583%, 12.625% 82.1917%, 12.2417% 81.6083%, 11.8667% 81.025%, 11.5167% 80.4167%, 11.1833% 79.8%, 10.8667% 79.175%, 10.5667% 78.5417%, 10.2917% 77.8917%, 10.0333% 77.2333%, 9.7917% 76.5583%, 9.575% 75.8833%, 9.3667% 75.1917%, 9.1833% 74.4917%, 9.0167% 73.7833%, 8.8667% 73.0583%, 8.7417% 72.3333%, 8.625% 71.6%, 8.5333% 70.85%, 8.4583% 70.1%, 8.4% 69.3417%, 8.3583% 68.575%, 8.3417% 67.8%, 8.3333% 67.0167%, 8.35% 66.225%, 8.375% 65.4333%, 8.425% 64.6333%, 8.4917% 63.825%, 8.575% 63.0167%, 8.675% 62.2%, 8.7917% 61.375%, 8.9333% 60.55%, 9.0833% 59.725%, 9.25% 58.8917%, 9.4417% 58.05%, 9.6417% 57.2083%, 9.8667% 56.3667%, 10.1% 55.5167%, 10.3583% 54.6667%, 10.625% 53.8167%, 10.9167% 52.9583%, 11.2167% 52.1083%, 11.5417% 51.25%, 11.875% 50.3917%, 12.2333% 49.525%, 12.6% 48.6667%, 12.9917% 47.8083%, 13.3917% 46.95%, 13.8167% 46.0917%, 14.25% 45.225%, 14.7% 44.3667%, 15.1667% 43.5083%, 15.65% 42.6583%, 16.15% 41.8%, 16.6667% 40.95%, 17.2% 40.1%, 17.75% 39.25%, 18.3083% 38.4083%, 18.8917% 37.5583%, 19.4833% 36.725%, 20.0917% 35.8917%, 20.7167% 35.0583%, 21.3583% 34.2333%, 22.0167% 33.4083%, 22.6833% 32.5917%, 23.375% 31.775%, 24.075% 30.975%, 24.7917% 30.1667%, 25.5167% 29.375%, 26.2667% 28.5833%, 27.025% 27.8%, 27.8% 27.025%, 28.5833% 26.2667%, 29.375% 25.5167%, 30.1667% 24.7917%, 30.975% 24.075%, 31.775% 23.375%, 32.5917% 22.6833%, 33.4083% 22.0167%, 34.2333% 21.3583%, 35.0583% 20.7167%, 35.8917% 20.0917%, 36.725% 19.4833%, 37.5583% 18.8917%, 38.4083% 18.3083%, 39.25% 17.75%, 40.1% 17.2%, 40.95% 16.6667%, 41.8% 16.15%, 42.6583% 15.65%, 43.5083% 15.1667%, 44.3667% 14.7%, 45.225% 14.25%, 46.0917% 13.8167%, 46.95% 13.3917%, 47.8083% 12.9917%, 48.6667% 12.6%, 49.525% 12.2333%, 50.3917% 11.875%, 51.25% 11.5417%, 52.1083% 11.2167%, 52.9583% 10.9167%, 53.8167% 10.625%, 54.6667% 10.3583%, 55.5167% 10.1%, 56.3667% 9.8667%, 57.2083% 9.6417%, 58.05% 9.4417%, 58.8917% 9.25%, 59.725% 9.0833%, 60.55% 8.9333%, 61.375% 8.7917%, 62.2% 8.675%, 63.0167% 8.575%, 63.825% 8.4917%, 64.6333% 8.425%, 65.4333% 8.375%, 66.225% 8.35%, 67.0167% 8.3333%, 67.8% 8.3417%) padding-box;background:currentColor;scale:1.19;transform-origin:50% 50%;will-change:transform,clip-path;animation:ex-l-morph 4.55s infinite,ex-l-in 2.6s infinite,ex-l-out 4666ms linear infinite;animation-timing-function:linear(0 0%,.0019 .69%,.0075 1.37%,.0165 2.06%,.0295 2.79%,.0458 3.52%,.0661 4.3%,.0908 5.12%,.1184 5.94%,.1713 7.36%,.2393 9%,.3139 10.69%,.4766 14.26%,.5482 15.86%,.621 17.55%,.6861 19.15%,.7536 20.93%,.8135 22.66%,.8673 24.4%,.9136 26.09%,.9362 27%,.958 27.96%,.977 28.88%,.9952 29.84%,1.0262 31.76%,1.0397 32.76%,1.0516 33.77%,1.0707 35.82%,1.0841 37.97%,1.0921 40.25%,1.0948 42.72%,1.0916 45.69%,1 45.69%,1 100%),linear(0 0%,.0019 .69%,.0075 1.37%,.0165 2.06%,.0295 2.79%,.0458 3.52%,.0661 4.3%,.0908 5.12%,.1184 5.94%,.1713 7.36%,.2393 9%,.3139 10.69%,.4766 14.26%,.5482 15.86%,.621 17.55%,.6861 19.15%,.7536 20.93%,.8135 22.66%,.8673 24.4%,.9136 26.09%,.9362 27%,.958 27.96%,.977 28.88%,.9952 29.84%,1.0262 31.76%,1.0397 32.76%,1.0516 33.77%,1.0707 35.82%,1.0841 37.97%,1.0921 40.25%,1.0948 42.72%,1.0916 45.69%,1 45.69%,1 100%),linear;clip-path:var(--ex-poly-soft-burst)}[data-ui=expressive] svg.animate-spin>*{display:none}@keyframes ex-l-morph{0%{clip-path:var(--ex-poly-soft-burst)}14.2857%{clip-path:var(--ex-poly-9-sided-cookie)}28.5714%{clip-path:var(--ex-poly-pentagon)}42.8571%{clip-path:var(--ex-poly-pill)}57.1429%{clip-path:var(--ex-poly-sunny)}71.4286%{clip-path:var(--ex-poly-4-sided-cookie)}85.7143%{clip-path:var(--ex-poly-oval)}to{clip-path:var(--ex-poly-soft-burst)}}@keyframes ex-l-in{0%{transform:rotate(0)}25%{transform:rotate(90deg)}50%{transform:rotate(180deg)}75%{transform:rotate(270deg)}to{transform:rotate(360deg)}}@keyframes ex-l-out{to{rotate:360deg}}@media(prefers-reduced-motion:reduce){[data-ui=expressive] svg.animate-spin{animation-timing-function:cubic-bezier(.34,.88,.34,1),cubic-bezier(.34,.88,.34,1),linear}}[data-ui=expressive] .divide-y>*{border-color:transparent!important}[data-ui=expressive] .bt-range[data-m3s]{background:none;--rng-h: 1.75rem}[data-ui=expressive] .bt-range[data-m3s]::-webkit-slider-runnable-track{background:transparent}[data-ui=expressive] .bt-range[data-m3s]::-moz-range-track{background:transparent}[data-ui=expressive] .bt-range[data-m3s]::-webkit-slider-thumb{opacity:0}[data-ui=expressive] .bt-range[data-m3s]::-moz-range-thumb{opacity:0}[data-ui=expressive] .bt-m3s{--th: 16px;--hw: 4px;--g: 6px;--x: calc(var(--f) * var(--W));position:absolute;height:0;pointer-events:none;z-index:1}[data-ui=expressive] .bt-m3s[data-pressed]{--hw: 2px}[data-ui=expressive] .bt-m3s>i{position:absolute;top:calc(var(--th) / -2);height:var(--th);transition:width 0s,left 0s}[data-ui=expressive] .bt-m3s>.a{left:0;width:max(0px,calc(var(--x) - var(--hw) / 2 - var(--g)));background:var(--rng-fill);border-radius:9999px 2px 2px 9999px}[data-ui=expressive] .bt-m3s>.i{left:calc(var(--x) + var(--hw) / 2 + var(--g));right:0;background:color-mix(in oklab,hsl(var(--accent)) 22%,hsl(var(--bg)));border-radius:2px 9999px 9999px 2px}[data-ui=expressive] .bt-m3s>.h{left:calc(var(--x) - var(--hw) / 2);width:var(--hw);top:-14px;height:28px;border-radius:9999px;background:var(--rng-fill);transition:width .24s var(--ex-def),left 0s}[data-ui=expressive] .bt-m3s-v{position:fixed;z-index:99999;pointer-events:none;min-width:48px;height:44px;padding:0 12px;box-sizing:border-box;display:grid;place-items:center;border-radius:9999px;background:hsl(var(--fg));color:hsl(var(--bg));font:500 .95rem/1 inherit;font-variant-numeric:tabular-nums;transform:translate(-50%) scale(.4);transform-origin:50% 100%;opacity:0;transition:transform .24s var(--ex-def),opacity .12s linear}[data-ui=expressive] .bt-m3s-v.on{transform:translate(-50%) scale(1);opacity:1}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-m3s>.h,[data-ui=expressive] .bt-m3s-v{transition:none}}[data-ui=expressive] .bt-menu{background:var(--ex-s3, var(--menu-bg));border-radius:24px;padding:8px;box-shadow:0 8px 24px -4px #00000059,0 2px 6px #0003}[data-ui=expressive] .bt-menu:not(.bt-popover)>*:not(hr,[role=separator]){min-height:44px;border-radius:6px;margin-block:1px;padding-inline:12px;font-size:.9rem;font-weight:500;letter-spacing:.01em;background:var(--ex-s2)}[data-ui=expressive] .bt-menu:not(.bt-popover)>:first-child{border-top-left-radius:16px;border-top-right-radius:16px}[data-ui=expressive] .bt-menu:not(.bt-popover)>:last-child{border-bottom-left-radius:16px;border-bottom-right-radius:16px}[data-ui=expressive] .bt-menu:not(.bt-popover)>*:is(:hover,:focus-visible){border-radius:24px!important;background:color-mix(in oklab,var(--ex-s2) 80%,hsl(var(--accent)))}[data-ui=expressive] .bt-menu:not(.bt-popover)>*:is([aria-selected=true],[aria-checked=true],[data-selected]){background:var(--ex-pc);color:var(--ex-on-pc)}[data-ui=expressive] .bt-menu:not(.bt-popover)>*:active{border-radius:10px!important}[data-ui=expressive] .bt-menu hr,[data-ui=expressive] .bt-menu [role=separator]{min-height:0;height:2px;margin:4px 14px;padding:0;border:0;border-radius:2px;background:hsl(var(--fg) / .14);opacity:1}[data-ui=expressive] .bt-menu:not(.bt-popover)>:is(hr,[role=separator]){animation:none}[data-ui=expressive] .bt-ptransport{gap:2px}[data-ui=expressive] .bt-ptransport>.btn{border-radius:8px!important}[data-ui=expressive] .bt-ptransport>.btn:first-child{border-radius:1.5rem 8px 8px 1.5rem!important}[data-ui=expressive] .bt-ptransport>.btn[title=Next]{border-radius:8px 1.5rem 1.5rem 8px!important}[data-ui=expressive] .bt-ptransport>.btn[title=Queue]{margin-left:6px;border-radius:1.5rem!important}[data-ui=expressive] .bt-ptransport>.bt-play{border-radius:1.5rem!important}[data-ui=expressive] .bt-ptransport>.bt-play[data-playing]{border-radius:12px!important}[data-ui=expressive] .bt-ptransport>.btn{transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff),transform var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .bt-ptransport>.btn:first-child:hover{border-radius:1rem 4px 4px 1rem!important}[data-ui=expressive] .bt-ptransport>.btn[title=Next]:hover{border-radius:4px 1rem 1rem 4px!important}[data-ui=expressive] .bt-ptransport>.btn[title=Queue]:hover{border-radius:1rem!important}[data-ui=expressive] .bt-ptransport>.bt-play:not([data-playing]):hover{border-radius:1rem!important}[data-ui=expressive] .bt-ptransport>.bt-play[data-playing]:hover{border-radius:1.5rem!important}[data-ui=expressive] .bt-ptransport>.btn:active,[data-ui=expressive] .bt-ptransport>.btn:hover:active{border-radius:6px!important;transform:scale(.95)}[data-ui=expressive] .bt-btngroup>.btn[aria-pressed=true]{padding-inline:1.25rem!important;transition:padding var(--ex-def-ms) var(--ex-def),border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive]{--ex-round: "Google Sans Flex Variable", "Google Sans Flex", "Nunito", var(--font)}[data-ui=expressive] :is(.bt-ptitle,.bt-ptitle *,.bt-partist,.bt-partist *,.bt-times,.bt-now,.bt-now *:not(svg *)){font-family:var(--ex-round);font-variation-settings:"ROND" 100}[data-ui=expressive] .bt-ptitle{font-weight:650}@media(max-width:767px){[data-ui=expressive] .bt-pbar .bt-play{width:2.6rem;height:2.6rem;min-width:0;min-height:0}[data-ui=expressive] .bt-pbar .bt-play[data-playing]{width:3.2rem}[data-ui=expressive] .bt-pbar .bt-play svg{width:1.2rem;height:1.2rem}}[data-ui=expressive] .bt-menu>.overflow-y-auto{display:flex;flex-direction:column;gap:2px}[data-ui=expressive] .bt-menu [role=option]{min-height:44px;border-radius:6px;padding-inline:12px;font-size:.9rem;font-weight:500;letter-spacing:.01em;background:var(--ex-s2);transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-menu .overflow-y-auto>[role=option]:first-child{border-top-left-radius:16px;border-top-right-radius:16px}[data-ui=expressive] .bt-menu .overflow-y-auto>[role=option]:last-child{border-bottom-left-radius:16px;border-bottom-right-radius:16px}[data-ui=expressive] .bt-menu [role=option]:is(:hover,:focus-visible,.bt-select-hi){border-radius:24px;background:color-mix(in oklab,var(--ex-s2) 80%,hsl(var(--accent)))}[data-ui=expressive] .bt-menu [role=option][aria-selected=true]{background:var(--ex-pc);color:var(--ex-on-pc)}[data-ui=expressive] .bt-menu [role=option]:active{border-radius:10px}[data-ui=expressive] :is(.card,.bt-window,.bt-menu,section,aside) h1{font-size:clamp(1.4rem,2.4vw,1.9rem);line-height:1.15;font-weight:800;letter-spacing:-.01em;font-stretch:100%;font-variation-settings:"wdth" 100}[data-ui=expressive] :is(.card,.bt-window,.bt-menu) h2{font-size:1.15rem;line-height:1.25;font-weight:700;font-stretch:100%;font-variation-settings:"wdth" 100}[data-ui=expressive] .bt-range[aria-label=Seek]{transition:--bar .26s var(--ex-def),--gap .32s cubic-bezier(.34,1.3,.64,1),--d .32s cubic-bezier(.34,1.3,.64,1),--cr .36s var(--ex-def),--L .36s var(--ex-def),--lr .36s var(--ex-def)}@keyframes ex-playful{0%,to{--cr: calc(var(--d) * .8);--L: calc(var(--d) * .7);--lr: calc(var(--d) * .46)}50%{--cr: var(--d);--L: 0px;--lr: .1px}}[data-ui=expressive] .bt-range[aria-label=Seek]:active{animation:ex-playful 1.1s ease-in-out infinite}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-range[aria-label=Seek]:active{animation:none}}@keyframes ex-add-wobble{0%{transform:scale(1)}40%{transform:scale(1.05)}75%{transform:scale(.99)}to{transform:scale(1)}}[data-ui=expressive] .btn.bt-add:not(.btn-ghost){transition:border-radius .42s cubic-bezier(.34,1.56,.64,1),transform .42s cubic-bezier(.34,1.56,.64,1),background-color .16s}[data-ui=expressive] .btn.bt-add:not(.btn-ghost)>svg{transition:transform .52s cubic-bezier(.34,1.56,.64,1)}[data-ui=expressive] .btn.bt-add:not(.btn-ghost)[aria-expanded=true]{--amp: .07;animation:ex-add-wobble .52s cubic-bezier(.34,1.56,.64,1),ex-add-turn 6s linear infinite}[data-ui=expressive] .btn.bt-add[aria-expanded=true]>svg{transform:rotate(135deg) scale(1.2)}[data-ui=expressive] .btn.bt-add:not(.btn-ghost):hover:not([aria-expanded=true])>svg{transform:rotate(90deg)}[data-ui=expressive] .bt-range{cursor:ew-resize}[data-ui=expressive] .bt-range-v{cursor:ns-resize}[data-ui=expressive] .card:has(>.divide-y .bt-row:not(.bt-row-flat)){background:transparent!important;border-color:transparent!important;box-shadow:none!important;overflow:visible!important}[data-ui=expressive] .divide-y>:first-child .bt-row:not(.bt-row-flat),[data-ui=expressive] .divide-y>.bt-row:first-child:not(.bt-row-flat){border-top-left-radius:28px!important;border-top-right-radius:28px!important}[data-ui=expressive] .divide-y>:last-child .bt-row:not(.bt-row-flat),[data-ui=expressive] .divide-y>.bt-row:last-child:not(.bt-row-flat){border-bottom-left-radius:28px!important;border-bottom-right-radius:28px!important}[data-ui=expressive] .bt-now-transport{--tr-in: 2rem}[data-ui=expressive] .bt-now-transport:has(.bt-now-play[data-playing]){--tr-in: 1rem}[data-ui=expressive] .bt-now-transport:has(.bt-now-play:active){--tr-in: .75rem}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport{--tr-in: 1.6rem}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport:has(.bt-now-play:active){--tr-in: 1rem}[data-ui=expressive] .bt-now-transport .btn:not(.bt-now-play){transition:border-radius var(--ex-def-ms, .3s) var(--ex-def, ease)}[data-ui=expressive] .bt-now-transport .btn:first-child:not(.bt-now-play){border-radius:2rem var(--tr-in) var(--tr-in) 2rem!important}[data-ui=expressive] .bt-now-transport .btn:last-child:not(.bt-now-play){border-radius:var(--tr-in) 2rem 2rem var(--tr-in)!important}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport .btn:first-child:not(.bt-now-play){border-radius:9999px var(--tr-in) var(--tr-in) 9999px!important}[data-ui=expressive]:not([data-glass=real]) .bt-now-transport .btn:last-child:not(.bt-now-play){border-radius:var(--tr-in) 9999px 9999px var(--tr-in)!important}@property --amp{syntax: "<number>"; inherits: true; initial-value: 0;}@property --aph{syntax: "<angle>"; inherits: true; initial-value: 0deg;}@keyframes ex-add-turn{to{--aph: 360deg}}[data-ui=expressive] .btn.bt-add:not(.btn-ghost){--amp: 0;clip-path:polygon(calc(50% + 50% * 1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 0deg)))) calc(50% + 50% * 0 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 0deg)))),calc(50% + 50% * 1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 26.2deg)))) calc(50% + 50% * .0655 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 26.2deg)))),calc(50% + 50% * 1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 52.5deg)))) calc(50% + 50% * .1317 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 52.5deg)))),calc(50% + 50% * 1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 78.8deg)))) calc(50% + 50% * .1989 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 78.8deg)))),calc(50% + 50% * .9999 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 105deg)))) calc(50% + 50% * .2679 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 105deg)))),calc(50% + 50% * .9997 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 131.2deg)))) calc(50% + 50% * .3394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 131.2deg)))),calc(50% + 50% * .9992 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 157.5deg)))) calc(50% + 50% * .4139 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 157.5deg)))),calc(50% + 50% * .9976 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 183.8deg)))) calc(50% + 50% * .492 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 183.8deg)))),calc(50% + 50% * .994 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 210deg)))) calc(50% + 50% * .5739 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 210deg)))),calc(50% + 50% * .9859 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 236.2deg)))) calc(50% + 50% * .6588 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 236.2deg)))),calc(50% + 50% * .9695 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 262.5deg)))) calc(50% + 50% * .7439 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 262.5deg)))),calc(50% + 50% * .9394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 288.8deg)))) calc(50% + 50% * .8239 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 288.8deg)))),calc(50% + 50% * .8909 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 315deg)))) calc(50% + 50% * .8909 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 315deg)))),calc(50% + 50% * .8239 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 341.2deg)))) calc(50% + 50% * .9394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 341.2deg)))),calc(50% + 50% * .7439 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 7.5deg)))) calc(50% + 50% * .9695 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 7.5deg)))),calc(50% + 50% * .6588 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 33.7deg)))) calc(50% + 50% * .9859 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 33.7deg)))),calc(50% + 50% * .5739 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 60deg)))) calc(50% + 50% * .994 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 60deg)))),calc(50% + 50% * .492 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 86.3deg)))) calc(50% + 50% * .9976 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 86.3deg)))),calc(50% + 50% * .4139 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 112.5deg)))) calc(50% + 50% * .9992 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 112.5deg)))),calc(50% + 50% * .3394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 138.8deg)))) calc(50% + 50% * .9997 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 138.8deg)))),calc(50% + 50% * .2679 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 165deg)))) calc(50% + 50% * .9999 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 165deg)))),calc(50% + 50% * .1989 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 191.2deg)))) calc(50% + 50% * 1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 191.2deg)))),calc(50% + 50% * .1317 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 217.5deg)))) calc(50% + 50% * 1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 217.5deg)))),calc(50% + 50% * .0655 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 243.7deg)))) calc(50% + 50% * 1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 243.7deg)))),calc(50% + 50% * 0 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 270deg)))) calc(50% + 50% * 1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 270deg)))),calc(50% + 50% * -.0655 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 296.3deg)))) calc(50% + 50% * 1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 296.3deg)))),calc(50% + 50% * -.1317 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 322.5deg)))) calc(50% + 50% * 1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 322.5deg)))),calc(50% + 50% * -.1989 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 348.8deg)))) calc(50% + 50% * 1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 348.8deg)))),calc(50% + 50% * -.2679 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 15deg)))) calc(50% + 50% * .9999 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 15deg)))),calc(50% + 50% * -.3394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 41.2deg)))) calc(50% + 50% * .9997 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 41.2deg)))),calc(50% + 50% * -.4139 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 67.5deg)))) calc(50% + 50% * .9992 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 67.5deg)))),calc(50% + 50% * -.492 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 93.8deg)))) calc(50% + 50% * .9976 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 93.8deg)))),calc(50% + 50% * -.5739 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 120deg)))) calc(50% + 50% * .994 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 120deg)))),calc(50% + 50% * -.6588 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 146.3deg)))) calc(50% + 50% * .9859 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 146.3deg)))),calc(50% + 50% * -.7439 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 172.5deg)))) calc(50% + 50% * .9695 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 172.5deg)))),calc(50% + 50% * -.8239 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 198.8deg)))) calc(50% + 50% * .9394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 198.8deg)))),calc(50% + 50% * -.8909 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 225deg)))) calc(50% + 50% * .8909 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 225deg)))),calc(50% + 50% * -.9394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 251.2deg)))) calc(50% + 50% * .8239 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 251.2deg)))),calc(50% + 50% * -.9695 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 277.5deg)))) calc(50% + 50% * .7439 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 277.5deg)))),calc(50% + 50% * -.9859 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 303.8deg)))) calc(50% + 50% * .6588 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 303.8deg)))),calc(50% + 50% * -.994 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 330deg)))) calc(50% + 50% * .5739 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 330deg)))),calc(50% + 50% * -.9976 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 356.2deg)))) calc(50% + 50% * .492 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 356.2deg)))),calc(50% + 50% * -.9992 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 22.5deg)))) calc(50% + 50% * .4139 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 22.5deg)))),calc(50% + 50% * -.9997 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 48.8deg)))) calc(50% + 50% * .3394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 48.8deg)))),calc(50% + 50% * -.9999 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 75deg)))) calc(50% + 50% * .2679 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 75deg)))),calc(50% + 50% * -1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 101.2deg)))) calc(50% + 50% * .1989 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 101.2deg)))),calc(50% + 50% * -1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 127.5deg)))) calc(50% + 50% * .1317 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 127.5deg)))),calc(50% + 50% * -1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 153.8deg)))) calc(50% + 50% * .0655 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 153.8deg)))),calc(50% + 50% * -1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 180deg)))) calc(50% + 50% * 0 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 180deg)))),calc(50% + 50% * -1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 206.2deg)))) calc(50% + 50% * -.0655 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 206.2deg)))),calc(50% + 50% * -1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 232.5deg)))) calc(50% + 50% * -.1317 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 232.5deg)))),calc(50% + 50% * -1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 258.8deg)))) calc(50% + 50% * -.1989 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 258.8deg)))),calc(50% + 50% * -.9999 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 285deg)))) calc(50% + 50% * -.2679 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 285deg)))),calc(50% + 50% * -.9997 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 311.2deg)))) calc(50% + 50% * -.3394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 311.2deg)))),calc(50% + 50% * -.9992 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 337.5deg)))) calc(50% + 50% * -.4139 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 337.5deg)))),calc(50% + 50% * -.9976 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 3.8deg)))) calc(50% + 50% * -.492 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 3.8deg)))),calc(50% + 50% * -.994 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 30deg)))) calc(50% + 50% * -.5739 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 30deg)))),calc(50% + 50% * -.9859 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 56.2deg)))) calc(50% + 50% * -.6588 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 56.2deg)))),calc(50% + 50% * -.9695 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 82.5deg)))) calc(50% + 50% * -.7439 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 82.5deg)))),calc(50% + 50% * -.9394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 108.8deg)))) calc(50% + 50% * -.8239 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 108.8deg)))),calc(50% + 50% * -.8909 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 135deg)))) calc(50% + 50% * -.8909 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 135deg)))),calc(50% + 50% * -.8239 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 161.2deg)))) calc(50% + 50% * -.9394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 161.2deg)))),calc(50% + 50% * -.7439 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 187.5deg)))) calc(50% + 50% * -.9695 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 187.5deg)))),calc(50% + 50% * -.6588 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 213.8deg)))) calc(50% + 50% * -.9859 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 213.8deg)))),calc(50% + 50% * -.5739 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 240deg)))) calc(50% + 50% * -.994 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 240deg)))),calc(50% + 50% * -.492 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 266.2deg)))) calc(50% + 50% * -.9976 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 266.2deg)))),calc(50% + 50% * -.4139 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 292.5deg)))) calc(50% + 50% * -.9992 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 292.5deg)))),calc(50% + 50% * -.3394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 318.8deg)))) calc(50% + 50% * -.9997 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 318.8deg)))),calc(50% + 50% * -.2679 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 345deg)))) calc(50% + 50% * -.9999 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 345deg)))),calc(50% + 50% * -.1989 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 11.2deg)))) calc(50% + 50% * -1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 11.2deg)))),calc(50% + 50% * -.1317 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 37.5deg)))) calc(50% + 50% * -1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 37.5deg)))),calc(50% + 50% * -.0655 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 63.8deg)))) calc(50% + 50% * -1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 63.8deg)))),calc(50% + 50% * -0 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 90deg)))) calc(50% + 50% * -1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 90deg)))),calc(50% + 50% * .0655 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 116.2deg)))) calc(50% + 50% * -1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 116.2deg)))),calc(50% + 50% * .1317 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 142.5deg)))) calc(50% + 50% * -1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 142.5deg)))),calc(50% + 50% * .1989 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 168.8deg)))) calc(50% + 50% * -1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 168.8deg)))),calc(50% + 50% * .2679 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 195deg)))) calc(50% + 50% * -.9999 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 195deg)))),calc(50% + 50% * .3394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 221.2deg)))) calc(50% + 50% * -.9997 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 221.2deg)))),calc(50% + 50% * .4139 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 247.5deg)))) calc(50% + 50% * -.9992 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 247.5deg)))),calc(50% + 50% * .492 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 273.8deg)))) calc(50% + 50% * -.9976 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 273.8deg)))),calc(50% + 50% * .5739 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 300deg)))) calc(50% + 50% * -.994 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 300deg)))),calc(50% + 50% * .6588 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 326.2deg)))) calc(50% + 50% * -.9859 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 326.2deg)))),calc(50% + 50% * .7439 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 352.5deg)))) calc(50% + 50% * -.9695 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 352.5deg)))),calc(50% + 50% * .8239 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 18.8deg)))) calc(50% + 50% * -.9394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 18.8deg)))),calc(50% + 50% * .8909 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 45deg)))) calc(50% + 50% * -.8909 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 45deg)))),calc(50% + 50% * .9394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 71.2deg)))) calc(50% + 50% * -.8239 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 71.2deg)))),calc(50% + 50% * .9695 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 97.5deg)))) calc(50% + 50% * -.7439 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 97.5deg)))),calc(50% + 50% * .9859 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 123.7deg)))) calc(50% + 50% * -.6588 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 123.7deg)))),calc(50% + 50% * .994 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 150deg)))) calc(50% + 50% * -.5739 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 150deg)))),calc(50% + 50% * .9976 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 176.2deg)))) calc(50% + 50% * -.492 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 176.2deg)))),calc(50% + 50% * .9992 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 202.5deg)))) calc(50% + 50% * -.4139 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 202.5deg)))),calc(50% + 50% * .9997 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 228.8deg)))) calc(50% + 50% * -.3394 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 228.8deg)))),calc(50% + 50% * .9999 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 255deg)))) calc(50% + 50% * -.2679 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 255deg)))),calc(50% + 50% * 1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 281.2deg)))) calc(50% + 50% * -.1989 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 281.2deg)))),calc(50% + 50% * 1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 307.5deg)))) calc(50% + 50% * -.1317 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 307.5deg)))),calc(50% + 50% * 1 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 333.8deg)))) calc(50% + 50% * -.0655 * (1 - var(--amp)) * (1 + var(--amp) * cos(calc(var(--aph) + 333.8deg)))));transition:--amp .52s cubic-bezier(.34,1.56,.64,1),border-radius .42s cubic-bezier(.34,1.56,.64,1),transform .42s cubic-bezier(.34,1.56,.64,1),background-color .16s}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .btn.bt-add[aria-expanded=true]{animation:none}}[data-ui=expressive] .bt-sortctl>.bt-select{background:var(--btn-bg);color:inherit;border:0;box-shadow:none;border-radius:var(--ex-outer) var(--ex-inner) var(--ex-inner) var(--ex-outer)!important}[data-ui=expressive] .bt-sortctl>.bt-select:hover{border-radius:12px!important}@media(max-width:767px){[data-ui=expressive] .bt-pprog{height:8px!important;background:transparent;overflow:visible;display:flex;align-items:center;padding:0 12px!important}[data-ui=expressive] .bt-pprog>.bt-pprog-fill{height:4px;border-radius:2px;background:hsl(var(--accent))}[data-ui=expressive] .bt-pprog[data-playing]>.bt-pprog-fill{height:8px;border-radius:0;margin-right:0;-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='10'%3E%3Cpath d='M-20 5 Q-10 2 0 5 Q10 8 20 5 Q30 2 40 5 Q50 8 60 5' fill='none' stroke='black' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='10'%3E%3Cpath d='M-20 5 Q-10 2 0 5 Q10 8 20 5 Q30 2 40 5 Q50 8 60 5' fill='none' stroke='black' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E");-webkit-mask-size:40px 8px;mask-size:40px 8px;-webkit-mask-repeat:repeat-x;mask-repeat:repeat-x;animation:ex-pw 1s linear infinite}@keyframes ex-pw{to{-webkit-mask-position-x:40px;mask-position-x:40px}}}[data-ui=expressive] .bt-range[aria-label=Seek]{--bar: 6px;cursor:pointer;--hole: calc(max(var(--cr), calc(var(--L) + var(--lr))) + .3rem) ;--xc: calc(var(--x) - var(--hole) - var(--bar) / 2);--xi: calc(var(--x) + var(--hole) + var(--bar) / 2);transition:--bar .16s var(--ex-def),--gap .32s cubic-bezier(.34,1.3,.64,1),--d .32s cubic-bezier(.34,1.3,.64,1),--cr .36s var(--ex-def),--L .36s var(--ex-def),--lr .36s var(--ex-def)}[data-ui=expressive] .bt-range[aria-label=Seek]:hover,[data-ui=expressive] .bt-range[aria-label=Seek]:active{--bar: 10px}[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-runnable-track{--wave: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='16'%3E%3Cpath d='M-20 8 Q-10 5 0 8 Q10 11 20 8 Q30 5 40 8 Q50 11 60 8' fill='none' stroke='black' stroke-width='6'/%3E%3C/svg%3E");--cy: calc(50% + 1.5px*sin(calc(var(--ph) / 40 * 1turn))) ;-webkit-mask-image:radial-gradient(circle calc(var(--bar) / 2) at var(--xc) var(--cy),#000 calc(var(--bar) / 2 - .6px),transparent calc(var(--bar) / 2)),radial-gradient(circle calc(var(--bar) / 2) at var(--xi) 50%,#000 calc(var(--bar) / 2 - .6px),transparent calc(var(--bar) / 2)),linear-gradient(to right,transparent var(--xi),#000 var(--xi)),linear-gradient(#000,#000),var(--wave),linear-gradient(to right,#000 var(--xc),transparent var(--xc));mask-image:radial-gradient(circle calc(var(--bar) / 2) at var(--xc) var(--cy),#000 calc(var(--bar) / 2 - .6px),transparent calc(var(--bar) / 2)),radial-gradient(circle calc(var(--bar) / 2) at var(--xi) 50%,#000 calc(var(--bar) / 2 - .6px),transparent calc(var(--bar) / 2)),linear-gradient(to right,transparent var(--xi),#000 var(--xi)),linear-gradient(#000,#000),var(--wave),linear-gradient(to right,#000 var(--xc),transparent var(--xc));mask-size:auto,auto,100% var(--bar),var(--xc) 0px,40px 16px,100% 100%;-webkit-mask-size:auto,auto,100% var(--bar),var(--xc) 0px,40px 16px,100% 100%;mask-repeat:no-repeat,no-repeat,no-repeat,no-repeat,repeat-x,no-repeat;-webkit-mask-repeat:no-repeat,no-repeat,no-repeat,no-repeat,repeat-x,no-repeat;mask-position:0 0,0 0,0 center,0 center,calc(var(--xc) + var(--ph) * 1px) center,0 0;-webkit-mask-position:0 0,0 0,0 center,0 center,calc(var(--xc) + var(--ph) * 1px) center,0 0;mask-composite:add,add,add,add,intersect,add;-webkit-mask-composite:source-over,source-over,source-over,source-over,source-in,source-over;transition:none}[data-ui=expressive] .bt-range[aria-label=Seek]:not([data-playing])::-webkit-slider-runnable-track{--cy: 50%;mask-size:auto,auto,100% var(--bar),var(--xc) var(--bar),40px .5px,100% 100%;-webkit-mask-size:auto,auto,100% var(--bar),var(--xc) var(--bar),40px .5px,100% 100%}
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
  var OFFICIAL_PACKS = [
    { repo: "TurboNZL/turboengine-extras", dir: "themes-more/dist", label: "More looks", description: "The looks that left the default set: Windows, macOS, GNOME, KDE, Material 3, Fortnite, Minecraft, the editors and the rest of the colours." }
  ];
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
      manifest = JSON.parse(await fetchText(`${base}/manifest.json`));
      [catalogText, css2] = await Promise.all([fetchText(`${base}/${manifest.files?.catalog ?? "themes.json"}`), fetchText(`${base}/${manifest.files?.css ?? "themes.css"}`)]);
    } catch (e) {
      return { error: { ok: false, message: `Could not read a theme pack there (${e instanceof Error ? e.message : String(e)}). The repository must be public and hold manifest.json, themes.json and themes.css in "${dir}".` } };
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
    let el3 = document.getElementById(STYLE_ID);
    if (!el3) {
      el3 = document.createElement("style");
      el3.id = STYLE_ID;
      document.head.appendChild(el3);
    }
    el3.dataset.hash = b.manifest.hash;
    el3.textContent = b.css;
    applyPacksCss();
  }
  var PACK_STYLE_ID = "turbothemes-packs-css";
  function applyPacksCss() {
    if (typeof document === "undefined") return;
    const css2 = packsCss(current2.catalog);
    let el3 = document.getElementById(PACK_STYLE_ID);
    if (!css2) {
      el3?.remove();
      return;
    }
    if (!el3) {
      el3 = document.createElement("style");
      el3.id = PACK_STYLE_ID;
      document.head.appendChild(el3);
    }
    el3.textContent = css2;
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
    const W = 1600;
    const H = 900;
    let body = "";
    switch (motif) {
      case "stars":
        for (let i = 0; i < 140; i++) {
          const r = rand() < 0.1 ? 2.2 : rand() * 1.2 + 0.5;
          body += `<circle cx="${(rand() * W).toFixed(0)}" cy="${(rand() * H * 0.85).toFixed(0)}" r="${r.toFixed(1)}" fill="${rand() < 0.2 ? ink2 : ink}" fill-opacity="${(0.25 + rand() * 0.6).toFixed(2)}"/>`;
        }
        break;
      case "waves":
        for (let k = 0; k < 5; k++) {
          const y = 520 + k * 75;
          let d = `M0 ${y}`;
          for (let x = 0; x <= W; x += 100) d += ` Q${x + 50} ${y + (k % 2 ? 38 : -38)} ${x + 100} ${y}`;
          body += `<path d="${d} V${H} H0Z" fill="${k % 2 ? ink2 : ink}" fill-opacity="${(0.07 + k * 0.035).toFixed(3)}"/>`;
        }
        break;
      case "hills":
        for (let k = 0; k < 4; k++) {
          const base = 560 + k * 85;
          let d = `M0 ${base}`;
          for (let x = 0; x < W; x += 200) d += ` C${x + 70} ${base - 90 - rand() * 60} ${x + 130} ${base - 90 - rand() * 60} ${x + 200} ${base - rand() * 40}`;
          body += `<path d="${d} V${H} H0Z" fill="${k % 2 ? ink2 : ink}" fill-opacity="${(0.08 + k * 0.045).toFixed(3)}"/>`;
        }
        break;
      case "peaks":
        for (let k = 0; k < 3; k++) {
          const base = 640 + k * 80;
          let d = `M0 ${H} L0 ${base}`;
          for (let x = 0; x < W; x += 140 + k * 30) d += ` L${x + 70 + rand() * 40} ${base - 120 + k * 25 - rand() * 150} L${x + 150 + k * 30} ${base}`;
          body += `<path d="${d} L${W} ${H}Z" fill="${k % 2 ? ink2 : ink}" fill-opacity="${(0.09 + k * 0.06).toFixed(3)}"/>`;
        }
        break;
      case "grid":
        for (let x = 0; x <= W; x += 80) body += `<path d="M${x} 0V${H}" stroke="${ink}" stroke-opacity=".08"/>`;
        for (let y = 0; y <= H; y += 80) body += `<path d="M0 ${y}H${W}" stroke="${ink}" stroke-opacity=".08"/>`;
        break;
      case "dots":
        for (let y = 40; y < H; y += 70) for (let x = 40 + y / 70 % 2 * 35; x < W; x += 70) {
          body += `<circle cx="${x}" cy="${y}" r="${(2 + rand() * 5).toFixed(1)}" fill="${ink}" fill-opacity="${(0.05 + rand() * 0.14).toFixed(2)}"/>`;
        }
        break;
      case "rays":
        for (let i = 0; i < 18; i++) {
          const a = i / 18 * Math.PI * 0.9 + Math.PI * 0.55;
          const a2 = a + 0.06;
          body += `<path d="M${W} 0L${(W + Math.cos(a) * 2200).toFixed(0)} ${(Math.sin(a) * 2200).toFixed(0)}L${(W + Math.cos(a2) * 2200).toFixed(0)} ${(Math.sin(a2) * 2200).toFixed(0)}Z" fill="${ink}" fill-opacity="${(0.04 + i % 3 * 0.03).toFixed(2)}"/>`;
        }
        break;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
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
      host?.remove();
      host = null;
      return;
    }
    ensureHost();
    const custom = settings.custom ? getCustomImage() : null;
    img.style.background = custom ? `center / cover no-repeat url("${custom}")` : themeWallpaper(theme);
    dim.style.opacity = String(root2.dataset.mode === "light" ? settings.darkness * 0.4 : settings.darkness);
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

  // engine/src/effects/liquidGlass.ts
  var NS = "http://www.w3.org/2000/svg";
  var TARGETS = ".bt-side, .bt-player, .bt-tabbar, .bt-menu, .bt-window";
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
    const l = options().lens;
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
  var isLiquidScope = (el3) => el3.closest("[data-ui]")?.dataset.ui === "liquid";
  function cornerRadius(el3) {
    const cs = getComputedStyle(el3);
    const v = el3.matches(".bt-menu") ? "--menu-r" : el3.matches(".bt-window") ? "--win-r" : null;
    const settled = v ? parseFloat(cs.getPropertyValue(v)) : NaN;
    return Number.isFinite(settled) ? settled : parseFloat(cs.borderTopLeftRadius) || 0;
  }
  function apply(el3, settled = false) {
    const w = el3.offsetWidth, h = el3.offsetHeight;
    if (w < 4 || h < 4 || !isLiquidScope(el3)) return;
    const radius = Math.min(cornerRadius(el3), w / 2, h / 2);
    const dpr = window.devicePixelRatio || 1;
    const unique = el3.matches(MATERIALIZE);
    const q = (n) => Math.max(4, Math.round(n / 4) * 4);
    const key = (unique ? `${w}x${h}r${Math.round(radius)}` : `${q(w)}x${q(h)}r${Math.round(radius)}@${dpr}`) + `b${boost()}`;
    const prev = applied.get(el3);
    if (prev?.key === key) {
      clearTimeout(rebuild.get(el3));
      rebuild.delete(el3);
      return;
    }
    if (prev && unique && !settled) {
      clearTimeout(rebuild.get(el3));
      rebuild.set(el3, window.setTimeout(() => {
        rebuild.delete(el3);
        if (el3.isConnected) apply(el3, true);
      }, 140));
      return;
    }
    const g = { w: unique ? w : q(w), h: unique ? h : q(h), r: radius };
    const lens = !unique && cache.get(key) || buildFilter(key, g, dpr, unique);
    if (prev && unique) prev.lens.node.remove();
    applied.set(el3, { key, lens });
    el3.style.setProperty("--lg-spec", `url("${lens.spec}")`);
    if (!supportsLens()) return;
    const first = !prev;
    const hideUntilReady = first && unique && el3.matches(".bt-menu");
    if (hideUntilReady) {
      el3.setAttribute("data-lens-pending", "");
      window.setTimeout(() => el3.removeAttribute("data-lens-pending"), 450);
    }
    const entering = first && unique && el3.matches(".bt-window") ? Promise.allSettled(el3.getAnimations().map((a) => a.finished)) : Promise.resolve();
    void Promise.all([lens.ready, entering]).then(() => {
      if (applied.get(el3)?.lens !== lens || !el3.isConnected) return;
      el3.style.setProperty("--lg-filter", `url(#${lens.id})`);
      el3.removeAttribute("data-lens-pending");
      if (first && unique && el3.matches(".bt-window")) materialize(el3, lens);
    });
  }
  var STEPS = [0.28, 0.58, 0.8, 0.93, 1];
  function materialize(el3, lens, ms = 300) {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const set = (k) => lens.bases.forEach(({ el: d, base }) => d.setAttribute("scale", String(base * k)));
    set(0);
    STEPS.forEach((k, i) => animations.set(el3, window.setTimeout(() => {
      if (lens.node.isConnected) set(k);
    }, (i + 1) / STEPS.length * ms)));
  }
  function scan() {
    scanQueued = false;
    if (!active) return;
    const found = new Set(document.querySelectorAll(TARGETS));
    for (const el3 of found) {
      if (!tracked.has(el3)) {
        tracked.add(el3);
        ro?.observe(el3);
      }
      apply(el3);
    }
    for (const el3 of [...tracked]) {
      if (!el3.isConnected) {
        tracked.delete(el3);
        ro?.unobserve(el3);
        const a = applied.get(el3);
        if (a && a.lens.id.startsWith("lg-u")) a.lens.node.remove();
        applied.delete(el3);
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
  function syncLiquidGlass(on5) {
    if (typeof document === "undefined") return;
    if (on5 === active) {
      if (on5) {
        queueScan();
        thumbLens();
      }
      return;
    }
    active = on5;
    if (on5) {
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
      for (const el3 of tracked) {
        el3.style.removeProperty("--lg-filter");
        el3.style.removeProperty("--lg-spec");
        applied.delete(el3);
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
      const host2 = e.target.closest(TARGET);
      if (!host2 || host2.disabled) return;
      const ui = host2.closest("[data-ui]")?.getAttribute("data-ui");
      if (!ui || !getStyle(ui)?.effects?.includes("ripple")) return;
      if (getComputedStyle(host2).position === "static") host2.style.position = "relative";
      const r = host2.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2.2;
      const dot = document.createElement("span");
      dot.className = "bt-ripple";
      dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
      host2.appendChild(dot);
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
  function themeOf(el3) {
    const scoped = el3.closest("[data-mode]")?.getAttribute("data-mode");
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
        const host2 = v.canvas.parentElement;
        const held = down2 && !!focused && !!host2 && (host2.contains(focused) || focused.contains(host2));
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
        const host2 = v.canvas.parentElement;
        const over2 = Math.abs(beam.x - cx) <= v.lensHx * spec.unit && Math.abs(beam.y - cy) <= v.lensHy * spec.unit && !!host2 && beam.over instanceof Node && host2.contains(beam.over) && !host2.matches(':disabled, [data-disabled], [aria-disabled="true"]');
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
      let running = pointer.mix !== mixTarget;
      for (const v of views) {
        const spec = v.spec();
        const moving = spec.step?.(dt, reducedMotion.matches) ?? false;
        if (moving) running = true;
        if (!v.visible) continue;
        const lit = pointerLight(v, spec, dt, reducedMotion.matches);
        if (lit.moving) running = true;
        if (moving || v.dirty || spec.alwaysRender) {
          const refresh = v.dirty;
          v.dirty = false;
          render(v, refresh);
          if (spec.alwaysRender) running = true;
        } else if (relight && v.devW > 0) {
          const spec2 = v.spec();
          if (spec2.cursorLight && aimLight(v, spec2) || lit.changed) present(v);
        } else if (lit.changed && v.devW > 0) {
          present(v);
        }
      }
      if (running) raf2 = requestAnimationFrame(tick);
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
  function colour(host2, token, fallback) {
    const raw = getComputedStyle(host2).getPropertyValue(token).trim();
    if (!raw) return fallback;
    const probe = document.createElement("span");
    probe.style.cssText = `display:none;color:${fallback}`;
    probe.style.color = raw;
    (host2.parentElement ?? document.body).appendChild(probe);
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
    const bounds = () => ({ min: Number(input.min || 0), max: Number(input.max || 100), step: Number(input.step || 1) });
    const fractionOf = () => {
      const { min, max } = bounds();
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
        const set = nativeSetter();
        set ? set.call(input, v) : input.value = v;
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }
      if (fire === "change") input.dispatchEvent(new Event("change", { bubbles: true }));
    };
    const setFraction = (f) => {
      const { min, max, step: step2 } = bounds();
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
    const dispose = () => {
      dead = true;
      handle?.dispose();
      handle = null;
      ro2.disconnect();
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
  function colour2(host2, expr, fallback) {
    const probe = document.createElement("span");
    probe.style.cssText = `display:none;color:${fallback}`;
    probe.style.color = expr;
    (host2.parentElement ?? document.body).appendChild(probe);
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
  var get = (el3) => {
    let s = states.get(el3);
    if (!s) states.set(el3, s = { el: el3, press: { x: 0, v: 0 }, gx: { x: 0, v: 0 }, gy: { x: 0, v: 0 }, scale: { x: 1, v: 0 }, px: { x: 0, v: 0 }, py: { x: 0, v: 0 }, hover: false, lean: { x: 0, y: 0 }, down: false, by: null, dx: 0, dy: 0, own: null, moved: "", scaled: "", turned: "" });
    return s;
  };
  var btn = (t) => t instanceof Element ? t.closest(SEL) : null;
  var off = (el3) => el3.matches(':disabled, [data-disabled], [aria-disabled="true"]');
  var rest = (s) => {
    const r = s.el.getBoundingClientRect();
    return { x: r.left + r.width / 2 - s.px.x, y: r.top + r.height / 2 - s.py.x };
  };
  function step(s, dt) {
    const el3 = s.el, w = Math.max(el3.offsetWidth, 1), h = Math.max(el3.offsetHeight, 1), size = Math.max(w, h);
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
    const along = 1 + k, across = 1 / Math.sqrt(1 + k);
    const pulled = Math.abs(s.px.x) > 0.01 || Math.abs(s.py.x) > 0.01;
    const mv = !pulled ? "" : s.own ? `calc(${s.own[0]} + ${s.px.x.toFixed(3)}px) calc(${s.own[1] ?? "0px"} + ${s.py.x.toFixed(3)}px)` : `${s.px.x.toFixed(3)}px ${s.py.x.toFixed(3)}px`;
    const g = s.scale.x;
    const sc = Math.abs(g - 1) < 1e-4 ? "" : g.toFixed(4);
    const tf = k < 1e-4 ? "" : `rotate(${ang.toFixed(4)}rad) scale(${along.toFixed(5)}, ${across.toFixed(5)}) rotate(${(-ang).toFixed(4)}rad)`;
    if (tf !== s.turned) el3.style.transform = s.turned = tf;
    if (mv !== s.moved) el3.style.translate = s.moved = mv;
    if (sc !== s.scaled) el3.style.scale = s.scaled = sc;
    return moving || !!s.by || s.dx !== 0 || s.dy !== 0;
  }
  function frame(t) {
    raf = 0;
    const dt = Math.min(0.05, last ? (t - last) / 1e3 : 1 / 60);
    last = t;
    let any = false;
    for (const [el3, s] of states) {
      if (!el3.isConnected) {
        states.delete(el3);
        continue;
      }
      if (step(s, dt)) any = true;
      else if (!s.hover && !s.down) states.delete(el3);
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

  // engine/src/effects/menuUnfold.ts
  var watcher3 = null;
  function unfold(menu) {
    if (menu.hasAttribute("data-unfold")) return;
    const W = menu.offsetWidth, H = menu.offsetHeight;
    if (!W || !H) return;
    const trig = document.querySelector('[data-open], [aria-expanded="true"]');
    const M = menu.getBoundingClientRect();
    if (trig && !trig.contains(menu) && !menu.contains(trig) && M.width > 0) {
      const T = trig.getBoundingClientRect();
      const sx = W / M.width, sy = H / M.height;
      const w = Math.min(W, Math.max(40, T.width * sx)), h = Math.min(H, Math.max(32, T.height * sy));
      const l = Math.min(W - w, Math.max(0, (T.left - M.left) * sx));
      const tTop = (T.top - M.top) * sy;
      const r = Math.min(parseFloat(getComputedStyle(trig).borderTopLeftRadius) || h / 2, h / 2, 40);
      const st = menu.style;
      const up2 = tTop > H - h;
      let ut0 = 0, ub0 = 0, uy0 = 0;
      if (tTop < 0) {
        ut0 = 0;
        ub0 = H - h;
        uy0 = tTop;
      } else if (up2) {
        ut0 = H - h;
        ub0 = 0;
        uy0 = (T.bottom - M.bottom) * sy;
      } else {
        ut0 = tTop;
        ub0 = H - h - tTop;
      }
      st.setProperty("--ut0", `${ut0}px`);
      st.setProperty("--ur0", `${W - w - l}px`);
      st.setProperty("--ub0", `${ub0}px`);
      st.setProperty("--ul0", `${l}px`);
      st.setProperty("--urd0", `${r}px`);
      st.setProperty("--uy0", `${uy0}px`);
      if (up2) menu.setAttribute("data-up", "");
      const t = ut0;
      st.setProperty("--uf", `inset(${t}px ${W - w - l}px ${H - h - t}px ${l}px round ${r}px)`);
      if ((trig.hasAttribute("aria-haspopup") || trig.hasAttribute("data-open")) && !trig.closest(".bt-triplay, .bt-btngroup")) trig.setAttribute("data-held", "");
    } else {
      const m = getComputedStyle(menu).transformOrigin.match(/-?[\d.]+/g);
      if (!m || m.length < 2) return;
      const ox = Math.min(W, Math.max(0, parseFloat(m[0]))), oy = Math.min(H, Math.max(0, parseFloat(m[1])));
      const w = Math.min(64, W), h = Math.min(40, H);
      const l = Math.min(W - w, Math.max(0, ox - w / 2)), t = Math.min(H - h, Math.max(0, oy - h / 2));
      menu.style.setProperty("--uf", `inset(${t}px ${W - w - l}px ${H - h - t}px ${l}px round ${Math.min(h, 40) / 2}px)`);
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
    return document.querySelector('[data-open], [aria-expanded="true"]');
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
    if (menu.classList.contains("bt-popover")) return;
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
      const M = menu.getBoundingClientRect();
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
    const W = R - L, H = B - Tp;
    const cv = document.createElement("canvas");
    cv.width = W;
    cv.height = H;
    cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = `position:fixed;left:${L}px;top:${Tp}px;width:${W}px;height:${H}px;pointer-events:none;z-index:9`;
    const cx2 = cv.getContext("2d");
    if (!cx2) return;
    const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    const rgba = (el3, fallback) => {
      const c = getComputedStyle(el3).backgroundColor;
      probe.clearRect(0, 0, 1, 1);
      probe.fillStyle = c === "rgba(0, 0, 0, 0)" ? fallback : c;
      probe.fillRect(0, 0, 1, 1);
      return [...probe.getImageData(0, 0, 1, 1).data];
    };
    const mc = rgba(menu, "rgb(120 120 130 / 0.5)");
    let tc = rgba(trig, "rgba(0,0,0,0)");
    if (tc[3] < 40) tc = rgba(bodyEl, "rgb(120 120 130 / 0.5)");
    if (tc[3] < 40) tc = mc;
    const radius = (el3, fallback) => Math.min(parseFloat(getComputedStyle(el3).borderTopLeftRadius) || fallback, 9999);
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
    const img2 = cx2.createImageData(W, H);
    const px = img2.data;
    document.body.appendChild(cv);
    const t0 = performance.now();
    const dur = mode === "open" ? 950 : 460;
    const smooth = (a, b, v) => {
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
      const k = K2 * (1 - smooth(0.2, 1, t)) + 0.05;
      if (mode === "close") cv.style.opacity = String(1 - smooth(0.82, 1, e));
      const V = visibleRect(menu, menu.getBoundingClientRect());
      const vl = V.l - L, vr = V.r - L, vt = V.t - Tp, vb = V.b - Tp;
      const vcx = (vl + vr) / 2, vcy = (vt + vb) / 2, vhx = Math.max((vr - vl) / 2, 0.5), vhy = Math.max((vb - vt) / 2, 0.5);
      const vR = Math.min(rM, vhx, vhy);
      const rim = 0.8;
      const hl = t < 0.5 ? 0 + t * 2 : 1;
      for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) {
        const o = (yy * W + xx) * 4;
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
        const wc = smooth(0.4, 1, w);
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
  var SELECTOR3 = 'input.bt-range:not(.bt-range-v):not([aria-label="Seek"])';
  var insts3 = /* @__PURE__ */ new Map();
  var watcher5 = null;
  var on4 = false;
  function label(el3) {
    const v = Number(el3.value), min = Number(el3.min || 0), max = Number(el3.max || 100);
    if (max <= 1 && min >= 0) return `${Math.round(v / (max || 1) * 100)}%`;
    const step2 = Number(el3.step || 1);
    return step2 < 1 ? v.toFixed(1) : String(Math.round(v));
  }
  function attach3(input) {
    if (insts3.has(input) || !input.parentElement || input.disabled) return;
    const parent = input.parentElement;
    const root2 = document.createElement("div");
    root2.className = "bt-m3s";
    root2.setAttribute("aria-hidden", "true");
    root2.innerHTML = '<i class="a"></i><i class="i"></i><i class="h"></i>';
    const v = document.createElement("b");
    v.className = "bt-m3s-v";
    if (getComputedStyle(parent).position === "static") parent.style.position = "relative";
    input.after(root2);
    const sync = () => {
      const min = Number(input.min || 0), max = Number(input.max || 100);
      const f = max > min ? Math.min(1, Math.max(0, (Number(input.value) - min) / (max - min))) : 0;
      root2.style.setProperty("--f", String(f));
      root2.style.setProperty("--W", `${input.offsetWidth}px`);
      v.textContent = label(input);
      const r = input.getBoundingClientRect();
      v.style.left = `${r.left + f * r.width}px`;
      v.style.top = `${r.top + r.height / 2 - 14 - 8 - 44}px`;
    };
    const layout = () => {
      root2.style.left = `${input.offsetLeft}px`;
      root2.style.top = `${input.offsetTop + input.offsetHeight / 2}px`;
      root2.style.width = `${input.offsetWidth}px`;
      sync();
    };
    layout();
    const press = () => {
      root2.setAttribute("data-pressed", "");
      v.className = "bt-m3s-v on";
      if (!v.isConnected) (input.closest("[data-ui]") ?? document.body).appendChild(v);
      sync();
    };
    const release = () => {
      root2.removeAttribute("data-pressed");
      v.className = "bt-m3s-v";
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
    input.setAttribute("data-m3s", "");
    insts3.set(input, { dispose: () => {
      ro2.disconnect();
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
      if (ui && getStyle(ui)?.effects?.includes("m3e-slider")) attach3(i);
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

  // engine/src/effects/index.ts
  function syncEffects(styleId) {
    const effects = getStyle(styleId)?.effects ?? [];
    syncLiquidGlass(effects.includes("liquid-glass"));
    const real = effects.includes("liquid-glass") && document.documentElement.getAttribute("data-glass") === "real";
    syncGlassSlider(real);
    syncGlassControls(real);
    syncMenuUnfold(real);
    syncGlassButtons(real);
    syncGlassNeck(effects.includes("liquid-glass") && document.documentElement.getAttribute("data-neck") === "on");
    startRipple();
    syncM3eSlider(effects.includes("m3e-slider"));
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
  function applyAppearance(a) {
    applyTheme(a.theme);
    const root2 = document.documentElement;
    const d = config().defaults;
    const ui = effectiveUi(a.ui);
    const next = isUiStyle(ui) ? ui : d.ui;
    if (root2.dataset.ui && root2.dataset.ui !== next && typeof requestAnimationFrame === "function") {
      root2.setAttribute("data-switching", "");
      requestAnimationFrame(() => requestAnimationFrame(() => root2.removeAttribute("data-switching")));
    }
    root2.dataset.ui = next;
    root2.dataset.glass = next === "liquid" || next === "expressive" || a.glass === "real" ? "real" : "clear";
    root2.dataset.neck = next !== "liquid" && a.neck ? "on" : "off";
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
      if (a.theme === "system" || a.theme === "auto") applyAppearance(a);
    });
  }

  // engine/src/updater.ts
  var ids = (c) => [...c.palettes.map((p) => `colour:${p.id}`), ...c.styles.map((s) => `style:${s.id}`)];
  var fetchBundle = async (source3) => {
    const manifest = JSON.parse(await source3.fetchText("manifest.json"));
    const [catalogText, css2] = await Promise.all([source3.fetchText(manifest.files.catalog), source3.fetchText(manifest.files.css)]);
    return { manifest, catalogText, css: css2 };
  };
  async function checkForUpdates(source3, o = {}) {
    const result = await tryUpdate(source3, o);
    if (result.status !== "failed") safeSet(storageKey("themesChecked"), String(Date.now()));
    return result;
  }
  async function tryUpdate(source3, o) {
    try {
      const head = JSON.parse(await source3.fetchText("manifest.json"));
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
    if (!o.token) return { ...urlSource(`https://raw.githubusercontent.com/${repo}/${ref}/${dir}`), describe: `github.com/${repo}@${ref}` };
    return {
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
  var GROUPS = [["device", "Device"], ["own", "Standard"], ["colour", "Colours"], ["inspired", "Games, apps & devices"], ["platform", "Platforms"]];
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
  function createPicker(engine, o = {}) {
    const listeners2 = /* @__PURE__ */ new Set();
    let previewPatch = null;
    let state2 = null;
    const build = () => {
      const appearance = engine.appearance();
      const shown = merge(appearance, previewPatch);
      return { appearance, shown, previewing: previewPatch !== null, revision: getRevision() };
    };
    const emit = () => {
      state2 = null;
      listeners2.forEach((fn) => fn());
    };
    engine.onAppearance(() => {
      previewPatch = null;
      emit();
    });
    subscribe(emit);
    const labels = Object.fromEntries(GROUPS.map(([id, l]) => [id, o.groupLabels?.[id] ?? l]));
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
        const groups = new Map(GROUPS.map(([id]) => [id, []]));
        for (const t of listThemes()) {
          if (!ok(t)) continue;
          const g = t.dark === null ? "device" : t.group ?? "colour";
          groups.get(g)?.push({ id: t.id, label: t.label, note: t.note, dark: t.dark, colors: t.dark === null ? null : swatch(t.id) });
        }
        return GROUPS.map(([id]) => ({ id, label: labels[id], items: groups.get(id) })).filter((g) => g.items.length);
      },
      styles: () => listStyles().map((s) => ({ id: s.id, label: s.label, description: s.description ?? "", font: s.font ?? "system-ui", effects: s.effects, isAuto: s.id === "auto" })),
      set(patch) {
        engine.apply(merge(engine.appearance(), patch));
      },
      preview(patch) {
        previewPatch = patch;
        engine.preview(patch ? merge(engine.appearance(), patch) : null);
        emit();
      },
      matchingTheme(styleId) {
        const a = engine.appearance();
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
      checkForUpdates: () => engine.update(),
      version: () => engine.version(),
      resetThemes() {
        engine.resetToBuiltin();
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
  function el(tag, props = {}, ...kids) {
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
    const label2 = el("span", { class: "ts-label" });
    const btn2 = el("button", { type: "button", class: `${sel.className} bt-select themed-select`.trim(), "aria-haspopup": "listbox", "aria-expanded": "false" }, label2, chevron());
    sel.classList.add("ts-native");
    sel.tabIndex = -1;
    sel.setAttribute("aria-hidden", "true");
    sel.after(btn2);
    const sync = () => {
      const opt2 = sel.options[sel.selectedIndex];
      label2.textContent = opt2?.textContent ?? "";
      label2.classList.toggle("hint", !opt2);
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
          if (r.heading) return el("div", { class: "ts-heading", role: "presentation" }, document.createTextNode(r.label));
          const chosen = r.value === sel.value;
          const row = el("button", { type: "button", class: "ts-option", role: "option", "aria-selected": String(chosen), disabled: r.disabled }, el("span", { class: "ts-text" }, document.createTextNode(r.label)), chosen ? check() : null);
          row.addEventListener("pointerenter", () => mark(i, false));
          row.addEventListener("click", () => choose(r));
          return row;
        }) : [el("div", { class: "ts-none hint" }, document.createTextNode("Nothing matches"))]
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
      search = list.filter((r) => !r.heading).length > SEARCH_FROM ? el("input", { class: "input ts-search", type: "text", placeholder: "Search\u2026", "aria-label": "Search the list", autocomplete: "off", spellcheck: "false" }) : null;
      menu = el("div", { class: `bt-menu themed-select-menu tk-pop${sel.closest("turbo-themes-picker") ? " ts-in-picker" : ""}`, role: "listbox", "aria-label": sel.getAttribute("aria-label") ?? void 0 }, search ? el("div", { class: "ts-searchbox" }, search) : null, el("div", { class: "ts-list" }));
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
  var SECTIONS = ["theme", "ui", "wallpaper", "updates"];
  var STYLE_ID2 = "turbothemes-picker-css";
  var CSS2 = `
turbo-themes-picker { display: block; color: hsl(var(--fg)); font-size: 0.875rem; line-height: 1.35; }
turbo-themes-picker .tt-panel { display: grid; gap: 1rem; padding: 1rem; box-sizing: border-box; max-width: 100%; }
turbo-themes-picker .tt-sec { display: grid; gap: 0.4rem; min-width: 0; justify-items: start; }
turbo-themes-picker .tt-sec > select, turbo-themes-picker .tt-sec > .themed-select, turbo-themes-picker .tt-sec > .tt-tiles, turbo-themes-picker .tt-sec > .tt-group, turbo-themes-picker .tt-sec > label, turbo-themes-picker .tt-sec > .tt-hint, turbo-themes-picker .tt-sec > .tt-row { justify-self: stretch; }
turbo-themes-picker .tt-sec > h3 { margin: 0; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: hsl(var(--muted)); }
turbo-themes-picker .tt-row { display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center; }
turbo-themes-picker .tt-tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr)); gap: 0.35rem; }
turbo-themes-picker .tt-group { display: grid; gap: 0.3rem; }
turbo-themes-picker .tt-group > h4 { margin: 0.25rem 0 0; font-size: 0.7rem; font-weight: 600; color: hsl(var(--muted)); }
turbo-themes-picker .tt-tile { display: flex; align-items: center; gap: 0.45rem; min-width: 0; padding: 0.3rem 0.5rem; text-align: left; cursor: pointer; font: inherit; color: inherit;
  background: hsl(var(--raised) / 0.5); border: 1px solid hsl(var(--line)); border-radius: var(--radius, 8px); }
turbo-themes-picker .tt-swatches { display: flex; flex-wrap: wrap; gap: 0.6rem; }
turbo-themes-picker .tt-swatch { width: 2.1rem; height: 2.1rem; padding: 0; border-radius: 9999px; cursor: pointer; border: 2px solid hsl(var(--line)); background: linear-gradient(135deg, var(--sw-a) 50%, var(--sw-b) 50%); }
turbo-themes-picker .tt-swatch:hover, turbo-themes-picker .tt-swatch:focus-visible { border-color: hsl(var(--accent)); outline: none; }
turbo-themes-picker .tt-swatch[aria-checked="true"] { border-color: hsl(var(--fg)); box-shadow: 0 0 0 2px hsl(var(--bg)), 0 0 0 4px hsl(var(--accent)); }
turbo-themes-picker .tt-tile:hover, turbo-themes-picker .tt-tile:focus-visible { border-color: hsl(var(--accent)); outline: none; }
turbo-themes-picker .tt-tile[aria-checked="true"] { border-color: hsl(var(--accent)); box-shadow: 0 0 0 1px hsl(var(--accent)); }
turbo-themes-picker .tt-tile > span.tt-name { min-width: 0; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
turbo-themes-picker .tt-sw { display: flex; flex: none; width: 2.2rem; height: 1.2rem; overflow: hidden; border-radius: 3px; border: 1px solid hsl(var(--line) / 0.6); }
turbo-themes-picker .tt-sw > i { flex: 1; }
turbo-themes-picker .tt-hint { margin: 0; color: hsl(var(--muted)); font-size: 0.8rem; }
turbo-themes-picker label { display: grid; gap: 0.2rem; }
turbo-themes-picker label.tt-inline { display: flex; align-items: center; gap: 0.5rem; }
turbo-themes-picker select.input, turbo-themes-picker .themed-select { max-width: 100%; }
turbo-themes-picker input[type="range"] { width: 100%; }
turbo-themes-picker .tt-float { position: fixed; right: 1rem; bottom: 1rem; z-index: 2147483000; display: grid; justify-items: end; gap: 0.5rem; }
turbo-themes-picker .tt-float .tt-pop { width: min(26rem, calc(100vw - 2rem)); max-height: min(34rem, calc(100vh - 6rem)); overflow: auto; }
turbo-themes-picker .tt-float .tt-pop[hidden] { display: none; }
`;
  var opt = (label2, value, selected) => {
    const o = document.createElement("option");
    o.textContent = label2;
    o.value = value;
    o.selected = selected;
    return o;
  };
  var el2 = (tag, props = {}, ...kids) => {
    const { class: cls, ...rest2 } = props;
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    Object.assign(n, rest2);
    for (const k of kids) if (k) n.append(k);
    return n;
  };
  var Base = typeof HTMLElement !== "undefined" ? HTMLElement : class {
  };
  var TurboThemesPicker = class extends Base {
    picker;
    off = [];
    busy = false;
    open = false;
    message = "";
    seen = null;
    connectedCallback() {
      if (!document.getElementById(STYLE_ID2)) {
        const s = el2("style");
        s.id = STYLE_ID2;
        s.textContent = CSS2;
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
      this.render();
    }
    disconnectedCallback() {
      this.off.forEach((f) => f());
      this.off = [];
    }
    static get observedAttributes() {
      return ["sections", "variant", "floating"];
    }
    attributeChangedCallback() {
      if (this.isConnected && this.picker) this.render();
    }
    sections() {
      const a = this.getAttribute("sections");
      if (!a) return [...SECTIONS];
      return a.split(",").map((x) => x.trim()).filter((x) => SECTIONS.includes(x));
    }
    changed(patch) {
      this.picker.set(patch);
      this.dispatchEvent(new CustomEvent("tt-change", { detail: this.picker.getState().appearance, bubbles: true }));
    }
    render() {
      const st = this.picker.getState();
      this.seen = { app: st.appearance, rev: st.revision };
      const body = this.panel();
      this.replaceChildren();
      if (!this.hasAttribute("floating")) {
        this.append(body);
        enhanceSelects(this);
        return;
      }
      const pop = el2("div", { class: "card tt-pop" }, body);
      pop.hidden = !this.open;
      const btn2 = el2("button", { class: "btn", type: "button", textContent: this.getAttribute("label") ?? "Themes" });
      btn2.setAttribute("aria-expanded", String(this.open));
      btn2.addEventListener("click", () => {
        this.open = !this.open;
        this.render();
      });
      this.append(el2("div", { class: "tt-float" }, pop, btn2));
      enhanceSelects(this);
    }
    panel() {
      const root2 = el2("div", { class: "tt-panel" });
      for (const s of this.sections()) {
        const sec = { theme: () => this.themeSection(), ui: () => this.styleSection(), wallpaper: () => this.wallpaperSection(), updates: () => this.updatesSection() }[s]();
        if (sec) root2.append(sec);
      }
      return root2;
    }
    section(title, ...kids) {
      const s = el2("div", { class: "tt-sec" }, el2("h3", { textContent: title }));
      for (const k of kids) if (k) s.append(k);
      return s;
    }
    select(label2, items, value, onChange) {
      const sel = el2("select", { class: "input" });
      for (const i of items) sel.append(opt(i.label, i.id, i.id === value));
      sel.value = value;
      sel.setAttribute("aria-label", label2);
      sel.addEventListener("change", () => onChange(sel.value));
      return sel;
    }
    /** The colours as round swatches with no text (the name is the tooltip and the accessible label): the default look of the colour choice. */
    swatchSection(groups, current4) {
      const p = this.picker;
      const wrap = el2("div", { class: "tt-swatches", role: "radiogroup" });
      wrap.setAttribute("aria-label", "Colours");
      wrap.addEventListener("mouseleave", () => p.preview(null));
      for (const t of groups.flatMap((g) => g.items)) {
        if (!t.colors) continue;
        const b = el2("button", { class: "tt-swatch", type: "button", title: t.label });
        b.setAttribute("role", "radio");
        b.setAttribute("aria-label", t.label);
        b.setAttribute("aria-checked", String(t.id === current4));
        b.style.setProperty("--sw-a", t.colors.bg);
        b.style.setProperty("--sw-b", t.colors.accent);
        b.addEventListener("click", () => this.changed({ theme: t.id }));
        b.addEventListener("mouseenter", () => p.preview({ theme: t.id }));
        b.addEventListener("focus", () => p.preview({ theme: t.id }));
        b.addEventListener("blur", () => p.preview(null));
        wrap.append(b);
      }
      return this.section("Colours", wrap, this.matchingButton());
    }
    themeSection() {
      const p = this.picker, cur = p.getState().appearance;
      const groups = p.themes();
      const variant = this.getAttribute("variant");
      if (variant === "swatches") return this.swatchSection(groups, cur.theme);
      if (variant !== "tiles") {
        const sel = el2("select", { class: "input" });
        for (const g of groups) {
          const og = el2("optgroup");
          og.label = g.label;
          for (const t of g.items) og.append(opt(t.label, t.id, t.id === cur.theme));
          sel.append(og);
        }
        sel.value = cur.theme;
        sel.setAttribute("aria-label", "Colours");
        sel.addEventListener("change", () => this.changed({ theme: sel.value }));
        return this.section("Colours", sel, this.matchingButton());
      }
      const wrap = el2("div", { class: "tt-sec" });
      wrap.addEventListener("mouseleave", () => p.preview(null));
      for (const g of groups) {
        const grid = el2("div", { class: "tt-tiles", role: "radiogroup" });
        grid.setAttribute("aria-label", g.label);
        for (const t of g.items) {
          const tile = el2("button", { class: "tt-tile", type: "button", title: t.note ? `${t.label}: ${t.note}` : t.label });
          tile.setAttribute("role", "radio");
          tile.setAttribute("aria-checked", String(t.id === cur.theme));
          if (t.colors) {
            const sw = el2("span", { class: "tt-sw" });
            for (const c of [t.colors.bg, t.colors.surface, t.colors.accent, t.colors.text]) {
              const i = el2("i");
              i.style.background = c;
              sw.append(i);
            }
            tile.append(sw);
          }
          tile.append(el2("span", { class: "tt-name", textContent: t.label }));
          tile.addEventListener("click", () => this.changed({ theme: t.id }));
          tile.addEventListener("mouseenter", () => p.preview({ theme: t.id }));
          tile.addEventListener("focus", () => p.preview({ theme: t.id }));
          tile.addEventListener("blur", () => p.preview(null));
          grid.append(tile);
        }
        wrap.append(el2("div", { class: "tt-group" }, el2("h4", { textContent: g.label }), grid));
      }
      return this.section("Colours", wrap, this.matchingButton());
    }
    matchingButton() {
      const m = this.picker.matchingTheme();
      if (!m || m === this.picker.getState().appearance.theme) return null;
      const label2 = this.picker.themes().flatMap((g) => g.items).find((t) => t.id === m)?.label ?? m;
      const b = el2("button", { class: "btn", type: "button", textContent: `Use matching colours (${label2})` });
      b.addEventListener("click", () => {
        this.picker.useMatchingTheme();
        this.dispatchEvent(new CustomEvent("tt-change", { detail: this.picker.getState().appearance, bubbles: true }));
      });
      b.addEventListener("mouseenter", () => this.picker.preview({ theme: m }));
      b.addEventListener("mouseleave", () => this.picker.preview(null));
      return b;
    }
    styleSection() {
      const p = this.picker, cur = p.getState().appearance, styles = p.styles();
      const hint = el2("p", { class: "tt-hint" });
      const describe = (id) => {
        const s = styles.find((x) => x.id === id);
        hint.textContent = s ? `${s.description}${s.isAuto ? ` On this device that is ${p.device().name}.` : ""}` : "";
      };
      describe(cur.ui);
      let control;
      if (this.getAttribute("variant") === "tiles") {
        const grid = el2("div", { class: "tt-tiles", role: "radiogroup" });
        grid.setAttribute("aria-label", "UI style");
        grid.addEventListener("mouseleave", () => {
          p.preview(null);
          describe(cur.ui);
        });
        for (const s of styles) {
          const tile = el2("button", { class: "tt-tile", type: "button", title: s.description }, el2("span", { class: "tt-name", textContent: s.label }));
          tile.setAttribute("role", "radio");
          tile.setAttribute("aria-checked", String(s.id === cur.ui));
          tile.addEventListener("click", () => this.changed({ ui: s.id }));
          const show = () => {
            p.preview({ ui: s.id });
            describe(s.id);
          };
          tile.addEventListener("mouseenter", show);
          tile.addEventListener("focus", show);
          tile.addEventListener("blur", () => {
            p.preview(null);
            describe(cur.ui);
          });
          grid.append(tile);
        }
        control = grid;
      } else {
        const sel = this.select("UI style", styles, cur.ui, (v) => this.changed({ ui: v }));
        sel.addEventListener("change", () => describe(sel.value));
        control = sel;
      }
      const glass = cur.ui === "liquid" || cur.ui === "expressive" ? this.glassRow(cur.glass ?? "clear") : null;
      return this.section("UI style", control, hint, glass);
    }
    glassRow(v) {
      const row = el2("div", { class: "tt-row" }, el2("span", { textContent: "Glass" }));
      for (const g of ["clear", "real"]) {
        const b = el2("button", { class: "btn", type: "button", textContent: g });
        b.setAttribute("aria-pressed", String(v === g));
        b.addEventListener("click", () => this.changed({ glass: g }));
        row.append(b);
      }
      return row;
    }
    wallpaperSection() {
      const p = this.picker, a = p.getState().appearance;
      const on5 = el2("input", { type: "checkbox", checked: !!a.wallpaper });
      on5.addEventListener("change", () => this.changed({ wallpaper: on5.checked }));
      const check2 = el2("label", { class: "tt-inline" }, on5, "Show a wallpaper");
      const dark = el2("input", { type: "range", min: "0", max: "90", value: String(Math.round((a.wallpaperDarkness ?? 0.3) * 100)) });
      dark.setAttribute("aria-label", "Wallpaper darkness");
      dark.addEventListener("input", () => {
        this.busy = true;
        this.changed({ wallpaperDarkness: Number(dark.value) / 100 });
        this.busy = false;
      });
      const file = el2("input", { type: "file", accept: "image/*", hidden: true });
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
      const load = el2("label", { class: "btn" }, p.wallpaper.hasCustom() ? "Choose another picture" : "Use my own picture", file);
      const row = el2("div", { class: "tt-row" }, load);
      if (p.wallpaper.hasCustom()) {
        const own = el2("button", { class: "btn", type: "button", textContent: a.wallpaperCustom ? "Use the theme wallpaper" : "Use my picture" });
        own.addEventListener("click", () => this.changed({ wallpaperCustom: !a.wallpaperCustom }));
        const rm = el2("button", { class: "btn", type: "button", textContent: "Remove my picture" });
        rm.addEventListener("click", () => p.wallpaper.clearCustom());
        row.append(own, rm);
      }
      return this.section("Wallpaper", check2, a.wallpaper ? el2("label", {}, "Darkness", dark) : null, a.wallpaper ? row : null, this.message ? el2("p", { class: "tt-hint", textContent: this.message }) : null);
    }
    updatesSection() {
      const p = this.picker, v = p.version();
      const status = el2("span", { class: "tt-hint", textContent: `${v.origin === "downloaded" ? "Downloaded" : "Built-in"} themes ${v.hash}` });
      const btn2 = el2("button", { class: "btn", type: "button", textContent: "Check for newer themes" });
      btn2.addEventListener("click", async () => {
        btn2.disabled = true;
        status.textContent = "Checking\u2026";
        const r = await p.checkForUpdates();
        status.textContent = r.message;
        btn2.disabled = false;
      });
      return this.section("Themes", el2("div", { class: "tt-row" }, btn2, status));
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
    const engine = {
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
      picker: () => createPicker(engine),
      update,
      resetToBuiltin() {
        forgetStored();
        installBundle(BUILTIN, "builtin");
      },
      setSource(s) {
        source2 = s;
      },
      packs: {
        list: listPacks,
        async add(input) {
          const ref = parsePackRef(input);
          if (!ref) return { ok: false, message: "That does not look like a GitHub repository (use owner/repo)." };
          const r = await installPack(ref, currentBundle().catalog);
          if (r.ok) reinstall();
          return r;
        },
        remove(repo) {
          const ok = removePack(repo);
          if (ok) reinstall();
          return ok;
        },
        async refresh() {
          const out2 = [];
          for (const p of listPacks()) out2.push(await installPack({ repo: p.repo, ref: p.ref, dir: p.dir }, currentBundle().catalog));
          reinstall();
          return out2;
        }
      },
      version: () => ({ hash: currentBundle().manifest.hash, built: currentBundle().manifest.built, origin: bundleSource(), checkedAt: lastChecked(), source: source2 ? source2.describe : "off" })
    };
    globalThis.__turbothemesEngine = engine;
    if (o.picker) definePicker();
    return engine;
  }
  var getEngine = () => {
    const e = globalThis.__turbothemesEngine;
    if (!e) throw new Error("turbothemes: call start() before using <turbo-themes-picker>.");
    return e;
  };
  function readSaved() {
    try {
      const a = JSON.parse(safeGet(storageKey("appearance")) ?? "null");
      return a && typeof a.theme === "string" && typeof a.ui === "string" ? a : null;
    } catch {
      return null;
    }
  }
  return __toCommonJS(index_exports);
})();
