// The light behind the page, and what is glass over it. Lens, highlight and shadow after Backdrop (github.com/Kyant0/AndroidLiquidGlass, Apache 2.0), the menu
// after compose-kit's Goo.kt; both as compose-kit uses them. All lengths in pixels.
struct Light { at: vec2f, size: vec2f, ink: vec4f }
// `rim`: how strong its lit edge is; `lit`: a light under a press, where (x) and how strong
struct Pane { rect: vec4f, fill: vec4f, round: f32, high: f32, amount: f32, alpha: f32, thick: f32, rim: f32, lit: vec2f }
struct Patch { at: vec2f, spread: f32, weight: f32, ink: vec4f }
// `look`: how blurred (0 to 2), how strong, how white
struct Words { rect: vec4f, look: vec4f }
struct Scene {
    size: vec2f, scale: f32, press: f32,
    bg: vec4f,
    lights: array<Light, 4>,
    panes: array<Pane, 9>,
    drop: vec4f,
    body: vec4f, menu: vec4f, radii: vec2f, soft: f32, dark: f32, neck: vec2f,
    // the menu's lens (how high, how much), and in `way` how far it is from resting
    rim: vec2f, menu_fill: vec4f, way: vec4f,
    // the dock's lens: its press and how much of it is seen; the player's background: how much of it is seen; the words: where they fade out
    lens: vec4f, lens_look: vec4f, veil: vec4f, fade: vec4f,
    patches: array<Patch, 6>,
    words: array<Words, 24>,
}
@group(0) @binding(0) var<uniform> u: Scene;
@group(1) @binding(0) var smp: sampler;
@group(1) @binding(1) var sharp: texture_2d<f32>;
@group(1) @binding(2) var blurred: texture_2d<f32>;
@group(1) @binding(3) var blurrier: texture_2d<f32>;

