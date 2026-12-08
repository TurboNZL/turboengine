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
  var builtin_default = { "manifest": { "apiVersion": 2, "hash": "7l0xks52r9", "built": "2026-12-08T10:32:56.039Z", "files": { "catalog": "themes.json", "css": "themes.css" } }, "catalog": { "apiVersion": 2, "palettes": [{ "id": "turbomusic", "label": "TurboMusic Dark", "mode": "dark", "bg": [270, 20, 7], "primary": [271, 91, 65], "motif": "waves", "group": "own", "pair": "turbomusic-light", "note": "TurboMusic's own look, dark: the logo's purple note on near-black", "order": 2 }, { "id": "turbopantry", "label": "TurboPantry Dark", "mode": "dark", "bg": [200, 22, 9], "primary": [11, 84, 64], "motif": "dots", "group": "own", "pair": "turbopantry-light", "note": "TurboPantry's own look, dark: deep enamel blue-slate with a tomato-coral accent (chosen to be easy on the eyes in a kitchen at night, not copied from the logo)", "order": 4 }, { "id": "turbomusic-light", "label": "TurboMusic Light", "mode": "light", "bg": [270, 30, 97], "primary": [271, 81, 53], "motif": "waves", "group": "own", "pair": "turbomusic", "note": "TurboMusic's own look, light", "order": 22 }, { "id": "turbopantry-light", "label": "TurboPantry Light", "mode": "light", "bg": [38, 42, 96], "primary": [9, 72, 44], "motif": "dots", "group": "own", "pair": "turbopantry", "note": "TurboPantry's own look, light: warm linen paper with a deep tomato accent", "order": 24 }, { "id": "amoled", "label": "AMOLED black", "mode": "dark", "bg": [0, 0, 0], "primary": [190, 90, 50], "motif": "stars", "step": 1.4, "group": "colour", "order": 130 }, { "id": "mocha", "label": "Mocha", "mode": "dark", "bg": [240, 21, 11], "primary": [267, 84, 78], "fg": "226 64% 88%", "mutedFg": "228 24% 72%", "motif": "hills", "step": 1.1, "group": "colour", "order": 160 }, { "id": "pipboy", "label": "Pip-Boy Green", "mode": "dark", "bg": "#04150a", "primary": "#35ff74", "onPrimary": "141 68% 5%", "fg": "#35ff74", "mutedFg": "#1fb350", "motif": "grid", "overrides": { "card": "#072214", "secondary": "#0a2e1a", "muted": "#0a2e1a", "accent": "#0f3d22", "border": "#12652f", "input": "#0a2e1a" }, "group": "inspired", "order": 380 }, { "id": "zune", "label": "Zune Orange", "mode": "dark", "bg": "#000000", "primary": "#ee4d22", "onPrimary": "0 0% 100%", "fg": "#ffffff", "mutedFg": "#9a9a9a", "motif": "waves", "overrides": { "card": "#0f0f0f", "secondary": "#1a1a1a", "muted": "#1a1a1a", "accent": "#2a2a2a", "border": "#262626", "input": "#1d1d1d" }, "group": "inspired", "order": 410 }, { "id": "material", "label": "Material You", "mode": "light", "bg": "#fef7ff", "primary": "#6750a4", "fg": "#1d1b20", "mutedFg": "#49454f", "motif": "dots", "overrides": { "card": "#f7f2fa", "secondary": "#e8def8", "muted": "#ece6f0", "accent": "#e8def8", "border": "#cac4d0", "input": "#79747e" }, "group": "platform", "order": 510 }, { "id": "material-dark", "label": "Material You Dark", "mode": "dark", "bg": "#141218", "primary": "#d0bcff", "onPrimary": "#381e72", "fg": "#e6e0e9", "mutedFg": "#cac4d0", "motif": "dots", "overrides": { "card": "#211f26", "secondary": "#4a4458", "muted": "#2b2930", "accent": "#4a4458", "border": "#49454f", "input": "#938f99" }, "group": "platform", "order": 520 }, { "id": "genius-dark", "label": "Genius Night", "mode": "dark", "bg": "#0a0a0a", "primary": "#ffff64", "onPrimary": "0 0% 0%", "fg": "#ffffff", "mutedFg": "#a0a0a0", "motif": "dots", "overrides": { "card": "#141414", "secondary": "#1e1e1e", "muted": "#1e1e1e", "accent": "#2a2a2a", "border": "#2c2c2c", "input": "#ffffff" }, "group": "inspired", "order": 540 }, { "id": "spotify", "label": "Spotify", "mode": "dark", "bg": "#000000", "primary": "#1ed760", "onPrimary": "0 0% 0%", "fg": "#ffffff", "mutedFg": "#b3b3b3", "motif": "waves", "overrides": { "card": "#121212", "secondary": "#1f1f1f", "muted": "#1f1f1f", "accent": "#2a2a2a", "border": "#2a2a2a", "input": "#242424" }, "group": "inspired", "order": 550 }, { "id": "ytmusic", "label": "YouTube Music", "mode": "dark", "bg": "#0f0f0f", "primary": "#ff0033", "onPrimary": "0 0% 100%", "fg": "#f1f1f1", "mutedFg": "#aaaaaa", "motif": "rays", "overrides": { "card": "#0f0f0f", "secondary": "#272727", "muted": "#272727", "accent": "#3f3f3f", "border": "#303030", "input": "#121212" }, "group": "inspired", "order": 560 }], "styles": [{ "id": "liquid", "label": "Liquid Glass", "description": "Apple's Liquid Glass: translucent floating bars that bend the light behind them, rim highlights, springy press and morphing menus.", "font": "SF Pro", "matching": { "light": "turbomusic-light", "dark": "turbomusic" }, "effects": ["liquid-glass"], "order": 120 }, { "id": "holo", "label": "Wired", "description": "Ice Cream Sandwich to KitKat: black and cyan, square flat controls, an action bar with a blue rule, underlined tabs and fields, blue-titled dialogs in Roboto.", "font": "Roboto", "matching": { "light": "amoled", "dark": "amoled" }, "fonts": [{ "package": "roboto", "weights": [400, 500, 700] }], "order": 130 }, { "id": "zune", "label": "Groove", "description": "Black with huge light lowercase titles, boxless content, white outlined controls and one orange accent that marks where you are.", "font": "Segoe UI Light", "matching": { "light": "zune", "dark": "zune" }, "fonts": [{ "package": "open-sans", "weights": [300] }], "order": 230 }, { "id": "spotify", "label": "Jam", "description": "Black canvas with floating rounded dark panels, bold muted navigation, green pill buttons, tiles that lighten on hover and a white round play button.", "font": "Figtree", "matching": { "light": "spotify", "dark": "spotify" }, "fonts": [{ "package": "albert-sans", "weights": [400, 500, 600, 700, 800] }], "order": 280 }, { "id": "ytmusic", "label": "Play", "description": "Flat near-black pages, pill chips and search, rounded thumbnails, a rounded grey highlight on the current page and a red progress bar.", "font": "Roboto", "matching": { "light": "ytmusic", "dark": "ytmusic" }, "fonts": [{ "package": "roboto", "weights": [400, 500, 700] }], "order": 290 }, { "id": "expressive", "label": "Expressive", "description": "Material 3 Expressive: oversized rounded shapes that squash to a square on press, springy motion, chunky controls, bold type and strong tonal colour in Roboto Flex-style weights.", "font": "Roboto", "matching": { "light": "material", "dark": "material-dark" }, "fonts": [{ "package": "roboto", "weights": [400, 500, 700] }], "order": 330 }], "config": { "defaults": { "theme": "turbomusic", "ui": "liquid" }, "system": { "dark": "turbomusic", "light": "turbomusic-light" }, "choices": { "theme": [{ "id": "system", "label": "System", "note": "Follows your device" }], "ui": [] }, "fallbackDevice": { "name": "Liquid Glass", "ui": "liquid", "light": "turbomusic-light", "dark": "turbomusic" }, "devices": [] } }, "css": `[data-ui=liquid]{--wf-order: -1}[data-ui=liquid] .bt-wf{padding-left:.75rem}[data-ui=liquid] .bt-wf-title{text-align:center;margin-right:3.6rem}[data-ui=liquid] .bt-wf-btns{gap:8px}[data-ui=liquid] .bt-wf-close{order:-1}[data-ui=liquid] .bt-wf-btn{--wf-r: 9999px;position:relative;width:12px;height:12px;padding:0;color:transparent;--wf-glyph: #995700;--wf-border: .5px solid #e1a73e;--wf-bg: #febc2e;--wf-hover: #febc2e;--wf-active: #c49a22}[data-ui=liquid] .bt-wf-btn[aria-label=Maximise],[data-ui=liquid] .bt-wf-btn[aria-label=Restore]{--wf-glyph: #006500;--wf-border: .5px solid #2dac2f;--wf-bg: #28c840;--wf-hover: #28c840;--wf-active: #1f9a30}[data-ui=liquid] .bt-wf-close{--wf-glyph: #4d0000;--wf-border: .5px solid #e2463f;--wf-bg: #ff5f57;--wf-close-hover: #ff5f57;--wf-close-active: #bf4943}[data-ui=liquid] .bt-wf-btn svg{display:none}[data-ui=liquid] .bt-wf-btn:after{content:"";position:absolute;inset:0;margin:auto;width:8px;height:8px;background:var(--wf-glyph);opacity:0;transition:opacity .08s;-webkit-mask:var(--glyph) center / contain no-repeat;mask:var(--glyph) center / contain no-repeat}[data-ui=liquid] .bt-wf-btns:hover .bt-wf-btn:after,[data-ui=liquid] .bt-wf-btns:focus-within .bt-wf-btn:after{opacity:.85}[data-ui=liquid] .bt-wf-btn{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M1 4h6' stroke='%23000' stroke-width='1.2' stroke-linecap='round'/%3E%3C/svg%3E")}[data-ui=liquid] .bt-wf-close{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M1.3 1.3l5.4 5.4M6.7 1.3L1.3 6.7' stroke='%23000' stroke-width='1.2' stroke-linecap='round'/%3E%3C/svg%3E")}[data-ui=liquid] .bt-wf-btn[aria-label=Maximise]{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M.8 .8h3.6L.8 4.4zM7.2 7.2H3.6l3.6-3.6z'/%3E%3C/svg%3E")}[data-ui=liquid] .bt-wf-btn[aria-label=Restore]{--glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath d='M1 4.2h2.8V1.4zM7 3.8H4.2v2.8z'/%3E%3C/svg%3E")}[data-ui=liquid]{--radius: 22px;--ctl-r: 9999px;--card-r: 24px;--win-r: 34px;--menu-r: 24px;--nav-r: 18px;--in-r: 14px;--in-px: .9rem;--font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Inter", system-ui, sans-serif;--dur: .18s;--ease: cubic-bezier(.32, .72, 0, 1);--spring: cubic-bezier(.34, 1.56, .64, 1);--lg-fill: hsl(var(--surface) / .34);--lg-fill-strong: hsl(var(--surface) / .6);--lg-window-fill: hsl(var(--surface) / .95);--lg-sheen: linear-gradient(140deg, rgb(255 255 255 / .14), rgb(255 255 255 / .015) 44%, rgb(255 255 255 / .06));--lg-shadow: 0 12px 38px rgb(0 0 0 / .36), 0 2px 8px rgb(0 0 0 / .24);--lg-rim: inset 0 0 0 .5px rgb(255 255 255 / .14);--lg-blur: 14px;--lg-blur-sm: 8px;--lg-sat: 1.7;--lg-bright: 1.05;--lg-dim: transparent;--lg-hover: rgb(255 255 255 / .12);--lg-press: rgb(255 255 255 / .2);--btn-fg: inherit;--btn-weight: 600;--in-bg: hsl(var(--raised) / .5);--in-border: .5px solid rgb(255 255 255 / .14);--in-shadow: inset 0 1px 2px rgb(0 0 0 / .18);--in-hover-border: rgb(255 255 255 / .28);--in-focus-border: hsl(var(--accent));--in-focus-shadow: 0 0 0 4px hsl(var(--accent) / .32);--card-bg: hsl(var(--surface) / .46);--card-border: .5px solid rgb(255 255 255 / .1);--card-shadow: 0 6px 24px rgb(0 0 0 / .16);--backdrop: rgb(0 0 0 / .34);--dialog-anim: lg-open .38s cubic-bezier(.22, 1, .36, 1) both;--menu-anim: lg-menu .3s cubic-bezier(.22, 1, .36, 1) both;--tb-bg: transparent;--tb-border: 0 solid transparent;--tb-pad: 1.2rem 1.5rem .4rem;--tb-size: 1.2rem;--tb-weight: 700;--close-size: 2rem;--close-pad: 0;--close-bg: rgb(255 255 255 / .13);--close-r: 9999px;--close-hover-bg: rgb(255 255 255 / .24);--bar-border: .5px solid rgb(255 255 255 / .1);--row-hover: rgb(255 255 255 / .07);--row-current: hsl(var(--accent) / .16);--nav-hover-bg: rgb(255 255 255 / .08);--nav-active-fg: hsl(var(--fg));--rng-appearance: none;--rng-h: 6px;--rng-track: rgb(255 255 255 / .2);--rng-fill: hsl(var(--accent));--rng-tw: 1.75rem;--rng-th: 1.1rem;--rng-tr: 9999px;--rng-thumb: linear-gradient(#fff, #eceef4);--rng-ts: 0 2px 8px rgb(0 0 0 / .4), inset 0 0 0 .5px rgb(0 0 0 / .1);--chk-size: 1.2rem;--chk-r: 7px;--chk-border: .5px solid rgb(255 255 255 / .3);--chk-bg: linear-gradient(140deg, rgb(255 255 255 / .2), rgb(255 255 255 / .06));--chk-shadow: inset 0 .5px 0 rgb(255 255 255 / .4), 0 1px 3px rgb(0 0 0 / .25);--chk-on-bg: linear-gradient(140deg, hsl(var(--accent) / .95), hsl(var(--accent) / .7));--chk-on-border: hsl(var(--accent) / .6);--chk-focus: 0 0 0 4px hsl(var(--accent) / .32)}[data-ui=liquid][data-mode=light]{--lg-fill: hsl(var(--surface) / .46);--lg-fill-strong: hsl(var(--surface) / .74);--lg-window-fill: hsl(var(--surface) / .95);--lg-sheen: linear-gradient(140deg, rgb(255 255 255 / .6), rgb(255 255 255 / .1) 46%, rgb(255 255 255 / .32));--lg-shadow: 0 12px 34px rgb(40 52 90 / .2), 0 1px 5px rgb(40 52 90 / .14);--lg-rim: inset 0 0 0 .5px rgb(255 255 255 / .75), inset 0 0 0 1px rgb(40 52 90 / .07);--lg-sat: 1.9;--lg-bright: 1.04;--lg-hover: rgb(255 255 255 / .5);--lg-press: rgb(255 255 255 / .75);--in-bg: hsl(var(--surface) / .55);--in-border: .5px solid rgb(0 0 0 / .1);--in-shadow: inset 0 1px 2px rgb(40 52 90 / .1);--in-hover-border: rgb(0 0 0 / .22);--card-bg: hsl(var(--surface) / .62);--card-border: .5px solid rgb(255 255 255 / .7);--card-shadow: 0 6px 22px rgb(40 52 90 / .12);--backdrop: rgb(20 28 50 / .28);--close-bg: rgb(0 0 0 / .07);--close-hover-bg: rgb(0 0 0 / .14);--bar-border: .5px solid rgb(0 0 0 / .08);--row-hover: rgb(0 0 0 / .05);--nav-hover-bg: rgb(0 0 0 / .05);--rng-track: rgb(0 0 0 / .14);--rng-thumb: linear-gradient(#fff, #f4f5f9);--chk-border: .5px solid rgb(0 0 0 / .25);--chk-bg: linear-gradient(140deg, #fff, rgb(255 255 255 / .5))}html[data-glass=clear][data-ui=liquid]{--lg-fill: hsl(var(--surface) / .05);--lg-fill-strong: hsl(var(--surface) / .2);--lg-window-fill: hsl(var(--surface) / .62);--lg-blur: 2px;--lg-blur-sm: 1px;--lg-sat: 1.25;--lg-bright: 1;--lg-dim: rgb(0 0 0 / .22)}html[data-glass=clear][data-ui=liquid][data-mode=light]{--lg-dim: rgb(0 0 0 / .12)}html.lg-inactive[data-ui=liquid]{--lg-sat: 1.05;--lg-blur: 12px;--lg-shadow: 0 6px 18px rgb(0 0 0 / .18)}html.lg-inactive[data-ui=liquid] .bt-shell{opacity:.86}html[data-ui=liquid]:not([data-wallpaper=on]) body{background-color:hsl(var(--bg));background-attachment:fixed;background-image:radial-gradient(60rem 40rem at 6% -8%,hsl(var(--accent) / .4),transparent 62%),radial-gradient(52rem 38rem at 98% 6%,hsl(var(--top) / .3),transparent 60%),radial-gradient(56rem 40rem at 62% 112%,hsl(var(--bad) / .18),transparent 62%),radial-gradient(40rem 30rem at 30% 60%,hsl(var(--good) / .1),transparent 60%)}html[data-ui=liquid][data-mode=light]:not([data-wallpaper=on]) body{background-image:radial-gradient(60rem 40rem at 6% -8%,hsl(var(--accent) / .46),transparent 62%),radial-gradient(52rem 38rem at 98% 6%,hsl(var(--top) / .38),transparent 60%),radial-gradient(56rem 40rem at 62% 112%,hsl(var(--bad) / .22),transparent 62%),radial-gradient(40rem 30rem at 30% 60%,hsl(var(--good) / .16),transparent 60%)}:is(html,div)[data-ui=liquid] .bt-side,:is(html,div)[data-ui=liquid] .bt-player,:is(html,div)[data-ui=liquid] .bt-tabbar,:is(html,div)[data-ui=liquid] .bt-menu,:is(html,div)[data-ui=liquid] .bt-window{background:var(--lg-spec, none) center / 100% 100% no-repeat,var(--lg-sheen),var(--lg-fill);-webkit-backdrop-filter:blur(var(--lg-blur)) saturate(var(--lg-sat));backdrop-filter:blur(var(--lg-blur)) var(--lg-filter, saturate(1)) saturate(var(--lg-sat)) brightness(var(--lg-bright));border:0;box-shadow:var(--lg-shadow),var(--lg-rim),inset 0 0 0 999px var(--lg-dim)}:is(html,div)[data-ui=liquid] .bt-window{background:var(--lg-spec, none) center / 100% 100% no-repeat,var(--lg-sheen),var(--lg-window-fill, var(--lg-fill-strong));box-shadow:0 30px 80px #00000073,0 4px 14px #00000040,var(--lg-rim),inset 0 0 0 999px var(--lg-dim)}:is(html,div)[data-ui=liquid] .bt-backdrop{animation:bt-fade .3s ease-out both}:is(html,div)[data-ui=liquid] .bt-menu{padding:6px;background:var(--lg-spec, none) center / 100% 100% no-repeat,var(--lg-sheen),var(--lg-fill-strong)}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem],[role=option]){width:100%;border-radius:calc(var(--menu-r) - 8px);padding-inline:.8rem}:is(html,div)[data-ui=liquid] .bt-menu :is([role=menuitem]:hover:not(:disabled),[role=menuitem]:focus-visible,[role=option]:hover:not(:disabled),[role=option].bt-select-hi){background:radial-gradient(circle at var(--mx, 50%) var(--my, 50%),var(--lg-press),var(--lg-hover) 70%);color:inherit;box-shadow:inset 0 0 0 .5px #ffffff2e}:is(html,div)[data-ui=liquid] .bt-window .bt-body{background:none}:is(html,div)[data-ui=liquid] .bt-footer{border-top:var(--bar-border)}:is(html,div)[data-ui=liquid] .bt-side.bt-shell{margin:12px 0 12px 12px;border-radius:30px;padding:12px;animation:lg-bar-in .42s var(--ease) both}:is(html,div)[data-ui=liquid] .bt-player.bt-shell{position:fixed;z-index:30;left:12px;right:12px;bottom:12px;border-radius:30px;overflow:hidden}:is(html,div)[data-ui=liquid] .bt-player.bt-shell>div:last-child{padding-block:.4rem}:is(html,div)[data-ui=liquid] .bt-tabbar.bt-shell{position:fixed;z-index:31;left:12px;right:12px;bottom:12px;border-radius:9999px;padding:4px 6px}:is(html,div)[data-ui=liquid] .bt-tab{position:relative;z-index:1;border-radius:9999px;transition:color var(--dur) var(--ease)}:is(html,div)[data-ui=liquid] .bt-tab[aria-current=page]{background:none}:is(html,div)[data-ui=liquid] .bt-ind{display:block;position:absolute;left:0;top:0;z-index:0;pointer-events:none;width:var(--ind-w, 0);height:var(--ind-h, 0);opacity:var(--ind-o, 0);transform:translate3d(var(--ind-x, 0),var(--ind-y, 0),0);border-radius:var(--nav-r);background:var(--lg-sheen),#ffffff21;box-shadow:inset 0 0 0 .5px #ffffff3d,0 2px 10px #00000024;will-change:transform}:is(html,div)[data-ui=liquid] [data-ind-ready]>.bt-ind{transition:transform .42s cubic-bezier(.22,1,.36,1),width .46s var(--spring),height .46s var(--spring),opacity .16s ease}:is(html,div)[data-ui=liquid] .bt-tabbar .bt-ind{border-radius:9999px}[data-ui=liquid][data-mode=light] .bt-ind{background:var(--lg-sheen),#ffffffbf;box-shadow:inset 0 0 0 .5px #0000000f,0 2px 10px #28345a24}@media(min-width:768px){:is(html,div)[data-ui=liquid] .bt-player.bt-shell{left:calc(14rem + 24px)}}@media(max-width:767.98px){:is(html,div)[data-ui=liquid] .bt-player.bt-shell{bottom:calc(12px + 3.9rem)}}:is(html,div)[data-ui=liquid] main{padding-bottom:1.5rem}:is(html,div)[data-ui=liquid] main.has-player{padding-bottom:7.25rem}@media(max-width:767.98px){:is(html,div)[data-ui=liquid] main{padding-bottom:6rem}:is(html,div)[data-ui=liquid] main.has-player{padding-bottom:11.75rem}}:is(html,div)[data-ui=liquid] .bt-top.bt-shell{background:none;border:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;isolation:isolate}:is(html,div)[data-ui=liquid] .bt-scrim{display:block;position:fixed;z-index:5;left:0;right:0;top:0;height:5.25rem;pointer-events:none;background:linear-gradient(hsl(var(--bg) / .7),hsl(var(--bg) / 0));-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);-webkit-mask-image:linear-gradient(#000 55%,transparent);mask-image:linear-gradient(#000 55%,transparent)}:is(html,div)[data-ui=liquid][data-mode=light] .bt-scrim,[data-mode=light] [data-ui=liquid] .bt-scrim{background:linear-gradient(#ffffff80,#fff0)}:is(html,div)[data-ui=liquid] .bt-side.bt-shell{position:relative;z-index:6}:is(html,div)[data-ui=liquid] .bt-top .input{border-radius:9999px;border:0;padding-block:.55rem;background:var(--lg-sheen),var(--lg-fill);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:var(--lg-shadow),var(--lg-rim)}:is(html,div)[data-ui=liquid] .bt-top .input:focus{box-shadow:var(--lg-shadow),0 0 0 4px hsl(var(--accent) / .32)}:is(html,div)[data-ui=liquid] .btn,:is(html,div)[data-ui=liquid] .btn:hover,:is(html,div)[data-ui=liquid] .btn:active{--lg-btn-fill: var(--lg-fill);background:var(--lg-sheen),var(--lg-btn-fill);border:0;color:inherit;text-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:0 3px 12px #00000029,var(--lg-rim);transition:transform .36s var(--spring),box-shadow .24s var(--ease)}:is(html,div)[data-ui=liquid] .btn:not(.absolute):not(.fixed){position:relative;isolation:isolate}:is(html,div)[data-ui=liquid] .btn:before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;opacity:0;background:radial-gradient(circle at var(--mx, 50%) var(--my, 50%),rgb(255 255 255 / .5),rgb(255 255 255 / .12) 55%,transparent 80%);transition:opacity .26s var(--ease)}:is(html,div)[data-ui=liquid] .btn:hover:before{opacity:.55}:is(html,div)[data-ui=liquid] .btn:active:before{opacity:1;transition-duration:90ms}:is(html,div)[data-ui=liquid] .btn:active{transform:scale(.93);transition:transform .1s ease-out,box-shadow .14s;box-shadow:0 1px 4px #0003,var(--lg-rim)}:is(html,div)[data-ui=liquid] .btn:focus-visible{outline:none;box-shadow:0 0 0 4px hsl(var(--accent) / .4),var(--lg-rim)}:is(html,div)[data-ui=liquid] .btn.btn-accent,:is(html,div)[data-ui=liquid] .btn.btn-accent:hover,:is(html,div)[data-ui=liquid] .btn.btn-accent:active{--lg-btn-fill: linear-gradient(160deg, hsl(var(--accent) / .92), hsl(var(--accent) / .66));color:hsl(var(--accent-fg));box-shadow:0 4px 16px hsl(var(--accent) / .35),0 1px 3px #0003,var(--lg-rim)}:is(html,div)[data-ui=liquid] .btn.btn-ghost:not(:hover):not(:focus-visible):not(:active){background:none;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}:is(html,div)[data-ui=liquid] .btn:disabled{opacity:.4}:is(html,div)[data-ui=liquid] .bt-nav,:is(html,div)[data-ui=liquid] .bt-nav:hover{transition:background-color var(--dur) var(--ease),transform .42s var(--spring)}:is(html,div)[data-ui=liquid] .bt-nav:active{transform:scale(.96)}:is(html,div)[data-ui=liquid] .bt-nav{position:relative;z-index:1}:is(html,div)[data-ui=liquid] .bt-nav[aria-current=page]{background:none;box-shadow:none}:is(html,div)[data-ui=liquid] .bt-range::-webkit-slider-thumb{transition:transform .36s var(--spring)}:is(html,div)[data-ui=liquid] .bt-range:active::-webkit-slider-thumb{transform:scale(1.14)}:is(html,div)[data-ui=liquid] .card{background:var(--lg-sheen),var(--card-bg);border:0;box-shadow:var(--card-shadow),var(--lg-rim),inset 0 .5px #ffffff4d;-webkit-backdrop-filter:none;backdrop-filter:none}:is(html,div)[data-ui=liquid] .card .card{background:var(--lg-sheen),hsl(var(--surface) / .3);-webkit-backdrop-filter:none;backdrop-filter:none}:is(html,div)[data-ui=liquid] textarea.input{border-radius:18px}:is(html,div)[data-ui=liquid] .chip{background:#ffffff1a;box-shadow:inset 0 0 0 .5px #ffffff1f}[data-ui=liquid][data-mode=light] .chip{background:#0000000d;box-shadow:inset 0 0 0 .5px #0000000f}html[data-ui=liquid] ::selection{background:hsl(var(--accent) / .4)}@media(prefers-reduced-transparency:reduce){[data-ui=liquid]{--lg-fill: hsl(var(--surface) / .96);--lg-fill-strong: hsl(var(--surface));--lg-sheen: none;--card-bg: hsl(var(--surface))}:is(html,div)[data-ui=liquid] .bt-side,:is(html,div)[data-ui=liquid] .bt-player,:is(html,div)[data-ui=liquid] .bt-tabbar,:is(html,div)[data-ui=liquid] .bt-menu,:is(html,div)[data-ui=liquid] .bt-window,:is(html,div)[data-ui=liquid] .btn,:is(html,div)[data-ui=liquid] .card,:is(html,div)[data-ui=liquid] .bt-top .input,:is(html,div)[data-ui=liquid] .bt-backdrop{-webkit-backdrop-filter:none;backdrop-filter:none}}[data-ui=liquid]{--player-in: lg-bar-in .42s var(--ease) both;--player-out: lg-bar-out .26s cubic-bezier(.5, 0, .75, 0) both;--player-ms: .26s;--pop-out: lg-menu-out .2s cubic-bezier(.5, 0, .75, 0) both;--pop-ms: .2s}[data-ui=liquid]{--page-in: bt-page-glass .34s cubic-bezier(.22, 1, .36, 1) backwards}:is(html,div)[data-ui=liquid] .bt-cover[data-kind=artist]{border-radius:min(30px,28%)!important}@keyframes lg-open{0%{opacity:0;transform:scale(.72);-webkit-backdrop-filter:none;backdrop-filter:none}38%{opacity:1}68%{transform:scale(1.018)}99%{-webkit-backdrop-filter:none;backdrop-filter:none}to{opacity:1;transform:none;-webkit-backdrop-filter:blur(var(--lg-blur)) saturate(var(--lg-sat));backdrop-filter:blur(var(--lg-blur)) var(--lg-filter, saturate(1)) saturate(var(--lg-sat)) brightness(var(--lg-bright))}}@keyframes lg-menu{0%{opacity:0;transform:scale(.6)}30%{opacity:1}70%{transform:scale(1.012)}to{opacity:1;transform:none}}@keyframes lg-pill{0%{transform:scale(.82);opacity:.2}60%{transform:scale(1.04);opacity:1}to{transform:none}}@keyframes lg-bar-out{0%{opacity:1;transform:none}to{opacity:0;transform:translateY(18px) scale(.97)}}@keyframes lg-bar-in{0%{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}@keyframes lg-menu-out{0%{opacity:1;transform:none}to{opacity:0;transform:scale(.7)}}@keyframes bt-page-glass{0%{opacity:0}to{opacity:1}}:is(html,div)[data-ui=liquid] .bt-menu[data-lens-pending]{visibility:hidden!important;animation-play-state:paused!important}html:is([data-glass=real],[data-glass=water])[data-ui=liquid]{--lg-fill: hsl(var(--surface) / .16);--lg-fill-strong: hsl(var(--surface) / .42);--lg-window-fill: hsl(var(--surface) / .93);--lg-blur: 7px;--lg-blur-sm: 4px;--lg-sat: 2.3;--lg-bright: 1.14;--lg-sheen: linear-gradient(150deg, rgb(255 255 255 / .3), rgb(255 255 255 / .04) 38%, rgb(255 255 255 / .015) 62%, rgb(255 255 255 / .16));--lg-rim: inset 1.2px 1.2px 0 rgb(255 255 255 / .5), inset -1px -1px 0 rgb(255 255 255 / .2), inset 0 0 0 .5px rgb(255 255 255 / .3), inset 0 0 22px rgb(255 255 255 / .07);--lg-shadow: 0 18px 46px rgb(0 0 0 / .42), 0 3px 10px rgb(0 0 0 / .26);--card-bg: hsl(var(--surface) / .38)}html:is([data-glass=real],[data-glass=water])[data-ui=liquid][data-mode=light]{--lg-fill: hsl(var(--surface) / .22);--lg-fill-strong: hsl(var(--surface) / .55);--lg-window-fill: hsl(var(--surface) / .94);--lg-sat: 2.2;--lg-bright: 1.06;--lg-sheen: linear-gradient(150deg, rgb(255 255 255 / .75), rgb(255 255 255 / .12) 40%, rgb(255 255 255 / .05) 62%, rgb(255 255 255 / .5));--lg-rim: inset 1.2px 1.2px 0 rgb(255 255 255 / .95), inset -1px -1px 0 rgb(255 255 255 / .5), inset 0 0 0 .5px rgb(255 255 255 / .8), inset 0 0 0 1px rgb(40 52 90 / .08);--lg-shadow: 0 16px 42px rgb(40 52 90 / .24), 0 2px 8px rgb(40 52 90 / .16);--card-bg: hsl(var(--surface) / .5)}html:is([data-glass=real],[data-glass=water])[data-ui=liquid]:not([data-wallpaper=on]) body{background-image:radial-gradient(46rem 34rem at 4% -6%,oklch(from hsl(var(--accent)) .6 .24 h / .72),transparent 64%),radial-gradient(40rem 32rem at 100% 4%,oklch(from hsl(var(--accent)) .66 .2 calc(h + 70) / .55),transparent 62%),radial-gradient(44rem 34rem at 70% 108%,oklch(from hsl(var(--accent)) .62 .22 calc(h - 70) / .5),transparent 64%),radial-gradient(30rem 24rem at 24% 62%,oklch(from hsl(var(--accent)) .7 .16 calc(h + 150) / .28),transparent 62%)}html:is([data-glass=real],[data-glass=water])[data-ui=liquid][data-mode=light]:not([data-wallpaper=on]) body{background-image:radial-gradient(46rem 34rem at 4% -6%,oklch(from hsl(var(--accent)) .82 .17 h / .85),transparent 64%),radial-gradient(40rem 32rem at 100% 4%,oklch(from hsl(var(--accent)) .86 .14 calc(h + 70) / .7),transparent 62%),radial-gradient(44rem 34rem at 70% 108%,oklch(from hsl(var(--accent)) .84 .15 calc(h - 70) / .6),transparent 64%),radial-gradient(30rem 24rem at 24% 62%,oklch(from hsl(var(--accent)) .9 .1 calc(h + 150) / .4),transparent 62%)}html:is([data-glass=real],[data-glass=water]) :is(html,div)[data-ui=liquid] .btn:not(.btn-accent){background:linear-gradient(180deg,#ffffff42,#ffffff0a 60%),var(--lg-sheen),var(--lg-btn-fill)}html:is([data-glass=real],[data-glass=water])[data-ui=liquid] .bt-side .bt-nav:not([aria-current=page]){color:hsl(var(--fg) / .92)}:is(html,div)[data-ui=liquid] .bt-range{--rng-h: 8px;--rng-track: rgb(255 255 255 / .15)}:is(html,div)[data-ui=liquid] .bt-range::-webkit-slider-runnable-track{box-shadow:inset 0 1px 2.5px #00000061,inset 0 -1px #fff3}:is(html,div)[data-ui=liquid] .bt-range::-webkit-slider-thumb{background:linear-gradient(180deg,#ffffffc7,#ffffff57);-webkit-backdrop-filter:blur(3px) saturate(1.9) brightness(1.12);backdrop-filter:blur(3px) saturate(1.9) brightness(1.12);border:1px solid rgb(255 255 255 / .7);box-shadow:0 4px 12px #00000057,inset 0 1.5px #fffffff2,inset 0 -2px 5px #ffffff47,inset 1.5px 0 2px #fff6,inset -1.5px 0 2px #fff6;transition:transform .38s var(--spring),background .22s var(--ease),box-shadow .22s var(--ease)}:is(html,div)[data-ui=liquid] .bt-range:active::-webkit-slider-thumb{transform:scale(1.4,1.3);background:linear-gradient(180deg,#ffffff4d,#ffffff1a);-webkit-backdrop-filter:blur(.5px) saturate(2.3) brightness(1.3);backdrop-filter:blur(.5px) saturate(2.3) brightness(1.3);box-shadow:0 6px 18px #0000004d,inset 0 1.5px #ffffffe6,inset 0 -2px 6px #ffffff59,inset 0 0 0 1px #ffffff80}:is(html,div)[data-ui=liquid] .bt-range::-moz-range-thumb{background:linear-gradient(180deg,#ffffffc7,#ffffff57);border:1px solid rgb(255 255 255 / .7)}:is(html,div)[data-ui=liquid] :is([tabindex="-1"],.bt-popover,.bt-menu,.bt-window,.bt-shell):focus{outline:none}:is(html,div)[data-ui=liquid] :focus-visible{outline:2px solid hsl(var(--accent) / .75);outline-offset:2px}html[data-glass=real][data-ui=liquid]{--lg-sheen: radial-gradient(120% 70% at 12% -12%, rgb(255 255 255 / .26), transparent 56%), radial-gradient(90% 60% at 102% 112%, hsl(var(--accent) / .24), transparent 62%), linear-gradient(118deg, transparent 42%, rgb(255 255 255 / .045) 48%, transparent 54%), linear-gradient(140deg, rgb(255 255 255 / .12), rgb(255 255 255 / .015) 44%, rgb(255 255 255 / .05))}html[data-glass=real][data-ui=liquid][data-mode=light]{--lg-sheen: radial-gradient(120% 70% at 12% -12%, rgb(255 255 255 / .7), transparent 56%), radial-gradient(90% 60% at 102% 112%, hsl(var(--accent) / .16), transparent 62%), linear-gradient(118deg, transparent 42%, rgb(255 255 255 / .14) 48%, transparent 54%), linear-gradient(140deg, rgb(255 255 255 / .5), rgb(255 255 255 / .08) 46%, rgb(255 255 255 / .28))}html[data-glass=real][data-ui=liquid]{--lg-shadow: 0 1px 2px rgb(0 0 0 / .3), 0 8px 18px rgb(0 0 0 / .26), 0 26px 60px rgb(0 0 0 / .34);--lg-thick: inset 0 -2px 4px rgb(0 0 0 / .16), inset 0 2px 3px rgb(255 255 255 / .12)}html[data-glass=real][data-ui=liquid][data-mode=light]{--lg-shadow: 0 1px 2px rgb(40 52 90 / .2), 0 8px 18px rgb(40 52 90 / .16), 0 24px 54px rgb(40 52 90 / .2);--lg-thick: inset 0 -2px 4px rgb(40 52 90 / .1), inset 0 2px 3px rgb(255 255 255 / .6)}html[data-glass=real][data-ui=liquid] :is(.bt-side,.bt-player,.bt-tabbar){box-shadow:var(--lg-rim),var(--lg-thick),var(--lg-shadow)}html[data-glass=real][data-ui=liquid] :is(.bt-menu,.bt-window){box-shadow:var(--lg-rim),var(--lg-thick),0 2px 4px #0000004d,0 14px 30px #0000004d,0 40px 90px #0006}html[data-ui=liquid][data-glass=water] [data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html[data-ui=liquid][data-glass=water] [data-glass-host][data-glass-ready]:before,html[data-ui=liquid][data-glass=water] [data-glass-host][data-glass-ready]:after{display:none!important}html[data-ui=liquid][data-glass=water] [data-glass-host][data-glass-tone=dark]{color:hsl(var(--fg))}[data-ui=holo] .bt-wf-close:is(:hover,:focus-visible){background:color-mix(in srgb,currentColor 22%,transparent);color:inherit}[data-ui=holo] .bt-wf-btn{--wf-r: 9999px;width:1.7rem;height:1.7rem}[data-ui=holo]{--page-in: bt-fade .12s linear backwards}[data-ui=holo]{--radius: 2px;--ctl-r: 2px;--card-r: 2px;--win-r: 2px;--menu-r: 2px;--nav-r: 0;--chip-r: 2px;--in-r: 0;--font: Roboto, "Noto Sans", "Droid Sans", "Segoe UI", system-ui, sans-serif;--title-font: var(--font);--dur: .15s;--ease: cubic-bezier(.4, 0, .2, 1);--btn-bg: color-mix(in srgb, hsl(var(--fg)) 14%, hsl(var(--surface)));--btn-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--btn-weight: 400;--btn-hover-bg: color-mix(in srgb, hsl(var(--fg)) 20%, hsl(var(--surface)));--btn-hover-border: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--btn-accent-bg: color-mix(in srgb, hsl(var(--fg)) 14%, hsl(var(--surface)));--btn-accent-fg: hsl(var(--fg));--btn-accent-border: 1px solid hsl(var(--accent));--btn-accent-border-color: hsl(var(--accent));--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--accent)) 25%, hsl(var(--surface)));--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--in-bg: transparent;--in-border: 0 solid transparent;--in-shadow: inset 0 -1px 0 color-mix(in srgb, hsl(var(--fg)) 45%, transparent);--in-hover-border: transparent;--in-focus-border: transparent;--in-focus-shadow: inset 0 -2px 0 hsl(var(--accent)), 0 1px 0 hsl(var(--accent) / .5);--in-px: .25rem;--card-bg: hsl(var(--surface));--card-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--backdrop: rgb(0 0 0 / .6);--win-bg: hsl(var(--surface));--win-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--win-shadow: 0 6px 24px rgb(0 0 0 / .6);--dialog-anim: bt-pop .16s cubic-bezier(.4, 0, .2, 1);--tb-bg: transparent;--tb-fg: hsl(var(--accent));--tb-border: 2px solid hsl(var(--accent));--tb-pad: .9rem 1.1rem .45rem;--tb-size: 1.35rem;--tb-weight: 300;--tb-justify: flex-start;--close-fg: hsl(var(--muted));--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--close-r: 2px;--close-margin: 0 0 0 auto;--bar-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--menu-bg: hsl(var(--surface));--menu-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 16%, transparent);--pop-shadow: 0 4px 12px rgb(0 0 0 / .55);--menu-anim: bt-fade .12s linear;--menu-hi-bg: color-mix(in srgb, hsl(var(--accent)) 35%, transparent);--menu-hi-fg: inherit;--side-bg: hsl(var(--bg));--top-bg: hsl(var(--surface));--top-shadow: inset 0 -2px 0 hsl(var(--accent));--player-bg: hsl(var(--surface));--player-shadow: inset 0 2px 0 hsl(var(--accent));--nav-hover-bg: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--nav-active-bg: color-mix(in srgb, hsl(var(--accent)) 14%, transparent);--nav-active-fg: hsl(var(--accent));--nav-active-shadow: inset 3px 0 0 hsl(var(--accent));--row-hover: color-mix(in srgb, hsl(var(--accent)) 16%, transparent);--row-current: color-mix(in srgb, hsl(var(--accent)) 24%, transparent);--panel-tb-fg: hsl(var(--accent));--panel-tb-margin: 0 0 .5rem;--panel-tb-pad: 0 0 .4rem;--panel-tb-bg: transparent;--chk-size: 1.2rem;--chk-r: 2px;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 55%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--accent));--chk-on-bg: transparent;--chk-on-border: hsl(var(--accent));--chk-on-fg: hsl(var(--accent));--chk-radio-on-bg: transparent;--chk-dot: hsl(var(--accent));--chk-focus: 0 0 0 3px hsl(var(--accent) / .3);--rng-appearance: none;--rng-h: 2px;--rng-r: 0;--rng-track: color-mix(in srgb, hsl(var(--fg)) 28%, transparent);--rng-fill: hsl(var(--accent));--rng-tw: .9rem;--rng-th: .9rem;--rng-tr: 9999px;--rng-thumb: hsl(var(--accent));--rng-ts: 0 0 0 6px hsl(var(--accent) / .25)}[data-ui=holo] .btn:active:not(:disabled){background:hsl(var(--accent));color:hsl(var(--accent-fg))}[data-ui=holo] .bt-titlebar svg{display:none}[data-ui=holo] .bt-tab[aria-current=page]{box-shadow:inset 0 -3px hsl(var(--accent))}[data-ui=holo] .bt-top .input{box-shadow:inset 0 -1px color-mix(in srgb,hsl(var(--fg)) 45%,transparent)}[data-ui=zune]{--radius: 0px;--ctl-r: 0px;--card-r: 0px;--win-r: 0px;--menu-r: 0px;--nav-r: 0px;--chip-r: 0px;--in-r: 0px;--font: "Segoe UI", "Open Sans", system-ui, sans-serif;--title-font: "Segoe UI Light", "Segoe UI", "Open Sans", system-ui, sans-serif;--dur: .18s;--ease: cubic-bezier(.1, .9, .2, 1);--btn-bg: transparent;--btn-fg: hsl(var(--fg));--btn-weight: 400;--btn-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 70%, transparent);--btn-shadow: none;--btn-hover-bg: color-mix(in srgb, hsl(var(--fg)) 16%, transparent);--btn-hover-border: hsl(var(--fg));--btn-hover-shadow: none;--btn-active-shadow: none;--btn-active-transform: scale(.97);--btn-accent-bg: hsl(var(--accent));--btn-accent-fg: hsl(var(--accent-fg));--btn-accent-border: 2px solid hsl(var(--accent));--btn-accent-border-color: hsl(var(--accent));--btn-accent-shadow: none;--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--accent)) 88%, white);--btn-accent-hover-shadow: none;--btn-accent-text-shadow: none;--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--in-bg: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--in-border: 2px solid transparent;--in-shadow: none;--in-hover-border: color-mix(in srgb, hsl(var(--fg)) 60%, transparent);--in-focus-border: hsl(var(--accent));--in-focus-shadow: none;--in-px: .75rem;--card-bg: transparent;--card-border: 0 solid transparent;--card-shadow: none;--backdrop: rgb(0 0 0 / .7);--win-bg: hsl(var(--surface));--win-border: 0 solid transparent;--win-shadow: 0 20px 60px rgb(0 0 0 / .7);--dialog-anim: bt-fade .2s ease-out;--tb-bg: transparent;--tb-fg: hsl(var(--fg));--tb-border: 0 solid transparent;--tb-pad: 1rem 1.4rem .4rem;--tb-size: 2rem;--tb-weight: 300;--tb-justify: space-between;--tb-text-shadow: none;--close-fg: hsl(var(--fg));--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 15%, transparent);--close-hover-fg: hsl(var(--fg));--close-r: 0;--bar-border: 0 solid transparent;--menu-bg: hsl(var(--surface));--menu-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 30%, transparent);--pop-shadow: 0 8px 24px rgb(0 0 0 / .6);--menu-anim: bt-fade .1s ease-out;--menu-hi-bg: hsl(var(--accent));--menu-hi-fg: hsl(var(--accent-fg));--side-bg: transparent;--side-shadow: none;--top-bg: transparent;--top-shadow: none;--player-bg: hsl(var(--surface));--player-shadow: none;--nav-hover-bg: transparent;--nav-active-bg: transparent;--nav-active-fg: hsl(var(--accent));--nav-active-shadow: none;--row-hover: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--row-current: color-mix(in srgb, hsl(var(--accent)) 26%, transparent);--panel-tb-fg: hsl(var(--accent));--panel-tb-margin: 0 0 .5rem;--panel-tb-pad: 0;--chk-size: 1.1rem;--chk-r: 0;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 70%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--accent));--chk-focus: 0 0 0 2px color-mix(in srgb, hsl(var(--accent)) 40%, transparent);--chk-on-bg: hsl(var(--accent));--chk-on-border: hsl(var(--accent));--chk-on-fg: hsl(var(--accent-fg));--chk-radio-on-bg: hsl(var(--accent));--chk-dot: hsl(var(--accent-fg));--rng-appearance: none;--rng-h: 3px;--rng-r: 0;--rng-track: color-mix(in srgb, hsl(var(--fg)) 28%, transparent);--rng-fill: hsl(var(--accent));--rng-tw: .5rem;--rng-th: 1.5rem;--rng-tr: 0;--rng-thumb: hsl(var(--fg));--rng-tb: 0 solid transparent;--rng-ts: none}[data-ui=zune] :is(h1,h2,h3,.bt-brand,.bt-titlebar h2,.bt-panel-title){font-family:var(--title-font);font-weight:300;letter-spacing:-.01em}[data-ui=zune] h1{font-size:3rem;line-height:1;margin-bottom:.5rem}[data-ui=zune] h2{font-size:1.6rem}[data-ui=zune] .bt-nav{font-family:var(--title-font);font-weight:300;font-size:1.15rem;padding-top:.3rem;padding-bottom:.3rem;color:hsl(var(--muted))}[data-ui=zune] .bt-nav[aria-current=page]{color:hsl(var(--accent))}[data-ui=zune] .card{background:hsl(var(--raised) / .55)}[data-ui=zune] .bt-cover{border-radius:0}[data-ui=zune]{--page-in: bt-fade .22s ease-out backwards}[data-ui=spotify]{--radius: 8px;--ctl-r: 9999px;--card-r: 8px;--win-r: 12px;--menu-r: 4px;--nav-r: 6px;--chip-r: 9999px;--in-r: 9999px;--font: "Albert Sans", "Circular Std", "Spotify Mix", "Helvetica Neue", Helvetica, Arial, sans-serif;--title-font: var(--font);--dur: .15s;--ease: ease-out;--btn-bg: transparent;--btn-fg: hsl(var(--fg));--btn-weight: 700;--btn-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 45%, transparent);--btn-shadow: none;--btn-hover-bg: transparent;--btn-hover-border: hsl(var(--fg));--btn-active-transform: scale(.97);--btn-accent-bg: hsl(var(--accent));--btn-accent-fg: #000;--btn-accent-border: 0 solid transparent;--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--accent)) 86%, white);--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--in-bg: hsl(var(--raised));--in-border: 1px solid transparent;--in-hover-border: color-mix(in srgb, hsl(var(--fg)) 30%, transparent);--in-focus-border: hsl(var(--fg));--in-focus-shadow: none;--in-px: 1rem;--card-bg: hsl(var(--raised));--card-border: 0 solid transparent;--card-shadow: none;--backdrop: rgb(0 0 0 / .7);--win-bg: hsl(var(--raised));--win-border: 0 solid transparent;--win-shadow: 0 16px 40px rgb(0 0 0 / .6);--dialog-anim: bt-pop .16s ease-out;--tb-bg: transparent;--tb-border: 0 solid transparent;--tb-pad: 1.25rem 1.5rem .25rem;--tb-size: 1.35rem;--tb-weight: 800;--tb-justify: space-between;--close-r: 9999px;--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--bar-border: 0 solid transparent;--menu-bg: hsl(var(--raised));--menu-border: 1px solid color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--pop-shadow: 0 16px 24px rgb(0 0 0 / .5);--menu-anim: bt-fade .1s ease-out;--menu-hi-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--side-bg: hsl(var(--surface));--side-shadow: none;--top-bg: transparent;--top-shadow: none;--player-bg: hsl(var(--bg));--player-shadow: none;--nav-hover-bg: transparent;--nav-active-bg: transparent;--nav-active-fg: hsl(var(--fg));--row-hover: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--row-current: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--chk-size: 1.1rem;--chk-r: 4px;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 60%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--fg));--chk-focus: 0 0 0 3px color-mix(in srgb, hsl(var(--accent)) 35%, transparent);--chk-on-bg: hsl(var(--accent));--chk-on-border: hsl(var(--accent));--chk-on-fg: #000;--chk-radio-on-bg: hsl(var(--accent));--chk-dot: #000;--rng-appearance: none;--rng-h: 4px;--rng-r: 9999px;--rng-border: 0 solid transparent;--rng-track: color-mix(in srgb, hsl(var(--fg)) 28%, transparent);--rng-fill: hsl(var(--fg));--rng-tw: 12px;--rng-th: 12px;--rng-tr: 9999px;--rng-thumb: hsl(var(--fg));--rng-tb: 0 solid transparent;--rng-ts: 0 2px 4px rgb(0 0 0 / .5)}[data-ui=spotify] .bt-shell{-webkit-backdrop-filter:none;backdrop-filter:none}[data-ui=spotify] .bt-side.bt-shell{margin:8px 0 0 8px;border-radius:8px}@media(min-width:768px){[data-ui=spotify] main{margin:8px 8px 0 0;border-radius:8px;background:hsl(var(--surface))}}[data-ui=spotify] main{background:hsl(var(--surface))}[data-ui=spotify] .bt-top{background:linear-gradient(to bottom,color-mix(in srgb,hsl(var(--accent)) 14%,hsl(var(--surface))),hsl(var(--surface)))}[data-ui=spotify] .bt-nav{font-weight:700;color:hsl(var(--muted))}[data-ui=spotify] .bt-nav:hover,[data-ui=spotify] .bt-nav[aria-current=page]{color:hsl(var(--fg))}[data-ui=spotify] .bt-brand{font-weight:800}[data-ui=spotify] main h1{font-weight:800;font-size:2rem;letter-spacing:-.02em}[data-ui=spotify] .chip{background:hsl(var(--raised));font-weight:500}[data-ui=spotify] .bt-tile,[data-ui=spotify] .bt-cap{transition:background-color var(--dur) var(--ease)}[data-ui=spotify] .bt-tile{padding:12px;border-radius:8px;background:transparent}[data-ui=spotify] .bt-tile:hover{background:hsl(var(--hover))}[data-ui=spotify] .bt-cover{border-radius:6px;box-shadow:0 8px 24px #00000080}[data-ui=spotify] .bt-cover[data-kind=artist]{border-radius:9999px}[data-ui=spotify] .bt-player .btn-accent{background:hsl(var(--fg));color:hsl(var(--bg));border-radius:9999px}[data-ui=spotify] .bt-player .btn-accent:hover{transform:scale(1.06);background:hsl(var(--fg))}[data-ui=spotify] .bt-range:hover{--rng-fill: hsl(var(--accent))}[data-ui=ytmusic]{--radius: 12px;--ctl-r: 18px;--card-r: 12px;--win-r: 16px;--menu-r: 12px;--nav-r: 10px;--chip-r: 8px;--in-r: 9999px;--font: "Roboto", "YouTube Sans", Arial, sans-serif;--title-font: var(--font);--dur: .12s;--ease: ease-out;--btn-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--btn-fg: hsl(var(--fg));--btn-weight: 500;--btn-border: 0 solid transparent;--btn-shadow: none;--btn-hover-bg: color-mix(in srgb, hsl(var(--fg)) 18%, transparent);--btn-active-transform: none;--btn-accent-bg: hsl(var(--fg));--btn-accent-fg: hsl(var(--bg));--btn-accent-border: 0 solid transparent;--btn-accent-hover-bg: color-mix(in srgb, hsl(var(--fg)) 82%, hsl(var(--bg)));--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--in-bg: hsl(var(--surface));--in-border: 1px solid hsl(var(--line));--in-hover-border: hsl(var(--line));--in-focus-border: #3ea6ff;--in-focus-shadow: none;--in-px: 1rem;--in-py: .5rem;--card-bg: transparent;--card-border: 1px solid hsl(var(--line));--card-shadow: none;--backdrop: rgb(0 0 0 / .6);--win-bg: hsl(var(--raised));--win-border: 0 solid transparent;--win-shadow: 0 16px 40px rgb(0 0 0 / .5);--dialog-anim: bt-pop .15s ease-out;--tb-bg: transparent;--tb-border: 0 solid transparent;--tb-pad: 1.1rem 1.5rem .2rem;--tb-size: 1.25rem;--tb-weight: 700;--tb-justify: space-between;--close-r: 9999px;--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--bar-border: 0 solid transparent;--menu-bg: hsl(var(--raised));--menu-border: 0 solid transparent;--pop-shadow: 0 4px 32px rgb(0 0 0 / .5);--menu-anim: bt-fade .1s ease-out;--menu-hi-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--side-bg: hsl(var(--bg));--side-shadow: none;--top-bg: hsl(var(--bg));--top-shadow: none;--player-bg: hsl(var(--raised));--player-shadow: 0 -1px 0 hsl(var(--line));--nav-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--nav-active-bg: color-mix(in srgb, hsl(var(--fg)) 14%, transparent);--nav-active-fg: hsl(var(--fg));--row-hover: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--row-current: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--chk-size: 1.1rem;--chk-r: 3px;--chk-border: 2px solid color-mix(in srgb, hsl(var(--fg)) 55%, transparent);--chk-bg: transparent;--chk-hover-border: hsl(var(--fg));--chk-focus: 0 0 0 3px color-mix(in srgb, #3ea6ff 40%, transparent);--chk-on-bg: hsl(var(--fg));--chk-on-border: hsl(var(--fg));--chk-on-fg: hsl(var(--bg));--chk-radio-on-bg: hsl(var(--fg));--chk-dot: hsl(var(--bg));--rng-appearance: none;--rng-h: 3px;--rng-r: 0;--rng-border: 0 solid transparent;--rng-track: color-mix(in srgb, hsl(var(--fg)) 25%, transparent);--rng-fill: hsl(var(--accent));--rng-tw: 13px;--rng-th: 13px;--rng-tr: 9999px;--rng-thumb: hsl(var(--accent));--rng-tb: 0 solid transparent;--rng-ts: none}[data-ui=ytmusic] .bt-shell{-webkit-backdrop-filter:none;backdrop-filter:none}[data-ui=ytmusic] .bt-nav{font-weight:400;font-size:.875rem;padding-block:.6rem}[data-ui=ytmusic] .bt-nav[aria-current=page]{font-weight:500}[data-ui=ytmusic] .bt-brand{font-weight:700;letter-spacing:-.02em}[data-ui=ytmusic] .chip{background:color-mix(in srgb,hsl(var(--fg)) 10%,transparent);font-weight:500}[data-ui=ytmusic] .chip[class*=bg-accent]{background:hsl(var(--fg));color:hsl(var(--bg))}[data-ui=ytmusic] .bt-top .input{background:hsl(var(--bg))}[data-ui=ytmusic] .bt-cover{border-radius:12px}[data-ui=ytmusic] .bt-cover[data-kind=artist]{border-radius:9999px}[data-ui=ytmusic] .bt-tile{background:transparent;border:0}[data-ui=ytmusic] .card{background:hsl(var(--surface))}[data-ui=ytmusic] main h1{font-weight:700;font-size:1.75rem}[data-ui=expressive] .bt-wf-close:is(:hover,:focus-visible){background:color-mix(in srgb,currentColor 22%,transparent);color:inherit}[data-ui=expressive] .bt-wf-btn{--wf-r: 9999px;width:1.9rem;height:1.9rem}[data-ui=expressive]{--radius: 20px;--ctl-r: 9999px;--card-r: 28px;--win-r: 28px;--menu-r: 16px;--nav-r: 9999px;--font: "Roboto Flex", Roboto, "Noto Sans", system-ui, sans-serif;--ex-fast: linear(0, .0338, .1199, .2381, .3719, .5083, .6378, .7541, .8534, .9342, .9965, 1.0416, 1.0713, 1.0881, 1.0945, 1.0931, 1.0861, 1.0756, 1.0632, 1.0502, 1.0377, 1.0263, 1.0164, 1.0082, 1.0018, .9971, .9939, .992, .9911, .9911, .9916, .9925, .9937, .9949, .9961, .9972, 1);--ex-fast-ms: .35s;--ex-def: linear(0, .0224, .0793, .1579, .2484, .3432, .4372, .5266, .6089, .6829, .748, .804, .8514, .8908, .9229, .9485, .9686, .984, .9953, 1.0035, 1.009, 1.0125, 1.0144, 1.0151, 1.015, 1.0143, 1.0132, 1.0118, 1.0104, 1.009, 1.0076, 1.0063, 1.0051, 1.0041, 1.0032, 1.0025, 1);--ex-def-ms: .5s;--ex-slow: linear(0, .0222, .0788, .157, .247, .3415, .4352, .5244, .6067, .6807, .7458, .802, .8496, .8891, .9214, .9473, .9676, .9831, .9947, 1.003, 1.0087, 1.0123, 1.0143, 1.0151, 1.015, 1.0143, 1.0133, 1.012, 1.0105, 1.0091, 1.0077, 1.0064, 1.0053, 1.0042, 1.0033, 1.0025, 1);--ex-slow-ms: .65s;--ex-eff: linear(0, .0244, .0835, .1616, .2479, .3354, .4196, .4981, .5694, .6331, .6891, .7379, .78, .8161, .8467, .8727, .8945, .9128, .9281, .9408, .9514, .9601, .9674, .9733, .9782, .9822, .9855, .9882, .9904, .9922, .9937, .9949, .9959, .9967, .9973, .9978, 1);--ex-eff-ms: .2s;--dur: var(--ex-fast-ms);--ease: var(--ex-fast);--ex-inner: 8px;--ex-gap: 2px;--btn-bg: color-mix(in srgb, hsl(var(--accent)) 14%, hsl(var(--surface)));--btn-border: 0 solid transparent;--btn-fg: hsl(var(--fg));--btn-weight: 600;--btn-hover-bg: color-mix(in srgb, hsl(var(--accent)) 24%, hsl(var(--surface)));--btn-hover-border: transparent;--btn-active-transform: scale(.97);--btn-accent-bg: hsl(var(--accent));--btn-accent-border: 0 solid transparent;--btn-accent-hover-shadow: 0 2px 8px 2px rgb(0 0 0 / .22);--ghost-hover-bg: color-mix(in srgb, hsl(var(--fg)) 10%, transparent);--in-bg: color-mix(in srgb, hsl(var(--accent)) 9%, hsl(var(--surface)));--in-border: 0 solid transparent;--in-shadow: none;--in-hover-border: transparent;--in-focus-border: transparent;--in-focus-shadow: 0 0 0 2px hsl(var(--accent));--in-r: 20px;--in-px: 1.25rem;--in-py: .9rem;--chk-size: 1.3rem;--chk-r: 8px;--chk-border: 2px solid hsl(var(--muted));--chk-bg: transparent;--chk-hover-border: hsl(var(--fg));--card-bg: color-mix(in srgb, hsl(var(--accent)) 8%, hsl(var(--surface)));--card-border: 0 solid transparent;--card-shadow: none;--win-bg: color-mix(in srgb, hsl(var(--accent)) 10%, hsl(var(--surface)));--win-border: 0 solid transparent;--win-shadow: 0 12px 32px 6px rgb(0 0 0 / .3);--dialog-anim: bt-pop var(--ex-def-ms) var(--ex-def);--tb-border: 0 solid transparent;--tb-pad: 1.75rem 1.75rem .75rem;--tb-size: 1.75rem;--tb-weight: 500;--close-r: 9999px;--close-hover-bg: color-mix(in srgb, hsl(var(--fg)) 12%, transparent);--bar-border: 0 solid transparent;--menu-bg: color-mix(in srgb, hsl(var(--accent)) 9%, hsl(var(--surface)));--menu-border: 0 solid transparent;--pop-shadow: 0 6px 16px 2px rgb(0 0 0 / .22);--menu-anim: ex-menu-in var(--ex-def-ms) var(--ex-def) both;--menu-hi-bg: color-mix(in srgb, hsl(var(--accent)) 20%, transparent);--side-bg: color-mix(in srgb, hsl(var(--accent)) 7%, hsl(var(--surface)));--top-bg: color-mix(in srgb, hsl(var(--accent)) 10%, hsl(var(--bg)));--top-shadow: none;--player-bg: color-mix(in srgb, hsl(var(--accent)) 14%, hsl(var(--surface)));--nav-hover-bg: color-mix(in srgb, hsl(var(--fg)) 8%, transparent);--nav-active-bg: color-mix(in srgb, hsl(var(--accent)) 32%, hsl(var(--surface)));--row-hover: color-mix(in srgb, hsl(var(--accent)) 12%, transparent);--rng-appearance: none;--rng-h: 1rem;--rng-track: color-mix(in srgb, hsl(var(--accent)) 26%, hsl(var(--surface)));--rng-tw: .3rem;--rng-th: 2.2rem;--rng-tr: 9999px;--rng-thumb: hsl(var(--accent));--rng-ts: none;--rng-tb: 0 solid transparent}[data-ui=expressive] .btn{transition:border-radius var(--dur) var(--ease),background var(--dur) var(--ease),transform var(--dur) var(--ease);min-height:2.5rem;padding-inline:1.25rem}[data-ui=expressive] .btn:active{border-radius:14px}[data-ui=expressive] .btn.btn-accent{padding-inline:1.5rem}[data-ui=expressive] :is(h1,h2){font-weight:700;letter-spacing:-.01em}[data-ui=expressive] .bt-nav{min-height:3rem;font-weight:600;transition:border-radius var(--dur) var(--ease),background var(--dur) var(--ease)}[data-ui=expressive] .bt-nav:active{border-radius:16px}[data-ui=expressive] .card{transition:border-radius var(--dur) var(--ease),transform var(--dur) var(--ease)}[data-ui=expressive] .bt-tile:hover{transform:scale(1.02)}[data-ui=expressive]{--player-in: bt-slide-in .48s cubic-bezier(.34, 1.56, .64, 1) both;--player-out: bt-slide-out .22s cubic-bezier(.3, 0, .8, .15) both;--player-ms: .22s;--pop-out: bt-fade-out .16s cubic-bezier(.3, 0, .8, .15) both;--pop-ms: .16s;--page-in: bt-expressive-in .38s cubic-bezier(.34, 1.56, .64, 1) backwards}@keyframes bt-expressive-in{0%{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){[data-ui=expressive]{--page-in: none;--dialog-anim: none}[data-ui=expressive] .btn,[data-ui=expressive] .bt-nav,[data-ui=expressive] .card{transition:none}}[data-ui=expressive] .btn{transition:border-radius var(--ex-fast-ms) var(--ex-fast),padding var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff),transform var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .btn:active{transform:none}[data-ui=expressive] .btn:is([aria-pressed=true],.is-on){border-radius:12px;background:hsl(var(--accent));color:hsl(var(--accent-fg))!important}[data-ui=expressive] .bt-btngroup{gap:var(--ex-gap)!important}[data-ui=expressive] .bt-btngroup>.btn{border-radius:var(--ex-inner)!important}[data-ui=expressive] .bt-btngroup>.btn:first-child{border-radius:var(--ex-outer) var(--ex-inner) var(--ex-inner) var(--ex-outer)!important}[data-ui=expressive] .bt-btngroup>.btn:last-child{border-radius:var(--ex-inner) var(--ex-outer) var(--ex-outer) var(--ex-inner)!important}[data-ui=expressive] .bt-btngroup>.btn:active{padding-inline:1.55rem;border-radius:12px!important}[data-ui=expressive] .bt-btngroup>.btn:last-child:active{padding-inline:.7rem!important}[data-ui=expressive] .bt-range{--rng-h: 1rem}[data-ui=expressive] .bt-range::-webkit-slider-runnable-track{background:linear-gradient(to right,var(--rng-fill) 0 calc(var(--p, 0%) - .5rem),transparent calc(var(--p, 0%) - .5rem) calc(var(--p, 0%) + .5rem),var(--rng-track) calc(var(--p, 0%) + .5rem));border-radius:9999px}[data-ui=expressive] .bt-range::-moz-range-track{background:linear-gradient(to right,var(--rng-fill) 0 calc(var(--p, 0%) - .5rem),transparent calc(var(--p, 0%) - .5rem) calc(var(--p, 0%) + .5rem),var(--rng-track) calc(var(--p, 0%) + .5rem));border-radius:9999px}[data-ui=expressive] .bt-range::-webkit-slider-thumb{transition:height var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .bt-range:active::-webkit-slider-thumb{height:2rem;width:.2rem}[data-ui=expressive] .bt-range[aria-label=Seek]{--rng-h: 1.1rem;--gap: .45rem}[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-runnable-track{background:linear-gradient(to right,var(--rng-fill) calc(var(--p, 0%) - var(--gap)),transparent calc(var(--p, 0%) - var(--gap)) calc(var(--p, 0%) + var(--gap)),var(--rng-track) calc(var(--p, 0%) + var(--gap)));border-radius:0;-webkit-mask-image:linear-gradient(to right,transparent calc(var(--p, 0%) + var(--gap)),#000 calc(var(--p, 0%) + var(--gap))),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='18'%3E%3Cpath d='M-14 9 Q-7 2 0 9 T14 9 T28 9 T42 9' fill='none' stroke='black' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E"),linear-gradient(to right,#000 calc(var(--p, 0%) - var(--gap)),transparent calc(var(--p, 0%) - var(--gap)));mask-image:linear-gradient(to right,transparent calc(var(--p, 0%) + var(--gap)),#000 calc(var(--p, 0%) + var(--gap))),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='18'%3E%3Cpath d='M-14 9 Q-7 2 0 9 T14 9 T28 9 T42 9' fill='none' stroke='black' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E"),linear-gradient(to right,#000 calc(var(--p, 0%) - var(--gap)),transparent calc(var(--p, 0%) - var(--gap)));mask-size:100% 4px,28px 100%,100% 100%;mask-repeat:no-repeat,repeat-x,no-repeat;mask-position:0 center,0 0,0 0;mask-composite:add,intersect;-webkit-mask-composite:source-over,source-in;animation:ex-wave 1.2s linear infinite}[data-ui=expressive] .bt-range[aria-label=Seek]{--gap: .55rem;background:radial-gradient(circle .45rem at var(--p, 0%) 50%,var(--rng-fill) 0 98%,transparent) center / 100% 1.6rem no-repeat;transition:background-size var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .bt-range[aria-label=Seek]:active{background:radial-gradient(circle .62rem at var(--p, 0%) 50%,var(--rng-fill) 0 98%,transparent) center / 100% 1.6rem no-repeat}[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-thumb{width:.9rem;height:1.6rem;margin-top:-.25rem;background:transparent;box-shadow:none;border:0}[data-ui=expressive] .bt-range[aria-label=Seek]::-moz-range-track{background:var(--rng-fill)}[data-ui=expressive] .bt-tile .bt-cover{transition:border-radius var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-tile:hover .bt-cover{border-radius:28px}[data-ui=expressive] .bt-tile{transition:transform var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-row{transition:border-radius var(--ex-def-ms) var(--ex-def),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-row:hover{border-radius:16px}[data-ui=expressive] .bt-nav[aria-current=page]{font-weight:600}[data-ui=expressive] .bt-nav{font-weight:500;transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-menu>*{transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff)}[data-ui=expressive] .bt-menu>*:hover{border-radius:12px}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-runnable-track{animation:none}}[data-ui=expressive] .bt-player{margin:0 .75rem .5rem;border-radius:28px;overflow:hidden;border-top:0}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){background:color-mix(in srgb,hsl(var(--accent)) 16%,hsl(var(--surface)));border-radius:9999px}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play):hover{background:color-mix(in srgb,hsl(var(--accent)) 26%,hsl(var(--surface)))}[data-ui=expressive] .bt-play{border-radius:9999px!important;min-width:3rem;min-height:3rem;padding:0!important;transition:border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff),transform var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .bt-play[data-playing]{border-radius:16px!important}[data-ui=expressive] .bt-play:active{border-radius:12px!important;transform:scale(.96)}[data-ui=expressive] .bt-ptitle{font-weight:600}[data-ui=expressive] h1{font-size:clamp(1.9rem,4vw,2.6rem);line-height:1.1;font-weight:800}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-play{transition:none}}[data-ui=expressive]{--ex-pc: oklch(from hsl(var(--accent)) .4 .16 h);--ex-on-pc: oklch(from hsl(var(--accent)) .93 .05 h);--ex-sc: oklch(from hsl(var(--accent)) .4 .1 calc(h - 25) );--ex-on-sc: oklch(from hsl(var(--accent)) .93 .05 calc(h - 25) );--ex-tc: oklch(from hsl(var(--accent)) .41 .11 calc(h + 30) );--ex-on-tc: oklch(from hsl(var(--accent)) .94 .05 calc(h + 30) );--ex-s0: oklch(from hsl(var(--accent)) .18 .035 h);--ex-s1: oklch(from hsl(var(--accent)) .225 .05 h);--ex-s2: oklch(from hsl(var(--accent)) .27 .06 h);--ex-s3: oklch(from hsl(var(--accent)) .32 .07 h)}[data-ui=expressive][data-mode=light]{--ex-pc: oklch(from hsl(var(--accent)) .9 .09 h);--ex-on-pc: oklch(from hsl(var(--accent)) .26 .1 h);--ex-sc: oklch(from hsl(var(--accent)) .91 .07 calc(h - 25) );--ex-on-sc: oklch(from hsl(var(--accent)) .28 .08 calc(h - 25) );--ex-tc: oklch(from hsl(var(--accent)) .92 .08 calc(h + 30) );--ex-on-tc: oklch(from hsl(var(--accent)) .28 .08 calc(h + 30) );--ex-s0: oklch(from hsl(var(--accent)) .975 .012 h);--ex-s1: oklch(from hsl(var(--accent)) .95 .025 h);--ex-s2: oklch(from hsl(var(--accent)) .925 .035 h);--ex-s3: oklch(from hsl(var(--accent)) .9 .045 h)}[data-ui=expressive]{--radius: 24px;--card-r: 32px;--win-r: 36px;--menu-r: 22px;--nav-r: 9999px;--in-r: 28px;--btn-bg: var(--ex-sc);--btn-fg: var(--ex-on-sc);--btn-hover-bg: color-mix(in oklab, var(--ex-sc) 82%, var(--ex-on-sc));--btn-accent-bg: hsl(var(--accent));--btn-accent-fg: hsl(var(--accent-fg));--in-bg: var(--ex-s2);--card-bg: var(--ex-s1);--win-bg: var(--ex-s1);--menu-bg: var(--ex-s2);--menu-hi-bg: color-mix(in oklab, var(--ex-pc) 70%, transparent);--side-bg: var(--ex-s0);--top-bg: var(--ex-s0);--player-bg: var(--ex-s2);--nav-active-bg: var(--ex-pc);--nav-active-fg: var(--ex-on-pc);--nav-hover-bg: color-mix(in oklab, var(--ex-pc) 40%, transparent);--row-hover: color-mix(in oklab, var(--ex-sc) 55%, transparent);--rng-track: var(--ex-s3);--rng-fill: hsl(var(--accent));--font: "Roboto Flex Variable", "Roboto Flex", Roboto, "Noto Sans", system-ui, sans-serif;--pop-shadow: 0 10px 28px 2px rgb(0 0 0 / .28)}html[data-ui=expressive] body{background-color:var(--ex-s0)}[data-ui=expressive] :is(h1,h2,h3){font-stretch:125%;font-variation-settings:"wdth" 125;font-optical-sizing:auto}[data-ui=expressive] h1{font-size:clamp(2.6rem,7vw,4.6rem);line-height:.98;font-weight:850;letter-spacing:-.025em;text-transform:none}[data-ui=expressive] h2{font-size:1.6rem;font-weight:760;letter-spacing:-.01em}[data-ui=expressive] .bt-ptitle,[data-ui=expressive] .bt-nav{font-stretch:108%}[data-ui=expressive] .btn{min-height:2.9rem;padding-inline:1.4rem;font-weight:650}[data-ui=expressive] .btn.btn-accent{min-height:3.2rem;padding-inline:1.9rem}[data-ui=expressive] .btn-ghost{--btn-bg: transparent;--btn-fg: inherit;background:transparent}[data-ui=expressive] .btn-ghost:hover{background:color-mix(in oklab,var(--ex-pc) 55%,transparent)}[data-ui=expressive] .bt-nav{min-height:3.2rem;padding-inline:1.1rem}[data-ui=expressive] .bt-nav[aria-current=page]{background:var(--ex-pc);color:var(--ex-on-pc)}[data-ui=expressive] .bt-tile .bt-cover{border-radius:22px}[data-ui=expressive] .bt-tile:hover .bt-cover{border-radius:38px}[data-ui=expressive] .bt-tile .bt-cap-t{font-weight:700}[data-ui=expressive] .bt-player{border-radius:36px;margin:0 .9rem .7rem;background:var(--ex-s2);box-shadow:0 8px 30px -6px #00000080}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){background:var(--ex-sc);color:var(--ex-on-sc);width:2.9rem;height:2.9rem;min-height:0;padding:0;border-radius:9999px}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play):hover{background:color-mix(in oklab,var(--ex-sc) 80%,var(--ex-on-sc))}[data-ui=expressive] .bt-play{flex:none;width:3.6rem;height:3.6rem;min-height:0;background:hsl(var(--accent));color:hsl(var(--accent-fg));transition:width var(--ex-fast-ms) var(--ex-fast),border-radius var(--ex-fast-ms) var(--ex-fast),background-color var(--ex-eff-ms) var(--ex-eff),transform var(--ex-fast-ms) var(--ex-fast)}[data-ui=expressive] .bt-play[data-playing]{width:5rem;border-radius:24px!important}[data-ui=expressive] .bt-play svg{width:1.6rem;height:1.6rem}[data-ui=expressive] .bt-side.bt-shell{margin:.75rem 0 .75rem .75rem;border-radius:32px;background:var(--ex-s1);border:0;padding:.75rem}[data-ui=expressive] .bt-side.bt-shell .bt-nav{margin-block:1px}@keyframes ex-menu-in{0%{opacity:0;transform:scale(.86,.5)}to{opacity:1;transform:none}}@keyframes ex-item-in{0%{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none}}[data-ui=expressive] .bt-menu{transform-origin:var(--origin, 50% 0)}[data-ui=expressive] .bt-menu>*{animation:ex-item-in var(--ex-def-ms) var(--ex-def) backwards}[data-ui=expressive] .bt-menu>:nth-child(1){animation-delay:20ms}[data-ui=expressive] .bt-menu>:nth-child(2){animation-delay:40ms}[data-ui=expressive] .bt-menu>:nth-child(3){animation-delay:60ms}[data-ui=expressive] .bt-menu>:nth-child(4){animation-delay:80ms}[data-ui=expressive] .bt-menu>:nth-child(5){animation-delay:.1s}[data-ui=expressive] .bt-menu>:nth-child(6){animation-delay:.12s}[data-ui=expressive] .bt-menu>:nth-child(7){animation-delay:.14s}[data-ui=expressive] .bt-menu>:nth-child(8){animation-delay:.16s}[data-ui=expressive] .bt-menu>:nth-child(9){animation-delay:.18s}[data-ui=expressive] .bt-menu>:nth-child(10){animation-delay:.2s}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-menu,[data-ui=expressive] .bt-menu>*{animation:none}}[data-ui=expressive] .bt-player .bt-cover:not([data-kind=artist]),[data-ui=expressive] .bt-now-cover{border-radius:20px}[data-ui=expressive] .bt-btngroup{gap:2px!important}[data-ui=expressive] .bt-btngroup{--ex-outer: 1.25rem}[data-ui=expressive] .bt-now-transport{gap:2px}[data-ui=expressive] .bt-now-transport .btn{min-height:4rem;padding:0 1.6rem;background:var(--ex-sc);color:var(--ex-on-sc)}[data-ui=expressive] .bt-now-transport .btn:first-child{border-radius:2rem .5rem .5rem 2rem!important}[data-ui=expressive] .bt-now-transport .btn:last-child{border-radius:.5rem 2rem 2rem .5rem!important}[data-ui=expressive] .bt-now-transport .bt-now-play{min-width:8.5rem;background:hsl(var(--accent));color:hsl(var(--accent-fg));border-radius:2rem!important;transition:border-radius var(--ex-fast-ms) var(--ex-fast),min-width var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-now-transport .bt-now-play[data-playing]{border-radius:1rem!important;min-width:10rem}[data-ui=expressive] .bt-now-transport .bt-now-play:active{border-radius:.75rem!important}[data-ui=expressive] .bt-now .text-2xl,[data-ui=expressive] .bt-now h2{font-variation-settings:"wdth" 115}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-now-transport .bt-now-play{transition:none}}[data-ui=expressive] .bt-row:not(.bt-row-flat){border-color:transparent!important;margin-block:1px;background:var(--ex-s2);border-radius:8px}[data-ui=expressive] .bt-row:not(.bt-row-flat):hover{background:color-mix(in oklab,var(--ex-s2) 82%,hsl(var(--accent)));border-radius:18px}[data-ui=expressive] .bt-row:not(.bt-row-flat):first-child{border-top-left-radius:24px;border-top-right-radius:24px}[data-ui=expressive] .bt-row:not(.bt-row-flat):last-child{border-bottom-left-radius:24px;border-bottom-right-radius:24px}[data-ui="expressive"] .bt-row:not(.bt-row-flat)[data-selected],[data-ui="expressive"] .bt-row:not(.bt-row-flat)-current{background:var(--ex-pc);color:var(--ex-on-pc)}[data-ui=expressive] .bt-tile .bt-cover:not([data-kind=artist]){border-radius:28px;transition:border-radius var(--ex-def-ms) var(--ex-def)}[data-ui=expressive] .bt-tile:hover .bt-cover:not([data-kind=artist]){border-radius:20px}[data-ui=expressive] .bt-range:not([aria-label=Seek]):not(.bt-range-v)::-webkit-slider-thumb{width:1.1rem;height:1.1rem;border-radius:9999px;margin-top:calc((var(--rng-h) - 1.1rem) / 2);background:var(--rng-fill);box-shadow:none}[data-ui=expressive] .bt-range:not([aria-label=Seek]):not(.bt-range-v):active::-webkit-slider-thumb{width:1.4rem;height:1.4rem;margin-top:calc((var(--rng-h) - 1.4rem) / 2)}[data-ui=expressive] .bt-range:not([aria-label=Seek]):not(.bt-range-v)::-moz-range-thumb{width:1.1rem;height:1.1rem;border-radius:9999px;border:0;background:var(--rng-fill)}[data-ui=expressive] .bt-range-v{--rng-h: 1rem}[data-ui=expressive] .bt-range-v::-webkit-slider-runnable-track{height:auto;width:var(--rng-h);border-radius:9999px;background:linear-gradient(to top,var(--rng-fill) 0 calc(var(--p, 50%) - .7rem),transparent calc(var(--p, 50%) - .7rem) calc(var(--p, 50%) + .7rem),var(--rng-track) calc(var(--p, 50%) + .7rem) 100%)}[data-ui=expressive] .bt-range-v::-moz-range-track{height:auto;width:var(--rng-h);border-radius:9999px;background:linear-gradient(to top,var(--rng-fill) 0 calc(var(--p, 50%) - .7rem),transparent calc(var(--p, 50%) - .7rem) calc(var(--p, 50%) + .7rem),var(--rng-track) calc(var(--p, 50%) + .7rem) 100%)}[data-ui=expressive] .bt-range-v::-webkit-slider-thumb{width:1.2rem;height:1.2rem;border-radius:9999px;margin-top:0;margin-left:calc((var(--rng-h) - 1.2rem) / 2);background:var(--rng-fill);box-shadow:none}[data-ui=expressive] .bt-range-v:active::-webkit-slider-thumb{width:1.2rem;height:1.2rem}[data-ui=expressive] .bt-range-v::-moz-range-thumb{width:1.2rem;height:1.2rem;border-radius:9999px;border:0;background:var(--rng-fill)}[data-ui=expressive]{--ex-cookie: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpolygon points='98.20,50.00 98.01,51.68 97.47,53.32 96.62,54.90 95.54,56.40 94.32,57.81 93.05,59.15 91.84,60.43 90.77,61.69 89.90,62.97 89.28,64.30 88.90,65.72 88.74,67.25 88.76,68.90 88.86,70.66 88.97,72.50 89.00,74.37 88.87,76.22 88.50,77.97 87.86,79.58 86.92,80.98 85.70,82.15 84.23,83.06 82.57,83.72 80.77,84.18 78.93,84.47 77.10,84.68 75.34,84.88 73.72,85.16 72.23,85.58 70.90,86.20 69.70,87.05 68.59,88.12 67.54,89.39 66.49,90.81 65.39,92.29 64.21,93.74 62.92,95.06 61.51,96.18 59.99,96.99 58.37,97.47 56.69,97.58 54.97,97.33 53.27,96.77 51.60,95.96 50.00,95.00 48.46,93.98 46.99,93.01 45.57,92.18 44.16,91.55 42.74,91.16 41.28,91.04 39.74,91.15 38.11,91.45 36.40,91.86 34.61,92.29 32.77,92.64 30.93,92.83 29.14,92.77 27.44,92.42 25.90,91.74 24.54,90.74 23.39,89.45 22.44,87.93 21.69,86.24 21.07,84.47 20.55,82.71 20.05,81.02 19.49,79.46 18.82,78.07 17.98,76.87 16.94,75.83 15.69,74.93 14.25,74.11 12.68,73.32 11.03,72.50 9.39,71.59 7.86,70.55 6.53,69.36 5.45,68.00 4.71,66.49 4.31,64.85 4.25,63.12 4.51,61.34 5.02,59.56 5.68,57.81 6.42,56.13 7.12,54.51 7.69,52.96 8.07,51.46 8.20,50.00 8.07,48.54 7.69,47.04 7.12,45.49 6.42,43.87 5.68,42.19 5.02,40.44 4.51,38.66 4.25,36.88 4.31,35.15 4.71,33.51 5.45,32.00 6.53,30.64 7.86,29.45 9.39,28.41 11.03,27.50 12.68,26.68 14.25,25.89 15.69,25.07 16.94,24.17 17.98,23.13 18.82,21.93 19.49,20.54 20.05,18.98 20.55,17.29 21.07,15.53 21.69,13.76 22.44,12.07 23.39,10.55 24.54,9.26 25.90,8.26 27.44,7.58 29.14,7.23 30.93,7.17 32.77,7.36 34.61,7.71 36.40,8.14 38.11,8.55 39.74,8.85 41.28,8.96 42.74,8.84 44.16,8.45 45.57,7.82 46.99,6.99 48.46,6.02 50.00,5.00 51.60,4.04 53.27,3.23 54.97,2.67 56.69,2.42 58.37,2.53 59.99,3.01 61.51,3.82 62.92,4.94 64.21,6.26 65.39,7.71 66.49,9.19 67.54,10.61 68.59,11.88 69.70,12.95 70.90,13.80 72.23,14.42 73.72,14.84 75.34,15.12 77.10,15.32 78.93,15.53 80.77,15.82 82.57,16.28 84.23,16.94 85.70,17.85 86.92,19.02 87.86,20.42 88.50,22.03 88.87,23.78 89.00,25.63 88.97,27.50 88.86,29.34 88.76,31.10 88.74,32.75 88.90,34.28 89.28,35.70 89.90,37.03 90.77,38.31 91.84,39.57 93.05,40.85 94.32,42.19 95.54,43.60 96.62,45.10 97.47,46.68 98.01,48.32'/%3E%3C/svg%3E")}[data-ui=expressive] svg.animate-spin{background:currentColor;-webkit-mask:var(--ex-cookie) center / 100% 100% no-repeat;mask:var(--ex-cookie) center / 100% 100% no-repeat;animation:ex-cookie-spin 1.6s linear infinite}[data-ui=expressive] svg.animate-spin>*{display:none}@keyframes ex-cookie-spin{0%{transform:rotate(0) scale(.92)}50%{transform:rotate(180deg) scale(1.08)}to{transform:rotate(360deg) scale(.92)}}@media(prefers-reduced-motion:reduce){[data-ui=expressive] svg.animate-spin{animation-duration:4s}}@media(max-width:767px){[data-ui=expressive] .bt-pbar{gap:.5rem;padding-inline:.6rem}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){width:2.2rem;height:2.2rem}[data-ui=expressive] .bt-play{min-width:2.7rem;min-height:2.7rem}[data-ui=expressive] .bt-play[data-playing]{min-width:3.6rem}[data-ui=expressive] .bt-pbar>div:nth-child(2){gap:.25rem}}[data-ui=expressive] .bt-tabbar{border-top:0;border-radius:28px 28px 0 0;background:var(--ex-s1);box-shadow:0 -6px 20px -10px #00000080}@media(max-width:767px){[data-ui=expressive] .bt-player .bt-cover{width:2.8rem;height:2.8rem}[data-ui=expressive] .bt-play[data-playing]{min-width:3.1rem}[data-ui=expressive] .bt-pbar .btn-ghost:not(.bt-play){width:2rem;height:2rem}}[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-runnable-track{--wave: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='18'%3E%3Cpath d='M-14 9 Q-7 2 0 9 T14 9 T28 9 T42 9' fill='none' stroke='black' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E");-webkit-mask-image:linear-gradient(to right,transparent calc(var(--p, 0%) + var(--gap)),#000 calc(var(--p, 0%) + var(--gap))),linear-gradient(#000,#000),var(--wave),linear-gradient(to right,#000 calc(var(--p, 0%) - var(--gap)),transparent calc(var(--p, 0%) - var(--gap)));mask-image:linear-gradient(to right,transparent calc(var(--p, 0%) + var(--gap)),#000 calc(var(--p, 0%) + var(--gap))),linear-gradient(#000,#000),var(--wave),linear-gradient(to right,#000 calc(var(--p, 0%) - var(--gap)),transparent calc(var(--p, 0%) - var(--gap)));mask-size:100% 4px,calc(var(--p, 0%) - var(--gap)) 0px,28px 100%,100% 100%;-webkit-mask-size:100% 4px,calc(var(--p, 0%) - var(--gap)) 0px,28px 100%,100% 100%;mask-repeat:no-repeat,no-repeat,repeat-x,no-repeat;-webkit-mask-repeat:no-repeat,no-repeat,repeat-x,no-repeat;mask-position:0 center,0 center,0 center,0 0;-webkit-mask-position:0 center,0 center,0 center,0 0;mask-composite:add,add,intersect;-webkit-mask-composite:source-over,source-over,source-in;transition:mask-size .52s var(--ex-def),-webkit-mask-size .52s var(--ex-def);animation:ex-wave 1.2s linear infinite}[data-ui=expressive] .bt-range[aria-label=Seek]:not([data-playing])::-webkit-slider-runnable-track{mask-size:100% 4px,calc(var(--p, 0%) - var(--gap)) 4px,28px .5px,100% 100%;-webkit-mask-size:100% 4px,calc(var(--p, 0%) - var(--gap)) 4px,28px .5px,100% 100%;animation:ex-wave 1.2s linear 1}@keyframes ex-wave{to{mask-position:0 center,0 center,28px center,0 0;-webkit-mask-position:0 center,0 center,28px center,0 0}}@media(prefers-reduced-motion:reduce){[data-ui=expressive] .bt-range[aria-label=Seek]::-webkit-slider-runnable-track{animation:none;transition:none}}[data-ui=expressive] .btn:not(.btn-accent):not(.btn-ghost){border-radius:9999px}[data-ui=expressive] .btn:not(.btn-accent):not(.btn-ghost):hover{border-radius:16px}[data-ui=expressive] .btn:not(.btn-accent):not(.btn-ghost):active{border-radius:8px}[data-ui=expressive] .btn.btn-accent{border-radius:20px}[data-ui=expressive] .btn.btn-accent:hover{border-radius:9999px}[data-ui=expressive] .btn.btn-accent:active{border-radius:10px}[data-ui=expressive] .btn.btn-ghost{border-radius:9999px}[data-ui=expressive] .btn.btn-ghost:hover{border-radius:30%}[data-ui=expressive] .btn.btn-ghost:active{border-radius:12px}[data-ui=expressive] .btn:is([aria-pressed=true],.is-on):hover{border-radius:18px}[data-ui=expressive] .btn:is([aria-pressed=true],.is-on):active{border-radius:6px}[data-ui=expressive] .bt-nav:hover{border-radius:22px}[data-ui=expressive] .bt-play:hover:not([data-playing]){border-radius:30%!important}[data-ui=expressive] .bt-play[data-playing]:hover{border-radius:9999px!important}[data-ui=expressive] .bt-btngroup>.btn:hover{border-radius:14px!important}[data-ui=expressive] .bt-btngroup>.btn:first-child:hover{border-radius:var(--ex-outer) 14px 14px var(--ex-outer)!important}[data-ui=expressive] .bt-btngroup>.btn:last-child:hover{border-radius:14px var(--ex-outer) var(--ex-outer) 14px!important}[data-ui=expressive] .bt-btngroup>.btn:active,[data-ui=expressive] .bt-btngroup>.btn:first-child:active,[data-ui=expressive] .bt-btngroup>.btn:last-child:active{border-radius:10px!important}@media(max-width:767px){[data-ui=expressive] .bt-player{margin:0;border-radius:28px 28px 0 0;box-shadow:0 -6px 20px -10px #00000080}[data-ui=expressive] .bt-tabbar{border-radius:0;box-shadow:none;background:var(--ex-s2)}}[data-ui=expressive][data-layout=dock] .bt-player{margin:0;border-radius:28px 28px 0 0;box-shadow:0 -6px 20px -10px #00000080}[data-ui=expressive][data-layout=dock] .bt-tabbar{border-radius:0;box-shadow:none;background:var(--ex-s2)}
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
    { repo: "TurboNZL/turboengine", dir: "themes-more/dist", label: "More looks", description: "The looks that left the default set: Windows, macOS, GNOME, KDE, Material 3, Fortnite, Minecraft, the editors and the rest of the colours." }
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
      if (on2) queueScan();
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
      root?.remove();
      root = null;
    }
  }

  // engine/src/effects/olt/engine.ts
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
    tint: 1
  };
  var GLOW_SMALL = { ...GLOW, reach: 0.7, spread: 0.7, riseSpeed: 24, coverUntil: 0.5 };
  var GLOW_BRIEF = { hold: 0.05, riseSpeed: 90, fadeSpeed: 11, spreadSpeed: 10 };
  var MORPH_GLOW = { ...GLOW, stack: 3.5, hold: 0.5 };
  var MORPH_GLOW_SMALL = { ...GLOW_SMALL, stack: MORPH_GLOW.stack, hold: MORPH_GLOW.hold };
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
  var PULL = {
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
  var HANDED_ON = /* @__PURE__ */ new WeakSet();
  function rubberBand(offset, limit, resistance = 0.55) {
    if (!(limit > 0)) return 0;
    return Math.sign(offset) * limit * (1 - 1 / (Math.abs(offset) * resistance / limit + 1));
  }
  var lerp = (a, b, t) => a + (b - a) * t;
  var clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  var smooth = (a, b, v) => {
    const t = clamp((v - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  var rgbCss = (c) => `rgb(${Math.round(c[0] * 255)} ${Math.round(c[1] * 255)} ${Math.round(c[2] * 255)})`;
  var isVisibleColor = (c) => !!c && c !== "transparent" && !/rgba\(.*,\s*0\)$/.test(c) && !/\/\s*0\)$/.test(c);
  function surfaceColorOf(el3) {
    for (let a = el3; a; a = a.parentElement) {
      const c = getComputedStyle(a).backgroundColor;
      if (isVisibleColor(c)) return c;
    }
    return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
  }
  var DESIGN_HEIGHT = 120;
  var DROP_NAMES = ["uDrops[0]", "uDrops[1]", "uDrops[2]", "uDrops[3]"];
  var VERTEX = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;
  var FRAGMENT = `#version 300 es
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

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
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
  float frostCover = mix(uFrost, uBlobMat.x, own);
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
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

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
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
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
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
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
    const vs = compile(gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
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
    const upload = (to, from, mipmapped, part) => {
      const w = from.width;
      const h = from.height;
      if (!to.tex || to.w !== w || to.h !== h) {
        if (to.tex) gl.deleteTexture(to.tex);
        to.tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, to.tex);
        filters(mipmapped);
        gl.texStorage2D(gl.TEXTURE_2D, mipmapped ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1, gl.RGBA8, w, h);
        to.w = w;
        to.h = h;
        part = null;
      } else gl.bindTexture(gl.TEXTURE_2D, to.tex);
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
      if (!r || m.blob?.material || clamp(r.blurMix ?? 1) < 1) return 0;
      const soft = Math.max(0, r.blur ?? 0) * Math.min(1, Math.max(0.05, m.tune?.frostEdge ?? 1)) * dpr;
      return soft > 0 ? clamp(Math.floor(Math.log2(soft * 0.8) - 0.5), 0, BACK_SKIP.most) : 0;
    };
    const painted = /* @__PURE__ */ new Map();
    const around = layer();
    if (!around.ctx) return null;
    const pictured = [];
    const mirrored = /* @__PURE__ */ new Map();
    const AROUND_SCALE = 0.5;
    const AROUND_EVERY = 400;
    const AROUND_WAIT = 2e3;
    let busy = false;
    let ranLast = false;
    const blank = { back: texture(true), front: texture(false) };
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, blank.front);
    gl.activeTexture(gl.TEXTURE0);
    const REPAINT_EVERY = 120;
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
    const set = (name, a, b, c, d) => {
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
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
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
      const host2 = hostOf(v);
      return !!host2 && beam.over instanceof Node && host2.contains(beam.over) && !host2.matches(':disabled, [data-disabled], [aria-disabled="true"]');
    };
    const innermost = (v) => {
      const host2 = hostOf(v);
      for (const [other, s] of lights) {
        const inner = hostOf(other);
        if (other !== v && !s.free && other.visible && host2 && inner && inner !== host2 && host2.contains(inner) && under(other, s)) return false;
      }
      return true;
    };
    const stepLight = (v, dt, still) => {
      const s = lights.get(v);
      if (!s) return false;
      const held2 = s.press || s.key;
      const target = LIGHT2.on && held2 ? LIGHT2.press : 0;
      if (still) {
        const changed = s.glow.x !== target;
        s.glow.x = target;
        s.glow.v = 0;
        return changed;
      }
      return stepSpring(s.glow, target, held2 ? { omega: 2 * Math.PI / Math.max(LIGHT2.rise, 0.01), zeta: clamp(1 - LIGHT2.riseBounce, 0.05, 1) } : { omega: 2 * Math.PI / Math.max(LIGHT2.fade, 0.01), zeta: 1 }, dt);
    };
    const CHOICES = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])";
    const flashes = /* @__PURE__ */ new Map();
    const flashTune = (small, brief = false) => {
      if (brief) return { ...flashTune(small), ...GLOW_BRIEF };
      if (small <= 0) return GLOW;
      if (small >= 1) return GLOW_SMALL;
      const mixed = { ...GLOW };
      for (const name of Object.keys(mixed)) mixed[name] = lerp(GLOW[name], GLOW_SMALL[name], small);
      return mixed;
    };
    const flash = (v, x, y, choice, on2, halo = false, brief = false) => {
      const host2 = hostOf(v);
      if (!host2) return null;
      let f = flashes.get(v);
      if (!f) flashes.set(v, f = { glow: { x: 0, v: 0 }, spread: { x: 0, v: 0 }, x: 0, y: 0, hold: 0, level: 0, small: 0, height: 0, by: -1, key: false, choice: false, halo: false, brief: false });
      const r = host2.getBoundingClientRect();
      if (f.glow.x < 0.08) f.spread.x = f.spread.v = 0;
      f.x = x === void 0 ? 0 : clamp(x - (r.left + r.width / 2), -r.width / 2, r.width / 2);
      f.y = y === void 0 ? 0 : clamp(y - (r.top + r.height / 2), -r.height / 2, r.height / 2);
      f.choice = !!choice;
      f.halo = halo;
      f.brief = brief;
      f.height = (choice ?? on2 ?? host2).offsetHeight;
      f.small = choice ? 0 : 1 - smooth(2, 2.4, (on2 ?? host2).offsetWidth / Math.max(f.height, 1));
      const tune = flashTune(f.small, f.brief);
      f.level = Math.min(Math.max(f.glow.x, 0) + (choice ? tune.select : 1), tune.stack);
      f.hold = tune.hold;
      wake();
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
      const a = stepSpring(f.glow, lit ? f.level : 0, { omega: lit ? tune.riseSpeed : tune.fadeSpeed, zeta: 1 }, dt);
      const b = stepSpring(f.spread, lit || f.glow.x > 4e-3 ? 1 : 0, { omega: tune.spreadSpeed, zeta: 1 }, dt);
      return holding || a || b && f.glow.x > 4e-3;
    };
    const flashOf = (v) => {
      const f = flashes.get(v);
      if (!f || f.glow.x <= 4e-3) return void 0;
      const tune = flashTune(f.small, f.brief);
      const k = Math.max(0.5, v.grow ?? 1);
      const far = clamp(f.spread.x);
      const reach = f.choice ? tune.selectReach + tune.selectSpread * far : tune.reach + tune.spread * far;
      return { x: f.x / k, y: f.y / k, r: f.height * reach, amount: Math.max(0, f.glow.x) * tune.amount, blob: 1, halo: f.halo ? { around: "body", amount: tune.halo } : void 0 };
    };
    const pulls = /* @__PURE__ */ new Map();
    const pulledOf = (v) => {
      let p = pulls.get(v);
      if (!p) pulls.set(v, p = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, by: null, driftX: 0, driftY: 0, own: null, moved: "", scaled: "" });
      return p;
    };
    const restOf = (host2, p) => {
      const r = host2.getBoundingClientRect();
      return { x: r.left + r.width / 2 - p.x.x, y: r.top + r.height / 2 - p.y.x };
    };
    const letGo = (v, p) => {
      p.by = null;
      v.held = false;
    };
    const stepPull = (v, dt, still) => {
      const p = pulls.get(v);
      if (!p && v.grow === void 0) return false;
      const host2 = hostOf(v);
      if (!host2) return false;
      const s = p ?? pulledOf(v);
      if (s.by && (v.pull !== true || !PULL.on)) letGo(v, s);
      let sx = 1;
      let sy = 1;
      let moving = false;
      if (still) {
        s.x.x = s.x.v = s.y.x = s.y.v = s.driftX = s.driftY = 0;
      } else if (s.by || s.x.x !== 0 || s.y.x !== 0 || s.x.v !== 0 || s.y.v !== 0 || s.driftX !== 0 || s.driftY !== 0) {
        const w = Math.max(host2.offsetWidth, 1);
        const h = Math.max(host2.offsetHeight, 1);
        const size = Math.max(w, h);
        const small = size <= PULL.smallUntil;
        let tx = 0;
        let ty = 0;
        const by = s.by;
        if (by) {
          const at2 = restOf(host2, s);
          const dx = small ? by.nowX - by.x - (at2.x - by.cx) : by.nowX - clamp(by.nowX, at2.x - w / 2, at2.x + w / 2);
          const dy = small ? by.nowY - by.y - (at2.y - by.cy) : by.nowY - clamp(by.nowY, at2.y - h / 2, at2.y + h / 2);
          const limit = small ? PULL.smallReach + PULL.smallReachPerPx * size : Math.min(PULL.reachMax, PULL.reach + PULL.reachPerPx * size);
          tx = rubberBand(dx, limit, PULL.resistance);
          ty = rubberBand(dy, limit, PULL.resistance);
          if (dt > 0) {
            s.driftX += ((at2.x - by.lastX) / dt - s.driftX) * Math.min(1, dt * PULL.driftIn);
            s.driftY += ((at2.y - by.lastY) / dt - s.driftY) * Math.min(1, dt * PULL.driftIn);
          }
          by.lastX = at2.x;
          by.lastY = at2.y;
        } else {
          s.driftX = Math.abs(s.driftX) < 1 ? 0 : s.driftX * Math.exp(-dt * PULL.driftOut);
          s.driftY = Math.abs(s.driftY) < 1 ? 0 : s.driftY * Math.exp(-dt * PULL.driftOut);
        }
        const spring = by ? { omega: 2 * Math.PI / (PULL.follow + PULL.followPerPx * by.size), zeta: 1 } : { omega: 2 * Math.PI / PULL.release, zeta: 1 - PULL.releaseBounce };
        const mx = stepSpring(s.x, tx, spring, dt);
        const my = stepSpring(s.y, ty, spring, dt);
        const most = small ? PULL.smallStretchMax : PULL.stretchMax;
        const along2 = (pull, length, drift) => Math.min(most, PULL.stretch * Math.abs(pull.x) / length + PULL.stretchPerSpeed * Math.abs(pull.v) + PULL.stretchPerDrift * Math.abs(drift));
        const kx = along2(s.x, w, s.driftX);
        const ky = along2(s.y, h, s.driftY);
        sx = (1 + kx) / Math.sqrt(1 + ky);
        sy = (1 + ky) / Math.sqrt(1 + kx);
        moving = !!by || mx || my || s.driftX !== 0 || s.driftY !== 0;
      }
      const on2 = Math.abs(s.x.x) > 0.01 || Math.abs(s.y.x) > 0.01;
      const px = `${s.x.x.toFixed(3)}px`;
      const py = `${s.y.x.toFixed(3)}px`;
      const moved = !on2 ? "" : s.own ? `calc(${s.own[0]} + ${px}) calc(${s.own[1] ?? "0px"} + ${py})` : `${px} ${py}`;
      const grow = v.grow ?? 1;
      const even = Math.abs(sx - 1) < 1e-4 && Math.abs(sy - 1) < 1e-4;
      const scaled = even ? grow === 1 ? "" : grow.toFixed(4) : `${(grow * sx).toFixed(5)} ${(grow * sy).toFixed(5)}`;
      if (moved !== s.moved || scaled !== s.scaled) moving = true;
      if (moved !== s.moved) host2.style.translate = s.moved = moved;
      if (scaled !== s.scaled) host2.style.scale = s.scaled = scaled;
      const at = v.pulled ?? (v.pulled = { x: 0, y: 0, sx: 1, sy: 1 });
      at.x = on2 ? s.x.x : 0;
      at.y = on2 ? s.y.x : 0;
      at.sx = even ? 1 : sx;
      at.sy = even ? 1 : sy;
      return moving;
    };
    const aimOf = (m) => {
      const dx = pointer.x - m.screenX;
      const dy = pointer.y - m.screenY;
      const d = Math.hypot(dx, dy);
      const mix = m.cursorLight ? pointer.mix : 0;
      const aim = mix > 0 && d > 0.5 ? Math.round(Math.atan2(dy, dx) * (360 / Math.PI)) * Math.PI / 360 : -Math.PI / 2;
      return { aim, mix };
    };
    const shineOf = (lit, m) => {
      const shine = LIGHT2.on && m.pointerLight !== false ? clamp(lit.glow.x) : 0;
      if (shine <= 0) return null;
      const pageL = 0.2126 * m.surface[0] + 0.7152 * m.surface[1] + 0.0722 * m.surface[2];
      const side = lit.onBlob && lit.blob ? Math.max(lit.blob.hx, lit.blob.hy) : Math.max(m.hx, m.hy);
      const span = clamp(LIGHT2.size * 2 * side, LIGHT2.sizeMin, Math.max(LIGHT2.sizeMin, LIGHT2.sizeMax));
      return [lit.x, lit.y, span, shine * clamp(lerp(LIGHT2.strengthDark, LIGHT2.strength, smooth(0.25, 0.6, pageL)))];
    };
    const NEAR = 4;
    const NEAR_NAMES = Array.from(
      { length: NEAR },
      (_, i) => ["uNear", "uNearShape", "uNearTint", "uNearLine", "uNearLook", "uNearShade", "uNearMirror", "uNearGlow", "uNearLight"].map((name) => `${name}[${i}]`)
    );
    const NEAR_PAIR = Array.from({ length: NEAR }, (_, i) => `uNearPair[${i}]`);
    const NEAR_VALUES = NEAR_NAMES[0].length * 4 + 2;
    const mirrorOf = (m) => m.refraction ? m.strength * Math.max(0, m.tune?.mirror ?? 1) * clamp((1 - m.refraction.frost) / 0.4) : 0;
    const mirrorShapeOf = (m) => {
      const reached = m.reflection ? clamp(m.reflection.height * MIRROR.reach, MIRROR.reachMin, Math.max(MIRROR.reachMin, MIRROR.reachMax)) : 0;
      const deep = Math.max(0.01, MIRROR.depth) * Math.max(1, Math.min(m.hx, m.hy, reached || Infinity));
      return { deep, reach: mirrorOf(m) > 0 && m.reflection ? reached : 0, soft: Math.max(0, MIRROR.soft) * reached };
    };
    const nears = /* @__PURE__ */ new Map();
    let shownButtons = /* @__PURE__ */ new Set();
    let meltsChanged = false;
    const measure = (v, m) => {
      const host2 = hostOf(v);
      if (!host2 || !m || m.width < 2 || m.height < 2) return null;
      const g = m.scale && m.scale > 0 ? m.scale : 1;
      const radius = Math.max(0, Math.min(m.radius, m.hx - 0.5, m.hy - 0.5));
      const band = m.refraction ? (m.band ?? 0) * m.unit : 0;
      return {
        v,
        m,
        host: host2,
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
    const nearValues = (a, b, k, join, out) => {
      const to = 1 / a.du;
      const m = b.m;
      const r = m.refraction;
      const width = m.border ? Math.max(0, m.borderWidth ?? 1) : 0;
      const line = m.border ?? m.color;
      out.push((b.x - a.sx) * to, (b.y - a.sy) * to, b.hx * to, b.hy * to);
      out.push(b.r * to, b.fr * to, Math.max(k * to, 1e-3), Math.max(m.bevel, 2) * b.du * to);
      out.push(m.color[0], m.color[1], m.color[2], r ? clamp(r.frost) : 0);
      out.push(line[0], line[1], line[2], width > 0 ? clamp(m.borderAlpha ?? 1) : 0);
      out.push((r?.refract ?? 0) * b.du * to, r ? 1 : 0, width * b.g * to, aimOf(m).aim);
      out.push(m.shadow * m.strength, m.shadowSoftness * b.du * to, m.shadowOffset * b.du * to, b.du * to);
      const shapeB = mirrorShapeOf(m);
      const mine = mirrorOf(a.m);
      out.push(shapeB.deep * b.g * to, shapeB.reach * b.g * to, shapeB.soft * b.g * to, mine > 0 ? mirrorOf(m) / mine : 0);
      const glow = m.glow ?? flashOf(b.v);
      if (glow) out.push((b.sx + glow.x * b.g - a.sx) * to, (b.sy + glow.y * b.g - a.sy) * to, glow.r * b.g * to, Math.max(0, glow.amount));
      else out.push(0, 0, 1, 0);
      const lit = lights.get(b.v);
      const light = lit ? shineOf(lit, m) : null;
      if (light) out.push((b.sx + light[0] * b.g - a.sx) * to, (b.sy + light[1] * b.g - a.sy) * to, light[2] * b.g * to, light[3]);
      else out.push(0, 0, 1, 0);
      out.push(a.host.compareDocumentPosition(b.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : 0, join);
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
          if (k > 0.05) found.push({ b, gap, k, join: (1 - smooth(soft / 4, soft / 2, gap)) * clamp(COHESION.light) });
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
        const from = Math.max(0, Math.floor(clamp(lo * dpr, 0, size) - reach));
        const to = Math.min(size, Math.ceil(clamp(hi * dpr, 0, size) + reach));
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
      let up = hy;
      let down = hy;
      if (m.shadow * m.strength > 0) {
        const soft = m.shadowSoftness;
        const off = m.shadowOffset;
        if (!(soft > 0) || !Number.isFinite(off)) return null;
        side = hx + 1.5 * soft;
        up = hy + Math.max(0, soft - off, 1.5 * soft - 1.6 * off);
        down = hy + Math.max(0, soft + off, 1.5 * soft + 1.6 * off);
      }
      const k = unit * dpr;
      const cx = (m.cx + m.bodyX) / unit;
      const cy = m.cy / unit;
      const x0 = Math.max(0, Math.floor((cx - side) * k) - SHOWN.pad);
      const x1 = Math.min(devW, Math.ceil((cx + side) * k) + SHOWN.pad);
      const y0 = Math.max(0, Math.floor((cy - up) * k) - SHOWN.pad);
      const y1 = Math.min(devH, Math.ceil((cy + down) * k) + SHOWN.pad);
      if (!(x1 > x0 && y1 > y0)) return null;
      return (x1 - x0) * (y1 - y0) < SHOWN.most * devW * devH ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : null;
    };
    const draw = (v, refresh, repaint, read2) => {
      const m = read2 !== void 0 ? read2 : v.lens(refresh);
      let on2 = shown.get(v);
      if (!on2) shown.set(v, on2 = { sent: [], box: "" });
      if (!m || m.width < 2 || m.height < 2) {
        v.ctx.clearRect(0, 0, v.canvas.width, v.canvas.height);
        on2.sent.length = 0;
        return;
      }
      const box = `${m.left}|${m.top}|${m.width}|${m.height}`;
      if (box !== on2.box) {
        on2.box = box;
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
        on2.sent.length = 0;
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
        if (!p) painted.set(v, p = { back: { tex: null, w: 0, h: 0 }, front: { tex: null, w: 0, h: 0 }, w: 0, h: 0, skip: 0, at: 0, held: null });
        const now = performance.now();
        const sized2 = p.w === devW && p.h === devH && p.skip === skip;
        const held2 = holds(p.held, part);
        fresh = !repaint && sized2 && held2 && now - p.at < REPAINT_EVERY;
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
      const clear = r ? clamp((1 - r.frost) / 0.4) : 0;
      const mirror = m.strength * Math.max(0, m.tune?.mirror ?? 1) * clear;
      const f = mirror > 1e-3 ? m.reflection : void 0;
      if (refresh && m.reflection && !f) {
        const idle = mirrored.get(v);
        if (idle) idle.due = true;
      }
      let picture;
      if (f) {
        let a = mirrored.get(v);
        if (!a) mirrored.set(v, a = { pic: { tex: null, w: 0, h: 0 }, w: 0, h: 0, at: 0, left: 0, top: 0, reach: 0, due: true, timer: 0, busy: false });
        const taken = a;
        const reach = clamp(f.height * MIRROR.reach, MIRROR.reachMin, Math.max(MIRROR.reachMin, MIRROR.reachMax));
        const aw = Math.max(2, Math.ceil((m.width + 2 * reach) * AROUND_SCALE));
        const ah = Math.max(2, Math.ceil((m.height + 2 * reach) * AROUND_SCALE));
        const now = performance.now();
        if (refresh || f.live && repaint || a.w !== aw || a.h !== ah || a.reach !== reach) a.due = true;
        if (a.due && a.w && busy && !f.live && now - a.at < AROUND_WAIT) {
          a.busy = true;
        } else if (a.due && a.w && now - a.at < AROUND_EVERY) {
          if (!a.timer)
            a.timer = window.setTimeout(
              () => {
                taken.timer = 0;
                if (mirrored.get(v) !== taken) return;
                v.repaint = true;
                wake();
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
          a.w = aw;
          a.h = ah;
          a.at = now;
          a.left = m.left;
          a.top = m.top;
          a.reach = reach;
          pictured.push(a);
          fresh = false;
        }
        set("uAroundBox", (a.left - m.left - a.reach) / unit, (a.top - m.top - a.reach) / unit, a.w / AROUND_SCALE / unit, a.h / AROUND_SCALE / unit);
        set("uAroundScale", AROUND_SCALE * unit);
        set("uReach", reach / unit);
      } else {
        set("uAroundBox", 0, 0, 1, 1);
        set("uAroundScale", 1);
        set("uReach", 0);
      }
      set("uTextured", r ? 1 : 0);
      set("uRefract", r?.refract ?? 0);
      set("uMag", r?.magnify ?? 0);
      set("uDisp", r?.dispersion ?? 0);
      set("uBlurCenter", r?.blurCenter ?? 0);
      set("uBlurEdge", r?.blurEdge ?? 0);
      set("uBlurShift", Math.log2(Math.max(unit * dpr / 2.27, 1e-3)));
      set("uFrost", r?.frost ?? 0);
      set("uBackSkip", skip);
      set("uFrostBlur", Math.max(0, r?.blur ?? 0) / unit);
      set("uFrostMix", clamp(r?.blurMix ?? 1));
      const radial = Math.max(0, r?.radial ?? 0);
      set("uRadial", radial * window.innerWidth / unit, radial * window.innerHeight / unit);
      const bezel = r?.bezel && r.bezel.depth > 0 ? r.bezel : void 0;
      set("uBezel", bezel ? bezel.depth / unit : 0, bezel ? bezel.bend / unit : 0, bezel ? clamp(bezel.zoom ?? 1, 0.25, 8) : 1, bezel ? Math.max(0, bezel.split ?? 0) : 0);
      set("uBezelShine", bezel ? clamp(bezel.shine ?? 0) : 0);
      set("uCssPx", 1 / unit);
      set("uSize", devW, devH);
      set("uUnit", unit * dpr);
      set("uDevicePx", 1 / (unit * dpr));
      set("uCenter", m.cx / unit, m.cy / unit);
      set("uHalf", Math.max(m.hx / unit, 0.5), Math.max(m.hy / unit, 0.5));
      const radius = Math.max(0, Math.min(m.radius, m.hx - 0.5, m.hy - 0.5) / unit);
      set("uRadius", radius);
      const band = r ? bezel ? bezel.depth / unit : m.band ?? 0 : 0;
      set("uBand", band);
      const field = (corner) => Math.min(Math.max(corner, band), Math.max(0, (Math.min(m.hx, m.hy) - 0.5) / unit));
      set("uFieldRadius", field(radius));
      const [tl, tr, br, bl] = m.corners ? m.corners.map((corner) => Math.max(0, Math.min(corner, m.hx - 0.5, m.hy - 0.5) / unit)) : [radius, radius, radius, radius];
      set("uCorners", tl, tr, br, bl);
      set("uFieldCorners", field(tl), field(tr), field(br), field(bl));
      set("uBodyX", m.bodyX / unit);
      set("uDrop", (m.droplet?.x ?? 0) / unit, (m.droplet?.r ?? 0) / unit, (m.droplet?.k ?? 0) / unit);
      const drops = m.droplets;
      const dropCount = drops ? Math.min(DROP_NAMES.length, drops.length) : 0;
      set("uDropCount", dropCount);
      for (let i = 0; i < dropCount; i++) set(DROP_NAMES[i], drops[i].x / unit, drops[i].y / unit, drops[i].r / unit, drops[i].k / unit);
      const blob = m.blob;
      set("uBlob", (blob?.x ?? 0) / unit, (blob?.y ?? 0) / unit, (blob?.hx ?? 0) / unit, (blob?.hy ?? 0) / unit);
      set("uBlobShape", (blob?.r ?? 0) / unit, (blob?.k ?? 0) / unit);
      set("uBlobNeck", (blob?.neck?.x ?? 0) / unit, (blob?.neck?.w ?? 0) / unit);
      set("uBlobFade", blob?.fade?.amount ?? 0, blob?.fade?.reach ?? 0.5);
      const mat = blob?.material;
      set("uBlobMat", clamp(mat?.frost ?? 0), Math.max(0, mat?.blur ?? 0) / unit, Math.max(0.05, mat?.bendCurve ?? 1.6), 0.35 * Math.max(0.05, mat?.bendDepth ?? 1));
      set("uBlobLine", Math.max(0, mat?.borderWidth ?? 0) / unit, clamp(mat?.borderAlpha ?? 0), mat ? 1 : 0, clamp(mat?.borderShade ?? 1));
      const look = mat?.color ?? m.color;
      set("uBlobLook", look[0], look[1], look[2], Math.max(0, mat?.saturation ?? m.tune?.saturation ?? 1));
      set("uBevel", Math.max(m.bevel, 2));
      const k = m.tune ?? {};
      set("uRim", 0.55 * m.strength * (k.rim ?? 1));
      set("uCaustic", 0.08 * m.strength * (k.caustic ?? 1));
      set("uInner", 0.1 * m.strength * (k.inner ?? 1));
      set("uTopRefl", 0.3 * m.strength * (k.reflection ?? 1));
      set("uTopBase", 0.02 * m.strength * (k.reflection ?? 1));
      set("uRimWidth", Math.max(0.05, k.rimWidth ?? 1));
      set("uFresnel", 0.02 * (k.fresnel ?? 1));
      const reached = m.reflection ? clamp(m.reflection.height * MIRROR.reach, MIRROR.reachMin, Math.max(MIRROR.reachMin, MIRROR.reachMax)) : 0;
      const deep = Math.max(0.01, MIRROR.depth) * Math.max(1, Math.min(m.hx, m.hy, reached || Infinity)) / unit;
      set("uMirror", clamp(MIRROR.line) * mirror, MIRROR.band * mirror, deep, clamp(MIRROR.dim));
      set("uSoft", Math.max(0, MIRROR.soft) * reached / unit);
      const shares = Math.max(MIRROR.near + MIRROR.mid + MIRROR.far, 1e-3);
      set("uSeen", MIRROR.near / shares, MIRROR.mid / shares, MIRROR.far / shares, Math.max(0, MIRROR.gain));
      set("uBounce", Math.max(0, MIRROR.bounce), clamp(MIRROR.tint) * clear);
      set("uFall", Math.max(0.05, MIRROR.fall));
      set("uUnder", Math.max(0, MIRROR.under), Math.max(MIRROR.under + 1e-3, MIRROR.underFull));
      set("uBendCurve", Math.max(0.05, k.bendCurve ?? 1.6));
      set("uEdgeBand", 0.35 * Math.max(0.05, k.bendDepth ?? 1));
      set("uSaturation", Math.max(0, k.saturation ?? 1));
      set("uFrostEdge", Math.max(0.05, k.frostEdge ?? 1));
      set("uShadow", m.shadow * m.strength);
      set("uShadowSoft", m.shadowSoftness);
      set("uShadowOffset", m.shadowOffset);
      set("uShadowFlush", m.shadowFlush ? 1 : 0);
      set("uSurface", ...m.surface);
      set("uColor", ...m.color);
      set("uEdgeClear", m.edgeClear);
      set("uBorder", ...m.border ?? m.color);
      const outlined = m.outline && m.outline.alpha > 0 ? Math.max(0, m.outline.width) : 0;
      set("uBorderWidth", m.border ? (Math.max(0, m.borderWidth ?? 1) + outlined) / unit : 0);
      set("uOutline", ...m.outline?.color ?? m.color, outlined ? clamp(m.outline.alpha) : 0);
      set("uOutlineWidth", outlined / unit);
      set("uBorderAlpha", clamp(m.borderAlpha ?? 1));
      const { aim, mix: lightMix } = aimOf(m);
      set("uLightDir", Math.cos(aim), Math.sin(aim));
      set("uLightMix", lightMix);
      const glow = m.glow ?? flashOf(v);
      set("uGlow", (glow?.x ?? 0) / unit, (glow?.y ?? 0) / unit, (glow?.r ?? 0) / unit, Math.max(0, glow?.amount ?? 0));
      set("uGlowHalo", glow?.halo ? glow.halo.around === "blob" && blob ? 2 : 1 : 0, clamp(glow?.halo?.amount ?? 0));
      set("uGlowBlob", clamp(glow?.blob ?? 1));
      let lit = lights.get(v);
      const shared = m.lightOf && m.lightOf !== v ? lights.get(m.lightOf) : void 0;
      if (shared) {
        lit = { ...shared, x: shared.x + shared.sx - shared.bodyX - m.screenX, y: shared.y + shared.sy - m.screenY };
      } else if (LIGHT2.on && m.pointerLight !== false) {
        if (!lit) {
          const host2 = hostOf(v);
          lit = { glow: { x: 0, v: 0 }, x: 0, y: 0, press: false, key: false, free: !!host2 && getComputedStyle(host2).pointerEvents === "none", sx: 0, sy: 0, hx: 0, hy: 0, bodyX: 0, blob: null, onBlob: false };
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
      if (light) set("uLight", light[0] / unit, light[1] / unit, light[2] / unit, light[3]);
      else set("uLight", 0, 0, 1, 0);
      const near = v.button === true && COHESION.on ? nears.get(v) : void 0;
      const count = near ? Math.min(NEAR, near.length / NEAR_VALUES) : 0;
      set("uNearCount", count);
      if (count) set("uNearFade", Math.max(0.01, COHESION.lightFade));
      for (let i = 0; i < count; i++) {
        const names2 = NEAR_NAMES[i];
        for (let j = 0; j < names2.length; j++) {
          const at = i * NEAR_VALUES + j * 4;
          set(names2[j], near[at], near[at + 1], near[at + 2], near[at + 3]);
        }
        set(NEAR_PAIR[i], near[i * NEAR_VALUES + NEAR_VALUES - 2], near[i * NEAR_VALUES + NEAR_VALUES - 1]);
      }
      if (fresh && on2.sent.length === sent.length && sent.every((value, i) => value === on2.sent[i])) return;
      on2.sent = sent.slice();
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
      gl.activeTexture(gl.TEXTURE2);
      if (picture) upload(picture.pic, around.canvas, true);
      else gl.bindTexture(gl.TEXTURE_2D, f && mirrored.get(v)?.pic.tex || blank.back);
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
      for (const step of [...drivers]) {
        if (step(dt)) moving = true;
        else drivers.delete(step);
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
    let raf = 0;
    let last2 = 0;
    const frame = (now) => {
      raf = 0;
      if (dead) return;
      const dt = last2 ? Math.min((now - last2) / 1e3, 1 / 30) : 1 / 60;
      last2 = now;
      const still = reduced.matches;
      const target = pointer.active && !still ? 1 : 0;
      const before = pointer.mix;
      pointer.mix += (target - pointer.mix) * Math.min(1, dt * 6);
      if (Math.abs(pointer.mix - target) < 2e-3) pointer.mix = target;
      const relight = pointer.moved || pointer.mix !== before;
      pointer.moved = false;
      let running = pointer.mix !== target;
      busy = ranLast || running;
      if (stepDrivers(dt)) running = busy = true;
      const melting = COHESION.on;
      if (!melting && nears.size) {
        for (const v of nears.keys()) {
          v.near = void 0;
          v.dirty = true;
        }
        nears.clear();
      }
      const due = [];
      let regroup = meltsChanged;
      meltsChanged = false;
      for (const v of views) {
        const stepped = v.step(dt, still);
        const pulled = stepPull(v, dt, still);
        const moving = stepped || pulled;
        const lit = stepLight(v, dt, still);
        const flashing = stepFlash(v, dt, still);
        const glowing = lit || flashing;
        if (moving || glowing) running = busy = true;
        const melts = melting && v.button === true;
        if (melts && v.visible !== shownButtons.has(v)) regroup = true;
        if (!v.visible) continue;
        const again = v.repaint === true;
        if (moving || glowing || v.dirty || again || relight) {
          const refresh = v.dirty;
          v.dirty = false;
          v.repaint = false;
          if (melts) due.push({ v, refresh, repaint: moving || refresh || again });
          else draw(v, refresh, moving || refresh || again);
        }
      }
      if (melting && (due.length || regroup)) {
        const lensOf = /* @__PURE__ */ new Map();
        for (const d of due) lensOf.set(d.v, d.v.lens(d.refresh));
        const { changed, regrouped } = cohere(lensOf);
        for (const d of due) draw(d.v, d.refresh, d.repaint || regrouped.has(d.v), lensOf.get(d.v));
        for (const v of changed) if (v.visible && !due.some((d) => d.v === v)) draw(v, false, regrouped.has(v), lensOf.get(v));
      }
      if (relit) running = true;
      relit = false;
      if (running) for (const a of pictured) a.busy = true;
      pictured.length = 0;
      ranLast = running;
      if (running) wake();
      else {
        if (!raf) last2 = 0;
        let again = false;
        for (const [v, a] of mirrored) {
          if (!a.busy) continue;
          a.busy = false;
          a.due = true;
          a.at = 0;
          v.repaint = true;
          again = true;
        }
        if (again) wake();
      }
    };
    const wake = () => {
      if (!raf && !dead) raf = requestAnimationFrame(frame);
    };
    const invalidateAll = () => {
      for (const v of views) v.dirty = true;
      wake();
    };
    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
        pointer.moved = true;
        wake();
      },
      { passive: true }
    );
    document.documentElement.addEventListener("pointerleave", () => {
      pointer.active = false;
      pointer.moved = true;
      wake();
    });
    window.addEventListener(
      "pointerdown",
      (e) => {
        if (!PULL.on || e.button !== 0 || reduced.matches || !(e.target instanceof Node) || HANDED_ON.has(e)) return;
        let held2 = null;
        let heldHost = null;
        for (const v of views) {
          const host2 = hostOf(v);
          if (v.pull !== true || !host2 || !host2.contains(e.target) || host2.matches(':disabled, [data-disabled], [aria-disabled="true"]')) continue;
          if (pulls.get(v)?.by) return;
          if (!heldHost || heldHost.contains(host2)) {
            held2 = v;
            heldHost = host2;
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
        wake();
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
          wake();
        }
      },
      { passive: true, capture: true }
    );
    const unhold = (e) => {
      for (const [v, p] of pulls) {
        if (p.by?.id !== e.pointerId) continue;
        letGo(v, p);
        wake();
      }
    };
    window.addEventListener("pointerup", unhold, { passive: true, capture: true });
    window.addEventListener("pointercancel", unhold, { passive: true, capture: true });
    const lightMoved = () => {
      pointer.moved = true;
      wake();
    };
    window.addEventListener(
      "pointermove",
      (e) => {
        if (!LIGHT2.on || e.pointerId !== beam.id) return;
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
        if (!LIGHT2.on || e.button !== 0 || HANDED_ON.has(e)) return;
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
        if (e.button !== 0 || HANDED_ON.has(e) || !(e.target instanceof Node)) return;
        const choice = e.target instanceof Element ? e.target.closest(CHOICES) : null;
        const chosen = choice && !choice.matches('[data-disabled], [aria-disabled="true"]') ? choice : null;
        let hit = null;
        let hitHost = null;
        for (const v of views) {
          const host2 = hostOf(v);
          if (!host2 || host2.matches(':disabled, [data-disabled], [aria-disabled="true"]')) continue;
          if (v.button === true ? !(v.pressArea ?? host2).contains(e.target) : !chosen || v.choices === false || !v.visible || !host2.contains(chosen)) continue;
          if (!hitHost || hitHost.contains(host2)) {
            hit = v;
            hitHost = host2;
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
        wake();
      }
    };
    window.addEventListener("pointerup", unflash, { passive: true, capture: true });
    window.addEventListener("pointercancel", unflash, { passive: true, capture: true });
    const flashKey = (e) => {
      if (e.key !== " " && e.key !== "Enter") return;
      const down = e.type === "keydown";
      if (down && e.repeat) return;
      if (!down) {
        for (const f of flashes.values()) f.key = false;
        return wake();
      }
      const focused = document.activeElement;
      if (!focused) return;
      const choice = focused.closest(CHOICES);
      const chosen = choice && !choice.matches('[data-disabled], [aria-disabled="true"]') ? choice : null;
      let surface = null;
      let surfaceHost = null;
      for (const v of views) {
        const host2 = hostOf(v);
        if (!host2 || host2.matches(':disabled, [data-disabled], [aria-disabled="true"]')) continue;
        if (v.button === true) {
          if (!focused.contains(v.canvas)) continue;
          const f = flash(v);
          if (f) f.key = true;
        } else if (chosen && v.choices !== false && v.visible && host2.contains(chosen) && (!surfaceHost || surfaceHost.contains(host2))) {
          surface = v;
          surfaceHost = host2;
        }
      }
      if (surface && chosen) {
        const r = chosen.getBoundingClientRect();
        const f = flash(surface, r.left + r.width / 2, r.top + r.height / 2, chosen);
        if (f) f.key = true;
      }
      wake();
    };
    window.addEventListener("keydown", flashKey, true);
    window.addEventListener("keyup", flashKey, true);
    window.addEventListener(
      "focusout",
      () => {
        for (const f of flashes.values()) f.key = false;
        wake();
      },
      true
    );
    const key = (e) => {
      if (e.key !== " " && e.key !== "Enter") return;
      const down = e.type === "keydown";
      if (down && (!LIGHT2.on || e.repeat)) return;
      const focused = document.activeElement;
      for (const [v, s] of lights) {
        const held2 = down && !s.free && !!focused && focused.contains(v.canvas);
        if (held2 && !s.key && !s.press) {
          s.x = s.bodyX;
          s.y = 0;
        }
        s.key = held2;
      }
      wake();
    };
    window.addEventListener("keydown", key, true);
    window.addEventListener("keyup", key, true);
    window.addEventListener(
      "focusout",
      () => {
        for (const s of lights.values()) s.key = false;
        wake();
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
        const host2 = hostOf(v);
        v.held = false;
        if (host2 && p.moved) host2.style.translate = "";
        if (host2 && p.scaled) host2.style.scale = "";
      }
      pulls.clear();
      startCoast();
      engine = void 0;
    });
    return {
      add: (v) => {
        views.add(v);
        meltsChanged = true;
        wake();
      },
      remove: (v) => {
        views.delete(v);
        lights.delete(v);
        flashes.delete(v);
        if (v.button === true) {
          meltsChanged = true;
          wake();
        }
        nears.delete(v);
        shownButtons.delete(v);
        v.near = void 0;
        const pulled = pulls.get(v);
        if (pulled) {
          pulls.delete(v);
          v.held = false;
          const host2 = hostOf(v);
          if (host2 && pulled.moved) host2.style.translate = "";
          if (host2 && pulled.scaled) host2.style.scale = "";
        }
        const a = mirrored.get(v);
        if (a) {
          mirrored.delete(v);
          clearTimeout(a.timer);
          gl.deleteTexture(a.pic.tex);
        }
        const p = painted.get(v);
        if (!p) return;
        painted.delete(v);
        gl.deleteTexture(p.back.tex);
        gl.deleteTexture(p.front.tex);
      },
      wake,
      light: (v, how) => {
        if (v.button === true || how?.press) flash(v, void 0, void 0, void 0, how?.on, how?.press === true && v.button !== true, how?.brief);
        else flash(v, void 0, void 0, how?.on ?? hostOf(v) ?? void 0, void 0, false, how?.brief);
      },
      lit: (v) => (flashes.get(v)?.glow.x ?? 0) > 4e-3 || (lights.get(v)?.glow.x ?? 0) > 4e-3,
      drive: (step) => {
        drivers.add(step);
        if (dead) startCoast();
        else wake();
        return () => void drivers.delete(step);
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

  // engine/src/effects/olt/dom-snapshot.ts
  var isVisibleColor2 = (color) => !!color && color !== "transparent" && !/rgba\(.*,\s*0\)$/.test(color) && !/\/\s*0\)$/.test(color);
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
    const clips = radius > 0 || w > box.w + 0.5 || h > box.h + 0.5;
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
      const fades = !isVisibleColor2(stop.color);
      const fromBefore = fades && !!before && isVisibleColor2(before.color);
      const toAfter = fades && !!after && isVisibleColor2(after.color);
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
  function paintBackgrounds(ctx, style, area, bounds, onStale) {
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
      const i0 = tilesX ? Math.floor((bounds.x - x0) / tw) : 0;
      const i1 = tilesX ? Math.floor((bounds.x + bounds.w - x0 - 0.01) / tw) : 0;
      const j0 = tilesY ? Math.floor((bounds.y - y0) / th) : 0;
      const j1 = tilesY ? Math.floor((bounds.y + bounds.h - y0 - 0.01) / th) : 0;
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
  function drawDom(ctx, root2, options2) {
    const { origin, region, pinnedIn, skip, onStale, cacheKey = document.documentElement.className, found } = options2;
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
        for (const node of element.childNodes) {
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
        paintBox(element, style, rect, box, opacity, drawChildren);
      } finally {
        if (shape) ctx.restore();
      }
    };
    const paintBox = (element, style, rect, box, opacity, drawChildren) => {
      const radius = Math.min(parseFloat(style.borderTopLeftRadius) || 0, rect.width / 2, rect.height / 2);
      const backdropBlur = /blur\(([\d.]+)px\)/.exec(style.backdropFilter);
      if (backdropBlur) blurBackdrop(ctx, box, radius, Number(backdropBlur[1]));
      ctx.globalAlpha = opacity;
      const hasBox = style.backgroundClip !== "text";
      if (hasBox && isVisibleColor2(style.backgroundColor)) {
        ctx.beginPath();
        ctx.roundRect(box.x, box.y, box.w, box.h, radius);
        ctx.fillStyle = style.backgroundColor;
        ctx.fill();
      }
      if (hasBox && style.backgroundImage !== "none") {
        const bounds = { ...box };
        if (region) {
          bounds.x = Math.max(box.x, region.left - originX);
          bounds.y = Math.max(box.y, region.top - originY);
          bounds.w = Math.min(box.x + box.w, region.right - originX) - bounds.x;
          bounds.h = Math.min(box.y + box.h, region.bottom - originY) - bounds.y;
        }
        const area = style.backgroundAttachment.includes("fixed") ? { x: -originX, y: -originY, w: innerWidth, h: innerHeight } : box;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(box.x, box.y, box.w, box.h, radius);
        ctx.clip();
        paintBackgrounds(ctx, style, area, bounds, onStale);
        ctx.restore();
      }
      const borderWidth = parseFloat(style.borderTopWidth) || 0;
      if (borderWidth > 0 && style.borderTopStyle !== "none" && isVisibleColor2(style.borderTopColor)) {
        ctx.beginPath();
        ctx.roundRect(box.x + borderWidth / 2, box.y + borderWidth / 2, box.w - borderWidth, box.h - borderWidth, Math.max(0, radius - borderWidth / 2));
        ctx.lineWidth = borderWidth;
        ctx.strokeStyle = style.borderTopColor;
        ctx.setLineDash(style.borderTopStyle === "dashed" ? [4, 3] : []);
        ctx.stroke();
        ctx.setLineDash([]);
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
  function drawAround(ctx, root2, box, reach, options2) {
    drawDom(ctx, root2, {
      ...options2,
      origin: box,
      region: { left: box.left - reach, top: box.top - reach, right: box.left + box.width + reach, bottom: box.top + box.height + reach }
    });
  }

  // engine/src/effects/waterGlass.ts
  var WATER_TARGETS = ".bt-side, .bt-player, .bt-tabbar, .bt-menu, .bt-window";
  var OPTICS = {
    bendMode: "radial",
    borderColor: "#000000",
    borderAlpha: 0,
    borderWidth: 0.95,
    outlineColor: "#000000",
    outlineAlpha: 0,
    outlineWidth: 0.1,
    frostMix: 1,
    frostEdge: 1,
    saturation: 1.5,
    refraction: 1,
    bendDepth: 0.7,
    bendCurve: 12,
    dispersion: 0,
    magnify: 0,
    light: 0,
    cursorLight: false
  };
  var DARK = { tintColor: "#282828", tint: 0.62, borderColor: "#ffffff", borderAlpha: 0.45, outlineColor: "#000000", outlineAlpha: 0.17 };
  var TINT = 0.7;
  var BLUR = 3;
  var attached = /* @__PURE__ */ new Map();
  var observer = null;
  var queued = false;
  var on = false;
  var isDark = () => document.documentElement.dataset.mode === "dark";
  function attach(host2) {
    const engine2 = getGlassEngine();
    if (!engine2) return () => {
    };
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:absolute;z-index:-1;max-width:none;pointer-events:none;width:0;height:0";
    const ctx = canvas.getContext("2d");
    if (!ctx) return () => {
    };
    const cs = getComputedStyle(host2);
    if (cs.position === "static") host2.style.position = "relative";
    host2.style.isolation = "isolate";
    host2.dataset.glassHost = "";
    host2.prepend(canvas);
    let w = 0, h = 0, corner = null, corners = null;
    let surface = [1, 1, 1], color = [1, 1, 1], dark = false, ready = false;
    const view = {
      canvas,
      ctx,
      dirty: true,
      visible: false,
      button: false,
      pull: false,
      grow: 1,
      step: () => false,
      lens: (refresh) => {
        if (refresh) {
          w = host2.offsetWidth;
          h = host2.offsetHeight;
          const style = getComputedStyle(host2);
          const pxOf = (r) => r.endsWith("%") ? Math.min(w, h) * parseFloat(r) / 100 : parseFloat(r) || 0;
          const px = pxOf(style.borderTopLeftRadius);
          corner = px >= Math.min(w, h) / 2 - 0.5 ? null : px;
          const four = [px, pxOf(style.borderTopRightRadius), pxOf(style.borderBottomRightRadius), pxOf(style.borderBottomLeftRadius)];
          corners = corner !== null && four.some((r) => Math.abs(r - px) > 0.01) ? four : null;
          const s = engine2.resolveColor(surfaceColorOf(host2.parentElement));
          surface = [s[0], s[1], s[2]];
          dark = isDark();
          const t = engine2.resolveColor(dark ? DARK.tintColor : "#ffffff");
          color = [t[0], t[1], t[2]];
          host2.dataset.glassTone = dark ? "dark" : "light";
        }
        if (w < 2 || h < 2) return null;
        const sh = h;
        const unit = sh / DESIGN_HEIGHT;
        const bevel = DESIGN_HEIGHT * 0.42;
        const radius = corner === null ? 999 : corner;
        const padX = 24, padTop = 12, padBottom = Math.round(sh * 0.4) + 12;
        const rect = host2.getBoundingClientRect();
        const o = OPTICS;
        const line = dark ? { ...o, ...DARK } : o;
        const bc = line.borderAlpha > 0 ? engine2.resolveColor(line.borderColor) : null;
        const oc = line.outlineAlpha > 0 ? engine2.resolveColor(line.outlineColor) : null;
        const back = (el3) => el3 === host2 || el3.hasAttribute("data-glass-skip");
        return {
          left: -padX - host2.clientLeft,
          top: -padTop - host2.clientTop,
          width: w + 2 * padX,
          height: h + padTop + padBottom,
          unit,
          cx: padX + w / 2,
          cy: padTop + h / 2,
          hx: w / 2,
          hy: h / 2,
          radius,
          corners: corners ?? void 0,
          bodyX: 0,
          bevel: corner === null ? bevel : Math.min(bevel, radius / unit * 1.2),
          band: corner === null ? void 0 : bevel * 0.35 * o.bendDepth,
          shadow: 0.1,
          shadowSoftness: 34 * 0.6,
          shadowOffset: 22 * 0.5,
          strength: 1,
          tune: { bendCurve: o.bendCurve, bendDepth: o.bendDepth, saturation: o.saturation, frostEdge: o.frostEdge },
          color,
          border: bc ? [bc[0], bc[1], bc[2]] : void 0,
          borderAlpha: bc ? clamp(line.borderAlpha * bc[3]) : 1,
          borderWidth: o.borderWidth,
          outline: oc ? { color: [oc[0], oc[1], oc[2]], alpha: clamp(line.outlineAlpha * oc[3]), width: o.outlineWidth } : void 0,
          surface,
          edgeClear: 0.2,
          cursorLight: false,
          pointerLight: true,
          reflection: {
            height: sh,
            live: false,
            paint: (around, reach) => {
              const r = host2.getBoundingClientRect();
              const box = { left: r.left + (r.width - w) / 2 - padX, top: r.top + (r.height - h) / 2 - padTop, width: w + 2 * padX, height: h + padTop + padBottom };
              drawAround(around, document.body, box, reach, { skip: back, onStale: () => {
                view.dirty = true;
                engine2.wake();
              } });
            }
          },
          refraction: {
            paint: (b) => {
              b.translate(padX, padTop);
              b.fillStyle = rgbCss(surface);
              b.fillRect(-padX, -padTop, w + 2 * padX, h + padTop + padBottom);
              const r = host2.getBoundingClientRect();
              const lx = r.left + (r.width - w) / 2, ly = r.top + (r.height - h) / 2;
              drawDom(b, document.body, {
                origin: { left: lx, top: ly },
                region: { left: lx - padX, top: ly - padTop, right: lx + w + padX, bottom: ly + h + padBottom },
                pinnedIn: { left: lx - padX, top: ly - padTop, right: lx + w + padX, bottom: ly + h + padBottom },
                skip: back,
                onStale: () => {
                  view.dirty = true;
                  engine2.wake();
                },
                found: { pinned: [], touched: false, loose: false }
              });
              return true;
            },
            refract: 44 * o.refraction,
            magnify: 0,
            dispersion: 0,
            blurCenter: 0.35,
            blurEdge: 2.2,
            frost: clamp(dark ? DARK.tint : TINT),
            blur: BLUR,
            blurMix: o.frostMix,
            radial: 0.065 * o.refraction
          },
          screenX: rect.left + rect.width / 2,
          screenY: rect.top + rect.height / 2,
          scale: 1
        };
      },
      drawn: () => {
        if (!ready) {
          ready = true;
          host2.dataset.glassReady = "";
        }
      },
      lost: () => {
        delete host2.dataset.glassReady;
      }
    };
    const dirty = () => {
      view.dirty = true;
      engine2.wake();
    };
    const io = new IntersectionObserver(([e]) => {
      view.visible = e.isIntersecting;
      dirty();
    });
    io.observe(host2);
    const ro2 = new ResizeObserver(dirty);
    ro2.observe(host2);
    let scrollQueued = false;
    const onScroll = () => {
      if (scrollQueued) return;
      scrollQueued = true;
      requestAnimationFrame(() => {
        scrollQueued = false;
        view.repaint = true;
        engine2.wake();
      });
    };
    addEventListener("scroll", onScroll, { passive: true, capture: true });
    engine2.add(view);
    return () => {
      engine2.remove(view);
      io.disconnect();
      ro2.disconnect();
      removeEventListener("scroll", onScroll, { capture: true });
      canvas.remove();
      delete host2.dataset.glassReady;
      delete host2.dataset.glassHost;
      delete host2.dataset.glassTone;
      host2.style.isolation = "";
    };
  }
  function scan2() {
    queued = false;
    if (!on) return;
    const found = new Set(document.querySelectorAll(WATER_TARGETS));
    for (const el3 of found) if (!attached.has(el3)) attached.set(el3, attach(el3));
    for (const [el3, off] of [...attached]) if (!el3.isConnected || !found.has(el3)) {
      off();
      attached.delete(el3);
    }
  }
  var queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(scan2);
    }
  };
  function syncWaterGlass(next) {
    if (typeof document === "undefined") return;
    if (next === on) {
      if (on) queue();
      return;
    }
    on = next;
    if (on) {
      observer = new MutationObserver(queue);
      observer.observe(document.body, { childList: true, subtree: true });
      queue();
    } else {
      observer?.disconnect();
      observer = null;
      for (const off of attached.values()) off();
      attached.clear();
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

  // engine/src/effects/index.ts
  function syncEffects(styleId) {
    const effects = getStyle(styleId)?.effects ?? [];
    const water = effects.includes("liquid-glass") && typeof document !== "undefined" && document.documentElement.dataset.glass === "water";
    syncLiquidGlass(effects.includes("liquid-glass") && !water);
    syncWaterGlass(water);
    startRipple();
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
    root2.dataset.glass = a.glass === "clear" || a.glass === "regular" ? a.glass : a.glass === "water" && supportsLens() && !!document.createElement("canvas").getContext("webgl2") ? "water" : "real";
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
  function createPicker(engine2, o = {}) {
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
    const label = el("span", { class: "ts-label" });
    const btn = el("button", { type: "button", class: `${sel.className} bt-select themed-select`.trim(), "aria-haspopup": "listbox", "aria-expanded": "false" }, label, chevron());
    sel.classList.add("ts-native");
    sel.tabIndex = -1;
    sel.setAttribute("aria-hidden", "true");
    sel.after(btn);
    const sync = () => {
      const opt2 = sel.options[sel.selectedIndex];
      label.textContent = opt2?.textContent ?? "";
      label.classList.toggle("hint", !opt2);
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
  var opt = (label, value, selected) => {
    const o = document.createElement("option");
    o.textContent = label;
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
    select(label, items, value, onChange) {
      const sel = el2("select", { class: "input" });
      for (const i of items) sel.append(opt(i.label, i.id, i.id === value));
      sel.value = value;
      sel.setAttribute("aria-label", label);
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
      const label = this.picker.themes().flatMap((g) => g.items).find((t) => t.id === m)?.label ?? m;
      const b = el2("button", { class: "btn", type: "button", textContent: `Use matching colours (${label})` });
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
      const glass = cur.ui === "liquid" ? this.glassRow(cur.glass ?? "real") : null;
      return this.section("UI style", control, hint, glass);
    }
    glassRow(v) {
      const row = el2("div", { class: "tt-row" }, el2("span", { textContent: "Glass" }));
      for (const g of ["water", "real", "regular", "clear"]) {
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
    const engine2 = {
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
      picker: () => createPicker(engine2),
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
      return a && typeof a.theme === "string" && typeof a.ui === "string" ? a : null;
    } catch {
      return null;
    }
  }
  return __toCommonJS(index_exports);
})();
