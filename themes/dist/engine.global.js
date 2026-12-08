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
    const out = /* @__PURE__ */ new Map();
    const join = (a, b) => {
      if (a === b || out.has(a) || out.has(b) || !mode.has(a) || !mode.has(b) || mode.get(a) === mode.get(b)) return;
      out.set(a, b);
      out.set(b, a);
    };
    for (const p of palettes) if (p.pair) join(p.id, p.pair);
    for (const s of sorted(styles)) if (s.matching?.dark) join(s.matching.light, s.matching.dark);
    return out;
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
      return { theme: "turbomusic", ui: "liquid" };
    }
  };

  // builtin:builtin
  var builtin_default = { "manifest": { "apiVersion": 2, "hash": "2d58uh8vwqr", "built": "2026-12-08T13:13:01.808Z", "files": { "catalog": "themes.json", "css": "themes.css" } }, "catalog": { "apiVersion": 2, "palettes": [{ "id": "turbomusic", "label": "TurboMusic Dark", "mode": "dark", "bg": [270, 20, 7], "primary": [271, 91, 65], "motif": "waves", "group": "own", "pair": "turbomusic-light", "note": "TurboMusic's own look, dark: the logo's purple note on near-black", "order": 2 }, { "id": "turbopantry", "label": "TurboPantry Dark", "mode": "dark", "bg": [200, 22, 9], "primary": [11, 84, 64], "motif": "dots", "group": "own", "pair": "turbopantry-light", "note": "TurboPantry's own look, dark: deep enamel blue-slate with a tomato-coral accent (chosen to be easy on the eyes in a kitchen at night, not copied from the logo)", "order": 4 }, { "id": "turbomusic-light", "label": "TurboMusic Light", "mode": "light", "bg": [270, 30, 97], "primary": [271, 81, 53], "motif": "waves", "group": "own", "pair": "turbomusic", "note": "TurboMusic's own look, light", "order": 22 }, { "id": "turbopantry-light", "label": "TurboPantry Light", "mode": "light", "bg": [38, 42, 96], "primary": [9, 72, 44], "motif": "dots", "group": "own", "pair": "turbopantry", "note": "TurboPantry's own look, light: warm linen paper with a deep tomato accent", "order": 24 }, { "id": "amoled", "label": "AMOLED black", "mode": "dark", "bg": [0, 0, 0], "primary": [190, 90, 50], "motif": "stars", "step": 1.4, "group": "colour", "order": 130 }, { "id": "mocha", "label": "Mocha", "mode": "dark", "bg": [240, 21, 11], "primary": [267, 84, 78], "fg": "226 64% 88%", "mutedFg": "228 24% 72%", "motif": "hills", "step": 1.1, "group": "colour", "order": 160 }, { "id": "pipboy", "label": "Pip-Boy Green", "mode": "dark", "bg": "#04150a", "primary": "#35ff74", "onPrimary": "141 68% 5%", "fg": "#35ff74", "mutedFg": "#1fb350", "motif": "grid", "overrides": { "card": "#072214", "secondary": "#0a2e1a", "muted": "#0a2e1a", "accent": "#0f3d22", "border": "#12652f", "input": "#0a2e1a" }, "group": "inspired", "order": 380 }, { "id": "zune", "label": "Zune Orange", "mode": "dark", "bg": "#000000", "primary": "#ee4d22", "onPrimary": "0 0% 100%", "fg": "#ffffff", "mutedFg": "#9a9a9a", "motif": "waves", "overrides": { "card": "#0f0f0f", "secondary": "#1a1a1a", "muted": "#1a1a1a", "accent": "#2a2a2a", "border": "#262626", "input": "#1d1d1d" }, "group": "inspired", "order": 410 }, { "id": "material", "label": "Material You", "mode": "light", "bg": "#fef7ff", "primary": "#6750a4", "fg": "#1d1b20", "mutedFg": "#49454f", "motif": "dots", "overrides": { "card": "#f7f2fa", "secondary": "#e8def8", "muted": "#ece6f0", "accent": "#e8def8", "border": "#cac4d0", "input": "#79747e" }, "group": "platform", "order": 510 }, { "id": "material-dark", "label": "Material You Dark", "mode": "dark", "bg": "#141218", "primary": "#d0bcff", "onPrimary": "#381e72", "fg": "#e6e0e9", "mutedFg": "#cac4d0", "motif": "dots", "overrides": { "card": "#211f26", "secondary": "#4a4458", "muted": "#2b2930", "accent": "#4a4458", "border": "#49454f", "input": "#938f99" }, "group": "platform", "order": 520 }, { "id": "genius-dark", "label": "Genius Night", "mode": "dark", "bg": "#0a0a0a", "primary": "#ffff64", "onPrimary": "0 0% 0%", "fg": "#ffffff", "mutedFg": "#a0a0a0", "motif": "dots", "overrides": { "card": "#141414", "secondary": "#1e1e1e", "muted": "#1e1e1e", "accent": "#2a2a2a", "border": "#2c2c2c", "input": "#ffffff" }, "group": "inspired", "order": 540 }, { "id": "spotify", "label": "Spotify", "mode": "dark", "bg": "#000000", "primary": "#1ed760", "onPrimary": "0 0% 0%", "fg": "#ffffff", "mutedFg": "#b3b3b3", "motif": "waves", "overrides": { "card": "#121212", "secondary": "#1f1f1f", "muted": "#1f1f1f", "accent": "#2a2a2a", "border": "#2a2a2a", "input": "#242424" }, "group": "inspired", "order": 550 }, { "id": "ytmusic", "label": "YouTube Music", "mode": "dark", "bg": "#0f0f0f", "primary": "#ff0033", "onPrimary": "0 0% 100%", "fg": "#f1f1f1", "mutedFg": "#aaaaaa", "motif": "rays", "overrides": { "card": "#0f0f0f", "secondary": "#272727", "muted": "#272727", "accent": "#3f3f3f", "border": "#303030", "input": "#121212" }, "group": "inspired", "order": 560 }], "styles": [{ "id": "liquid", "label": "Liquid Glass", "description": "Apple's Liquid Glass: translucent floating bars that bend the light behind them, rim highlights, springy press and morphing menus.", "font": "SF Pro", "matching": { "light": "turbomusic-light", "dark": "turbomusic" }, "effects": ["liquid-glass"], "order": 120 }, { "id": "holo", "label": "Wired", "description": "Ice Cream Sandwich to KitKat: black and cyan, square flat controls, an action bar with a blue rule, underlined tabs and fields, blue-titled dialogs in Roboto.", "font": "Roboto", "matching": { "light": "amoled", "dark": "amoled" }, "fonts": [{ "package": "roboto", "weights": [400, 500, 700] }], "order": 130 }, { "id": "zune", "label": "Groove", "description": "Black with huge light lowercase titles, boxless content, white outlined controls and one orange accent that marks where you are.", "font": "Segoe UI Light", "matching": { "light": "zune", "dark": "zune" }, "fonts": [{ "package": "open-sans", "weights": [300] }], "order": 230 }, { "id": "spotify", "label": "Jam", "description": "Black canvas with floating rounded dark panels, bold muted navigation, green pill buttons, tiles that lighten on hover and a white round play button.", "font": "Figtree", "matching": { "light": "spotify", "dark": "spotify" }, "fonts": [{ "package": "albert-sans", "weights": [400, 500, 600, 700, 800] }], "order": 280 }, { "id": "ytmusic", "label": "Play", "description": "Flat near-black pages, pill chips and search, rounded thumbnails, a rounded grey highlight on the current page and a red progress bar.", "font": "Roboto", "matching": { "light": "ytmusic", "dark": "ytmusic" }, "fonts": [{ "package": "roboto", "weights": [400, 500, 700] }], "order": 290 }, { "id": "expressive", "label": "Expressive", "effects": ["slider-bubble"], "description": "Material 3 Expressive: oversized rounded shapes that squash to a square on press, springy motion, chunky controls, bold type and strong tonal colour in Roboto Flex-style weights.", "font": "Roboto", "matching": { "light": "material", "dark": "material-dark" }, "fonts": [{ "package": "roboto", "weights": [400, 500, 700] }], "order": 330 }], "config": { "defaults": { "theme": "turbomusic", "ui": "liquid" }, "system": { "dark": "turbomusic", "light": "turbomusic-light" }, "choices": { "theme": [{ "id": "system", "label": "System", "note": "Follows your device" }], "ui": [] }, "fallbackDevice": { "name": "Liquid Glass", "ui": "liquid", "light": "turbomusic-light", "dark": "turbomusic" }, "devices": [] } }, "css": `[data-ui=liquid]{--wf-order: -1}[data-ui=liquid] .bt-wf{padding-left:.75rem}[data-ui=liquid] .bt-wf-title{text-align:center;margin-right:3.6rem}[data-ui=liquid] .bt-wf-btns{gap:8px}[data-ui=liquid] .bt-wf-close{order:-1}[data-ui=liquid] .bt-wf-btn{--wf-r: 9999px;position:relative;width:12px;height:12px;padding:0;color:transparent;--wf-glyph: #995700;--wf-border: .5px solid #e1a73e;--wf-bg: #febc2e;--wf-hover: #febc2e;--wf-active: #c49a22}[data-ui=liquid] .bt-wf-btn[aria-label=Maximise],[data-ui=liquid] .bt-wf-btn[aria-label=Restore]{--wf-glyph: #006500;--wf-border: .5px solid #2dac2f;--wf-bg: #28c840;--wf-hover: #28c840;--wf-active: #1f9a30}[data-ui=liquid] .bt-wf-close{--wf-glyph: #4d0000;--wf-border: .5px solid #e2463f;--wf-bg: #ff5f57;--wf-close-hover: #ff5f57;--wf-close-active: #bf4943}[data-ui=liquid] .bt-wf-btn svg{display:none}[data-ui=liquid] .bt-wf-btn:after{content:"";position:absolute;inset:0;margin:auto;width:8px;height:8px;background:var(--wf-glyph);opacity:0;transition:opacity .08s;-webkit-mask:var(--glyph) center / contain no-repeat;mask:var(--glyph) center / contain no-repeat}[data-ui=liquid] .bt-wf-btns:hover .bt-wf-btn:after,[data-ui=liquid] .bt-wf-btns:focus-within .bt-wf-btn:after{opacity:.85}[data-ui=liquid] .bt-wf-btn{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M1 4h6' stroke='%23000' stroke-width='1.2' stroke-linecap='round'/%3E%3C/svg%3E")}[data-ui=liquid] .bt-wf-close{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M1.3 1.3l5.4 5.4M6.7 1.3L1.3 6.7' stroke='%23000' stroke-width='1.2' stroke-linecap='round'/%3E%3C/svg%3E")}[data-ui=liquid] .bt-wf-btn[aria-label=Maximise]{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M.8 .8h3.6L.8 4.4zM7.2 7.2H3.6l3.6-3.6z'/%3E%3C/svg%3E")}[data-ui=liquid] .bt-wf-btn[aria-label=Restore]{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M1 4.2h2.8V1.4zM7 3.8H4.2v2.8z'/%3E%3C/svg%3E")}[data-ui=liquid]{--radius: 22px;--ctl-r: 9999px;--card-r: 24px;--win-r: 34px;--menu-r: 24px;--nav-r: 18px;--in-r: 14px;--in-px: .9rem;--font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Inter", system-ui, sans-serif;--dur: .18s;--ease: cubic-bezier(.32, .72, 0, 1);--spring: cubic-bezier(.34, 1.56, .64, 1);--lg-fill: hsl(var(--surface) / .34);--lg-fill-strong: hsl(var(--surface) / .6);--lg-window-fill: hsl(var(--surface) / .95);--lg-sheen: linear-gradient(140deg, rgb(255 255 255 / .14), rgb(255 255 255 / .015) 44%, rgb(255 255 255 / .06));--lg-shadow: 0 12px 38px rgb(0 0 0 / .36), 0 2px 8px rgb(0 0 0 / .24);--lg-rim: inset 0 0 0 .5px rgb(255 255 255 / .14);--lg-blur: 14px;--lg-blur-sm: 8px;--lg-sat: 1.7;--lg-bright: 1.05;--lg-dim: transparent;--lg-hover: rgb(255 255 255 / .12);--lg-press: rgb(255 255 255 / .2);--btn-fg: inherit;--btn-weight: 600;--in-bg: hsl(var(--raised) / .5);--in-border: .5px solid rgb(255 255 255 / .14);--in-shadow: inset 0 1px 2px rgb(0 0 0 / .18);--in-hover-border: rgb(255 255 255 / .28);--in-focus-border: hsl(var(--accent));--in-focus-shadow: 0 0 0 4px hsl(var(--accent) / .32);--card-bg: hsl(var(--surface) / .46);--card-border: .5px solid rgb(255 255 255 / .1);--card-shadow: 0 6px 24px rgb(0 0 0 / .16);--backdrop: rgb(0 0 0 / .34);--dialog-anim: lg-open .38s cubic-bezier(.22, 1, .36, 1) both;--menu-anim: lg-menu .3s cubic-bezier(.22, 1, .36, 1) both;--tb-bg: transparent;--tb-border: 0 solid transparent;--tb-pad: 1.2rem 1.5rem .4rem;--tb-size: 1.2rem;--tb-weight: 700;--close-size: 2rem;--close-pad: 0;--close-bg: rgb(255 255 255 / .13);--close-r: 9999px;--close-hover-bg: rgb(255 255 255 / .24);--bar-border: .5px solid rgb(255 255 255 / .1);--row-hover: rgb(255 255 255 / .07);--row-current: hsl(var(--accent) / .16);--nav-hover-bg: rgb(255 255 255 / .08);--nav-active-fg: hsl(var(--fg));--rng-appearance: none;--rng-h: 6px;--rng-track: rgb(255 255 255 / .2);--rng-fill: hsl(var(--accent));--rng-tw: 1.75rem;--rng-th: 1.1rem;--rng-tr: 9999px;--rng-thumb: linear-gradient(#fff, #eceef4);--rng-ts: 0 2px 8px rgb(0 0 0 / .4), inset 0 0 0 .5px rgb(0 0 0 / .1);--chk-size: 1.2rem;--chk-r: 7px;--chk-border: .5px solid rgb(255 255 255 / .3);--chk-bg: linear-gradient(140deg, rgb(255 255 255 / .2), rgb(255 255 255 / .06));--chk-shadow: inset 0 .5px 0 rgb(255 255 255 / .4), 0 1px 3px rgb(0 0 0 / .25);--chk-on-bg: linear-gradient(140deg, hsl(var(--accent) / .95), hsl(var(--accent) / .7));--chk-on-border: hsl(var(--accent) / .6);--chk-focus: 0 0 0 4px hsl(var(--accent) / .32)}[data-ui=liquid][data-mode=light]{--lg-fill: hsl(var(--surface) / .46);--lg-fill-strong: hsl(var(--surface) / .74);--lg-window-fill: hsl(var(--surface) / .95);--lg-sheen: linear-gradient(140deg, rgb(255 255 255 / .6), rgb(255 255 255 / .1) 46%, rgb(255 255 255 / .32));--lg-shadow: 0 12px 34px rgb(40 52 90 / .2), 0 1px 5px rgb(40 52 90 / .14);--lg-rim: inset 0 0 0 .5px rgb(255 255 255 / .75), inset 0 0 0 1px rgb(40 52 90 / .07);--lg-sat: 1.9;--lg-bright: 1.04;--lg-hover: rgb(255 255 255 / .5);--lg-press: rgb(255 255 255 / .75);--in-bg: hsl(var(--surface) / .55);--in-border: .5px solid rgb(0 0 0 / .1);--in-shadow: inset 0 1px 2px rgb(40 52 90 / .1);--in-hover-border: rgb(0 0 0 / .22);--card-bg: hsl(var(--surface) / .62);--card-border: .5px solid rgb(255 255 255 / .7);--card-shadow: 0 6px 22px rgb(40 52 90 / .12);--backdrop: rgb(20 28 50 / .28);--close-bg: rgb(0 0 0 / .07);--close-hover-bg: rgb(0 0 0 / .14);--bar-border: .5px solid rgb(0 0 0 / .08);--row-hover: rgb(0 0 0 / .05);--nav-hover-bg: rgb(0 0 0 / .05);--rng-track: rgb(0 0 0 / .14);--rng-thumb: linear-gradient(#fff, #f4f5f9);--chk-border: .5px solid rgb(0 0 0 / .25);--chk-bg: linear-gradient(140deg, #fff, rgb(255 255 255 / .5))}html[data-glass=clear][data-ui=liquid]{--lg-fill: hsl(var(--surface) / .05);--lg-fill-strong: hsl(var(--surface) / .2);--lg-window-fill: hsl(var(--surface) / .62);--lg-blur: 2px;--lg-blur-sm: 1px;--lg-sat: 1.25;--lg-bright: 1;--lg-dim: rgb(0 0 0 / .22)}html[data-glass=clear][data-ui=liquid][data-mode=light]{--lg-dim: rgb(0 0 0 / .12)}html.lg-inactive[data-ui=liquid]{--lg-sat: 1.05;--lg-blur: 12px;--lg-shadow: 0 6px 18px rgb(0 0 0 / .18)}html.lg-inactive[data-ui=liquid] .bt-shell{opacity:.86}html[data-ui=liquid]:not([data-wallpaper=on]) body{background-color:hsl(var(--bg));background-attachment:fixed;background-image:radial-gradient(60rem 40rem at 6% -8%,hsl(var(--accent) / .4),transparent 62%),radial-gradient(52rem 38rem at 98% 6%,hsl(var(--top) / .3),transparent 60%),radial-gradient(56rem 40rem at 62% 112%,hsl(var(--bad) / .18),transparent 62%),radial-gradient(40rem 30rem at 30% 60%,hsl(var(--good) / .1),transparent 60%)}html[data-ui=liquid][data-mode=light]:not([data-wallpaper=on]) body{background-image:radial-gradient(60rem 40rem at 6% -8%,hsl(var(--accent) / .46),transparent 62%),radial-gradient(52rem 38rem at 98% 6%,hsl(var(--top) / .38),transparent 60%),radial-gradient(56rem 40rem at 62% 112%,hsl(var(--bad) / .22),transparent 62%),radial-gradient(40rem 30rem at 30% 60%,hsl(var(--good) / .16),transparent 60%)}:is(html,div)[data-ui=liquid] .bt-side,:is(html,div)[data-ui=liquid] .bt-player,:is(html,div)[data-ui=liquid] .bt-tabbar,:is(html,div)[data-ui=liquid] .bt-menu,:is(html,div)[data-ui=liquid] .bt-window{background:var(--lg-spec, none) center / 100% 100% no-repeat,var(--lg-sheen),var(--lg-fill);-webkit-backdrop-filter:blur(var(--lg-blur)) saturate(var(--lg-sat));backdrop-filter:blur(var(--lg-blur)) var(--lg-filter, saturate(1)) saturate(var(--lg-sat)) brightness(var(--lg-bright));border:0;box-shadow:var(--lg-shadow),var(--lg-rim),inset 0 0 0 999px var(--lg-dim)}:is(html,div)[data-ui=liquid] .bt-window{background:var(--lg-spec, none) center / 100% 100% no-repeat,var(--lg-sheen),var(--lg-window-fill, var(--lg-fill-strong));box-shadow:0 30px 80px #00000073,0 4px 14px #00000040,var(--lg-rim),inset 0 0 0 999px var(--lg-dim)}:is(html,div)[data-ui=liquid] .bt-backdrop{animation:bt-fade .3s ease-out both}:is(html,div)[data-ui=liquid] .bt-menu{padding:6px;background:var(--lg-spec, none) center / 100% 100% no-repeat,var(--lg-sheen),var(--lg-fill-strong)}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]){width:100%;border-radius:calc(var(--menu-r) - 8px);padding-inline:.8rem}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem]:hover:not(:disabled),[role=menuitem]:focus-visible,[role=option]:hover:not(:disabled),[role=option].bt-select-hi){background:radial-gradient(circle at var(--mx, 50%) var(--my, 50%),var(--lg-press),var(--lg-hover) 70%);color:inherit;box-shadow:inset 0 0 0 .5px #ffffff2e}:is(html,div)[data-ui=liquid] .bt-window .bt-body{background:none}:is(html,div)[data-ui=liquid] .bt-footer{border-top:var(--bar-border)}:is(html,div)[data-ui=liquid] .bt-side.bt-shell{margin:12px 0 12px 12px;border-radius:30px;padding:12px;animation:lg-bar-in .42s var(--ease) both}:is(html,div)[data-ui=liquid] .bt-player.bt-shell{position:fixed;z-index:30;left:12px;right:12px;bottom:12px;border-radius:30px;overflow:hidden}:is(html,div)[data-ui=liquid] .bt-player.bt-shell>div:last-child{padding-block:.4rem}:is(html,div)[data-ui=liquid] .bt-tabbar.bt-shell{position:fixed;z-index:31;left:12px;right:12px;bottom:12px;border-radius:9999px;padding:4px 6px}:is(html,div)[data-ui=liquid] .bt-tab{position:relative;z-index:1;border-radius:9999px;transition:color var(--dur) var(--ease)}:is(html,div)[data-ui=liquid] .bt-tab[aria-current=page]{background:none}:is(html,div)[data-ui=liquid] .bt-ind{display:block;position:absolute;left:0;top:0;z-index:0;pointer-events:none;width:var(--ind-w, 0);height:var(--ind-h, 0);opacity:var(--ind-o, 0);transform:translate3d(var(--ind-x, 0),var(--ind-y, 0),0);border-radius:var(--nav-r);background:var(--lg-sheen),#ffffff21;box-shadow:inset 0 0 0 .5px #ffffff3d,0 2px 10px #00000024;will-change:transform}:is(html,div)[data-ui=liquid] [data-ind-ready]>.bt-ind{transition:transform .42s cubic-bezier(.22,1,.36,1),width .46s var(--spring),height .46s var(--spring),opacity .16s ease}:is(html,div)[data-ui=liquid] .bt-tabbar .bt-ind{border-radius:9999px}[data-ui=liquid][data-mode=light] .bt-ind{background:var(--lg-sheen),#ffffffbf;box-shadow:inset 0 0 0 .5px #0000000f,0 2px 10px #28345a24}@media(min-width:768px){:is(html,div)[data-ui=liquid] .bt-player.bt-shell{left:calc(14rem + 24px)}}@media(max-width:767.98px){:is(html,div)[data-ui=liquid] .bt-player.bt-shell{bottom:calc(12px + 3.9rem)}}:is(html,div)[data-ui=liquid] main{padding-bottom:1.5rem}:is(html,div)[data-ui=liquid] main.has-player{padding-bottom:7.25rem}@media(max-width:767.98px){:is(html,div)[data-ui=liquid] main{padding-bottom:6rem}:is(html,div)[data-ui=liquid] main.has-player{padding-bottom:11.75rem}}:is(html,div)[data-ui=liquid] .bt-top.bt-shell{background:none;border:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;isolation:isolate}:is(html,div)[data-ui=liquid] .bt-scrim{display:block;position:fixed;z-index:5;left:0;right:0;top:0;height:5.25rem;pointer-events:none;background:linear-gradient(hsl(var(--bg) / .7),hsl(var(--bg) / 0));-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);-webkit-mask-image:linear-gradient(#000 55%,transparent);mask-image:linear-gradient(#000 55%,transparent)}:is(html,div)[data-ui=liquid][data-mode=light] .bt-scrim,[data-mode=light] [data-ui=liquid] .bt-scrim{background:linear-gradient(#ffffff80,#fff0)}:is(html,div)[data-ui=liquid] .bt-side.bt-shell{position:relative;z-index:6}:is(html,div)[data-ui=liquid] .bt-top .input{border-radius:9999px;border:0;padding-block:.55rem;background:var(--lg-sheen),var(--lg-fill);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:var(--lg-shadow),var(--lg-rim)}:is(html,div)[data-ui=liquid] .bt-top .input:focus{box-shadow:var(--lg-shadow),0 0 0 4px hsl(var(--accent) / .32)}:is(html,div)[data-ui=liquid] .btn,:is(html,div)[data-ui=liquid] .btn:hover,:is(html,div)[data-ui=liquid] .btn:active{--lg-btn-fill: var(--lg-fill);background:var(--lg-sheen),var(--lg-btn-fill);border:0;color:inherit;text-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:0 3px 12px #00000029,var(--lg-rim);transition:transform .36s var(--spring),box-shadow .24s var(--ease)}:is(html,div)[data-ui=liquid] .btn:not(.absolute):not(.fixed){position:relative;isolation:isolate}:is(html,div)[data-ui=liquid] .btn:before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;opacity:0;background:radial-gradient(circle at var(--mx, 50%) var(--my, 50%),rgb(255 255 255 / .5),rgb(255 255 255 / .12) 55%,transparent 80%);transition:opacity .26s var(--ease)}:is(html,div)[data-ui=liquid] .btn:hover:before{opacity:.55}:is(html,div)[data-ui=liquid] .btn:active:before{opacity:1;transition-duration:90ms}:is(html,div)[data-ui=liquid] .btn:active{transform:scale(.93);transition:transform .1s ease-out,box-shadow .14s;box-shadow:0 1px 4px #0003,var(--lg-rim)}:is(html,div)[data-ui=liquid] .btn:focus-visible{outline:none;box-shadow:0 0 0 4px hsl(var(--accent) / .4),var(--lg-rim)}:is(html,div)[data-ui=liquid] .btn.btn-accent,:is(html,div)[data-ui=liquid] .btn.btn-accent:hover,:is(html,div)[data-ui=liquid] .btn.btn-accent:active{--lg-btn-fill: linear-gradient(160deg, hsl(var(--accent) / .92), hsl(var(--accent) / .66));color:hsl(var(--accent-fg));box-shadow:0 4px 16px hsl(var(--accent) / .35),0 1px 3px #0003,var(--lg-rim)}:is(html,div)[data-ui=liquid] .btn.btn-ghost:not(:hover):not(:focus-visible):not(:active){background:none;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}:is(html,div)[data-ui=liquid] .btn:disabled{opacity:.4}:is(html,div)[data-ui=liquid] .bt-nav,:is(html,div)[data-ui=liquid] .bt-nav:hover{transition:background-color var(--dur) var(--ease),transform .42s var(--spring)}:is(html,div)[data-ui=liquid] .bt-nav:active{transform:scale(.96)}:is(html,div)[data-ui=liquid] .bt-nav{position:relative;z-index:1}:is(html,div)[data-ui=liquid] .bt-nav[aria-current=page]{background:none;box-shadow:none}:is(html,div)[data-ui=liquid] :is(html,div)[data-ui=liquid] .card{background:var(--lg-sheen),var(--card-bg);border:0;box-shadow:var(--card-shadow),var(--lg-rim),inset 0 .5px #ffffff4d;-webkit-backdrop-filter:none;backdrop-filter:none}:is(html,div)[data-ui=liquid] .card .card{background:var(--lg-sheen),hsl(var(--surface) / .3);-webkit-backdrop-filter:none;backdrop-filter:none}:is(html,div)[data-ui=liquid] textarea.input{border-radius:18px}:is(html,div)[data-ui=liquid] .chip{background:#ffffff1a;box-shadow:inset 0 0 0 .5px #ffffff1f}[data-ui=liquid][data-mode=light] .chip{background:#0000000d;box-shadow:inset 0 0 0 .5px #0000000f}html[data-ui=liquid] ::selection{background:hsl(var(--accent) / .4)}@media(prefers-reduced-transparency:reduce){[data-ui=liquid]{--lg-fill: hsl(var(--surface) / .96);--lg-fill-strong: hsl(var(--surface));--lg-sheen: none;--card-bg: hsl(var(--surface))}:is(html,div)[data-ui=liquid] .bt-side,:is(html,div)[data-ui=liquid] .bt-player,:is(html,div)[data-ui=liquid] .bt-tabbar,:is(html,div)[data-ui=liquid] .bt-menu,:is(html,div)[data-ui=liquid] .bt-window,:is(html,div)[data-ui=liquid] .btn,:is(html,div)[data-ui=liquid] .card,:is(html,div)[data-ui=liquid] .bt-top .input,:is(html,div)[data-ui=liquid] .bt-backdrop{-webkit-backdrop-filter:none;backdrop-filter:none}}[data-ui=liquid]{--player-in: lg-bar-in .42s var(--ease) both;--player-out: lg-bar-out .26s cubic-bezier(.5, 0, .75, 0) both;--player-ms: .26s;--pop-out: lg-menu-out .2s cubic-bezier(.5, 0, .75, 0) both;--pop-ms: .2s}[data-ui=liquid]{--page-in: bt-page-glass .34s cubic-bezier(.22, 1, .36, 1) backwards}:is(html,div)[data-ui=liquid] .bt-cover[data-kind=artist]{border-radius:min(30px,28%)!important}@keyframes lg-open{0%{opacity:0;transform:scale(.72);-webkit-backdrop-filter:none;backdrop-filter:none}38%{opacity:1}68%{transform:scale(1.018)}99%{-webkit-backdrop-filter:none;backdrop-filter:none}to{opacity:1;transform:none;-webkit-backdrop-filter:blur(var(--lg-blur)) saturate(var(--lg-sat));backdrop-filter:blur(var(--lg-blur)) var(--lg-filter, saturate(1)) saturate(var(--lg-sat)) brightness(var(--lg-bright))}}@keyframes lg-menu{0%{opacity:0;transform:scale(.6)}30%{opacity:1}70%{transform:scale(1.012)}to{opacity:1;transform:none}}@keyframes lg-pill{0%{transform:scale(.82);opacity:.2}60%{transform:scale(1.04);opacity:1}to{transform:none}}@keyframes lg-bar-out{0%{opacity:1;transform:none}to{opacity:0;transform:translateY(18px) scale(.97)}}@keyframes lg-bar-in{0%{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}@keyframes lg-menu-out{0%{opacity:1;transform:none}to{opacity:0;transform:scale(.7)}}@keyframes bt-page-glass{0%{opacity:0}to{opacity:1}}:is(html,div)[data-ui=liquid] .bt-menu[data-lens-pending]{visibility:hidden!important;animation-play-state:paused!important}:is(html,div)[data-ui=liquid] .bt-range{--rng-h: 8px;--rng-track: rgb(255 255 255 / .15)}:is(html,div)[data-ui=liquid] .bt-range::-webkit-slider-runnable-track{box-shadow:inset 0 1px 2.5px #00000061,inset 0 -1px #fff3}:is(html,div)[data-ui=liquid] .bt-range::-webkit-slider-thumb{background:linear-gradient(180deg,#fff,#e9ecf4);border:1px solid rgb(255 255 255 / .7);box-shadow:0 4px 12px #00000057,inset 0 1.5px #fffffff2,inset 0 -2px 5px #ffffff47,inset 1.5px 0 2px #fff6,inset -1.5px 0 2px #fff6;transition:transform .38s var(--spring),background .22s var(--ease),box-shadow .22s var(--ease)}:is(html,div)[data-ui=liquid] .bt-range:active::-webkit-slider-thumb{transform:scale(1.2);background:linear-gradient(180deg,#ffffff57,#ffffff1a);-webkit-backdrop-filter:blur(.5px) saturate(2.2) brightness(1.25);backdrop-filter:blur(.5px) saturate(2.2) brightness(1.25);border-color:#ffffff8c;box-shadow:0 6px 16px #00000047,inset 0 1.5px #ffffffe6,inset 0 -2px 6px #ffffff4d,inset 0 0 0 1px #fff6}:is(html,div)[data-ui=liquid] .bt-range::-moz-range-thumb{background:linear-gradient(180deg,#fff,#e9ecf4);border:1px solid rgb(255 255 255 / .7)}:is(html,div)[data-ui=liquid] :is([tabindex="-1"],.bt-popover,.bt-menu,.bt-window,.bt-shell):focus{outline:none}:is(html,div)[data-ui=liquid] :focus-visible{outline:2px solid hsl(var(--accent) / .75);outline-offset:2px}html[data-glass=real][data-ui=liquid]{--lg-fill: rgb(14 14 16 / .62);--lg-fill-strong: rgb(10 10 12 / .88);--lg-window-fill: rgb(12 12 14 / .94);--lg-sheen: none;--lg-blur: 18px;--lg-blur-sm: 8px;--lg-sat: 1.2;--lg-bright: 1;--lg-dim: transparent;--lg-rim: inset 0 0 0 .5px rgb(255 255 255 / .36);--lg-shadow: 0 1px 2px rgb(0 0 0 / .5);--lg-hover: rgb(255 255 255 / .08);--lg-press: rgb(255 255 255 / .14);--menu-r: 28px;--win-r: 28px;--card-r: 24px;--font: "Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif}html[data-glass=real][data-ui=liquid][data-mode=light]{--lg-fill: rgb(255 255 255 / .6);--lg-fill-strong: rgb(250 250 250 / .92);--lg-window-fill: rgb(250 250 250 / .96);--lg-rim: inset 0 0 0 .5px rgb(255 255 255 / .9);--lg-shadow: 0 24px 60px rgb(0 0 0 / .14), 0 2px 8px rgb(0 0 0 / .06);--lg-hover: rgb(0 0 0 / .05);--lg-press: rgb(0 0 0 / .1)}html[data-glass=real][data-ui=liquid]:not([data-wallpaper=on]) body{background-image:none}html[data-glass=real][data-ui=liquid] .bt-menu{padding:10px 12px}html[data-glass=real][data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]){min-height:40px;padding-inline:10px;gap:14px;font-size:15px;font-weight:500;border-radius:14px}html[data-glass=real][data-ui=liquid] .bt-menu :is([role=menuitem]:hover:not(:disabled),[role=menuitem]:focus-visible,[role=option]:hover:not(:disabled),[role=option].bt-select-hi){background:var(--lg-hover);box-shadow:none}html[data-glass=real][data-ui=liquid] .bt-menu hr,html[data-glass=real][data-ui=liquid] .bt-menu [role=separator]{margin:6px 10px;border:0;height:1px;background:#ffffff1f}html[data-glass=real][data-ui=liquid][data-mode=light] .bt-menu hr,html[data-glass=real][data-ui=liquid][data-mode=light] .bt-menu [role=separator]{background:#0000001a}html[data-glass=real][data-ui=liquid] .bt-menu [data-destructive],html[data-glass=real][data-ui=liquid] .bt-menu .text-bad{color:#ff6b6b}html[data-glass=real][data-ui=liquid][data-mode=light] .bt-menu [data-destructive],html[data-glass=real][data-ui=liquid][data-mode=light] .bt-menu .text-bad{color:red}html[data-glass=real][data-ui=liquid] .btn,html[data-glass=real][data-ui=liquid] .btn:hover,html[data-glass=real][data-ui=liquid] .btn:active{--lg-btn-fill: rgb(8 8 10 / .88);box-shadow:inset 0 0 0 .5px #ffffff38,0 1px 2px #0006}html[data-glass=real][data-ui=liquid][data-mode=light] .btn,html[data-glass=real][data-ui=liquid][data-mode=light] .btn:hover,html[data-glass=real][data-ui=liquid][data-mode=light] .btn:active{--lg-btn-fill: rgb(255 255 255 / .9);box-shadow:0 1px 2px #0000001a,0 6px 18px #00000014,inset 0 0 0 .5px #0000000f}html[data-glass=real][data-ui=liquid] .btn.btn-ghost:not(:hover):not(:focus-visible):not(:active){--lg-btn-fill: transparent;background:none;box-shadow:none}html[data-ui=liquid] .btn:is([aria-expanded=true],[data-open]){transform:scale(.95)}html[data-glass=real][data-ui=liquid] .bt-range{--rng-h: 12px;--rng-tw: 2.6rem;--rng-th: 1.4rem;--rng-track: rgb(255 255 255 / .2)}html[data-glass=real][data-ui=liquid][data-mode=light] .bt-range{--rng-track: rgb(0 0 0 / .12)}html[data-glass=real][data-ui=liquid] .bt-range:not(.bt-range-v)::-webkit-slider-runnable-track{box-shadow:none;background:radial-gradient(circle calc(var(--rng-h) / 2) at var(--p, 0%) 50%,var(--rng-fill) 98%,transparent 100%) no-repeat,linear-gradient(to right,var(--rng-fill) var(--p, 0%),transparent var(--p, 0%)),var(--rng-track)}html[data-glass=real][data-ui=liquid] .bt-range::-webkit-slider-thumb{background:#fff;border:0;box-shadow:0 2px 8px #0000004d,inset 0 0 0 .5px #0000001a}html[data-glass=real][data-ui=liquid] .bt-range:active::-webkit-slider-thumb{transform:scale(1.3);background:var(--lg-thumb-spec, none) center / 100% 100% no-repeat,linear-gradient(180deg,#ffffff1a,#00000047 50%,#ffffff1a);-webkit-backdrop-filter:blur(.4px) saturate(1.5);backdrop-filter:var(--lg-thumb-filter, none) blur(.4px) saturate(1.5) brightness(1.05);box-shadow:0 14px 28px #0000004d,inset 0 0 0 .5px #ffffff80}html[data-glass=real][data-ui=liquid] .btn.btn-accent,html[data-glass=real][data-ui=liquid] .btn.btn-accent:hover,html[data-glass=real][data-ui=liquid] .btn.btn-accent:active,html[data-glass=real][data-ui=liquid][data-mode=light] .btn.btn-accent,html[data-glass=real][data-ui=liquid][data-mode=light] .btn.btn-accent:hover{--lg-btn-fill: linear-gradient(160deg, hsl(var(--accent) / .95), hsl(var(--accent) / .75));color:hsl(var(--accent-fg));box-shadow:inset 0 0 0 .5px #ffffff4d,0 4px 14px hsl(var(--accent) / .3)}html[data-glass=real][data-ui=liquid] .bt-range[data-gs]{background:none!important;box-shadow:none!important}html[data-glass=real][data-ui=liquid] .bt-range[data-gs]::-webkit-slider-runnable-track{background:none!important;box-shadow:none!important}html[data-glass=real][data-ui=liquid] .bt-range[data-gs]::-webkit-slider-thumb{opacity:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important}html[data-glass=real][data-ui=liquid] .bt-range[data-gs]::-moz-range-thumb,html[data-glass=real][data-ui=liquid] .bt-range[data-gs]::-moz-range-track{opacity:0!important;background:none!important}html[data-glass=real][data-ui=liquid] .bt-range[data-gs]:focus{outline:none!important}[data-ui=holo] .bt-wf-close:is(:hover,:focus-visible){background:color-mix(in srgb,currentColor 22%,transparent);color:inherit}[data-ui=holo] .bt-wf-btn{--wf-r: 9999px;width:1.7rem;height:1.7rem}[data-ui=holo]{--page-in: bt-fade .12s linear backwards}[data-ui=holo]{--radius: 2px;--ctl-r: 2px;--card-r: 2px;--win-r: 2px;--menu-r: 2px;--nav-r: 0;--chip-r: 2px;--in-r: 0;--font: Roboto, "Noto Sans", "Droid Sans", "Segoe UI", system-ui, sans-serif;--title-font: var(--font);--dur: .15s;--ease: cubic-bezier(.4, 0, .2, 1);--btn-bg: color-mix(in srgb, hsl(var(--fg)) 14%, hsl(var(--surface)));--btn-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--btn-weight: 400;--btn-hover-bg: color-mix(in srgb, hsl(var(--fg)) 20%, hsl(var(--surface)));--btn-hover-border: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--btn-accent-bg: color-mix(in srgb, hsl(var(--fg)) 14%, hsl(var(--surface)));--btn-accent-fg: hsl(var(--fg));--btn-accent-border: 1px solid hsl(var(--accent));--btn-accent-border-color: hsl(var(--accent));--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--accent)) 25%, hsl(var(--surface)));--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--in-bg: transparent;--in-border: 0 solid transparent;--in-shadow: inset 0 -1px 0 color-mix(in srgb, hsl(var(--fg)) 45%, transparent);--in-hover-border: transparent;--in-focus-border: transparent;--in-focus-shadow: inset 0 -2px 0 hsl(var(--accent)), 0 1px 0 hsl(var(--accent) / .5);--in-px: .25rem;--card-bg: hsl(var(--surface));--card-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--backdrop: rgb(0 0 0 / .6);--win-bg: hsl(var(--surface));--win-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--win-shadow: 0 6px 24px rgb(0 0 0 / .6);--dialog-anim: bt-pop .16s cubic-bezier(.4, 0, .2, 1);--tb-bg: transparent;--tb-fg: hsl(var(--accent));--tb-border: 2px solid hsl(var(--accent));--tb-pad: .9rem 1.1rem .45rem;--tb-size: 1.35rem;--tb-weight: 300;--tb-justify: flex-start;--close-fg: hsl(var(--muted));--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--close-r: 2px;--close-margin: 0 0 0 auto;--bar-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--menu-bg: hsl(var(--surface));--menu-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 16%, transparent);--pop-shadow: 0 4px 12px rgb(0 0 0 / .55);--menu-anim: bt-fade .12s linear;--menu-hi-bg: color-mix(in srgb, hsl(var(--accent)) 35%, transparent);--menu-hi-fg: inherit;--side-bg: hsl(var(--bg));--top-bg: hsl(var(--surface));--top-shadow: inset 0 -2px 0 hsl(var(--accent));--player-bg: hsl(var(--surface));--player-shadow: inset 0 2px 0 hsl(var(--accent));--nav-hover-bg: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--nav-active-bg: color-mix(in srgb, hsl(var(--accent)) 14%, transparent);--nav-active-fg: hsl(var(--accent));--nav-active-shadow: inset 3px 0 0 hsl(var(--accent));--row-hover: color-mix(in srgb, hsl(var(--accent)) 16%, transparent);--row-current: color-mix(in srgb, hsl(var(--accent)) 24%, transparent);--panel-tb-fg: hsl(var(--accent));--panel-tb-margin: 0 0 .5rem;--panel-tb-pad: 0 0 .4rem;--panel-tb-bg: transparent;--chk-size: 1.2rem;--chk-r: 2px;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 55%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--accent));--chk-on-bg: transparent;--chk-on-border: hsl(var(--accent));--chk-on-fg: hsl(var(--accent));--chk-radio-on-bg: transparent;--chk-dot: hsl(var(--accent));--chk-focus: 0 0 0 3px hsl(var(--accent) / .3);--rng-appearance: none;--rng-h: 2px;--rng-r: 0;--rng-track: color-mix(in srgb, hsl(var(--fg)) 28%, transparent);--rng-fill: hsl(var(--accent));--rng-tw: .9rem;--rng-th: .9rem;--rng-tr: 9999px;--rng-thumb: hsl(var(--accent));--rng-ts: 0 0 0 6px hsl(var(--accent) / .25)}[data-ui=holo] .btn:active:not(:disabled){background:hsl(var(--accent));color:hsl(var(--accent-fg))}[data-ui=holo] .bt-titlebar svg{display:none}[data-ui=holo] .bt-tab[aria-current=page]{box-shadow:inset 0 -3px hsl(var(--accent))}[data-ui=holo] .bt-top .input{box-shadow:inset 0 -1px color-mix(in srgb,hsl(var(--fg)) 45%,transparent)}[data-ui=zune]{--radius: 0px;--ctl-r: 0px;--card-r: 0px;--win-r: 0px;--menu-r: 0px;--nav-r: 0px;--chip-r: 0px;--in-r: 0px;--font: "Segoe UI", "Open Sans", system-ui, sans-serif;--title-font: "Segoe UI Light", "Segoe UI", "Open Sans", system-ui, sans-serif;--dur: .18s;--ease: cubic-bezier(.1, .9, .2, 1);--btn-bg: transparent;--btn-fg: hsl(var(--fg));--btn-weight: 400;--btn-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 70%, transparent);--btn-shadow: none;--btn-hover-bg: color-mix(in srgb, hsl(var(--fg)) 16%, transparent);--btn-hover-border: hsl(var(--fg));--btn-hover-shadow: none;--btn-active-shadow: none;--btn-active-transform: scale(.97);--btn-accent-bg: hsl(var(--accent));--btn-accent-fg: hsl(var(--accent-fg));--btn-accent-border: 2px solid hsl(var(--accent));--btn-accent-border-color: hsl(var(--accent));--btn-accent-shadow: none;--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--accent)) 88%, white);--btn-accent-hover-shadow: none;--btn-accent-text-shadow: none;--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--in-bg: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--in-border: 2px solid transparent;--in-shadow: none;--in-hover-border: color-mix(in srgb, hsl(var(--fg)) 60%, transparent);--in-focus-border: hsl(var(--accent));--in-focus-shadow: none;--in-px: .75rem;--card-bg: transparent;--card-border: 0 solid transparent;--card-shadow: none;--backdrop: rgb(0 0 0 / .7);--win-bg: hsl(var(--surface));--win-border: 0 solid transparent;--win-shadow: 0 20px 60px rgb(0 0 0 / .7);--dialog-anim: bt-fade .2s ease-out;--tb-bg: transparent;--tb-fg: hsl(var(--fg));--tb-border: 0 solid transparent;--tb-pad: 1rem 1.4rem .4rem;--tb-size: 2rem;--tb-weight: 300;--tb-justify: space-between;--tb-text-shadow: none;--close-fg: hsl(var(--fg));--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 15%, transparent);--close-hover-fg: hsl(var(--fg));--close-r: 0;--bar-border: 0 solid transparent;--menu-bg: hsl(var(--surface));--menu-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 30%, transparent);--pop-shadow: 0 8px 24px rgb(0 0 0 / .6);--menu-anim: bt-fade .1s ease-out;--menu-hi-bg: hsl(var(--accent));--menu-hi-fg: hsl(var(--accent-fg));--side-bg: transparent;--side-shadow: none;--top-bg: transparent;--top-shadow: none;--player-bg: hsl(var(--surface));--player-shadow: none;--nav-hover-bg: transparent;--nav-active-bg: transparent;--nav-active-fg: hsl(var(--accent));--nav-active-shadow: none;--row-hover: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--row-current: color-mix(in srgb, hsl(var(--accent)) 26%, transparent);--panel-tb-fg: hsl(var(--accent));--panel-tb-margin: 0 0 .5rem;--panel-tb-pad: 0;--chk-size: 1.1rem;--chk-r: 0;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 70%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--accent));--chk-focus: 0 0 0 2px color-mix(in srgb, hsl(var(--accent)) 40%, transparent);--chk-on-bg: hsl(var(--accent));--chk-on-border: hsl(var(--accent));--chk-on-fg: hsl(var(--accent-fg));--chk-radio-on-bg: hsl(var(--accent));--chk-dot: hsl(var(--accent-fg));--rng-appearance: none;--rng-h: 3px;--rng-r: 0;--rng-track: color-mix(in srgb, hsl(var(--fg)) 28%, transparent);--rng-fill: hsl(var(--accent));--rng-tw: .5rem;--rng-th: 1.5rem;--rng-tr: 0;--rng-thumb: hsl(var(--fg));--rng-tb: 0 solid transparent;--rng-ts: none}[data-ui=zune] :is(h1,h2,h3,.bt-brand,.bt-titlebar h2,.bt-panel-title){font-family:var(--title-font);font-weight:300;letter-spacing:-.01em}[data-ui=zune] h1{font-size:3rem;line-height:1;margin-bottom:.5rem}[data-ui=zune] h2{font-size:1.6rem}[data-ui=zune] .bt-nav{font-family:var(--title-font);font-weight:300;font-size:1.15rem;padding-top:.3rem;padding-bottom:.3rem;color:hsl(var(--muted))}[data-ui=zune] .bt-nav[aria-current=page]{color:hsl(var(--accent))}[data-ui=zune] .card{background:hsl(var(--raised) / .55)}[data-ui=zune] .bt-cover{border-radius:0}[data-ui=zune]{--page-in: bt-fade .22s ease-out backwards}[data-ui=spotify]{--radius: 8px;--ctl-r: 9999px;--card-r: 8px;--win-r: 12px;--menu-r: 4px;--nav-r: 6px;--chip-r: 9999px;--in-r: 9999px;--font: "Albert Sans", "Circular Std", "Spotify Mix", "Helvetica Neue", Helvetica, Arial, sans-serif;--title-font: var(--font);--dur: .15s;--ease: ease-out;--btn-bg: transparent;--btn-fg: hsl(var(--fg));--btn-weight: 700;--btn-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 45%, transparent);--btn-shadow: none;--btn-hover-bg: transparent;--btn-hover-border: hsl(var(--fg));--btn-active-transform: scale(.97);--btn-accent-bg: hsl(var(--accent));--btn-accent-fg: #000;--btn-accent-border: 0 solid transparent;--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--accent)) 86%, white);--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--in-bg: hsl(var(--raised));--in-border: 1px solid transparent;--in-hover-border: color-mix(in srgb, hsl(var(--fg)) 30%, transparent);--in-focus-border: hsl(var(--fg));--in-focus-shadow: none;--in-px: 1rem;--card-bg: hsl(var(--raised));--card-border: 0 solid transparent;--card-shadow: none;--backdrop: rgb(0 0 0 / .7);--win-bg: hsl(var(--raised));--win-border: 0 solid transparent;--win-shadow: 0 16px 40px rgb(0 0 0 / .6);--dialog-anim: bt-pop .16s ease-out;--tb-bg: transparent;--tb-border: 0 solid transparent;--tb-pad: 1.25rem 1.5rem .25rem;--tb-size: 1.35rem;--tb-weight: 800;--tb-justify: space-between;--close-r: 9999px;--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--bar-border: 0 solid transparent;--menu-bg: hsl(var(--raised));--menu-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--pop-shadow: 0 16px 24px rgb(0 0 0 / .5);--menu-anim: bt-fade .1s ease-out;--menu-hi-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--side-bg: hsl(var(--surface));--side-shadow: none;--top-bg: transparent;--top-shadow: none;--player-bg: hsl(var(--bg));--player-shadow: none;--nav-hover-bg: transparent;--nav-active-bg: transparent;--nav-active-fg: hsl(var(--fg));--row-hover: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--row-current: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--chk-size: 1.1rem;--chk-r: 4px;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 60%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--fg));--chk-focus: 0 0 0 3px color-mix(in srgb, hsl(var(--accent)) 35%, transparent);--chk-on-bg: hsl(var(--accent));--chk-on-border: hsl(var(--accent));--chk-on-fg: #000;--chk-radio-on-bg: hsl(var(--accent));--chk-dot: #000;--rng-appearance: none;--rng-h: 4px;--rng-r: 9999px;--rng-border: 0 solid transparent;--rng-track: color-mix(in srgb, hsl(var(--fg)) 28%, transparent);--rng-fill: hsl(var(--fg));--rng-tw: 12px;--rng-th: 12px;--rng-tr: 9999px;--rng-thumb: hsl(var(--fg));--rng-tb: 0 solid transparent;--rng-ts: 0 2px 4px rgb(0 0 0 / .5)}[data-ui=spotify] .bt-shell{-webkit-backdrop-filter:none;backdrop-filter:none}[data-ui=spotify] .bt-side.bt-shell{margin:8px 0 0 8px;border-radius:8px}@media(min-width:768px){[data-ui=spotify] main{margin:8px 8px 0 0;border-radius:8px;background:hsl(var(--surface))}}[data-ui=spotify] main{background:hsl(var(--surface))}[data-ui=spotify] .bt-top{background:linear-gradient(to bottom,color-mix(in srgb,hsl(var(--accent)) 14%,hsl(var(--surface))),hsl(var(--surface)))}[data-ui=spotify] .bt-nav{font-weight:700;color:hsl(var(--muted))}[data-ui=spotify] .bt-nav:hover,[data-ui=spotify] .bt-nav[aria-current=page]{color:hsl(var(--fg))}[data-ui=spotify] .bt-brand{font-weight:800}[data-ui=spotify] main h1{font-weight:800;font-size:2rem;letter-spacing:-.02em}[data-ui=spotify] .chip{background:hsl(var(--raised));font-weight:500}[data-ui=spotify] .bt-tile,[data-ui=spotify] .bt-cap{transition:background-color var(--dur) var(--ease)}[data-ui=spotify] .bt-tile{padding:12px;border-radius:8px;background:transparent}[data-ui=spotify] .bt-tile:hover{background:hsl(var(--hover))}[data-ui=spotify] .bt-cover{border-radius:6px;box-shadow:0 8px 24px #00000080}[data-ui=spotify] .bt-cover[data-kind=artist]{border-radius:9999px}[data-ui=spotify] .bt-player .btn-accent{background:hsl(var(--fg));color:hsl(var(--bg));border-radius:9999px}[data-ui=spotify] .bt-player .btn-accent:hover{transform:scale(1.06);background:hsl(var(--fg))}[data-ui=spotify] .bt-range:hover{--rng-fill: hsl(var(--accent))}[data-ui=ytmusic]{--radius: 12px;--ctl-r: 18px;--card-r: 12px;--win-r: 16px;--menu-r: 12px;--nav-r: 10px;--chip-r: 8px;--in-r: 9999px;--font: "Roboto", "YouTube Sans", Arial, sans-serif;--title-font: var(--font);--dur: .12s;--ease: ease-out;--btn-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--btn-fg: hsl(var(--fg));--btn-weight: 500;--btn-border: 0 solid transparent;--btn-shadow: none;--btn-hover-bg: color-mix(in srgb, hsl(var(--fg)) 18%, transparent);--btn-active-transform: none;--btn-accent-bg: hsl(var(--fg));--btn-accent-fg: hsl(var(--bg));--btn-accent-border: 0 solid transparent;--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--fg)) 82%, hsl(var(--bg)));--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--in-bg: hsl(var(--surface));--in-border: 1px solid hsl(var(--line));--in-hover-border: hsl(var(--line));--in-focus-border: #3ea6ff;--in-focus-shadow: none;--in-px: 1rem;--in-py: .5rem;--card-bg: transparent;--card-border: 1px solid hsl(var(--line));--card-shadow: none;--backdrop: rgb(0 0 0 / .6);--win-bg: hsl(var(--raised));--win-border: 0 solid transparent;--win-shadow: 0 16px 40px rgb(0 0 0 / .5);--dialog-anim: bt-pop .15s ease-out;--tb-bg: transparent;--tb-border: 0 solid transparent;--tb-pad: 1.1rem 1.5rem .2rem;--tb-size: 1.25rem;--tb-weight: 700;--tb-justify: space-between;--close-r: 9999px;--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--bar-border: 0 solid transparent;--menu-bg: hsl(var(--raised));--menu-border: 0 solid transparent;--pop-shadow: 0 4px 32px rgb(0 0 0 / .5);--menu-anim: bt-fade .1s ease-out;--menu-hi-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--side-bg: hsl(var(--bg));--side-shadow: none;--top-bg: hsl(var(--bg));--top-shadow: none;--player-bg: hsl(var(--raised));--player-shadow: 0 -1px 0 hsl(var(--line));--nav-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--nav-active-bg: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--nav-active-fg: hsl(var(--fg));--row-hover: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--row-current: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--chk-size: 1.1rem;--chk-r: 3px;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 55%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--fg));--chk-focus: 0 0 0 3px color-mix(in srgb, #3ea6ff 40%, transparent);--chk-on-bg: hsl(var(--fg));--chk-on-border: hsl(var(--fg));--chk-on-fg: hsl(var(--bg));--chk-radio-on-bg: hsl(var(--fg));--chk-dot: hsl(var(--bg));--rng-appearance: none;--rng-h: 3px;--rng-r: 0;--rng-border: 0 solid transparent;--rng-track: color-mix(in srgb, hsl(var(--fg)) 25%, transparent);--rng-fill: hsl(var(--accent));--rng-tw: 13px;--rng-th: 13px;--rng-tr: 9999px;--rng-thumb: hsl(var(--accent));--rng-tb: 0 solid transparent;--rng-ts: none}[data-ui=ytmusic] .bt-shell{-webkit-backdrop-filter:none;backdrop-filter:none}[data-ui=ytmusic] .bt-nav{font-weight:400;font-size:.875rem;padding-block:.6rem}[data-ui=ytmusic] .bt-nav[aria-current=page]{font-weight:500}[data-ui=ytmusic] .bt-brand{font-weight:700;letter-spacing:-.02em}[data-ui=ytmusic] .chip{background:color-mix(in srgb,hsl(var(--fg)) 10%,transparent);font-weight:500}[data-ui=ytmusic] .chip[class*=bg-accent]{background:hsl(var(--fg));color:hsl(var(--bg))}[data-ui=ytmusic] .bt-top .input{background:hsl(var(--bg))}[data-ui=ytmusic] .bt-cover{border-radius:12px}[data-ui=ytmusic] .bt-cover[data-kind=artist]{border-radius:9999px}[data-ui=ytmusic] .bt-tile{background:transparent;border:0}[data-ui=ytmusic] .card{background:hsl(var(--surface))}[data-ui=ytmusic] main h1{font-weight:700;font-size:1.75rem}[data-ui=expressive] .bt-wf-close:is(:hover,:focus-visible){background:color-mix(in srgb,currentColor 22%,transparent);color:inherit}[data-ui=expressive] .bt-wf-btn{--wf-r: 9999px;width:1.9rem;height:1.9rem}[data-ui=expressive]{--radius: 20px;--ctl-r: 9999px;--card-r: 28px;--win-r: 28px;--menu-r: 16px;--nav-r: 9999px;--font: "Roboto Flex", Roboto, "Noto Sans", system-ui, sans-serif;--ex-fast: linear(0, .0338, .1199, .2381, .3719, .5083, .6378, .7541, .8534, .9342, .9965, 1.0416, 1.0713, 1.0881, 1.0945, 1.0931, 1.0861, 1.0756, 1.0632, 1.0502, 1.0377, 1.0263, 1.0164, 1.0082, 1.0018, .9971, .9939, .992, .9911, .9911, .9916, .9925, .9937, .9949, .9961, .9972, 1);--ex-fast-ms: .35s;--ex-def: linear(0, .0224, .0793, .1579, .2484, .3432, .4372, .5266, .6089, .6829, .748, .804, .8514, .8908, .9229, .9485, .9686, .984, .9953, 1.0035, 1.009, 1.0125, 1.0144, 1.0151, 1.015, 1.0143, 1.0132, 1.0118, 1.0104, 1.009, 1.0076, 1.0063, 1.0051, 1.0041, 1.0032, 1.0025, 1);--ex-def-ms: .5s;--ex-slow: linear(0, .0222, .0788, .157, .247, .3415, .4352, .5244, .6067, .6807, .7458, .802, .8496, .8891, .9214, .9473, .9676, .9831, .9947, 1.003, 1.0087, 1.0123, 1.0143, 1.0151, 1.015, 1.0143, 1.0133, 1.012, 1.0105, 1.0091, 1.0077, 1.0064, 1.0053, 1.0042, 1.0033, 1.0025, 1);--ex-slow-ms: .65s;--ex-eff: linear(0, .0244, .0835, .1616, .2479, .3354, .4196, .4981, .5694, .6331, .6891, .7379, .78, .8161, .8467, .8727, .8945, .9128, .9281, .9408, .9514, .9601, .9674, .9733, .9782, .9822, .9855, .9882, .9904, .9922, .9937, .9949, .9959, .9967, .9973, .9978, 1);--ex-eff-ms: .2s;--dur: var(--ex-fast-ms);--ease: var(--ex-fast);--ex-inner: 8px;--ex-gap: 2px;--btn-bg: color-mix(in srgb, hsl(var(--accent)) 14%, hsl(var(--surface)));--btn-border: 0 solid transparent;--btn-fg: hsl(var(--fg));--btn-weight: 600;--btn-hover-bg: color-mix(in srgb, hsl(var(--accent)) 24%, hsl(var(--surface)));--btn-hover-border: transparent;--btn-active-transform: scale(.97);--btn-accent-bg: hsl(var(--accent));--btn-accent-border: 0 solid transparent;--btn-accent-hover-shadow: 0 2px 8px 2px rgb(0 0 0 / .22);--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--in-bg: color-mix(in srgb, hsl(var(--accent)) 9%, hsl(var(--surface)));--in-border: 0 solid transparent;--in-shadow: none;--in-hover-border: transparent;--in-focus-border: transparent;--in-focus-shadow: 0 0 0 2px hsl(var(--accent));--in-r: 20px;--in-px: 1.25rem;--in-py: .9rem;--chk-size: 1.3rem;--chk-r: 8px;--chk-border: 2px solid hsl(var(--muted));--chk-bg: transparent;--chk-hover-border: hsl(var(--fg));--card-bg: color-mix(in srgb, hsl(var(--accent)) 8%, hsl(var(--surface)));--card-border: 0 solid transparent;--card-shadow: none;--win-bg: color-mix(in srgb, hsl(var(--accent)) 10%, hsl(var(--surface)));--win-border: 0 solid transparent;--win-shadow: 0 12px 32px 6px rgb(0 0 0 / .3);--dialog-anim: bt-pop var(--ex-def-ms) var(--ex-def);--tb-border: 0 solid transparent;--tb-pad: 1.75rem 1.75rem .75rem;--tb-size: 1.75rem;--tb-weight: 500;--close-r: 9999px;--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--bar-border: 0 solid transparent;--menu-bg: color-mix(in srgb, hsl(var(--accent)) 9%, hsl(var(--surface)));--menu-border: 0 solid transparent;--pop-shadow: 0 6px 16px 2px rgb(0 0 0 / .22);--menu-anim: ex-menu-in var(--ex-def-ms) var(--ex-def) both;--menu-hi-bg: color-mix(in srgb, hsl(var(--accent)) 20%, transparent);--side-bg: color-mix(in srgb, hsl(var(--accent)) 7%, hsl(var(--surface)));--top-bg: color-mix(in srgb, hsl(var(--accent)) 10%, hsl(var(--bg)));--top-shadow: none;--player-bg: color-mix(in srgb, hsl(var(--accent)) 14%, hsl(var(--surface)));--nav-hover-bg: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--nav-active-bg: color-mix(in srgb, hsl(var(--accent)) 32%, hsl(var(--surface)));--row-hover: color-mix(in srgb, hsl(var(--accent)) 12%, transparent);--rng-appearance: none;--rng-h: 1rem;--rng-track: color-mix(in srgb, hsl(var(--accent)) 26%, hsl(var(--surface)));--rng-tw: .3rem;--rng-th: 2.2rem;--rng-tr: 9999px;--rng-thumb: hsl(var(--accent));--rng-ts: none;--rng-tb: 0 solid transparent}[data-ui=expressive] .btn{transition:border-radius var(--dur) var(--ease),background var(--dur) var(--ease),transform var(--dur) var(--ease);min-height:2.5rem;padding-inline:1.25rem}[data-ui=expressive] .btn:active{border-radius:14px}[data-ui=expressive] .btn.btn-accent{padding-inline:1.5rem}[data-ui=expressive] :is(h1,h2){font-weight:700;letter-spacing:-.01em}[data-ui=expressive] .bt-nav{min-height:3rem;font-weight:600;transition:border-radius var(--dur) var(--ease),background var(--dur) var(--ease)}[data-ui=expressive] .bt-nav:active{border-radius:16px}[data-ui=expressive] .card{transition:border-radius var(--dur) var(--ease),transform var(--dur) var(--ease)}[data-ui=expressive] .bt-tile:hover{transform:scale(1.02)}[data-ui=expressive]{--player-in: bt-slide-in .48s cubic-bezier(.34, 1.56, .64, 1) both;--player-out: bt-slide-out .22s cubic-bezier(.3, 0, .8, .15) both;--player-ms: .22s;--pop-out: bt-fade-out .16s cubic-bezier(.3, 0, .8, .15) both;--pop-ms: .16s;--page-in: bt-expressive-in .38s cubic-bezier(.34, 1.56, .64, 1) backwards}@keyframes bt-expressive-in{0%{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){[data-ui=expressive]{--page-in: none;--dialog-anim: none}[data-ui=expressive] .btn,[data-ui=expressive] .bt-nav,[data-ui=expressive] .card{transition:none}}[data-ui=expressive] .btn{transition:border-radius var(--ex-fast-ms) var(--ex-fast),padding var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff),transform var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .btn:active{transform:none}[data-ui=expressive] .btn:is([aria-pressed=true],.is-on){border-radius:12px;background:hsl(var(--accent));color:hsl(var(--accent-fg))!important}[data-ui=expressive] .bt-btngroup{gap:var(--ex-gap)!important}[data-ui=expressive] .bt-btngroup>.btn{border-radius:var(--ex-inner)!important}[data-ui=expressive] .bt-btngroup>.btn:first-child{border-radius:var(--ex-outer) var(--ex-inner) var(--ex-inner) var(--ex-outer)!important}[data-ui=expressive] .bt-btngroup>.btn:last-child{border-radius:var(--ex-inner) var(--ex-outer) var(--ex-outer) var(--ex-inner)!important}[data-ui=expressive] .bt-btngroup>.btn:active{padding-inline:1.55rem;border-radius:12px!important}[data-ui=expressive] .bt-btngroup>.btn:last-child:active{padding-inline:.7rem!important}@property --gap{syntax: "<length>"; inherits: true; initial-value: .55rem;}@property --d{syntax: "<length>"; inherits: true; initial-value: .5rem;}[data-ui=expressive] .bt-range{--rng-h: 1rem;--d: .5rem;--x: clamp(var(--d), var(--p, 0%), calc(100% - var(--d)))}[data-ui=expressive] .bt-range::-webkit-slider-runnable-track{background:linear-gradient(to right,var(--rng-fill) 0 calc(var(--x) - var(--d) - .3rem),transparent calc(var(--x) - var(--d) - .3rem) calc(var(--x) + var(--d) + .3rem),var(--rng-track) calc(var(--x) + var(--d) + .3rem));border-radius:9999px}[data-ui=expressive] .bt-range::-moz-range-track{background:linear-gradient(to right,var(--rng-fill) 0 calc(var(--x) - var(--d) - .3rem),transparent calc(var(--x) - var(--d) - .3rem) calc(var(--x) + var(--d) + .3rem),var(--rng-track) calc(var(--x) + var(--d) + .3rem));border-radius:9999px}[data-ui=expressive] .bt-range[aria-label=Seek]{--rng-h: 1.1rem;--gap: .45rem}[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-runnable-track{background:linear-gradient(to right,var(--rng-fill) calc(var(--x) - var(--gap)),transparent calc(var(--x) - var(--gap)) calc(var(--x) + var(--gap)),var(--rng-track) calc(var(--x) + var(--gap)));border-radius:0;-webkit-mask-image:linear-gradient(to right,transparent calc(var(--x) + var(--gap)),#000 calc(var(--x) + var(--gap))),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='18'%3E%3Cpath d='M-14 9 Q-7 2 0 9 T14 9 T28 9 T42 9' fill='none' stroke='black' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E"),linear-gradient(to right,#000 calc(var(--x) - var(--gap)),transparent calc(var(--x) - var(--gap)));mask-image:linear-gradient(to right,transparent calc(var(--x) + var(--gap)),#000 calc(var(--x) + var(--gap))),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='18'%3E%3Cpath d='M-14 9 Q-7 2 0 9 T14 9 T28 9 T42 9' fill='none' stroke='black' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E"),linear-gradient(to right,#000 calc(var(--x) - var(--gap)),transparent calc(var(--x) - var(--gap)));mask-size:100% 4px,28px 100%,100% 100%;mask-repeat:no-repeat,repeat-x,no-repeat;mask-position:0 center,0 0,0 0;mask-composite:add,intersect;-webkit-mask-composite:source-over,source-in;animation:ex-wave 1.2s linear infinite}[data-ui=expressive] .bt-range[aria-label=Seek]{--gap: .55rem;--d: .45rem;background:radial-gradient(circle var(--d) at var(--x) 50%,var(--rng-fill) calc(var(--d) - 1.1px),transparent var(--d)) center / 100% 1.6rem no-repeat;transition:--gap .32s var(--ex-def, cubic-bezier(.34,1.3,.64,1)),--d .32s var(--ex-def, cubic-bezier(.34,1.3,.64,1))}[data-ui=expressive] .bt-range[aria-label=Seek]:active{--d: .62rem;--gap: .06rem}[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-thumb{width:0;height:1.6rem;margin-top:-.25rem;background:transparent;box-shadow:none;border:0}[data-ui=expressive] .bt-range[aria-label=Seek]::-moz-range-track{background:var(--rng-fill)}[data-ui=expressive] .bt-tile .bt-cover{transition:border-radius var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-tile:hover .bt-cover{border-radius:28px}[data-ui=expressive] .bt-tile{transition:transform var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-row{transition:border-radius var(--ex-def-ms) var(--ex-def),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-row:hover{border-radius:16px}[data-ui=expressive] .bt-nav[aria-current=page]{font-weight:600}[data-ui=expressive] .bt-nav{font-weight:500;transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-menu>*{transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-menu>*:hover{border-radius:12px}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-runnable-track{animation:none}}[data-ui=expressive] .bt-player{margin:0 .75rem .5rem;border-radius:28px;overflow:hidden;border-top:0}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){background:color-mix(in srgb,hsl(var(--accent)) 16%,hsl(var(--surface)));border-radius:9999px}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play):hover{background:color-mix(in srgb,hsl(var(--accent)) 26%,hsl(var(--surface)))}[data-ui=expressive] .bt-play{border-radius:9999px!important;min-width:3rem;min-height:3rem;padding:0!important;transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff),transform var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .bt-play[data-playing]{border-radius:16px!important}[data-ui=expressive] .bt-play:active{border-radius:12px!important;transform:scale(.96)}[data-ui=expressive] .bt-ptitle{font-weight:600}[data-ui=expressive] h1{font-size:clamp(1.9rem,4vw,2.6rem);line-height:1.1;font-weight:800}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-play{transition:none}}[data-ui=expressive]{--ex-pc: oklch(from hsl(var(--accent)) .4 .16 h);--ex-on-pc: oklch(from hsl(var(--accent)) .93 .05 h);--ex-sc: oklch(from hsl(var(--accent)) .4 .1 calc(h - 25) );--ex-on-sc: oklch(from hsl(var(--accent)) .93 .05 calc(h - 25) );--ex-tc: oklch(from hsl(var(--accent)) .41 .11 calc(h + 30) );--ex-on-tc: oklch(from hsl(var(--accent)) .94 .05 calc(h + 30) );--ex-s0: oklch(from hsl(var(--accent)) .18 .035 h);--ex-s1: oklch(from hsl(var(--accent)) .225 .05 h);--ex-s2: oklch(from hsl(var(--accent)) .27 .06 h);--ex-s3: oklch(from hsl(var(--accent)) .32 .07 h)}[data-ui=expressive][data-mode=light]{--ex-pc: oklch(from hsl(var(--accent)) .9 .09 h);--ex-on-pc: oklch(from hsl(var(--accent)) .26 .1 h);--ex-sc: oklch(from hsl(var(--accent)) .91 .07 calc(h - 25) );--ex-on-sc: oklch(from hsl(var(--accent)) .28 .08 calc(h - 25) );--ex-tc: oklch(from hsl(var(--accent)) .92 .08 calc(h + 30) );--ex-on-tc: oklch(from hsl(var(--accent)) .28 .08 calc(h + 30) );--ex-s0: oklch(from hsl(var(--accent)) .975 .012 h);--ex-s1: oklch(from hsl(var(--accent)) .95 .025 h);--ex-s2: oklch(from hsl(var(--accent)) .925 .035 h);--ex-s3: oklch(from hsl(var(--accent)) .9 .045 h)}[data-ui=expressive]{--radius: 24px;--card-r: 32px;--win-r: 36px;--menu-r: 22px;--nav-r: 9999px;--in-r: 28px;--btn-bg: var(--ex-sc);--btn-fg: var(--ex-on-sc);--btn-hover-bg: color-mix(in oklab, var(--ex-sc) 82%, var(--ex-on-sc));--btn-accent-bg: hsl(var(--accent));--btn-accent-fg: hsl(var(--accent-fg));--in-bg: var(--ex-s2);--card-bg: var(--ex-s1);--win-bg: var(--ex-s1);--menu-bg: var(--ex-s2);--menu-hi-bg: color-mix(in oklab, var(--ex-pc) 70%, transparent);--side-bg: var(--ex-s0);--top-bg: var(--ex-s0);--player-bg: var(--ex-s2);--nav-active-bg: var(--ex-pc);--nav-active-fg: var(--ex-on-pc);--nav-hover-bg: color-mix(in oklab, var(--ex-pc) 40%, transparent);--row-hover: color-mix(in oklab, var(--ex-sc) 55%, transparent);--rng-track: var(--ex-s3);--rng-fill: hsl(var(--accent));--font: "Roboto Flex Variable", "Roboto Flex", Roboto, "Noto Sans", system-ui, sans-serif;--pop-shadow: 0 10px 28px 2px rgb(0 0 0 / .28)}html[data-ui=expressive] body{background-color:var(--ex-s0)}[data-ui=expressive] :is(h1,h2,h3){font-stretch:125%;font-variation-settings:"wdth" 125;font-optical-sizing:auto}[data-ui=expressive] h1{font-size:clamp(2.6rem,7vw,4.6rem);line-height:.98;font-weight:850;letter-spacing:-.025em;text-transform:none}[data-ui=expressive] h2{font-size:1.6rem;font-weight:760;letter-spacing:-.01em}[data-ui=expressive] .bt-ptitle,[data-ui=expressive] .bt-nav{font-stretch:108%}[data-ui=expressive] .btn{min-height:2.9rem;padding-inline:1.4rem;font-weight:650}[data-ui=expressive] .btn.btn-accent{min-height:3.2rem;padding-inline:1.9rem}[data-ui=expressive] .btn-ghost{--btn-bg: transparent;--btn-fg: inherit;background:transparent}[data-ui=expressive] .btn-ghost:hover{background:color-mix(in oklab,var(--ex-pc) 55%,transparent)}[data-ui=expressive] .bt-nav{min-height:3.2rem;padding-inline:1.1rem}[data-ui=expressive] .bt-nav[aria-current=page]{background:var(--ex-pc);color:var(--ex-on-pc)}[data-ui=expressive] .bt-tile .bt-cover{border-radius:22px}[data-ui=expressive] .bt-tile:hover .bt-cover{border-radius:38px}[data-ui=expressive] .bt-tile .bt-cap-t{font-weight:700}[data-ui=expressive] .bt-player{border-radius:36px;margin:0 .9rem .7rem;background:var(--ex-s2);box-shadow:0 8px 30px -6px #00000080}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){background:var(--ex-sc);color:var(--ex-on-sc);width:2.9rem;height:2.9rem;min-height:0;padding:0;border-radius:9999px}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play):hover{background:color-mix(in oklab,var(--ex-sc) 80%,var(--ex-on-sc))}[data-ui=expressive] .bt-play{flex:none;width:3.6rem;height:3.6rem;min-height:0;background:hsl(var(--accent));color:hsl(var(--accent-fg));transition:width var(--ex-fast-ms) var(--ex-fast),border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff),transform var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .bt-play[data-playing]{width:5rem;border-radius:24px!important}[data-ui=expressive] .bt-play svg{width:1.6rem;height:1.6rem}[data-ui=expressive] .bt-side.bt-shell{margin:.75rem 0 .75rem .75rem;border-radius:32px;background:var(--ex-s1);border:0;padding:.75rem}[data-ui=expressive] .bt-side.bt-shell .bt-nav{margin-block:1px}@keyframes ex-menu-in{0%{opacity:0;transform:scale(.86,.5)}to{opacity:1;transform:none}}@keyframes ex-item-in{0%{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none}}[data-ui=expressive] .bt-menu{transform-origin:var(--origin, 50% 0)}[data-ui=expressive] .bt-menu>*{animation:ex-item-in var(--ex-def-ms) var(--ex-def) backwards}[data-ui=expressive] .bt-menu>:nth-child(1){animation-delay:20ms}[data-ui=expressive] .bt-menu>:nth-child(2){animation-delay:40ms}[data-ui=expressive] .bt-menu>:nth-child(3){animation-delay:60ms}[data-ui=expressive] .bt-menu>:nth-child(4){animation-delay:80ms}[data-ui=expressive] .bt-menu>:nth-child(5){animation-delay:.1s}[data-ui=expressive] .bt-menu>:nth-child(6){animation-delay:.12s}[data-ui=expressive] .bt-menu>:nth-child(7){animation-delay:.14s}[data-ui=expressive] .bt-menu>:nth-child(8){animation-delay:.16s}[data-ui=expressive] .bt-menu>:nth-child(9){animation-delay:.18s}[data-ui=expressive] .bt-menu>:nth-child(10){animation-delay:.2s}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-menu,[data-ui=expressive] .bt-menu>*{animation:none}}[data-ui=expressive] .bt-player .bt-cover:not([data-kind=artist]),[data-ui=expressive] .bt-now-cover{border-radius:20px}[data-ui=expressive] .bt-btngroup{gap:2px!important}[data-ui=expressive] .bt-btngroup{--ex-outer: 1.25rem}[data-ui=expressive] .bt-now-transport{gap:2px}[data-ui=expressive] .bt-now-transport .btn{min-height:4rem;padding:0 1.6rem;background:var(--ex-sc);color:var(--ex-on-sc)}[data-ui=expressive] .bt-now-transport .btn:first-child{border-radius:2rem .5rem .5rem 2rem!important}[data-ui=expressive] .bt-now-transport .btn:last-child{border-radius:.5rem 2rem 2rem .5rem!important}[data-ui=expressive] .bt-now-transport .bt-now-play{min-width:8.5rem;background:hsl(var(--accent));color:hsl(var(--accent-fg));border-radius:2rem!important;transition:border-radius var(--ex-fast-ms) var(--ex-fast),min-width var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-now-transport .bt-now-play[data-playing]{border-radius:1rem!important;min-width:10rem}[data-ui=expressive] .bt-now-transport .bt-now-play:active{border-radius:.75rem!important}[data-ui=expressive] .bt-now .text-2xl,[data-ui=expressive] .bt-now h2{font-variation-settings:"wdth" 115}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-now-transport .bt-now-play{transition:none}}[data-ui=expressive] .bt-row:not(.bt-row-flat){border-color:transparent!important;margin-block:1px;background:var(--ex-s2);border-radius:8px}[data-ui=expressive] .bt-row:not(.bt-row-flat):hover{background:color-mix(in oklab,var(--ex-s2) 82%,hsl(var(--accent)));border-radius:18px}[data-ui=expressive] .bt-row:not(.bt-row-flat):first-child{border-top-left-radius:24px;border-top-right-radius:24px}[data-ui=expressive] .bt-row:not(.bt-row-flat):last-child{border-bottom-left-radius:24px;border-bottom-right-radius:24px}[data-ui="expressive"] .bt-row:not(.bt-row-flat)[data-selected],[data-ui="expressive"] .bt-row:not(.bt-row-flat)-current{background:var(--ex-pc);color:var(--ex-on-pc)}[data-ui=expressive] .bt-tile .bt-cover:not([data-kind=artist]){border-radius:28px;transition:border-radius var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-tile:hover .bt-cover:not([data-kind=artist]){border-radius:20px}[data-ui=expressive] .bt-range:not([aria-label=Seek]):not(.bt-range-v){--d: .55rem;background:radial-gradient(circle var(--d) at var(--x) 50%,var(--rng-fill) calc(var(--d) - 1.1px),transparent var(--d)) center / 100% 1.6rem no-repeat;transition:--d .32s cubic-bezier(.34,1.3,.64,1)}[data-ui=expressive] .bt-range:not([aria-label=Seek]):not(.bt-range-v):active{--d: .72rem}[data-ui=expressive] .bt-range:not(.bt-range-v)::-webkit-slider-thumb{width:0;height:1.6rem;margin-top:calc((var(--rng-h) - 1.6rem) / 2);background:transparent;box-shadow:none;border:0}[data-ui=expressive] .bt-range:not(.bt-range-v)::-moz-range-thumb{width:0;height:1.6rem;background:transparent;border:0}[data-ui=expressive] .bt-range-v{--rng-h: 1rem}[data-ui=expressive] .bt-range-v::-webkit-slider-runnable-track{height:auto;width:var(--rng-h);border-radius:9999px;background:linear-gradient(to top,var(--rng-fill) 0 calc(var(--p, 50%) - .7rem),transparent calc(var(--p, 50%) - .7rem) calc(var(--p, 50%) + .7rem),var(--rng-track) calc(var(--p, 50%) + .7rem) 100%)}[data-ui=expressive] .bt-range-v::-moz-range-track{height:auto;width:var(--rng-h);border-radius:9999px;background:linear-gradient(to top,var(--rng-fill) 0 calc(var(--p, 50%) - .7rem),transparent calc(var(--p, 50%) - .7rem) calc(var(--p, 50%) + .7rem),var(--rng-track) calc(var(--p, 50%) + .7rem) 100%)}[data-ui=expressive] .bt-range-v::-webkit-slider-thumb{width:1.2rem;height:1.2rem;border-radius:9999px;margin-top:0;margin-left:calc((var(--rng-h) - 1.2rem) / 2);background:var(--rng-fill);box-shadow:none}[data-ui=expressive] .bt-range-v:active::-webkit-slider-thumb{width:1.2rem;height:1.2rem}[data-ui=expressive] .bt-range-v::-moz-range-thumb{width:1.2rem;height:1.2rem;border-radius:9999px;border:0;background:var(--rng-fill)}[data-ui=expressive]{--ex-cookie: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpolygon points='98.20,50.00 98.01,51.68 97.47,53.32 96.62,54.90 95.54,56.40 94.32,57.81 93.05,59.15 91.84,60.43 90.77,61.69 89.90,62.97 89.28,64.30 88.90,65.72 88.74,67.25 88.76,68.90 88.86,70.66 88.97,72.50 89.00,74.37 88.87,76.22 88.50,77.97 87.86,79.58 86.92,80.98 85.70,82.15 84.23,83.06 82.57,83.72 80.77,84.18 78.93,84.47 77.10,84.68 75.34,84.88 73.72,85.16 72.23,85.58 70.90,86.20 69.70,87.05 68.59,88.12 67.54,89.39 66.49,90.81 65.39,92.29 64.21,93.74 62.92,95.06 61.51,96.18 59.99,96.99 58.37,97.47 56.69,97.58 54.97,97.33 53.27,96.77 51.60,95.96 50.00,95.00 48.46,93.98 46.99,93.01 45.57,92.18 44.16,91.55 42.74,91.16 41.28,91.04 39.74,91.15 38.11,91.45 36.40,91.86 34.61,92.29 32.77,92.64 30.93,92.83 29.14,92.77 27.44,92.42 25.90,91.74 24.54,90.74 23.39,89.45 22.44,87.93 21.69,86.24 21.07,84.47 20.55,82.71 20.05,81.02 19.49,79.46 18.82,78.07 17.98,76.87 16.94,75.83 15.69,74.93 14.25,74.11 12.68,73.32 11.03,72.50 9.39,71.59 7.86,70.55 6.53,69.36 5.45,68.00 4.71,66.49 4.31,64.85 4.25,63.12 4.51,61.34 5.02,59.56 5.68,57.81 6.42,56.13 7.12,54.51 7.69,52.96 8.07,51.46 8.20,50.00 8.07,48.54 7.69,47.04 7.12,45.49 6.42,43.87 5.68,42.19 5.02,40.44 4.51,38.66 4.25,36.88 4.31,35.15 4.71,33.51 5.45,32.00 6.53,30.64 7.86,29.45 9.39,28.41 11.03,27.50 12.68,26.68 14.25,25.89 15.69,25.07 16.94,24.17 17.98,23.13 18.82,21.93 19.49,20.54 20.05,18.98 20.55,17.29 21.07,15.53 21.69,13.76 22.44,12.07 23.39,10.55 24.54,9.26 25.90,8.26 27.44,7.58 29.14,7.23 30.93,7.17 32.77,7.36 34.61,7.71 36.40,8.14 38.11,8.55 39.74,8.85 41.28,8.96 42.74,8.84 44.16,8.45 45.57,7.82 46.99,6.99 48.46,6.02 50.00,5.00 51.60,4.04 53.27,3.23 54.97,2.67 56.69,2.42 58.37,2.53 59.99,3.01 61.51,3.82 62.92,4.94 64.21,6.26 65.39,7.71 66.49,9.19 67.54,10.61 68.59,11.88 69.70,12.95 70.90,13.80 72.23,14.42 73.72,14.84 75.34,15.12 77.10,15.32 78.93,15.53 80.77,15.82 82.57,16.28 84.23,16.94 85.70,17.85 86.92,19.02 87.86,20.42 88.50,22.03 88.87,23.78 89.00,25.63 88.97,27.50 88.86,29.34 88.76,31.10 88.74,32.75 88.90,34.28 89.28,35.70 89.90,37.03 90.77,38.31 91.84,39.57 93.05,40.85 94.32,42.19 95.54,43.60 96.62,45.10 97.47,46.68 98.01,48.32'/%3E%3C/svg%3E")}@media(max-width:767px){[data-ui=expressive] .bt-pbar{gap:.5rem;padding-inline:.6rem}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){width:2.2rem;height:2.2rem}[data-ui=expressive] .bt-play{min-width:2.7rem;min-height:2.7rem}[data-ui=expressive] .bt-play[data-playing]{min-width:3.6rem}[data-ui=expressive] .bt-pbar>div:nth-child(2){gap:.25rem}}[data-ui=expressive] .bt-tabbar{border-top:0;border-radius:28px 28px 0 0;background:var(--ex-s1);box-shadow:0 -6px 20px -10px #00000080}@media(max-width:767px){[data-ui=expressive] .bt-player .bt-cover{width:2.8rem;height:2.8rem}[data-ui=expressive] .bt-play[data-playing]{min-width:3.1rem}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){width:2rem;height:2rem}}[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-runnable-track{--wave: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='18'%3E%3Cpath d='M-14 9 Q-7 2 0 9 T14 9 T28 9 T42 9' fill='none' stroke='black' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E");-webkit-mask-image:linear-gradient(to right,transparent calc(var(--x) + var(--gap)),#000 calc(var(--x) + var(--gap))),linear-gradient(#000,#000),var(--wave),linear-gradient(to right,#000 var(--x),transparent var(--x)),radial-gradient(circle at var(--x) 50%,#000 calc(var(--gap) - .6px),transparent var(--gap));mask-image:linear-gradient(to right,transparent calc(var(--x) + var(--gap)),#000 calc(var(--x) + var(--gap))),linear-gradient(#000,#000),var(--wave),linear-gradient(to right,#000 var(--x),transparent var(--x)),radial-gradient(circle at var(--x) 50%,#000 calc(var(--gap) - .6px),transparent var(--gap));mask-size:100% var(--bar),calc(var(--x) - var(--gap)) 0px,28px 100%,100% 100%,100% 100%;-webkit-mask-size:100% var(--bar),calc(var(--x) - var(--gap)) 0px,28px 100%,100% 100%,100% 100%;mask-repeat:no-repeat,no-repeat,repeat-x,no-repeat,no-repeat;-webkit-mask-repeat:no-repeat,no-repeat,repeat-x,no-repeat,no-repeat;mask-position:0 center,0 center,0 center,0 0,0 0;-webkit-mask-position:0 center,0 center,0 center,0 0,0 0;mask-composite:add,add,intersect,subtract;-webkit-mask-composite:source-over,source-over,source-in,source-out;transition:mask-size .52s var(--ex-def),-webkit-mask-size .52s var(--ex-def);animation:ex-wave 1.2s linear infinite}[data-ui=expressive] .bt-range[aria-label=Seek]:not([data-playing])::-webkit-slider-runnable-track{mask-size:100% var(--bar),calc(var(--x) - var(--gap)) var(--bar),28px .5px,100% 100%,100% 100%;-webkit-mask-size:100% var(--bar),calc(var(--x) - var(--gap)) var(--bar),28px .5px,100% 100%,100% 100%;animation:ex-wave 1.2s linear 1}@keyframes ex-wave{to{mask-position:0 center,0 center,28px center,0 0,0 0;-webkit-mask-position:0 center,0 center,28px center,0 0,0 0}}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-runnable-track{animation:none;transition:none}}[data-ui=expressive] .btn{--ex-r: 1.25rem;border-radius:var(--ex-r);transition:border-radius var(--ex-fast-ms) var(--ex-fast),transform var(--ex-fast-ms) var(--ex-fast),box-shadow var(--ex-eff-ms) var(--ex-eff),background-color var(--ex-eff-ms) var(--ex-eff),padding var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .btn.btn-accent{--ex-r: 1.25rem}[data-ui=expressive] .btn.btn-ghost{--ex-r: 50%}[data-ui=expressive] .btn:hover{border-radius:calc(var(--ex-r) * .72);transform:translateY(-1px);box-shadow:0 2px 6px #00000038,inset 0 0 0 99rem hsl(var(--fg) / .07)}[data-ui=expressive] .btn:active{border-radius:calc(var(--ex-r) * .36);transform:translateY(0) scale(.95);box-shadow:inset 0 0 0 99rem hsl(var(--fg) / .12)}[data-ui=expressive] .btn:is([aria-pressed=true],.is-on){border-radius:calc(var(--ex-r) * .55)}[data-ui=expressive] .btn:is([aria-pressed=true],.is-on):hover{border-radius:calc(var(--ex-r) * .7)}[data-ui=expressive] .bt-nav{border-radius:1.5rem;transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-nav:hover{border-radius:1.1rem}[data-ui=expressive] .bt-nav:active{border-radius:.6rem}[data-ui=expressive] .btn:is([data-open],[aria-expanded=true]){border-radius:calc(var(--ex-r) * .36);transform:translateY(0) scale(.95);box-shadow:inset 0 0 0 99rem hsl(var(--fg) / .12)}[data-ui=expressive] .bt-btngroup>.btn:is([data-open],[aria-expanded=true]){border-radius:6px!important;transform:none}[data-ui=expressive] .bt-play{transition:border-radius var(--ex-slow-ms) var(--ex-slow),width var(--ex-slow-ms) var(--ex-slow),transform var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-play:not([data-playing]){border-radius:1.8rem!important}[data-ui=expressive] .bt-play:not([data-playing]):hover{border-radius:1.3rem!important}[data-ui=expressive] .bt-play[data-playing]{border-radius:1.1rem!important}[data-ui=expressive] .bt-play[data-playing]:hover{border-radius:1.5rem!important}[data-ui=expressive] .bt-play:active{border-radius:.7rem!important;transform:scale(.94)}[data-ui=expressive] .bt-btngroup>.btn:hover{border-radius:12px!important}[data-ui=expressive] .bt-btngroup>.btn:first-child:hover{border-radius:var(--ex-outer) 12px 12px var(--ex-outer)!important}[data-ui=expressive] .bt-btngroup>.btn:last-child:hover{border-radius:12px var(--ex-outer) var(--ex-outer) 12px!important}[data-ui=expressive] .bt-btngroup>.btn:active,[data-ui=expressive] .bt-btngroup>.btn:first-child:active,[data-ui=expressive] .bt-btngroup>.btn:last-child:active{border-radius:6px!important;transform:none}@media(max-width:767px){[data-ui=expressive] .bt-player{margin:0 8px 2px;border-radius:28px 28px 8px 8px}[data-ui=expressive] .bt-tabbar{margin:0 8px 8px;border-radius:8px 8px 28px 28px;box-shadow:none;background:var(--ex-s2)}}[data-ui=expressive][data-layout=dock] .bt-player{margin:0 8px 2px;border-radius:28px 28px 8px 8px}[data-ui=expressive][data-layout=dock] .bt-tabbar{margin:0 8px 8px;border-radius:8px 8px 28px 28px;box-shadow:none;background:var(--ex-s2)}@keyframes ex-pop{0%{opacity:0;transform:scale(.86) translateY(10px)}to{opacity:1;transform:none}}[data-ui=expressive] .bt-tile{animation:ex-pop var(--ex-def-ms) var(--ex-def) both}[data-ui=expressive] .bt-tile:nth-child(2){animation-delay:40ms}[data-ui=expressive] .bt-tile:nth-child(3){animation-delay:80ms}[data-ui=expressive] .bt-tile:nth-child(4){animation-delay:.12s}[data-ui=expressive] .bt-tile:nth-child(5){animation-delay:.16s}[data-ui=expressive] .bt-tile:nth-child(6){animation-delay:.2s}[data-ui=expressive] .bt-tile:nth-child(n+7){animation-delay:.24s}[data-ui=expressive] .bt-tile:hover .bt-cover:not([data-kind=artist]){border-radius:40% 40% 28px 28px/28px}[data-ui=expressive] .bt-tile:active .bt-cover:not([data-kind=artist]){border-radius:14px;transform:scale(.97)}[data-ui=expressive] .chip{border-radius:9999px;transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color .2s}[data-ui=expressive] .chip:hover{border-radius:12px}[data-ui=expressive] .chip:active{border-radius:8px;transform:scale(.96)}[data-ui=expressive] input[type=checkbox]{transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color .16s}[data-ui=expressive] input[type=checkbox]:checked{border-radius:40%}[data-ui=expressive] input[type=checkbox]:active{border-radius:30%;transform:scale(.88)}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-tile{animation:none}}[data-ui=expressive][data-glass=real]{--ex-cont: color-mix(in oklab, var(--ex-s3) 70%, black)}[data-ui=expressive][data-glass=real] .bt-player{border-radius:9999px!important;margin-inline:12px;background:var(--ex-pc);color:var(--ex-on-pc);box-shadow:0 6px 20px #0000004d}[data-ui=expressive][data-glass=real] .bt-player .btn{background:transparent;color:inherit}[data-ui=expressive][data-glass=real] .bt-player .bt-play{background:hsl(var(--accent));color:hsl(var(--accent-fg))}[data-ui=expressive][data-glass=real] .bt-row:not(.bt-row-flat){background:var(--ex-s2);border-radius:22px!important;margin-block:3px}[data-ui=expressive][data-glass=real] .bt-row:not(.bt-row-flat):hover{border-radius:26px!important}[data-ui=expressive][data-glass=real] .bt-btngroup{background:var(--ex-cont);padding:4px;border-radius:9999px;gap:4px!important;--ex-inner: 1rem;--ex-outer: 9999px}[data-ui=expressive][data-glass=real] .bt-btngroup>.btn{background:var(--ex-s3);color:var(--ex-on-sc);min-height:3rem}[data-ui=expressive][data-glass=real] .bt-btngroup>.btn:is([aria-pressed=true],.is-on),[data-ui=expressive][data-glass=real] .bt-btngroup>.bt-play{background:hsl(var(--accent));color:hsl(var(--accent-fg))!important}[data-ui=expressive][data-glass=real] .bt-now-transport{gap:6px;align-items:center}[data-ui=expressive][data-glass=real] .bt-now-transport .btn:not(.bt-now-play){min-width:5.5rem;min-height:4.25rem;border-radius:9999px!important;background:var(--ex-s3)}[data-ui=expressive][data-glass=real] .bt-now-transport .bt-now-play,[data-ui=expressive][data-glass=real] .bt-now-transport .bt-now-play[data-playing]{min-width:7rem;min-height:4.25rem;border-radius:1.6rem!important}[data-ui=expressive][data-glass=real] .bt-now-transport .bt-now-play:active{border-radius:1rem!important}[data-ui=expressive][data-glass=real] .chip{padding:.45rem 1rem;background:transparent;box-shadow:inset 0 0 0 1px hsl(var(--fg) / .28)}[data-ui=expressive][data-glass=real] .chip:is([aria-selected=true],[aria-pressed=true],.is-on,[data-selected]){background:var(--ex-sc);box-shadow:none}[data-ui=expressive][data-glass=real] .bt-tabbar{background:var(--ex-s2);border-radius:28px 28px 0 0;margin:0}[data-ui=expressive][data-glass=real] .bt-tab[aria-current=page],[data-ui=expressive][data-glass=real] .bt-nav[aria-current=page]{background:var(--ex-sc);color:var(--ex-on-sc);border-radius:9999px}[data-ui=expressive][data-glass=real] h1{font-weight:800;letter-spacing:-.01em}@property --bar{syntax: "<length>"; inherits: true; initial-value: 4px;}@property --cr{syntax: "<length>"; inherits: true; initial-value: .45rem;}@property --L{syntax: "<length>"; inherits: true; initial-value: 0px;}@property --lr{syntax: "<length>"; inherits: true; initial-value: .1px;}@property --hw{syntax: "<length>"; inherits: true; initial-value: 4px;}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn{--tp-r: 1.4rem;--tp-s: 6px;--rl: var(--tp-r);--rr: var(--tp-r);border-radius:var(--rl) var(--rr) var(--rr) var(--rl)!important;transform:none}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn:hover{--tp-r: 1.1rem}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn:first-child:has(+[aria-pressed=false]){--rr: var(--tp-s)}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn[aria-pressed=false]{--rl: var(--tp-s);--rr: var(--tp-s)}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn[aria-pressed=false]+.btn.btn{--rl: var(--tp-s)}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn:has(+.btn:is([data-open],[aria-expanded=true])){--rr: var(--tp-s)}[data-ui=expressive] .bt-btngroup.bt-triplay.bt-triplay>.btn.btn:last-child:is([data-open],[aria-expanded=true]){--rl: var(--tp-s);padding-inline:1.25rem!important}[data-ui=expressive] .bt-triplay>.btn:last-child svg{transition:transform var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-triplay>.btn:last-child:is([data-open],[aria-expanded=true]) svg{transform:rotate(180deg)}[data-ui=expressive] .bt-range[aria-label=Seek]{--bar: 4px;--cr: var(--d);--L: 0px;--lr: .1px;transition:--gap .32s cubic-bezier(.34,1.3,.64,1),--d .32s cubic-bezier(.34,1.3,.64,1),--bar .36s var(--ex-def),--cr .36s var(--ex-def),--L .36s var(--ex-def),--lr .36s var(--ex-def);background:radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * 1) calc(50% + var(--L) * 0),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * .766) calc(50% + var(--L) * .643),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * .174) calc(50% + var(--L) * .985),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * -.5) calc(50% + var(--L) * .866),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * -.94) calc(50% + var(--L) * .342),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * -.94) calc(50% + var(--L) * -.342),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * -.5) calc(50% + var(--L) * -.866),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * .174) calc(50% + var(--L) * -.985),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle calc(var(--lr)) at calc(var(--x) + var(--L) * .766) calc(50% + var(--L) * -.643),var(--rng-fill) calc(var(--lr) - 1px),transparent var(--lr)),radial-gradient(circle var(--cr) at var(--x) 50%,var(--rng-fill) calc(var(--cr) - 1px),transparent var(--cr)) center / 100% 1.6rem no-repeat;background-size:100% 1.6rem;background-repeat:no-repeat;background-position:center}[data-ui=expressive] .bt-range[aria-label=Seek]:hover:not(:active){--bar: 8px;--cr: calc(var(--d) * .74);--L: calc(var(--d) * .56);--lr: calc(var(--d) * .4)}[data-ui=expressive] .bt-range[aria-label=Seek]:active{--bar: 8px}[data-ui=expressive] .bt-range:not([aria-label=Seek]):not(.bt-range-v){--rng-h: 1.5rem;--hw: 4px;--d: calc(var(--hw) / 2);background:linear-gradient(to right,transparent calc(var(--x) - var(--hw) / 2),var(--rng-fill) calc(var(--x) - var(--hw) / 2) calc(var(--x) + var(--hw) / 2),transparent calc(var(--x) + var(--hw) / 2)) center / 100% 2.2rem no-repeat;transition:--hw .24s var(--ex-def)}[data-ui=expressive] .bt-range:not([aria-label=Seek]):not(.bt-range-v):active{--hw: 2px}[data-ui=expressive] .bt-bubble{position:fixed;z-index:99999;pointer-events:none;transform:translate(-50%,calc(-100% - 10px));min-width:2.6rem;height:2.6rem;padding:0 .7rem;display:grid;place-items:center;border-radius:9999px;background:hsl(var(--fg));color:hsl(var(--bg));font:500 .95rem/1 inherit;font-variant-numeric:tabular-nums;animation:ex-bubble .22s cubic-bezier(.34,1.5,.64,1) both}@keyframes ex-bubble{0%{opacity:0;transform:translate(-50%,calc(-100% + 4px)) scale(.6)}to{opacity:1}}[data-ui=expressive] svg.animate-spin{background:currentColor;animation:ex-morph 2.4s linear infinite;clip-path:polygon(100% 50%,98.98% 54.29%,96.45% 58.19%,93.63% 61.69%,91.67% 65.17%,90.94% 69.09%,90.85% 73.58%,90.28% 78.2%,88.3% 82.14%,84.77% 84.77%,80.32% 86.13%,75.91% 87%,72.17% 88.4%,69.09% 90.94%,66.13% 94.33%,62.73% 97.5%,58.68% 99.24%,54.29% 98.98%,50% 97.17%,46.06% 95%,42.3% 93.67%,38.31% 93.63%,33.87% 94.33%,29.22% 94.56%,25% 93.3%,21.8% 90.28%,19.68% 86.13%,18.06% 81.94%,16.03% 78.5%,13% 75.91%,9.15% 73.58%,5.44% 70.78%,3.02% 67.1%,2.5% 62.73%,3.55% 58.19%,5% 53.94%,5.66% 50%,5% 46.06%,3.55% 41.81%,2.5% 37.27%,3.02% 32.9%,5.44% 29.22%,9.15% 26.42%,13% 24.09%,16.03% 21.5%,18.06% 18.06%,19.68% 13.87%,21.8% 9.72%,25% 6.7%,29.22% 5.44%,33.87% 5.67%,38.31% 6.37%,42.3% 6.33%,46.06% 5%,50% 2.83%,54.29% 1.02%,58.68% .76%,62.73% 2.5%,66.13% 5.67%,69.09% 9.06%,72.17% 11.6%,75.91% 13%,80.32% 13.87%,84.77% 15.23%,88.3% 17.86%,90.28% 21.8%,90.85% 26.42%,90.94% 30.91%,91.67% 34.83%,93.63% 38.31%,96.45% 41.81%,98.98% 45.71%)}[data-ui=expressive] svg.animate-spin>*{display:none}@keyframes ex-morph{0%{clip-path:polygon(100% 50%,98.98% 54.29%,96.45% 58.19%,93.63% 61.69%,91.67% 65.17%,90.94% 69.09%,90.85% 73.58%,90.28% 78.2%,88.3% 82.14%,84.77% 84.77%,80.32% 86.13%,75.91% 87%,72.17% 88.4%,69.09% 90.94%,66.13% 94.33%,62.73% 97.5%,58.68% 99.24%,54.29% 98.98%,50% 97.17%,46.06% 95%,42.3% 93.67%,38.31% 93.63%,33.87% 94.33%,29.22% 94.56%,25% 93.3%,21.8% 90.28%,19.68% 86.13%,18.06% 81.94%,16.03% 78.5%,13% 75.91%,9.15% 73.58%,5.44% 70.78%,3.02% 67.1%,2.5% 62.73%,3.55% 58.19%,5% 53.94%,5.66% 50%,5% 46.06%,3.55% 41.81%,2.5% 37.27%,3.02% 32.9%,5.44% 29.22%,9.15% 26.42%,13% 24.09%,16.03% 21.5%,18.06% 18.06%,19.68% 13.87%,21.8% 9.72%,25% 6.7%,29.22% 5.44%,33.87% 5.67%,38.31% 6.37%,42.3% 6.33%,46.06% 5%,50% 2.83%,54.29% 1.02%,58.68% .76%,62.73% 2.5%,66.13% 5.67%,69.09% 9.06%,72.17% 11.6%,75.91% 13%,80.32% 13.87%,84.77% 15.23%,88.3% 17.86%,90.28% 21.8%,90.85% 26.42%,90.94% 30.91%,91.67% 34.83%,93.63% 38.31%,96.45% 41.81%,98.98% 45.71%);transform:rotate(0)}25%{clip-path:polygon(100% 50%,98.84% 54.27%,95.66% 58.05%,91.28% 61.06%,86.74% 63.37%,83.03% 65.4%,80.72% 67.74%,79.85% 70.9%,79.95% 75.13%,80.22% 80.22%,79.8% 85.52%,78.12% 90.16%,75% 93.3%,70.72% 94.43%,65.86% 93.57%,61.06% 91.28%,56.79% 88.51%,53.18% 86.3%,50% 85.47%,46.82% 86.3%,43.21% 88.51%,38.94% 91.28%,34.14% 93.57%,29.28% 94.43%,25% 93.3%,21.88% 90.16%,20.2% 85.52%,19.78% 80.22%,20.05% 75.13%,20.15% 70.9%,19.28% 67.74%,16.97% 65.4%,13.26% 63.37%,8.72% 61.06%,4.34% 58.05%,1.16% 54.27%,0% 50%,1.16% 45.73%,4.34% 41.95%,8.72% 38.94%,13.26% 36.63%,16.97% 34.6%,19.28% 32.26%,20.15% 29.1%,20.05% 24.87%,19.78% 19.78%,20.2% 14.48%,21.88% 9.84%,25% 6.7%,29.28% 5.57%,34.14% 6.43%,38.94% 8.72%,43.21% 11.49%,46.82% 13.7%,50% 14.53%,53.18% 13.7%,56.79% 11.49%,61.06% 8.72%,65.86% 6.43%,70.72% 5.57%,75% 6.7%,78.12% 9.84%,79.8% 14.48%,80.22% 19.78%,79.95% 24.87%,79.85% 29.1%,80.72% 32.26%,83.03% 34.6%,86.74% 36.63%,91.28% 38.94%,95.66% 41.95%,98.84% 45.73%);transform:rotate(90deg)}50%{clip-path:polygon(100% 50%,97.88% 54.19%,93.23% 57.62%,89.66% 60.63%,89.44% 64.36%,91.55% 69.38%,92.77% 74.7%,90.61% 78.43%,85.42% 79.72%,79.87% 79.87%,76.34% 81.39%,74.97% 85.66%,73.86% 91.33%,71.12% 95.3%,66.55% 95.46%,61.46% 92.77%,57.15% 90.56%,53.64% 91.57%,50% 95.45%,45.71% 98.99%,41.37% 98.97%,37.93% 95.04%,35.45% 89.97%,32.7% 87.09%,28.41% 87.4%,22.83% 88.81%,17.91% 88.25%,15.59% 84.41%,15.78% 78.71%,16.14% 73.71%,14.04% 70.76%,9.16% 69.04%,4.01% 66.74%,1.85% 62.9%,3.7% 58.16%,7.32% 53.73%,9.09% 50%,7.32% 46.27%,3.7% 41.84%,1.85% 37.1%,4.01% 33.26%,9.16% 30.96%,14.04% 29.24%,16.14% 26.29%,15.78% 21.29%,15.59% 15.59%,17.91% 11.75%,22.83% 11.19%,28.41% 12.6%,32.7% 12.91%,35.45% 10.03%,37.93% 4.96%,41.37% 1.03%,45.71% 1.01%,50% 4.55%,53.64% 8.43%,57.15% 9.44%,61.46% 7.23%,66.55% 4.54%,71.12% 4.7%,73.86% 8.67%,74.97% 14.34%,76.34% 18.61%,79.87% 20.13%,85.42% 20.28%,90.61% 21.57%,92.77% 25.3%,91.55% 30.62%,89.44% 35.64%,89.66% 39.37%,93.23% 42.38%,97.88% 45.81%);transform:rotate(180deg)}75%{clip-path:polygon(100% 50%,98.63% 54.25%,95.01% 57.94%,90.37% 60.82%,86.16% 63.16%,83.52% 65.63%,82.76% 68.92%,83.36% 73.36%,84.17% 78.68%,84% 84%,82.08% 88.23%,78.33% 90.46%,73.37% 90.48%,68.13% 88.89%,63.44% 86.92%,59.62% 85.91%,56.49% 86.78%,53.46% 89.59%,50% 93.48%,45.88% 97.04%,41.39% 98.85%,37.12% 98.08%,33.7% 94.8%,31.39% 89.92%,29.89% 84.83%,28.45% 80.77%,26.18% 78.39%,22.52% 77.48%,17.56% 77.22%,12.13% 76.52%,7.46% 74.56%,4.71% 71.12%,4.45% 66.58%,6.37% 61.69%,9.38% 57.16%,12.01% 53.32%,13.04% 50%,12.01% 46.68%,9.38% 42.84%,6.37% 38.31%,4.45% 33.42%,4.71% 28.88%,7.46% 25.44%,12.13% 23.48%,17.56% 22.78%,22.52% 22.52%,26.18% 21.61%,28.45% 19.23%,29.89% 15.17%,31.39% 10.08%,33.7% 5.2%,37.12% 1.92%,41.39% 1.15%,45.88% 2.96%,50% 6.52%,53.46% 10.41%,56.49% 13.22%,59.62% 14.09%,63.44% 13.08%,68.13% 11.11%,73.37% 9.52%,78.33% 9.54%,82.08% 11.77%,84% 16%,84.17% 21.32%,83.36% 26.64%,82.76% 31.08%,83.52% 34.37%,86.16% 36.84%,90.37% 39.18%,95.01% 42.06%,98.63% 45.75%);transform:rotate(270deg)}to{clip-path:polygon(100% 50%,98.98% 54.29%,96.45% 58.19%,93.63% 61.69%,91.67% 65.17%,90.94% 69.09%,90.85% 73.58%,90.28% 78.2%,88.3% 82.14%,84.77% 84.77%,80.32% 86.13%,75.91% 87%,72.17% 88.4%,69.09% 90.94%,66.13% 94.33%,62.73% 97.5%,58.68% 99.24%,54.29% 98.98%,50% 97.17%,46.06% 95%,42.3% 93.67%,38.31% 93.63%,33.87% 94.33%,29.22% 94.56%,25% 93.3%,21.8% 90.28%,19.68% 86.13%,18.06% 81.94%,16.03% 78.5%,13% 75.91%,9.15% 73.58%,5.44% 70.78%,3.02% 67.1%,2.5% 62.73%,3.55% 58.19%,5% 53.94%,5.66% 50%,5% 46.06%,3.55% 41.81%,2.5% 37.27%,3.02% 32.9%,5.44% 29.22%,9.15% 26.42%,13% 24.09%,16.03% 21.5%,18.06% 18.06%,19.68% 13.87%,21.8% 9.72%,25% 6.7%,29.22% 5.44%,33.87% 5.67%,38.31% 6.37%,42.3% 6.33%,46.06% 5%,50% 2.83%,54.29% 1.02%,58.68% .76%,62.73% 2.5%,66.13% 5.67%,69.09% 9.06%,72.17% 11.6%,75.91% 13%,80.32% 13.87%,84.77% 15.23%,88.3% 17.86%,90.28% 21.8%,90.85% 26.42%,90.94% 30.91%,91.67% 34.83%,93.63% 38.31%,96.45% 41.81%,98.98% 45.71%);transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){[data-ui=expressive] svg.animate-spin{animation-duration:8s}[data-ui=expressive] .bt-bubble{animation:none}}[data-ui=expressive][data-glass=real] .bt-player{background:color-mix(in oklab,var(--ex-pc) 42%,var(--ex-s2));color:var(--ex-on-pc)}
` };

  // engine/src/packCss.ts
  var MAX_PACK_CSS = 6e5;
  function split(css2) {
    const out = [];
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
      if (i >= n) return head.trim() ? null : out;
      if (css2[i] === ";") {
        i++;
        if (head.trim()) out.push({ head: head.trim(), body: "", block: false });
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
      out.push({ head: head.trim(), body, block: true });
    }
    return out;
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
  var boost = () => typeof document !== "undefined" && document.documentElement.dataset.glass === "real" ? 1.5 : 1;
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
    if (window.matchMedia?.("(pointer: coarse)").matches || !lensAllowed()) return false;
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
    for (const [a, b, out] of [["r", "g", "rg"], ["rg", "b", "out"]]) {
      const bl = document.createElementNS(NS, "feBlend");
      bl.setAttribute("in", a);
      bl.setAttribute("in2", b);
      bl.setAttribute("mode", "screen");
      bl.setAttribute("result", out);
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
  function syncLiquidGlass(on2) {
    if (typeof document === "undefined") return;
    if (on2 === active) {
      if (on2) {
        queueScan();
        thumbLens();
      }
      return;
    }
    active = on2;
    if (on2) {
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
    let raf = 0;
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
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
      wake();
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
      wake();
    });
    const themeChanged = () => {
      views.forEach((v) => v.dirty = true);
      wake();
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
        wake();
      },
      { passive: true }
    );
    window.addEventListener(
      "scroll",
      () => {
        pointer.moved = true;
        wake();
      },
      { passive: true, capture: true }
    );
    document.documentElement.addEventListener("pointerleave", () => {
      pointer.active = false;
      pointer.moved = true;
      wake();
    });
    for (const type of ["pointerdown", "pointerup", "pointercancel", "pointerout"]) {
      window.addEventListener(type, wake, { passive: true, capture: true });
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
      const down = e.type === "keydown";
      if (down && (!LIGHT2.on || e.repeat)) return;
      const focused = document.activeElement;
      for (const v of views) {
        const host2 = v.canvas.parentElement;
        const held = down && !!focused && !!host2 && (host2.contains(focused) || focused.contains(host2));
        if (held && !v.light.key && !v.light.press) v.light.x = v.light.y = 0;
        v.light.key = held;
      }
      wake();
    };
    window.addEventListener("keydown", key, true);
    window.addEventListener("keyup", key, true);
    window.addEventListener(
      "focusout",
      () => {
        for (const v of views) v.light.key = false;
        wake();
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
        const over = Math.abs(beam.x - cx) <= v.lensHx * spec.unit && Math.abs(beam.y - cy) <= v.lensHy * spec.unit && !!host2 && beam.over instanceof Node && host2.contains(beam.over) && !host2.matches(':disabled, [data-disabled], [aria-disabled="true"]');
        if (over) {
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
    let last2 = 0;
    function tick(now) {
      raf = 0;
      const dt = last2 ? Math.min((now - last2) / 1e3, 1 / 30) : 1 / 60;
      last2 = now;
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
      if (running) raf = requestAnimationFrame(tick);
      else last2 = 0;
    }
    wake();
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
        wake();
        return {
          invalidate: () => {
            view.dirty = true;
            wake();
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
  function pressedLens(press, rest, lens, frostAtRest, o = sliderOptics) {
    const p = Math.max(-0.12, Math.min(1.15, press));
    const pc = saturate(press);
    const hx = lerp(rest.w / 2, lens.w / 2, p);
    const hy = lerp(rest.h / 2, lens.h / 2, p);
    const frost = frostAtRest * (1 - pc);
    const clear = 1 - frost;
    return {
      hx,
      hy,
      radius: Math.min(lerp(rest.h / 2, o.cornerRadius, pc), Math.min(hx, hy) - 1),
      bevel: Math.max(lerp(rest.h * 0.42, o.bevelWidth, pc), 2),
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

  // engine/src/effects/glassSlider.ts
  var TRACK = 32;
  var LENS = { w: 245, h: 120 };
  var REST = { w: 132, h: 68 };
  var PRESS_LEAD = 22;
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
      const lens = pressedLens(sim.press.x, REST, LENS, 1, sliderOptics);
      const pc = saturate(sim.press.x);
      const inset = lens.hx * (1 - 0.44 * pc);
      const len = length();
      return { lens, x: Math.min(len - inset, Math.max(inset, sim.value.x * len - PRESS_LEAD * pc)) };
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
      const { min, max, step } = bounds();
      const raw = min + saturate(f) * (max - min);
      const snapped = Math.min(max, Math.max(min, Math.round((raw - min) / step) * step + min));
      send(String(Number(snapped.toFixed(6))), "input");
    };
    const localX = (e) => e.clientX - input.getBoundingClientRect().left;
    const down = (e) => {
      if (e.button !== 0 || drag) return;
      input.setPointerCapture(e.pointerId);
      input.focus({ preventScroll: true });
      sim.pressed = true;
      const x = localX(e);
      const { lens, x: gx } = glassCenter();
      let start2 = fractionOf();
      if (Math.abs(x / g.unit - gx) > lens.hx + 8) {
        start2 = x / g.areaW;
        setFraction(start2);
      }
      drag = { id: e.pointerId, startX: x, startFraction: start2, before: input.value, moved: false };
      handle?.invalidate();
      e.preventDefault();
    };
    const move = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = localX(e) - drag.startX;
      if (Math.abs(dx) > 3) drag.moved = true;
      setFraction(drag.startFraction + dx / g.areaW);
    };
    const up = (e) => {
      if (drag && e.pointerId !== drag.id) return;
      if (drag && e.type === "pointercancel" && !drag.moved) send(drag.before, "input");
      const had = drag;
      drag = null;
      sim.pressed = false;
      if (had) send(input.value, "change");
      handle?.invalidate();
    };
    const changed = () => handle?.invalidate();
    input.addEventListener("pointerdown", down);
    input.addEventListener("pointermove", move);
    input.addEventListener("pointerup", up);
    input.addEventListener("pointercancel", up);
    input.addEventListener("input", changed);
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
      input.removeEventListener("pointerdown", down);
      input.removeEventListener("pointermove", move);
      input.removeEventListener("pointerup", up);
      input.removeEventListener("pointercancel", up);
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
        step(dt, reduced) {
          const target = fractionOf();
          const pressTarget = sim.pressed ? 1 : 0;
          if (reduced) {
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
          drawTrack(bg, { x: MARGIN.x * u, y: MARGIN.top * u, length: g.areaW, height: TRACK * u, fillEnd: (MARGIN.x + sim.value.x * length()) * u, track, accent });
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

  // engine/src/effects/sliderBubble.ts
  var FLAG2 = "__turbothemesBubble";
  function label(el3) {
    const v = Number(el3.value), min = Number(el3.min || 0), max = Number(el3.max || 100);
    if (el3.getAttribute("aria-label") === "Seek") {
      const s = Math.max(0, Math.round(v));
      return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    }
    if (max <= 1 && min >= 0) return `${Math.round(v / (max || 1) * 100)}%`;
    const step = Number(el3.step || 1);
    return step < 1 ? v.toFixed(1) : String(Math.round(v));
  }
  function startSliderBubble() {
    if (typeof document === "undefined") return;
    const doc = document;
    if (doc[FLAG2]) return;
    doc[FLAG2] = true;
    let bubble = null;
    let host2 = null;
    const place = () => {
      if (!bubble || !host2) return;
      const r = host2.getBoundingClientRect();
      const min = Number(host2.min || 0), max = Number(host2.max || 100);
      const f = max > min ? (Number(host2.value) - min) / (max - min) : 0;
      bubble.textContent = label(host2);
      bubble.style.left = `${r.left + 8 + f * Math.max(0, r.width - 16)}px`;
      bubble.style.top = `${r.top}px`;
    };
    const stop = () => {
      bubble?.remove();
      bubble = null;
      host2 = null;
    };
    document.addEventListener("pointerdown", (e) => {
      const t = e.target;
      if (!(t instanceof HTMLInputElement) || t.type !== "range" || !t.classList.contains("bt-range") || t.classList.contains("bt-range-v")) return;
      const ui = t.closest("[data-ui]")?.getAttribute("data-ui");
      if (!ui || !getStyle(ui)?.effects?.includes("slider-bubble")) return;
      stop();
      host2 = t;
      bubble = document.createElement("div");
      bubble.className = "bt-bubble";
      bubble.setAttribute("aria-hidden", "true");
      (t.closest("[data-ui]") ?? document.body).appendChild(bubble);
      place();
    }, true);
    document.addEventListener("input", place, true);
    for (const ev of ["pointerup", "pointercancel"]) window.addEventListener(ev, stop, true);
    window.addEventListener("blur", stop);
  }

  // engine/src/effects/index.ts
  function syncEffects(styleId) {
    const effects = getStyle(styleId)?.effects ?? [];
    syncLiquidGlass(effects.includes("liquid-glass"));
    syncGlassSlider(effects.includes("liquid-glass") && document.documentElement.getAttribute("data-glass") === "real");
    startRipple();
    startSliderBubble();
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
    root2.dataset.ui = isUiStyle(ui) ? ui : d.ui;
    root2.dataset.glass = a.glass === "real" ? "real" : "clear";
    ensureFonts(root2.dataset.ui);
    syncEffects(root2.dataset.ui);
    applyWallpaper(a.theme, { enabled: !!a.wallpaper, darkness: a.wallpaperDarkness ?? 0.3, custom: !!a.wallpaperCustom });
  }
  var watching = false;
  function watchSystemTheme(get) {
    if (watching || typeof window === "undefined" || !window.matchMedia) return;
    watching = true;
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
      const a = get();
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
    const last2 = lastChecked();
    return last2 === null || Date.now() - last2 > everyMs;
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
    const out = [];
    const add = (o) => {
      if (!o.hidden) out.push({ value: o.value, label: o.textContent ?? o.value, disabled: o.disabled });
    };
    for (const c of Array.from(sel.children)) {
      if (c instanceof HTMLOptGroupElement) {
        out.push({ value: "", label: c.label, disabled: true, heading: true });
        Array.from(c.children).forEach((o) => add(o));
      } else if (c instanceof HTMLOptionElement) add(c);
    }
    return out;
  }
  function enhanceSelect(sel) {
    if (sel.dataset.themed || sel.multiple || sel.size > 1) return;
    sel.dataset.themed = "1";
    const label2 = el("span", { class: "ts-label" });
    const btn = el("button", { type: "button", class: `${sel.className} bt-select themed-select`.trim(), "aria-haspopup": "listbox", "aria-expanded": "false" }, label2, chevron());
    sel.classList.add("ts-native");
    sel.tabIndex = -1;
    sel.setAttribute("aria-hidden", "true");
    sel.after(btn);
    const sync = () => {
      const opt2 = sel.options[sel.selectedIndex];
      label2.textContent = opt2?.textContent ?? "";
      label2.classList.toggle("hint", !opt2);
      btn.disabled = sel.disabled;
      btn.hidden = sel.hidden;
      const name = sel.getAttribute("aria-label");
      if (name) btn.setAttribute("aria-label", name);
      btn.className = `${sel.className.replace("ts-native", "")} bt-select themed-select`.replace(/\s+/g, " ").trim();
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
      btn.setAttribute("aria-expanded", "false");
      window.removeEventListener("pointerdown", away, true);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
      if (refocus) btn.focus();
    };
    const away = (e) => {
      if (!menu?.contains(e.target) && !btn.contains(e.target)) close();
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
      const r = btn.getBoundingClientRect();
      const dock = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--dock-h")) || 0;
      const below = window.innerHeight - dock - r.bottom - 12;
      const above = r.top - 12;
      const up = below < 200 && above > below;
      const w = Math.max(r.width, 176);
      menu.style.minWidth = `${w}px`;
      menu.style.maxHeight = `${Math.max(140, Math.min(340, up ? above : below))}px`;
      menu.style.left = `${Math.max(8, Math.min(r.left, window.innerWidth - w - 8))}px`;
      menu.style.top = up ? `${Math.max(8, r.top - menu.offsetHeight - 6)}px` : `${r.bottom + 6}px`;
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
      if (menu || btn.disabled) return;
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
      btn.setAttribute("aria-expanded", "true");
      draw();
      window.addEventListener("pointerdown", away, true);
      window.addEventListener("resize", place);
      window.addEventListener("scroll", place, true);
      menu.tabIndex = -1;
      (search ?? menu).focus({ preventScroll: true });
    };
    btn.addEventListener("click", () => menu ? close() : open());
    btn.addEventListener("keydown", (e) => {
      if (!menu && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
        e.preventDefault();
        open();
      }
    });
    sel.focus = () => btn.focus();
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
    const { class: cls, ...rest } = props;
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    Object.assign(n, rest);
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
      const btn = el2("button", { class: "btn", type: "button", textContent: this.getAttribute("label") ?? "Themes" });
      btn.setAttribute("aria-expanded", String(this.open));
      btn.addEventListener("click", () => {
        this.open = !this.open;
        this.render();
      });
      this.append(el2("div", { class: "tt-float" }, pop, btn));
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
    swatchSection(groups, current3) {
      const p = this.picker;
      const wrap = el2("div", { class: "tt-swatches", role: "radiogroup" });
      wrap.setAttribute("aria-label", "Colours");
      wrap.addEventListener("mouseleave", () => p.preview(null));
      for (const t of groups.flatMap((g) => g.items)) {
        if (!t.colors) continue;
        const b = el2("button", { class: "tt-swatch", type: "button", title: t.label });
        b.setAttribute("role", "radio");
        b.setAttribute("aria-label", t.label);
        b.setAttribute("aria-checked", String(t.id === current3));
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
      const on2 = el2("input", { type: "checkbox", checked: !!a.wallpaper });
      on2.addEventListener("change", () => this.changed({ wallpaper: on2.checked }));
      const check2 = el2("label", { class: "tt-inline" }, on2, "Show a wallpaper");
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
      const btn = el2("button", { class: "btn", type: "button", textContent: "Check for newer themes" });
      btn.addEventListener("click", async () => {
        btn.disabled = true;
        status.textContent = "Checking\u2026";
        const r = await p.checkForUpdates();
        status.textContent = r.message;
        btn.disabled = false;
      });
      return this.section("Themes", el2("div", { class: "tt-row" }, btn, status));
    }
  };
  function definePicker() {
    if (typeof customElements === "undefined" || customElements.get("turbo-themes-picker")) return;
    customElements.define("turbo-themes-picker", TurboThemesPicker);
  }

  // engine/src/index.ts
  var source2 = githubSource();
  var last = null;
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
      last = initial;
      applyAppearance(initial);
    }
    if (typeof window !== "undefined") watchSystemTheme(() => last ?? defaultLook());
    if (!subscribed) {
      subscribed = true;
      subscribe(() => {
        if (last) applyAppearance(last);
      });
    }
    const update = async () => {
      if (!source2) return { status: "failed", message: "Online updates are switched off in this app." };
      return checkForUpdates(source2);
    };
    if (o.autoUpdate !== false && source2 && typeof window !== "undefined") {
      const every = o.checkEveryMs ?? DEFAULT_EVERY;
      const run = () => {
        if (checkDue(every)) void update();
      };
      if (typeof requestIdleCallback === "function") requestIdleCallback(run, { timeout: 5e3 });
      else setTimeout(run, 2e3);
      window.addEventListener("online", run);
    }
    const engine = {
      apply(a) {
        last = a;
        applyAppearance(a);
        if (persisting) safeSet(storageKey("appearance"), JSON.stringify(a));
        appearanceListeners.forEach((fn) => fn(a));
      },
      appearance: () => last ?? defaultLook(),
      preview(a) {
        const t = a ?? last;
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
          const out = [];
          for (const p of listPacks()) out.push(await installPack({ repo: p.repo, ref: p.ref, dir: p.dir }, currentBundle().catalog));
          reinstall();
          return out;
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