struct Out { @builtin(position) at: vec4f, @location(0) @interpolate(flat) i: u32 }
@vertex fn full(@builtin(vertex_index) i: u32) -> Out { let p = vec2f(f32(i & 1u) * 4.0 - 1.0, f32(i >> 1u) * 4.0 - 1.0); return Out(vec4f(p, 0.0, 1.0), 0u); }
fn place(p: vec2f) -> vec4f { return vec4f(p.x / u.size.x * 2.0 - 1.0, 1.0 - p.y / u.size.y * 2.0, 0.0, 1.0); }
fn corner(i: u32) -> vec2f { return vec2f(f32(i & 1u), f32(i >> 1u)); }
@vertex fn pane_box(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> Out { let r = u.panes[i].rect; let m = 36.0 * u.scale; return Out(place(mix(r.xy - m, r.zw + m, corner(v))), i); }
@vertex fn goo_box(@builtin(vertex_index) v: u32) -> Out {
    let m = 60.0 * u.scale;
    let lo = min(u.body.xy - u.body.zw, u.menu.xy - u.menu.zw) - m; let hi = max(u.body.xy + u.body.zw, u.menu.xy + u.menu.zw) + m;
    return Out(place(mix(lo, hi, corner(v))), 0u);
}
@vertex fn drop_box(@builtin(vertex_index) v: u32) -> Out { let m = 8.0 * u.scale; return Out(place(mix(u.drop.xy - m, u.drop.zw + m, corner(v))), 0u); }

fn ground(p: vec2f) -> vec3f {
    var c = u.bg.rgb;
    for (var i = 0; i < 4; i++) { let l = u.lights[i]; let t = length((p - l.at) / l.size); c = mix(c, l.ink.rgb, l.ink.a * max(1.0 - t, 0.0)); }
    return c;
}
@fragment fn wash(o: Out) -> @location(0) vec4f {
    let c = ground(o.at.xy);
    // a little noise, or the slow slopes show steps
    let n = fract(52.9829189 * fract(dot(floor(o.at.xy), vec2f(0.06711056, 0.00583715)))) - 0.5;
    return vec4f(c + n / 255.0, 1.0);
}
@fragment fn copy(o: Out) -> @location(0) vec4f { return textureSampleLevel(sharp, smp, o.at.xy / u.size, 0.0); }

fn box(p: vec2f, h: vec2f, r: f32) -> f32 { let q = abs(p) - h + r; return length(max(q, vec2f(0.0))) + min(max(q.x, q.y), 0.0) - r; }
fn slope(p: vec2f, h: vec2f, r: f32) -> vec2f {
    let q = abs(p) - (h - r);
    if (q.x >= 0.0 || q.y >= 0.0) { return sign(p) * normalize(max(q, vec2f(0.0)) + 1e-5); }
    let x = step(q.y, q.x);
    return sign(p) * vec2f(x, 1.0 - x);
}
fn vivid(c: vec3f) -> vec3f { return clamp(mix(vec3f(dot(c, vec3f(0.213, 0.715, 0.072))), c, 1.5), vec3f(0.0), vec3f(1.0)); }
// what is on glass is read: under light text nothing may be bright, under dark text nothing dark, but the colour stays
fn quiet(c: vec3f, dark: f32, knee: f32) -> vec3f {
    let b = mix(vec3f(1.0) - c, c, dark);
    let l = max(dot(b, vec3f(0.213, 0.715, 0.072)), 0.001);
    let k = b * min(l, knee + max(l - knee, 0.0) * 0.25) / l;
    return mix(vec3f(1.0) - k, k, dark);
}
fn lens(sd: f32, high: f32, amount: f32) -> f32 { let x = 1.0 + sd / max(high, 0.001); if (x <= 0.0) { return 0.0; } return (1.0 - sqrt(max(1.0 - x * x, 0.0))) * amount; }
// how much of a blurred edge covers a place `d` away from it
fn haze(d: f32, sigma: f32) -> f32 { let x = d / (sigma * 1.41421356); let t = 1.0 / (1.0 + 0.47047 * abs(x)); let e = 1.0 - (0.3480242 * t - 0.0958798 * t * t + 0.7478556 * t * t * t) * exp(-x * x); return 0.5 - 0.5 * sign(x) * e; }
fn over(top: vec4f, under: vec4f) -> vec4f { return top + under * (1.0 - top.a); }

@fragment fn pane(o: Out) -> @location(0) vec4f {
    let n = u.panes[o.i];
    let half = (n.rect.zw - n.rect.xy) * 0.5; let mid = (n.rect.xy + n.rect.zw) * 0.5; let p = o.at.xy - mid;
    let r = min(n.round, min(half.x, half.y));
    let sd = box(p, half, r);
    let inside = clamp(0.5 - sd, 0.0, 1.0);
    let shadow = 0.1 * haze(box(p - vec2f(0.0, 4.0 * u.scale), half, r), 24.0 * 0.57735 * u.scale) * (1.0 - inside);
    var c = vec4f(0.0);
    if (inside > 0.0) {
        let d = lens(min(sd, 0.0), n.high, n.amount);
        var way = slope(p, half, min(r * 1.5, min(half.x, half.y)));
        // what is read on it has depth: its bend leans away from the middle too
        if (n.thick > 0.5) { way += normalize(p + 0.001); way /= max(length(way), 0.0001); }
        let at = (o.at.xy - d * way) / u.size;
        var g: vec3f;
        if (n.thick > 0.5) { g = textureSampleLevel(blurrier, smp, at, 0.0).rgb; } else { g = textureSampleLevel(blurred, smp, at, 0.0).rgb; }
        g = vivid(g);
        if (n.thick > 0.5) { g = quiet(g, u.dark, 0.30); }
        g = mix(g, n.fill.rgb, n.fill.a);
        // the lit edge: strongest where it faces the light at 45 degrees
        let w = 0.5 * u.scale;
        let edge = clamp(w + 0.5 + sd, 0.0, 1.0) * 0.6 + 0.4 * clamp(1.0 + sd / (w * 3.0), 0.0, 1.0);
        if (n.thick > 0.5) { g += 0.38 * n.rim * edge; } else { g += 0.5 * n.rim * edge * abs(dot(slope(p, half, r), vec2f(0.70710678))); }
        if (n.lit.y > 0.0) { let far = min(half.x, half.y) * 3.0; g += n.lit.y * (0.08 + 0.15 * (1.0 - smoothstep(far * 0.5, far, distance(o.at.xy, vec2f(n.lit.x, mid.y))))); }
        c = vec4f(min(g, vec3f(1.0)) * inside, inside);
    }
    return over(c, vec4f(0.0, 0.0, 0.0, shadow)) * n.alpha;
}

@fragment fn drop(o: Out) -> @location(0) vec4f {
    let half = (u.drop.zw - u.drop.xy) * 0.5; let mid = (u.drop.xy + u.drop.zw) * 0.5; let p = o.at.xy - mid;
    let r = min(half.x, half.y);
    let sd = box(p, half, r);
    let inside = clamp(0.5 - sd, 0.0, 1.0);
    let shadow = 0.12 * haze(box(p - vec2f(0.0, 1.0 * u.scale), half, r), 2.5 * u.scale) * (1.0 - inside);
    var c = vec4f(0.0);
    if (inside > 0.0) {
        let g = slope(p, half, r);
        let d = lens(min(sd, 0.0), 10.0 * u.scale * u.press, 14.0 * u.scale * u.press);
        // the colours part a little at the corners
        let part = d * (p.x * p.y) / (half.x * half.y) * g;
        let at = o.at.xy - d * g;
        let s = vec3f(textureSampleLevel(sharp, smp, (at + part) / u.size, 0.0).r, textureSampleLevel(sharp, smp, at / u.size, 0.0).g, textureSampleLevel(sharp, smp, (at - part) / u.size, 0.0).b);
        var k = mix(textureSampleLevel(blurred, smp, at / u.size, 0.0).rgb, s, u.press);
        // light from the edge, and a soft shade inside it
        k *= 1.0 - 0.15 * u.press * haze(-sd - 1.0 * u.scale, 2.3 * u.scale);
        k += 0.38 * u.press * clamp(1.0 + sd / (1.4 * u.scale), 0.0, 1.0) * abs(dot(g, vec2f(0.70710678)));
        k = mix(k, vec3f(1.0), 1.0 - u.press);
        c = vec4f(min(k, vec3f(1.0)) * inside, inside);
    }
    return over(c, vec4f(0.0, 0.0, 0.0, shadow));
}

// ---- the dock's lens: `sharp` is the page with the dock on it once more, in the accent colour; it is only ever seen through here
@vertex fn lens_box(@builtin(vertex_index) v: u32) -> Out { let m = 36.0 * u.scale; return Out(place(mix(u.lens.xy - m, u.lens.zw + m, corner(v))), 0u); }
@fragment fn dock_lens(o: Out) -> @location(0) vec4f {
    let half = (u.lens.zw - u.lens.xy) * 0.5; let mid = (u.lens.xy + u.lens.zw) * 0.5; let p = o.at.xy - mid;
    let r = min(half.x, half.y); let press = u.lens_look.x;
    let sd = box(p, half, r);
    let inside = clamp(0.5 - sd, 0.0, 1.0);
    let shadow = 0.1 * press * haze(box(p - vec2f(0.0, 4.0 * u.scale), half, r), 24.0 * 0.57735 * u.scale) * (1.0 - inside);
    var c = vec4f(0.0);
    if (inside > 0.0) {
        let g = slope(p, half, r);
        let d = lens(min(sd, 0.0), 10.0 * u.scale * press, 14.0 * u.scale * press);
        // the colours part only a little, at the corners: as far as the lens bends they are stripes, and the real one has a fine fringe
        let part = 0.35 * d * (p.x * p.y) / (half.x * half.y) * g;
        let at = o.at.xy - d * g;
        var k = vec3f(textureSampleLevel(sharp, smp, (at + part) / u.size, 0.0).r, textureSampleLevel(sharp, smp, at / u.size, 0.0).g, textureSampleLevel(sharp, smp, (at - part) / u.size, 0.0).b);
        k = mix(k, vec3f(u.lens_look.y), 0.1 * (1.0 - press));
        k *= 1.0 - 0.03 * press;
        k *= 1.0 - 0.15 * press * haze(-sd - 8.0 * u.scale * press, 8.0 * 0.57735 * u.scale);
        let w = 0.5 * u.scale;
        k += 0.5 * press * (clamp(w + 0.5 + sd, 0.0, 1.0) * 0.6 + 0.4 * clamp(1.0 + sd / (w * 3.0), 0.0, 1.0)) * abs(dot(g, vec2f(0.70710678)));
        c = vec4f(min(k, vec3f(1.0)) * inside, inside);
    }
    return over(c, vec4f(0.0, 0.0, 0.0, shadow)) * u.lens_look.z;
}

// ---- the full-screen player: the cover's own colours in large soft patches, and the words of the song over them
fn patches(p: vec2f) -> vec3f {
    let wide = max(u.size.x, u.size.y);
    var sum = vec3f(0.0); var all = 1e-5;
    for (var i = 0; i < 6; i++) { let q = u.patches[i]; let d = (p - q.at) / (wide * q.spread); let w = q.weight * exp(-0.5 * dot(d, d)) + 1e-5; sum += w * q.ink.rgb; all += w; }
    return sum / all;
}
@fragment fn veil(o: Out) -> @location(0) vec4f {
    let n = fract(52.9829189 * fract(dot(floor(o.at.xy), vec2f(0.06711056, 0.00583715)))) - 0.5;
    return vec4f(patches(o.at.xy) + n / 255.0, 1.0) * u.veil.x;
}
// the soft edge at the top of a scrolled page: what goes under it is blurred and sinks into the ground behind
@vertex fn edge_box(@builtin(vertex_index) v: u32) -> Out { return Out(place(corner(v) * vec2f(u.size.x, u.veil.y)), 0u); }
@fragment fn edge(o: Out) -> @location(0) vec4f {
    let seen = (1.0 - smoothstep(0.5, 1.0, o.at.y / u.veil.y)) * u.veil.z;
    let soft = textureSampleLevel(blurrier, smp, o.at.xy / u.size, 0.0).rgb;
    return vec4f(mix(soft, ground(o.at.xy), 0.6), 1.0) * seen;
}
@vertex fn words_box(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> Out { let r = u.words[i].rect; return Out(place(mix(r.xy, r.zw, corner(v))), i); }
@fragment fn words(o: Out) -> @location(0) vec4f {
    let l = u.words[o.i].look; let at = o.at.xy / u.size;
    // the letters themselves, a little soft, and softer
    let m = mix(mix(textureSampleLevel(sharp, smp, at, 0.0).a, textureSampleLevel(blurred, smp, at, 0.0).a, clamp(l.x, 0.0, 1.0)), textureSampleLevel(blurrier, smp, at, 0.0).a, clamp(l.x - 1.0, 0.0, 1.0));
    let fade = smoothstep(u.fade.x, u.fade.y, o.at.y) * (1.0 - smoothstep(u.fade.z, u.fade.w, o.at.y));
    // what is not being sung takes its colour from the background right behind it
    let c = patches(o.at.xy); let bright = c / max(max(c.r, max(c.g, c.b)), 0.01);
    let ink = mix(mix(vec3f(1.0), bright, 0.42), vec3f(1.0), l.z);
    let a = m * l.y * fade;
    return vec4f(ink * a, a);
}

fn shape(p: vec2f) -> f32 {
    let a = select(1e4, box(p - u.body.xy, u.body.zw, u.radii.x), u.body.z > 0.5 && u.body.w > 0.5);
    let b = box(p - u.menu.xy, u.menu.zw, u.radii.y);
    let n = (p.x - u.neck.x) / u.neck.y;
    let k = max(u.soft * exp(0.2 - sqrt(n * n + 0.04)), 0.001);
    let h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - h * h * k * 0.25;
}
// `blurred`: hardly blurred, for glass on its way; `blurrier`: for glass that rests and is read
fn through(at: vec2f, loose: f32) -> vec3f { return mix(textureSampleLevel(blurrier, smp, at, 0.0).rgb, textureSampleLevel(blurred, smp, at, 0.0).rgb, loose); }
@fragment fn goo(o: Out) -> @location(0) vec4f {
    let p = o.at.xy; let e = 1.0;
    let s = shape(p);
    let raw = vec2f(shape(p + vec2f(e, 0.0)) - shape(p - vec2f(e, 0.0)), shape(p + vec2f(0.0, e)) - shape(p - vec2f(0.0, e)));
    let l = max(length(raw), 1e-4); let g = raw / l;
    // the smooth join stretches the distance; this measures it in pixels again
    let sd = s / clamp(l * 0.5, 0.25, 1.5);
    let inside = clamp(0.5 - sd, 0.0, 1.0);
    let shadow = 0.34 * haze(shape(p - vec2f(0.0, 8.0 * u.scale)), 22.0 * 0.57735 * u.scale) * (1.0 - inside);
    var c = vec4f(0.0);
    if (inside > 0.0) {
        let loose = u.way.x;
        // at rest it has the depth of a sheet; on its way it bends as the clear button does
        var n = g + (1.0 - loose) * normalize(p - u.menu.xy + 0.001);
        n /= max(length(n), 0.0001);
        let t = clamp(1.0 + s / u.rim.x, 0.0, 1.0);
        let d = (1.0 - sqrt(max(1.0 - t * t, 0.0))) * u.rim.y;
        // on its way the edge splits the light a little
        let part = 0.22 * loose;
        let mid = through((p - d * n) / u.size, loose);
        var k = vec3f(through((p - d * (1.0 + part) * n) / u.size, loose).r, mid.g, through((p - d * (1.0 - part) * n) / u.size, loose).b);
        k = quiet(vivid(k), u.dark, mix(0.30, 0.45, loose));
        k = mix(k, u.menu_fill.rgb, u.menu_fill.a * (1.0 - loose));
        // the lit edge: even when it rests, and running along the shape by the way it faces while that changes
        let lit = abs(dot(g, vec2f(0.70710678)));
        let line = smoothstep(-1.4 * u.scale, -0.5 * u.scale, sd);
        // at rest it catches the light from one corner to the other, and on a dark page it is a shade lighter than what is behind, most at the top
        let rest = mix(0.10 + 0.20 * lit, 0.12 + 0.50 * lit * lit, u.dark);
        let high = clamp(1.0 - (p.y - (u.menu.y - u.menu.w)) / (72.0 * u.scale), 0.0, 1.0);
        k += u.dark * (1.0 - loose) * (0.025 + 0.04 * high * high);
        k += line * mix(rest, 0.14 + 0.62 * lit, loose) + t * t * t * (0.04 + 0.14 * lit) * loose;
        k = clamp(k, vec3f(0.0), vec3f(1.0));
        c = vec4f(k * inside, inside);
    }
    return over(c, vec4f(0.0, 0.0, 0.0, shadow));
}

// ---- a control inside a page (the kit's `glassy`, Ground.kt): it cannot look through the page it is part of, but at the lights behind all of it
struct Control { @builtin(position) at: vec4f, @location(0) @interpolate(flat) rect: vec4f, @location(1) @interpolate(flat) tint: vec4f, @location(2) @interpolate(flat) look: vec4f }
// `look`: how round, how much of what is right under it still shows, how far it is pressed, how much of it is seen
@vertex fn control_box(@builtin(vertex_index) v: u32, @location(0) rect: vec4f, @location(1) tint: vec4f, @location(2) look: vec4f) -> Control { return Control(place(mix(rect.xy - 1.0, rect.zw + 1.0, corner(v))), rect, tint, look); }
fn lum(c: vec3f) -> f32 { return dot(c, vec3f(0.3, 0.59, 0.11)); }
fn hue(b: vec3f, s: vec3f) -> vec3f {
    let n = min(min(s.r, s.g), s.b); let x = max(max(s.r, s.g), s.b);
    let sat = max(max(b.r, b.g), b.b) - min(min(b.r, b.g), b.b);
    var c = (s - n) / max(x - n, 0.0001) * sat;
    let l = lum(b); c += l - lum(c);
    let lo = min(min(c.r, c.g), c.b); let hi = max(max(c.r, c.g), c.b);
    if (lo < 0.0) { c = l + (c - l) * l / max(l - lo, 0.0001); }
    if (hi > 1.0) { c = l + (c - l) * (1.0 - l) / max(hi - l, 0.0001); }
    return c;
}
@fragment fn control(o: Control) -> @location(0) vec4f {
    let half = (o.rect.zw - o.rect.xy) * 0.5; let p = o.at.xy - (o.rect.xy + o.rect.zw) * 0.5;
    let low = min(half.x, half.y); let r = min(o.look.x, low); let pressed = o.look.z;
    let sd = box(p, half, r);
    let g = slope(p, half, min(r * 1.5, low));
    let t = clamp(1.0 + sd / min((12.0 + 8.0 * pressed) * u.scale, low), 0.0, 1.0);
    let d = (1.0 - sqrt(1.0 - t * t)) * (24.0 + 12.0 * pressed) * u.scale;
    var b = quiet(vivid(ground(o.at.xy - d * g)), u.dark, 0.34);
    if (o.tint.a > 0.0) { b = mix(hue(b, o.tint.rgb), o.tint.rgb, 0.75); }
    let lit = abs(dot(g, vec2f(0.70710678)));
    let edge = smoothstep(-1.1 * u.scale, -0.5 * u.scale, sd) * (0.06 + (0.46 + 0.24 * pressed) * lit) + t * t * t * (0.03 + 0.12 * lit) * pressed;
    b = min(b + edge, vec3f(1.0));
    let a = clamp(0.5 - sd, 0.0, 1.0) * mix(1.0 - o.look.y, 1.0, clamp(edge * 3.0, 0.0, 1.0)) * o.look.w;
    return vec4f(b * a, a);
}

// ---- blur: made smaller first, then once across and once down
struct Blur { step: vec2f, sigma: f32, spread: f32 }
@group(2) @binding(0) var<uniform> b: Blur;
@fragment fn smaller(o: Out) -> @location(0) vec4f {
    let size = vec2f(textureDimensions(sharp)); let at = o.at.xy * b.spread; let d = b.spread * 0.25;
    return 0.25 * (textureSampleLevel(sharp, smp, (at + vec2f(d, d)) / size, 0.0) + textureSampleLevel(sharp, smp, (at + vec2f(-d, d)) / size, 0.0) + textureSampleLevel(sharp, smp, (at + vec2f(d, -d)) / size, 0.0) + textureSampleLevel(sharp, smp, (at - vec2f(d, d)) / size, 0.0));
}
@fragment fn gauss(o: Out) -> @location(0) vec4f {
    let size = vec2f(textureDimensions(sharp));
    var sum = textureSampleLevel(sharp, smp, o.at.xy / size, 0.0); var all = 1.0;
    let n = i32(ceil(b.sigma * 1.5));
    // two neighbours with one look
    for (var i = 0; i < n; i++) {
        let x = f32(i) * 2.0 + 1.0; let w1 = exp(-x * x / (2.0 * b.sigma * b.sigma)); let y = x + 1.0; let w2 = exp(-y * y / (2.0 * b.sigma * b.sigma));
        let w = w1 + w2; let d = b.step * (x + w2 / w);
        sum += w * (textureSampleLevel(sharp, smp, (o.at.xy + d) / size, 0.0) + textureSampleLevel(sharp, smp, (o.at.xy - d) / size, 0.0)); all += 2.0 * w;
    }
    return sum / all;
}
