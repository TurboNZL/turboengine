//! The kit's look, for egui: the same data the Compose kit reads (assets/, checked to be the same), and its parts (glass, cards, buttons, the liquid slider) drawn with egui.

use crate::icons;
use std::sync::atomic::{AtomicBool, Ordering::Relaxed};
use egui::epaint::text::VariationCoords;
use egui::text::{LayoutJob, TextFormat};
use egui::{Align2, Color32, Context, FontFamily, FontId, Id, Mesh, Painter, Pos2, Rect, Response, Sense, Shape, Stroke, Ui, Vec2, WidgetInfo, Role, pos2, vec2};
use serde_json::Value;
use egui::text_selection::LabelSelectionState;

#[derive(Clone, Debug)]
pub struct Palette { pub dark: bool, pub bg: Color32, pub surface: Color32, pub raised: Color32, pub line: Color32, pub fg: Color32, pub muted: Color32, pub accent: Color32, pub accent_ink: Color32, pub top: Color32, pub good: Color32, pub warn: Color32, pub bad: Color32 }

pub(crate) fn hex(s: &str) -> Option<Color32> { let n = u32::from_str_radix(s.strip_prefix('#')?, 16).ok()?; Some(Color32::from_rgb((n >> 16) as u8, (n >> 8) as u8, n as u8)) }
/// a colour, see-through
pub fn see(c: Color32, a: f32) -> Color32 { let [r, g, b, _] = c.to_array(); Color32::from_rgba_unmultiplied(r, g, b, (a.clamp(0.0, 1.0) * 255.0).round() as u8) }
pub fn white(a: f32) -> Color32 { Color32::from_white_alpha((a.clamp(0.0, 1.0) * 255.0).round() as u8) }
pub fn blend(a: Color32, b: Color32, t: f32) -> Color32 { let (a, b) = (a.to_array(), b.to_array()); let m = |i: usize| (a[i] as f32 + (b[i] as f32 - a[i] as f32) * t).round() as u8; Color32::from_rgb(m(0), m(1), m(2)) }

impl Palette {
    pub fn all() -> Vec<(String, Palette)> {
        let list: Vec<Value> = serde_json::from_str(include_str!("../assets/palettes.json")).unwrap_or_default();
        list.iter().filter_map(|p| {
            let c = |k: &str| p[k].as_str().and_then(hex);
            Some((p["id"].as_str()?.into(), Palette { dark: p["dark"] == true, bg: c("bg")?, surface: c("surface")?, raised: c("raised")?, line: c("line")?, fg: c("fg")?, muted: c("muted")?, accent: c("accent")?, accent_ink: c("accent-fg")?, top: c("top")?, good: c("good")?, warn: c("warn")?, bad: c("bad")? }))
        }).collect()
    }
}

pub use crate::look::{Ex, Look, Tabs};

#[derive(Clone)]
pub struct Kit { pub p: Palette, pub l: Look }
impl Kit {
    /// Liquid Glass in these colours.
    pub fn new(palette: &str) -> Kit { Kit::of("liquid", palette) }
    /// A look of `looks.json` in these colours, both by id.
    pub fn of(look: &str, palette: &str) -> Kit {
        let all = Palette::all();
        let p = all.iter().find(|x| x.0 == palette).or(all.first()).expect("the kit has colours").1.clone();
        let (l, p) = crate::look::read(look, p);
        Kit { p, l }
    }
    /// A thin light line round glass and boxes; on light colours the same line is a shade. `a`: how strong on dark.
    pub fn edge(&self, a: f32) -> Color32 { if self.p.dark { white(a) } else { Color32::from_black_alpha((a * 0.625 * 255.0).round() as u8) } }
    /// What lies over something under the pointer.
    pub fn over(&self, a: f32) -> Color32 { if self.p.dark { white(a) } else { Color32::from_black_alpha((a * 255.0).round() as u8) } }
    pub fn dress(&self, ctx: &Context) {
        let mut v = if self.p.dark { egui::Visuals::dark() } else { egui::Visuals::light() };
        v.override_text_color = Some(self.p.fg);
        // egui's own curve for light words on dark fills out every part-covered pixel: chunky edges and uneven stems (grainy)
        if self.p.dark { v.text_options.color_transfer_function = egui::epaint::FontColorTransferFunction::Gamma(0.75); }
        v.selection.bg_fill = see(self.p.accent, 0.45);
        v.selection.stroke = Stroke::new(1.0, self.p.fg);
        v.text_cursor.stroke = Stroke::new(1.5, self.p.accent);
        v.panel_fill = Color32::TRANSPARENT;
        // the palette says dark or light, not the system: left to follow it, egui would swap its own colours in over these
        ctx.set_theme(if self.p.dark { egui::Theme::Dark } else { egui::Theme::Light });
        ctx.set_visuals(v);
        ctx.global_style_mut(|s| {
            s.spacing.scroll = egui::style::ScrollStyle::floating();
            s.spacing.item_spacing = Vec2::ZERO;
            s.interaction.selectable_labels = false;
            s.text_styles.insert(egui::TextStyle::Body, FontId::proportional(14.0));
        });
    }
}

pub fn fonts(ctx: &Context) { fonts_named(ctx, "Geist.ttf") }
/// The letters of this look: Geist, Albert Sans, or Roboto where the phone takes its own.
pub fn fonts_of(ctx: &Context, l: &Look) { fonts_named(ctx, &l.font) }
/// Letters that are all one width, for code: the computer's own, with the look's behind them for what they lack. A browser has none to read, so there
/// code is in the look's letters.
pub fn code(size: f32) -> egui::FontId { egui::FontId::new(size, FontFamily::Name("code".into())) }
fn fonts_named(ctx: &Context, font: &str) {
    let mut f = egui::FontDefinitions::default();
    let mut code = vec!["look".to_owned()];
    if let Some(data) = mono() { f.font_data.insert("mono".into(), data.clone()); code.insert(0, "mono".into()); }
    f.families.insert(FontFamily::Name("code".into()), code);
    let data: &'static [u8] = match font { "Geist.ttf" => include_bytes!("../assets/Geist.ttf"), "AlbertSans.ttf" => include_bytes!("../assets/AlbertSans.ttf"), _ => include_bytes!("../assets/Roboto.ttf") };
    f.font_data.insert("look".into(), egui::FontData::from_static(data).into());
    // egui's own fonts stay behind it, for letters it does not have
    for fam in [FontFamily::Proportional, FontFamily::Monospace] { f.families.entry(fam).or_default().insert(0, "look".into()); }
    // and the computer's own behind those, for Chinese, Japanese, Korean, Thai and newer emoji
    for (name, data) in system().iter().chain(GIVEN.lock().unwrap_or_else(|e| e.into_inner()).iter()) {
        f.font_data.insert(name.clone(), data.clone());
        for fam in [FontFamily::Proportional, FontFamily::Monospace, FontFamily::Name("code".into())] { f.families.entry(fam).or_default().push(name.clone()); }
    }
    ctx.set_fonts(f);
}

type Fallback = (String, std::sync::Arc<egui::FontData>);
static GIVEN: std::sync::Mutex<Vec<Fallback>> = std::sync::Mutex::new(Vec::new());
/// A font for the letters the others do not have. A browser has no fonts to read, so there the app fetches one from its own server and hands it over.
/// It stays when the look changes. The same name given twice counts once.
pub fn fallback(ctx: &Context, name: &str, bytes: Vec<u8>) {
    let mut given = GIVEN.lock().unwrap_or_else(|e| e.into_inner());
    if given.iter().any(|g| g.0 == name) { return; }
    let data = egui::FontData::from_owned(bytes);
    given.push((name.into(), data.clone().into()));
    let families = [FontFamily::Proportional, FontFamily::Monospace, FontFamily::Name("code".into())].map(|family| egui::epaint::text::InsertFontFamily { family, priority: egui::epaint::text::FontPriority::Lowest });
    ctx.add_font(egui::epaint::text::FontInsert::new(name, data, families.into()));
}
/// The computer's letters of one width, where it has them. Read once.
fn mono() -> Option<&'static std::sync::Arc<egui::FontData>> {
    static FOUND: std::sync::OnceLock<Option<std::sync::Arc<egui::FontData>>> = std::sync::OnceLock::new();
    // Linux, Windows, macOS
    const PLACES: &[&str] = &["/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf", "/usr/share/fonts/TTF/DejaVuSansMono.ttf", "/usr/share/fonts/dejavu-sans-mono-fonts/DejaVuSansMono.ttf", "/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf", "/usr/share/fonts/liberation/LiberationMono-Regular.ttf", "/usr/share/fonts/truetype/noto/NotoSansMono-Regular.ttf", "/usr/share/fonts/noto/NotoSansMono-Regular.ttf", "C:\\Windows\\Fonts\\consola.ttf", "/System/Library/Fonts/Menlo.ttc", "/System/Library/Fonts/Monaco.ttf"];
    FOUND.get_or_init(|| if cfg!(target_arch = "wasm32") { None } else { PLACES.iter().find_map(|at| std::fs::read(at).ok().map(|bytes| egui::FontData::from_owned(bytes).into())) }).as_ref()
}
/// One of the computer's fonts for each script the kit's own do not have, where it is there. Read once.
fn system() -> &'static [Fallback] {
    static FOUND: std::sync::OnceLock<Vec<Fallback>> = std::sync::OnceLock::new();
    FOUND.get_or_init(|| {
        // each line: one script, and where Linux, Windows and macOS keep a font for it
        const PLACES: &[&[&str]] = &[
            &["/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc", "/usr/share/fonts/noto-cjk/NotoSansCJK-Regular.ttc", "/usr/share/fonts/google-noto-cjk/NotoSansCJK-Regular.ttc", "/usr/share/fonts/google-noto-sans-cjk-fonts/NotoSansCJK-Regular.ttc", "/usr/share/fonts/truetype/droid/DroidSansFallbackFull.ttf", "/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf", "C:\\Windows\\Fonts\\msyh.ttc", "/System/Library/Fonts/PingFang.ttc", "/System/Library/Fonts/Supplemental/Arial Unicode.ttf"],
            &["C:\\Windows\\Fonts\\malgun.ttf", "/System/Library/Fonts/AppleSDGothicNeo.ttc"],
            &["/usr/share/fonts/truetype/tlwg/Loma.ttf", "/usr/share/fonts/opentype/tlwg/Loma.otf", "C:\\Windows\\Fonts\\LeelawUI.ttf", "/System/Library/Fonts/ThonburiUI.ttc"],
            &["/usr/share/fonts/truetype/noto/NotoEmoji-Regular.ttf", "C:\\Windows\\Fonts\\seguiemj.ttf"],
        ];
        if cfg!(target_arch = "wasm32") { return Vec::new(); }
        PLACES.iter().filter_map(|places| places.iter().find_map(|at| std::fs::read(at).ok().map(|bytes| (format!("system {at}"), egui::FontData::from_owned(bytes).into())))).collect()
    })
}

pub fn job(s: &str, size: f32, weight: f32, ink: Color32, wide: f32) -> LayoutJob {
    let mut j = LayoutJob::single_section(s.into(), TextFormat { font_id: FontId::proportional(size), color: ink, coords: VariationCoords::new([(b"wght", weight)]), ..Default::default() });
    j.wrap = egui::text::TextWrapping { max_width: wide, max_rows: 1, break_anywhere: true, overflow_character: Some('…') };
    j
}
/// One line of text, cut with "…" where there is no room. Returns where it went.
pub fn text(p: &Painter, at: Pos2, anchor: Align2, s: &str, size: f32, weight: f32, ink: Color32, wide: f32) -> Rect {
    let g = p.layout_job(job(s, size, weight, ink, wide));
    let r = anchor.anchor_size(at, g.size());
    p.galley(r.min, g, ink);
    r
}
/// `text`, but it can be selected and copied: egui's own selection, the one its labels use, laid over text the kit places itself.
#[allow(clippy::too_many_arguments)]
pub fn select(ui: &Ui, id: Id, at: Pos2, anchor: Align2, s: &str, size: f32, weight: f32, ink: Color32, wide: f32) -> Response {
    let g = ui.painter().layout_job(job(s, size, weight, ink, wide));
    let r = anchor.anchor_size(at, g.size());
    let q = ui.interact(r, id, Sense::click_and_drag());
    LabelSelectionState::label_text_selection(ui, &q, r.min, g, ink, Stroke::NONE);
    q
}
pub fn wrapped(s: &str, size: f32, weight: f32, ink: Color32, wide: f32) -> LayoutJob { let mut j = job(s, size, weight, ink, wide); j.wrap = egui::text::TextWrapping::wrap_at_width(wide); j }
/// Text over several lines.
pub fn lines(p: &Painter, at: Pos2, s: &str, size: f32, weight: f32, ink: Color32, wide: f32) -> f32 {
    let g = p.layout_job(wrapped(s, size, weight, ink, wide));
    let h = g.size().y;
    p.galley(at, g, ink);
    h
}

// ---- motion

/// Less movement: everything is where it is going at once.
pub static CALM: AtomicBool = AtomicBool::new(false);
pub fn calm() -> bool { CALM.load(Relaxed) }
#[derive(Clone, Copy, Default, Debug)]
pub struct Spring { pub x: f32, pub v: f32 }
impl Spring {
    pub fn at(x: f32) -> Spring { Spring { x, v: 0.0 } }
    /// One picture on. False: it rests. `near`: how close counts as there.
    pub fn step(&mut self, to: f32, (z, k): (f32, f32), dt: f32, near: f32) -> bool {
        if calm() || ((self.x - to).abs() < near && self.v.abs() < near * 20.0) { *self = Spring::at(to); return false; }
        let n = (dt / 0.002).ceil().max(1.0);
        for _ in 0..n as usize { let a = -k * (self.x - to) - 2.0 * z * k.sqrt() * self.v; self.v += a * dt / n; self.x += self.v * dt / n; }
        true
    }
}
pub fn dt(ctx: &Context) -> f32 { ctx.input(|i| i.stable_dt).min(1.0 / 30.0) }
/// Compose's `spring(dampingRatio, stiffness)`, remembered under `id`; asks for more pictures until it rests.
pub fn spring(ctx: &Context, id: Id, to: f32, (z, k): (f32, f32)) -> Spring {
    let dt = dt(ctx);
    let mut s = ctx.data_mut(|d| *d.get_temp_mut_or(id, Spring { x: to, v: 0.0 }));
    if s.step(to, (z, k), dt, 0.0005) { ctx.request_repaint(); }
    ctx.data_mut(|d| d.insert_temp(id, s));
    s
}
/// A straight way there: `into` seconds up, `back` seconds down.
pub fn ease(ctx: &Context, id: Id, on: bool, into: f32, back: f32) -> f32 {
    let dt = dt(ctx);
    let mut x: f32 = ctx.data_mut(|d| *d.get_temp_mut_or(id, if on { 1.0 } else { 0.0 }));
    let to = if on { 1.0 } else { 0.0 };
    if calm() { x = to; }
    if x != to { x = if on { (x + dt / into).min(1.0) } else { (x - dt / back).max(0.0) }; ctx.request_repaint(); }
    ctx.data_mut(|d| d.insert_temp(id, x));
    x
}

// ---- shapes

/// the outline of a rounded box `out` further out, with one radius for the upper corners and one for the lower
fn outline_ends(r: Rect, (top, low): (f32, f32), out: f32) -> impl Iterator<Item = Pos2> {
    let held = |x: f32| x.min(r.width() / 2.0).min(r.height() / 2.0).max(0.01);
    let (t, l) = (held(top), held(low));
    let n = (4.0 + t.max(l).sqrt() * 1.6) as usize;
    let corners = [(pos2(r.right() - t, r.top() + t), -0.25, t), (pos2(r.right() - l, r.bottom() - l), 0.0, l), (pos2(r.left() + l, r.bottom() - l), 0.25, l), (pos2(r.left() + t, r.top() + t), 0.5, t)];
    corners.into_iter().flat_map(move |(c, turn, round)| (0..=n).map(move |i| c + (round + out) * Vec2::angled((turn + 0.25 * i as f32 / n as f32) * std::f32::consts::TAU)))
}
/// Fills a rounded box. egui's own fill is not used for these: where the corners fill a whole side it can keep two points at almost the same place, and a thin
/// line then runs across that quarter of the shape.
pub fn fill(p: &Painter, r: Rect, round: f32, colour: Color32) { fill_ends(p, r, (round, round), colour) }
fn fill_ends(p: &Painter, r: Rect, ends: (f32, f32), colour: Color32) {
    if colour == Color32::TRANSPARENT || !r.is_positive() { return; }
    let px = p.pixels_per_point();
    let snap = |v: f32| (v * px).round() / px;
    let r = Rect::from_min_max(pos2(snap(r.left()), snap(r.top())), pos2(snap(r.right()), snap(r.bottom())));
    if !r.is_positive() { return; }
    let soft = (0.5 / px).min(r.size().min_elem() / 2.0);
    let held = |x: f32| x.min(r.width() / 2.0).min(r.height() / 2.0).max(soft + 0.01);
    let ends = (held(ends.0), held(ends.1));
    let mut m = Mesh::default();
    m.colored_vertex(r.center(), colour);
    for (out, c) in [(-soft, colour), (soft, Color32::TRANSPARENT)] { for q in outline_ends(r, ends, out) { m.colored_vertex(q, c); } }
    let n = (m.vertices.len() as u32 - 1) / 2;
    for i in 0..n { let j = (i + 1) % n; let (a, b, c, d) = (1 + i, 1 + j, 1 + n + i, 1 + n + j); m.add_triangle(0, a, b); m.add_triangle(a, c, b); m.add_triangle(b, c, d); }
    p.add(Shape::mesh(m));
}
/// A thin edge whose colour depends on how far down it is (0 to 1).
pub fn rim(p: &Painter, r: Rect, round: f32, wide: f32, colour: impl Fn(f32) -> Color32) { rim_ends(p, r, (round, round), wide, colour) }
fn rim_ends(p: &Painter, r: Rect, ends: (f32, f32), wide: f32, colour: impl Fn(f32) -> Color32) {
    let soft = 1.0 / p.pixels_per_point();
    let mut m = Mesh::default();
    let rings: Vec<Vec<Pos2>> = [soft * 0.5, -soft * 0.5, -wide + soft * 0.5, -wide - soft * 0.5].map(|o| outline_ends(r, ends, o).collect()).into();
    let n = rings[0].len();
    for (k, ring) in rings.iter().enumerate() { for q in ring { let c = colour(((q.y - r.top()) / r.height()).clamp(0.0, 1.0)); m.colored_vertex(*q, if k == 0 || k == 3 { Color32::TRANSPARENT } else { c }); } }
    for k in 0..3 { for i in 0..n { let j = (i + 1) % n; let (a, b, c, d) = ((k * n + i) as u32, (k * n + j) as u32, ((k + 1) * n + i) as u32, ((k + 1) * n + j) as u32); m.add_triangle(a, b, c); m.add_triangle(b, d, c); } }
    p.add(Shape::mesh(m));
}
/// Fills a rounded box with a colour that changes from place to place.
pub fn shade(p: &Painter, r: Rect, round: f32, colour: impl Fn(Pos2) -> Color32) { shade_ends(p, r, (round, round), colour) }
fn shade_ends(p: &Painter, r: Rect, (top, low): (f32, f32), colour: impl Fn(Pos2) -> Color32) {
    const ACROSS: usize = 12;
    let held = |x: f32| x.min(r.width() / 2.0).min(r.height() / 2.0);
    let (top, low) = (held(top), held(low));
    let mut ys = Vec::new();
    for i in 0..=7 { ys.push(top * (1.0 - (i as f32 / 7.0 * std::f32::consts::FRAC_PI_2).cos())); }
    let mid = ((r.height() - top - low) / 24.0).ceil().clamp(1.0, 8.0) as usize;
    for i in 1..mid { ys.push(top + (r.height() - top - low) * i as f32 / mid as f32); }
    for i in (0..=7).rev() { ys.push(r.height() - low * (1.0 - (i as f32 / 7.0 * std::f32::consts::FRAC_PI_2).cos())); }
    let mut m = Mesh::default();
    for y in &ys {
        let (round, from_end) = if *y < r.height() / 2.0 { (top, *y) } else { (low, r.height() - y) };
        let into = round - from_end.min(round);
        let cut = round - (round * round - into * into).max(0.0).sqrt();
        for i in 0..=ACROSS { let q = pos2(r.left() + cut + (r.width() - 2.0 * cut) * i as f32 / ACROSS as f32, r.top() + y); m.colored_vertex(q, colour(q)); }
    }
    let w = ACROSS as u32 + 1;
    for y in 0..ys.len() as u32 - 1 { for x in 0..ACROSS as u32 { let a = y * w + x; m.add_triangle(a, a + 1, a + w); m.add_triangle(a + 1, a + w + 1, a + w); } }
    p.add(Shape::mesh(m));
}
/// the kit's `sheen`: a slanting shine over a card or button
fn sheen(p: &Painter, r: Rect, round: f32, dark: bool) {
    let (from, mid, to, at) = if dark { (0.06, 0.005, 0.03, 0.44) } else { (0.6, 0.1, 0.32, 0.46) };
    shade(p, r, round, |q| { let t = ((q.x - r.left()) / r.width() + (q.y - r.top()) / r.height()) / 2.0; white(if t < at { from + (mid - from) * t / at } else { mid + (to - mid) * (t - at) / (1.0 - at) }) });
}
pub fn card(p: &Painter, k: &Kit, r: Rect, round: f32) {
    fill(p, r, round, k.l.card_fill);
    if !k.l.glass { outlined(p, r, round, k.l.card_line); return; }
    sheen(p, r, round, k.p.dark);
    let (top, low) = if k.p.dark { (0.22, 0.04) } else { (0.9, 0.3) };
    rim(p, r, round, 1.0, |t| white(top + (low - top) * t));
}

// ---- controls

/// Something that can be pressed, by pointer, keyboard and screen reader alike.
pub fn press(ui: &Ui, r: Rect, id: Id, label: &str) -> Response { named(ui, r, id, label, None, Sense::click()) }
pub fn named(ui: &Ui, r: Rect, id: Id, label: &str, on: Option<bool>, sense: Sense) -> Response {
    let q = ui.interact(r, id, sense);
    let enabled = ui.is_enabled();
    q.widget_info(|| match on { Some(on) => WidgetInfo::selected(Role::Button, enabled, on, label), None => WidgetInfo::labeled(Role::Button, enabled, label) });
    q.on_hover_cursor(egui::CursorIcon::PointingHand)
}
pub fn ring(ui: &Ui, k: &Kit, q: &Response, r: Rect, round: f32) { ring_ends(ui, k, q, r, (round, round)) }
/// `ring` and `glow` for a box whose upper and lower corners differ: a row in a list that stands together
pub fn ring_ends(ui: &Ui, k: &Kit, q: &Response, r: Rect, (top, low): (f32, f32)) { if q.has_focus() { rim_ends(ui.painter(), r.expand(3.0), (top + 3.0, low + 3.0), 2.0, |_| k.p.accent); } }
#[derive(Clone, Copy)] struct Lit { at: Pos2, x: f32, down: bool }
/// how far the light under a press has come up, and where it is
fn lit(ui: &Ui, q: &Response) -> (Pos2, f32) {
    let id = q.id.with("lit");
    let down = q.is_pointer_button_down_on();
    let mut l = ui.data_mut(|d| *d.get_temp_mut_or(id, Lit { at: q.rect.center(), x: 0.0, down: false }));
    if down && !l.down { l.at = q.interact_pointer_pos().unwrap_or(q.rect.center()); }
    // a quick tap is seen too
    if !down && l.down && l.x < 0.8 { l.x = 0.8; }
    l.down = down;
    let t = dt(ui.ctx());
    let was = l.x;
    l.x = if down { (l.x + t / 0.09).min(1.0) } else { (l.x - t / 0.42).max(0.0) };
    if was != l.x { ui.ctx().request_repaint(); }
    ui.data_mut(|d| d.insert_temp(id, l));
    (l.at, l.x)
}
/// the light from under the finger on a row or a tile
pub fn glow(ui: &Ui, k: &Kit, q: &Response, r: Rect, round: f32) { glow_ends(ui, k, q, r, (round, round)) }
pub fn glow_ends(ui: &Ui, k: &Kit, q: &Response, r: Rect, ends: (f32, f32)) {
    let (at, g) = lit(ui, q);
    let h = ease(ui.ctx(), q.id.with("hover"), q.hovered(), 0.10, 0.18);
    if h > 0.0 { fill_ends(ui.painter(), r, ends, k.over(0.055 * h)); }
    if g > 0.0 { let c = blend(k.p.accent, Color32::WHITE, 0.25); let wide = r.size().max_elem() * (0.35 + 0.65 * g); shade_ends(ui.painter(), r, ends, |q| see(c, 0.34 * g * (1.0 - (q - at).length() / wide).max(0.0))); }
}
/// Gives a little under the press and springs back.
pub fn squeeze(ui: &Ui, q: &Response, to: f32) -> f32 { spring(ui.ctx(), q.id.with("squeeze"), if q.is_pointer_button_down_on() { to } else { 1.0 }, (0.55, 600.0)).x }

/// Glass under a press grows a little, leans after the finger and stretches that way (LiquidButton's, from Backdrop's catalog): how far it is pressed, and where it is now.
fn lean(ui: &Ui, q: &Response, r: Rect) -> (f32, Rect) {
    let ctx = ui.ctx();
    let down = q.is_pointer_button_down_on();
    const LIKE: (f32, f32) = (0.5, 300.0);
    let start = q.id.with("lean from");
    let at = q.interact_pointer_pos().filter(|_| down);
    let from = ctx.data_mut(|d| { if let (Some(p), None) = (at, d.get_temp::<Pos2>(start)) { d.insert_temp(start, p); } if !down { d.remove::<Pos2>(start); } d.get_temp::<Pos2>(start) });
    let far = at.zip(from).map_or(Vec2::ZERO, |(a, b)| a - b);
    let g = spring(ctx, q.id.with("pressed"), if down { 1.0 } else { 0.0 }, LIKE).x;
    let off = vec2(spring(ctx, q.id.with("lean x"), far.x, LIKE).x, spring(ctx, q.id.with("lean y"), far.y, LIKE).x);
    let (w, h, most) = (r.width(), r.height(), r.size().min_elem());
    let more = 4.0 / h;
    let turn = off.y.atan2(off.x);
    let long = r.size().max_elem();
    let by = vec2(1.0 + more * g + more * (turn.cos() * off.x / long).abs() * (w / h).min(1.0), 1.0 + more * g + more * (turn.sin() * off.y / long).abs() * (h / w).min(1.0));
    (g, Rect::from_center_size(r.center() + vec2((0.05 * off.x / most).tanh(), (0.05 * off.y / most).tanh()) * most, r.size() * by))
}
/// The kit's `glassy`: a control inside a page or a bar. Clear glass that bends the light behind the page; a main one is coloured. Answers where it is under a press.
fn glassy(ui: &Ui, k: &Kit, q: &Response, r: Rect, round: f32, strong: bool) -> Rect {
    if !k.l.glass { return flat(ui, k, q, r, round, strong); }
    let p = ui.painter();
    let (g, r) = lean(ui, q, r);
    crate::glass::control(p, r, round, strong.then_some(k.p.accent), g);
    let h = ease(ui.ctx(), q.id.with("hover"), q.hovered(), 0.10, 0.18);
    if h > 0.0 { fill(p, r, round, k.over(0.07 * h)); }
    let (at, g) = lit(ui, q);
    if g > 0.0 {
        let (c, all, spot) = if strong { (Color32::WHITE, 0.08, 0.15) } else { (blend(k.p.accent, Color32::WHITE, 0.35), 0.03, 0.26) };
        let far = r.size().min_elem() * 1.5;
        shade(p, r, round, |q| { let t = (2.0 - (q - at).length() / far * 2.0).clamp(0.0, 1.0); see(c, g * (all + spot * t * t * (3.0 - 2.0 * t))) });
    }
    r
}
/// A line round a shape, where the look has one.
pub fn outlined(p: &Painter, r: Rect, round: f32, line: Option<Color32>) { if let Some(c) = line { rim(p, r, round.min(r.size().min_elem() / 2.0), 1.0, |_| c); } }
/// How round a control of this height is.
pub fn corner(k: &Kit, high: f32) -> f32 { if k.l.glass { high / 2.0 } else { k.l.control.min(high / 2.0) } }
/// `glassy` in a look without glass: the style's own fill and line, and a press that is light in the accent. Expressive's shape turns squarer under the press.
fn flat(ui: &Ui, k: &Kit, q: &Response, r: Rect, round: f32, strong: bool) -> Rect {
    let p = ui.painter();
    let r = Rect::from_center_size(r.center(), r.size() * squeeze(ui, q, 0.96));
    let mut round = round.min(k.l.control).min(r.size().min_elem() / 2.0);
    if k.l.expressive() { round = spring(ui.ctx(), q.id.with("shape"), if q.is_pointer_button_down_on() { r.height() * 0.2 } else { round }, (0.6, 800.0)).x.max(0.0); }
    fill(p, r, round, if strong { k.l.strong } else { k.l.tonal });
    outlined(p, r, round, if strong { k.l.strong_line } else { k.l.tonal_line });
    let h = ease(ui.ctx(), q.id.with("hover"), q.hovered(), 0.10, 0.18);
    if h > 0.0 { fill(p, r, round, k.over(0.07 * h)); }
    let (at, g) = lit(ui, q);
    if g > 0.0 {
        let c = if strong { k.l.strong_ink } else { k.p.accent };
        if k.l.id == "groove" || k.l.id == "wired" { fill(p, r, round, see(c, 0.17 * g)); }
        else { let wide = r.size().max_elem() * (0.35 + 0.65 * g); shade(p, r, round, |q| see(c, 0.28 * g * (1.0 - (q - at).length() / wide).max(0.0))); }
    }
    r
}
/// The ink of words on a button.
fn words_on(k: &Kit, strong: bool) -> Color32 { if strong { k.l.strong_ink } else { k.l.tonal_ink } }
/// A round key with an icon. `bare`: no glass of its own.
pub fn key(ui: &Ui, k: &Kit, middle: Pos2, size: f32, icon: &str, label: &str, on: bool, bare: bool) -> Response {
    let r = Rect::from_center_size(middle, Vec2::splat(size));
    let q = press(ui, r, ui.scope_id().with(("key", label)), label);
    let r = if bare { let r = Rect::from_center_size(middle, Vec2::splat(size * squeeze(ui, &q, 0.88))); glow(ui, k, &q, r, r.width() / 2.0); r } else { glassy(ui, k, &q, r, size, on) };
    let ink = if on && !bare { k.l.strong_ink } else if on { k.p.accent } else if bare && !q.hovered() { blend(k.p.muted, k.p.fg, 0.35) } else { k.p.fg };
    icons::draw(ui.painter(), icon, Rect::from_center_size(r.center(), Vec2::splat(r.height() * 0.46)), ink);
    ring(ui, k, &q, r, corner(k, size));
    q
}
/// A button with words. `at`: its left end. Returns its right end too.
pub fn button(ui: &Ui, k: &Kit, at: Pos2, label: &str, icon: Option<&str>, strong: bool) -> (Response, f32) { said(ui, k, at, label, label, icon, strong) }
/// How wide a button with these words is.
pub fn button_wide(ui: &Ui, k: &Kit, label: &str) -> f32 { 40.0 + ui.painter().layout_job(job(label, 14.0, 600.0, k.p.fg, 400.0)).size().x }
/// A button that is called something else where it is only heard.
pub fn said(ui: &Ui, k: &Kit, at: Pos2, label: &str, name: &str, icon: Option<&str>, strong: bool) -> (Response, f32) {
    let ink = words_on(k, strong);
    let g = ui.painter().layout_job(job(label, 14.0, 600.0, ink, 400.0));
    let left = 20.0 + if icon.is_some() { 24.0 } else { 0.0 };
    let wide = left + g.size().x + 20.0;
    let r = Rect::from_min_size(at, vec2(wide, 44.0));
    let q = press(ui, r, ui.scope_id().with(("button", name)), name);
    let r = glassy(ui, k, &q, r, 100.0, strong);
    let s = r.width() / wide;
    if let Some(i) = icon { icons::draw(ui.painter(), i, Rect::from_center_size(pos2(r.left() + 28.0 * s, r.center().y), Vec2::splat(17.0 * s)), ink); }
    ui.painter().galley(pos2(r.left() + left * s, r.center().y - g.size().y / 2.0), g, ink);
    ring(ui, k, &q, r, corner(k, 44.0));
    (q, at.x + wide)
}

/// A button that fills `r`: words and an icon in its middle. `strong`: the one thing to do; `bad`: it cannot be undone. Off, it is faint and hears nothing.
#[allow(clippy::too_many_arguments)]
pub fn button_in(ui: &Ui, k: &Kit, r: Rect, id: Id, label: &str, icon: Option<&str>, strong: bool, bad: bool, enabled: bool) -> Response {
    let ink = if bad { k.p.bad } else { words_on(k, strong) };
    let g = ui.painter().layout_job(job(label, 14.0, 600.0, ink, (r.width() - if icon.is_some() { 48.0 } else { 24.0 }).max(8.0)));
    let q = named(ui, r, id, label, None, if enabled { Sense::click() } else { Sense::hover() });
    let mut p = ui.painter().clone();
    if !enabled { p.multiply_opacity(0.4); }
    let r = if enabled { glassy(ui, k, &q, r, 100.0, strong && !bad) } else if k.l.glass { crate::glass::control(&p, r, 100.0, None, 0.0); r } else { let round = corner(k, r.height()); fill(&p, r, round, k.l.tonal); outlined(&p, r, round, k.l.tonal_line); r };
    let s = r.height() / q.rect.height();
    let wide = g.size().x + if icon.is_some() { 24.0 } else { 0.0 };
    let mut x = r.center().x - wide * s / 2.0;
    if let Some(i) = icon { icons::draw(&p, i, Rect::from_center_size(pos2(x + 8.0 * s, r.center().y), Vec2::splat(17.0 * s)), ink); x += 24.0 * s; }
    p.galley(pos2(x, r.center().y - g.size().y / 2.0), g, ink);
    ring(ui, k, &q, r, corner(k, r.height()));
    q
}
/// How wide a chip with these words is.
pub fn chip_wide(p: &Painter, k: &Kit, label: &str, icon: bool) -> f32 { 26.0 + if icon { 22.0 } else { 0.0 } + p.layout_job(job(label, 14.0, 500.0, k.p.fg, 600.0)).size().x }
/// A choice that can be on, filling `r`.
pub fn chip(ui: &Ui, k: &Kit, r: Rect, id: Id, label: &str, icon: Option<&str>, on: bool) -> Response {
    let ink = words_on(k, on);
    let g = ui.painter().layout_job(job(label, 14.0, 500.0, ink, (r.width() - 16.0).max(8.0)));
    let q = named(ui, r, id, label, Some(on), Sense::click());
    let mut round = 100.0;
    let r = if k.l.glass { glassy(ui, k, &q, r, round, on) } else {
        // Expressive's chips turn from a soft square into a rounder one as they come on
        round = if k.l.expressive() { spring(ui.ctx(), id.with("round"), if q.is_pointer_button_down_on() { 6.0 } else if on { 20.0 } else { 12.0 }, (0.6, 800.0)).x } else if k.l.id == "play" { 8.0 } else { k.l.control.min(20.0) };
        let r = Rect::from_center_size(r.center(), r.size() * squeeze(ui, &q, 0.96));
        // jam's chips are filled at rest, where its buttons are only outlined
        let filled = k.l.id == "jam" && !on;
        fill(ui.painter(), r, round, if on { k.l.strong } else if k.l.expressive() { k.l.inset } else if filled { k.over(0.10) } else { k.l.tonal });
        if !filled { outlined(ui.painter(), r, round, if on { k.l.strong_line } else { k.l.tonal_line }); }
        glow(ui, k, &q, r, round);
        r
    };
    let wide = g.size().x + if icon.is_some() { 22.0 } else { 0.0 };
    let mut x = r.center().x - wide / 2.0;
    if let Some(i) = icon { icons::draw(ui.painter(), i, Rect::from_center_size(pos2(x + 8.0, r.center().y), Vec2::splat(16.0)), ink); x += 22.0; }
    ui.painter().galley(pos2(x, r.center().y - g.size().y / 2.0), g, ink);
    ring(ui, k, &q, r, round.min(r.height() / 2.0));
    q
}
/// The kit's liquid switch (LiquidToggle.kt): 64 by 28, a knob that turns into a lens while it is held. `r.min` is its left upper corner. Answers when it was turned.
pub fn toggle(ui: &Ui, k: &Kit, glass: &mut Glass, at: Pos2, id: Id, on: bool, label: &str) -> bool {
    let r = Rect::from_min_size(at, vec2(64.0, 28.0));
    let q = named(ui, r, id, label, Some(on), Sense::click_and_drag());
    let held = q.is_pointer_button_down_on() || q.dragged();
    // dragged, it goes where it was let go; pressed, to the other side
    let mut turned = q.clicked();
    if q.drag_stopped() && let Some(p) = q.interact_pointer_pos() { turned = (p.x > r.center().x) != on; }
    let ctx = ui.ctx();
    if !k.l.glass {
        let at = spring(ctx, id.with("at"), (on != turned) as u8 as f32, (0.85, 800.0)).x.clamp(0.0, 1.0);
        // every look's own switch, against the right edge: how wide and high its track is
        let (wide, high) = match k.l.id.as_str() { "wired" => (72.0, 24.0), "groove" => (44.0, 20.0), "jam" => (42.0, 24.0), "play" => (36.0, 14.0), _ => (52.0, 32.0) };
        let inset = if k.l.id == "play" { 2.0 } else { 0.0 };
        let track = Rect::from_min_max(pos2(r.right() - inset - wide, r.center().y - high / 2.0), pos2(r.right() - inset, r.center().y + high / 2.0));
        let (round, p) = (if k.l.id == "wired" { 2.0 } else { high / 2.0 }, ui.painter());
        let spot = |from: f32, to: f32| pos2(egui::lerp(from..=to, at), track.center().y);
        match k.l.id.as_str() {
            // a long square track with a slanted block in it that says what it is: its inner edge leans
            "wired" => {
                fill(p, track, round, k.over(0.10));
                let (long, lean) = (42.0, 8.0);
                let block = Rect::from_min_size(pos2(track.left() + (wide - long) * at, track.top()), vec2(long, high));
                let corners = vec![pos2(block.left() + lean * at, block.top()), block.right_top(), pos2(block.right() - lean * (1.0 - at), block.bottom()), block.left_bottom()];
                p.add(Shape::convex_polygon(corners, blend(blend(k.p.surface, k.p.fg, 0.35), k.p.accent, at), Stroke::NONE));
                text(p, block.center(), Align2::CENTER_CENTER, if at > 0.5 { "ON" } else { "OFF" }, 11.0, 700.0, if at > 0.5 { k.p.accent_ink } else { k.p.fg }, long);
            }
            // an outline with a small dot in it, filled once it is on
            "groove" => {
                fill(p, track, round, see(k.p.accent, at));
                if at < 0.5 { rim(p, track, round, 2.0, |_| see(k.p.fg, 0.8)); }
                p.circle_filled(spot(track.left() + 10.0, track.right() - 10.0), if held { 7.0 } else { 5.0 }, blend(k.p.fg, Color32::WHITE, at));
            }
            // a solid pill and a white thumb
            "jam" => {
                fill(p, track, round, blend(k.over(0.30), k.p.accent, at));
                p.circle_filled(spot(track.left() + 12.0, track.right() - 12.0), 10.0, Color32::WHITE);
            }
            // a thin track with a thumb wider than it is
            "play" => {
                fill(p, track, round, blend(k.over(0.30), see(k.p.accent, 0.5), at));
                let knob = spot(track.left() + 8.0, track.right() - 8.0);
                p.circle_filled(knob + vec2(0.0, 1.0), 10.5, Color32::from_black_alpha(60));
                p.circle_filled(knob, 10.0, blend(if k.p.dark { Color32::from_gray(0xbd) } else { Color32::from_gray(0xfa) }, k.p.accent, at));
            }
            // a tall track with an edge, a thumb that grows as it comes on and takes a tick
            _ => {
                fill(p, track, round, blend(k.p.raised, k.p.accent, at));
                if at < 0.5 { rim(p, track, round, 2.0, |_| see(k.p.muted, 0.7)); }
                let knob = spot(track.left() + 16.0, track.right() - 16.0);
                p.circle_filled(knob, if held { 14.0 } else { 8.0 + 4.0 * at }, blend(k.p.muted, k.p.accent_ink, at));
                if at > 0.5 { icons::draw(p, icons::CHECK, Rect::from_center_size(knob, Vec2::splat(16.0)), k.p.accent); }
            }
        }
        ring(ui, k, &q, track, round);
        return turned;
    }
    let to = match q.interact_pointer_pos().filter(|_| q.dragged()) { Some(p) => ((p.x - r.left() - 22.0) / 20.0).clamp(0.0, 1.0), None => (on != turned) as u8 as f32 };
    let at = spring(ctx, id.with("at"), to, (1.0, 1000.0)).x.clamp(0.0, 1.0);
    let press = spring(ctx, id.with("press"), if held { 1.0 } else { 0.0 }, (1.0, 1000.0)).x.clamp(0.0, 1.0);
    let big = if held { 1.5 } else { 1.0 };
    let (sx, sy) = (spring(ctx, id.with("sx"), big, (0.6, 250.0)).x, spring(ctx, id.with("sy"), big, (0.7, 250.0)).x);
    let p = ui.painter();
    let off = if k.p.dark { see(Color32::from_rgb(0x78, 0x78, 0x80), 0.36) } else { Color32::from_rgb(0xd6, 0xd6, 0xdc) };
    fill(p, r, 14.0, blend(off, k.p.accent, at));
    let knob = Rect::from_center_size(pos2(r.left() + 22.0 + 20.0 * at, r.center().y), vec2(40.0 * sx, 24.0 * sy));
    if press > 0.01 { glass.drop = Some(Drop { rect: knob, press }); } else { fill(p, knob, knob.height() / 2.0, Color32::WHITE); }
    ring(ui, k, &q, r, 14.0);
    turned
}

// ---- glass

/// A pane of real glass: drawn by glass.rs between the page and what egui draws on top. In points.
#[derive(Clone, Copy, Debug)]
pub struct Pane { pub rect: Rect, pub round: f32, pub fill: Color32, pub alpha: f32, pub thick: bool, /** how deep its edge bends what is behind it, and how much */ pub bend: [f32; 2], pub rim: f32, /** a light under a press: where (x) and how strong */ pub lit: [f32; 2] }
/// The dock's lens. `row`: the dock's own glass as it is seen through it.
#[derive(Clone, Copy, Debug)]
pub struct Lens { pub rect: Rect, pub press: f32, pub alpha: f32, pub row: Pane }
/// One soft patch of colour; its place and its size as a part of the window.
#[derive(Clone, Copy, Debug, Default)]
pub struct Patch { pub at: [f32; 2], pub spread: f32, pub weight: f32, pub ink: [f32; 3] }
/// One line of a song's words: `blur` 0 to 2, `strong` and `white` 0 to 1.
#[derive(Clone, Copy, Debug)]
pub struct Verse { pub rect: Rect, pub blur: f32, pub strong: f32, pub white: f32 }
/// The full-screen player's background and words. `key` changes when the words have to be drawn again; `size`: of their letters; `fade`: gone, whole, whole, gone, from the top down.
#[derive(Clone, Debug, Default)]
pub struct Full { pub veil: f32, pub patches: [Patch; 6], pub lines: Vec<Verse>, pub fade: [f32; 4], pub size: f32, pub key: u64 }
/// The slider's thumb while it is held.
#[derive(Clone, Copy, Debug)]
pub struct Drop { pub rect: Rect, pub press: f32 }
/// What the painter of the glass has to know about this picture.
pub struct Glass { pub panes: Vec<Pane>, pub drop: Option<Drop>, pub goo: Option<GooShape>, pub lens: Option<Lens>, pub full: Option<Full>, /** how much of what is added now is seen */ pub dim: f32, /** a look without glass: the page is one colour, without the lights */ pub plain: bool, /** the soft edge a scrolled page goes under at the top: how far down it reaches, and how much of it is there */ pub edge: [f32; 2] }
impl Default for Glass { fn default() -> Glass { Glass { panes: Vec::new(), drop: None, goo: None, lens: None, full: None, dim: 1.0, plain: false, edge: [0.0; 2] } } }
#[derive(Clone, Copy, Debug)]
pub struct GooShape { pub body: crate::goo::Blob, pub menu: crate::goo::Blob, pub neck: [f32; 3], pub fill: Color32, /** the lens of its edge */ pub bend: [f32; 2], /** 1 on its way, 0 at rest */ pub loose: f32 }
impl Glass {
    pub fn bar(&mut self, k: &Kit, rect: Rect, round: f32) { if !k.l.glass { return self.slab(rect, round.min(k.l.bar), k.l.bar_fill, self.dim); } self.panes.push(Pane { rect, round, fill: see(k.p.surface, 0.40), alpha: self.dim, thick: false, bend: [24.0, 32.0], rim: 1.0, lit: [0.0; 2] }); }
    /// A pane of one colour, for the looks without glass.
    pub fn slab(&mut self, rect: Rect, round: f32, fill: Color32, alpha: f32) { self.panes.push(Pane { rect, round, fill, alpha, thick: false, bend: [0.0; 2], rim: 0.0, lit: [0.0; 2] }); }
    pub fn sheet(&mut self, k: &Kit, rect: Rect, round: f32, alpha: f32) { if !k.l.glass { return self.slab(rect, if k.l.expressive() { 32.0 } else { k.l.bar }, k.l.menu_fill, alpha * self.dim); } self.panes.push(Pane { rect, round, fill: see(k.p.surface, if k.p.dark { 0.40 } else { 0.60 }), alpha: alpha * self.dim, thick: true, bend: [24.0, 48.0], rim: 1.0, lit: [0.0; 2] }); }
}

/// what moved: the value now, and whether it was let go
pub struct Slid { pub value: f32, pub done: bool }
/// What a slider hears: pointer, arrows and screen reader. Also whether the pointer holds it.
#[allow(clippy::too_many_arguments)]
fn slide(ui: &Ui, r: Rect, id: Id, value: f32, label: &str, says: &dyn Fn(f32) -> String, notch: f32, upright: bool) -> (Response, bool, Option<Slid>) {
    let long = if upright { r.height() } else { r.width() };
    let q = ui.interact(r, id, Sense::click_and_drag()).on_hover_cursor(egui::CursorIcon::PointingHand);
    let enabled = ui.is_enabled();
    q.widget_info(|| WidgetInfo { value: Some(value as f64), current_text_value: Some(says(value)), ..WidgetInfo::labeled(Role::Slider, enabled, label) });
    ui.ctx().accesskit_node_builder(id, |b| { b.set_min_numeric_value(0.0); b.set_max_numeric_value(1.0); b.set_numeric_value_step(notch as f64); b.add_action(egui::accesskit::Action::Increment); b.add_action(egui::accesskit::Action::Decrement); });
    let held = q.is_pointer_button_down_on() || q.dragged();
    let mut out = None;
    let of = |p: Pos2| (if upright { (r.bottom() - p.y) / long } else { (p.x - r.left()) / long }).clamp(0.0, 1.0);
    if let Some(p) = q.interact_pointer_pos() { if held { out = Some(Slid { value: of(p), done: false }); } if q.drag_stopped() || q.clicked() { out = Some(Slid { value: of(p), done: true }); } }
    if q.has_focus() {
        // the arrows are the slider's while it has the focus
        ui.memory_mut(|m| m.set_focus_lock_filter(id, egui::EventFilter { horizontal_arrows: true, vertical_arrows: true, ..Default::default() }));
        use egui::Key::*;
        let by = ui.input(|i| { let n = |k| i.num_presses(k) as f32; n(ArrowRight) + n(ArrowUp) - n(ArrowLeft) - n(ArrowDown) + (i.num_accesskit_action_requests(id, egui::accesskit::Action::Increment) as f32 - i.num_accesskit_action_requests(id, egui::accesskit::Action::Decrement) as f32) });
        if by != 0.0 { out = Some(Slid { value: (value + by * notch).clamp(0.0, 1.0), done: true }); }
    }
    (q, held, out)
}
/// A thin line without a thumb, for the full-screen player: it thickens a little under the pointer.
#[allow(clippy::too_many_arguments)]
pub fn thin(ui: &Ui, k: &Kit, r: Rect, id: Id, value: f32, label: &str, says: &dyn Fn(f32) -> String, notch: f32) -> Option<Slid> {
    let (q, held, out) = slide(ui, r, id, value, label, says, notch, false);
    let x = out.as_ref().map_or(value, |s| s.value).clamp(0.0, 1.0);
    let more = spring(ui.ctx(), id.with("thick"), if held || q.hovered() { 1.0 } else { 0.0 }, (0.7, 500.0)).x;
    let high = 5.0 + 4.0 * more;
    let all = Rect::from_center_size(r.center(), vec2(r.width(), high));
    let p = ui.painter();
    let round = high / 2.0;
    fill(p, all, round, see(k.p.fg, 0.28));
    // cut off straight at the end, as the line it is
    fill(&p.with_clip_rect(Rect::from_min_max(all.min, pos2(all.left() + all.width() * x, all.bottom())).intersect(ui.clip_rect())), all, round, see(k.p.fg, 0.92));
    ring(ui, k, &q, all, high / 2.0);
    out
}
/// The kit's liquid slider: a capsule that turns into a lens while it is held. A press anywhere on it takes the thumb along. `says`: the value in words.
#[allow(clippy::too_many_arguments)]
pub fn slider(ui: &Ui, k: &Kit, glass: &mut Glass, r: Rect, id: Id, value: f32, label: &str, says: &dyn Fn(f32) -> String, notch: f32, upright: bool) -> Option<Slid> {
    let long = if upright { r.height() } else { r.width() };
    let (q, held, out) = slide(ui, r, id, value, label, says, notch, upright);
    let shown = out.as_ref().map_or(value, |s| s.value);
    let ctx = ui.ctx();
    // the small steps of a song that plays are taken at once: moving softly between them would redraw all the time
    if !held { ctx.data_mut(|d| { let s = d.get_temp_mut_or(id.with("at"), Spring { x: shown, v: 0.0 }); if (s.x - shown).abs() < 0.004 { *s = Spring { x: shown, v: 0.0 }; } }); }
    let at = spring(ctx, id.with("at"), shown, (1.0, 1000.0));
    let press = spring(ctx, id.with("press"), if held { 1.0 } else { 0.0 }, (1.0, 1000.0)).x.clamp(0.0, 1.0);
    let big = if held { 1.5 } else { 1.0 };
    let (sx, sy) = (spring(ctx, id.with("sx"), big, (0.6, 250.0)).x, spring(ctx, id.with("sy"), big, (0.7, 250.0)).x);
    let speed = spring(ctx, id.with("speed"), if held { at.v } else { 0.0 }, (0.5, 300.0)).x / 10.0;
    let (sx, sy) = (sx / (1.0 - (speed * 0.75).clamp(-0.2, 0.2)), sy * (1.0 - (speed * 0.25).clamp(-0.2, 0.2)));
    let p = ui.painter();
    let x = at.x.clamp(0.0, 1.0);
    if !k.l.glass && !k.l.expressive() {
        let long_way = (x * long).clamp(0.0, long);
        let spot = |a: f32| if upright { pos2(r.center().x, r.bottom() - a) } else { pos2(r.left() + a, r.center().y) };
        let thick = match k.l.id.as_str() { "groove" | "wired" => 2.0, _ => 4.0 };
        // this one's line is plain, and takes the accent while it is held
        let ink = if k.l.id == "jam" && !held { k.p.fg } else { k.p.accent };
        let line = |a: f32, b: f32, c: Color32| { let part = Rect::from_two_pos(spot(a), spot(b)); let part = if upright { part.expand2(vec2(thick / 2.0, 0.0)) } else { part.expand2(vec2(0.0, thick / 2.0)) }; fill(p, part, if k.l.id == "groove" { 0.0 } else { thick / 2.0 }, c); };
        line(0.0, long, k.over(0.22));
        line(0.0, long_way, ink);
        let knob = spot(long_way);
        match k.l.id.as_str() {
            // a ring
            "groove" => { p.circle_filled(knob, 9.0, k.p.fg); p.circle_filled(knob, if held { 4.0 } else { 6.0 }, k.p.accent); }
            // a dot with a soft ring round it, wide while it is held
            "wired" => { p.circle_filled(knob, if held { 18.0 } else { 9.0 }, see(k.p.accent, 0.3)); p.circle_filled(knob, 5.0, k.p.accent); }
            _ => { p.circle_filled(knob, if held { 8.0 } else { 6.0 }, ink); }
        }
        ring(ui, k, &q, Rect::from_center_size(knob, Vec2::splat(20.0)), 10.0);
        return out;
    }
    if !k.l.glass {
        // a track in two pieces and an upright handle between them
        let high = 24.0;
        let along = (x * long).clamp(2.0, (long - 2.0).max(2.0));
        let part = |a: f32, b: f32, c: Color32| if b > a { let r = if upright { Rect::from_min_max(pos2(r.center().x - 4.0, r.bottom() - b), pos2(r.center().x + 4.0, r.bottom() - a)) } else { Rect::from_min_max(pos2(r.left() + a, r.center().y - 4.0), pos2(r.left() + b, r.center().y + 4.0)) }; fill(p, r, k.l.control.min(4.0), c); };
        part(0.0, along - 6.0, k.p.accent);
        part(along + 6.0, long, see(k.p.accent, 0.28));
        let thick = if held { 2.0 } else { 4.0 };
        let t = if upright { Rect::from_center_size(pos2(r.center().x, r.bottom() - along), vec2(high, thick)) } else { Rect::from_center_size(pos2(r.left() + along, r.center().y), vec2(thick, high)) };
        fill(p, t, k.l.control.min(2.0), k.p.accent);
        ring(ui, k, &q, t, 2.0);
        return out;
    }
    let track = |a: f32, b: f32| if upright { Rect::from_min_max(pos2(r.center().x - 3.0, r.bottom() - b * long), pos2(r.center().x + 3.0, r.bottom() - a * long)) } else { Rect::from_min_max(pos2(r.left() + a * long, r.center().y - 3.0), pos2(r.left() + b * long, r.center().y + 3.0)) };
    fill(p, track(0.0, 1.0), 3.0, see(Color32::from_rgb(0x78, 0x78, 0x80), 0.36));
    fill(p, track(0.0, x), 3.0, k.p.accent);
    // smaller than the switch's knob: on a bar of 6, one of 40 by 24 looked heavy (owner, 2026-12-30)
    let (w, h) = (32.0, 20.0);
    let along = (x * long).clamp(w / 4.0, (long - w / 4.0).max(w / 4.0));
    let (middle, size) = if upright { (pos2(r.center().x, r.bottom() - along), vec2(h * sy, w * sx)) } else { (pos2(r.left() + along, r.center().y), vec2(w * sx, h * sy)) };
    let t = Rect::from_center_size(middle, size);
    if press > 0.01 { glass.drop = Some(Drop { rect: t, press }); } else {
        for i in 0..4 { fill(p, t.translate(vec2(0.0, 0.5)).expand(i as f32), 24.0, Color32::from_black_alpha(10)); }
        fill(p, t, t.size().min_elem() / 2.0, Color32::WHITE);
    }
    ring(ui, k, &q, t, t.size().min_elem() / 2.0);
    out
}

/// A field to type in, the kit's `KField` (without the box when `bare`).
pub fn field(ui: &mut Ui, k: &Kit, r: Rect, id: Id, value: &mut String, hint: &str, bare: bool) -> Response {
    let focus = ui.memory(|m| m.has_focus(id));
    if !bare {
        fill(ui.painter(), r, k.l.field, k.l.inset);
        let edge = if k.l.glass || k.l.expressive() { Some(k.edge(0.16)) } else { k.l.tonal_line };
        if let Some(edge) = if focus { Some(k.p.accent) } else { edge } { rim(ui.painter(), r, k.l.field, if focus { 2.0 } else { 1.0 }, |_| edge); }
    }
    let inner = if bare { r } else { r.shrink2(vec2(14.0, 0.0)) };
    let q = ui.put(inner, egui::TextEdit::singleline(value).id(id).hint_text(egui::RichText::new(hint).color(k.p.muted)).font(FontId::proportional(15.0)).frame(egui::Frame::NONE).align(egui::Align2::LEFT_CENTER).desired_width(inner.width()).margin(egui::Margin::ZERO));
    let enabled = ui.is_enabled();
    let now = value.clone();
    q.widget_info(|| WidgetInfo { label: Some(hint.into()), ..WidgetInfo::text_edit(enabled, &now, &now, hint) });
    q
}

#[cfg(test)]
mod tests {
    use super::*;
    /// The most that parts of a filled shape lie over each other, in square points, over many places, sizes and scales. Drawn see-through, such a place shows as a line.
    fn over(size: impl Fn(f32) -> Vec2, draw: &dyn Fn(&Painter, Rect)) -> (f32, String) {
        let ctx = Context::default();
        let mut worst = (0f32, String::new());
        for n in 0..90 { for i in 0..24 {
            let r = Rect::from_center_size(pos2(137.0 + i as f32 * 43.371 + n as f32 * 0.173, 911.3 - i as f32 * 27.8137), size(10.0 + n as f32 * 0.5));
            for scale in [1.0, 1.2, 1.5, 2.0] {
                let mut input = egui::RawInput { screen_rect: Some(Rect::from_min_size(Pos2::ZERO, vec2(1600.0, 1000.0))), ..Default::default() };
                input.viewports.entry(egui::ViewportId::ROOT).or_default().native_pixels_per_point = Some(scale);
                let out = ctx.run_ui(input, |ui| draw(ui.painter(), r));
                for p in ctx.tessellate(out.shapes.clone(), scale) { if let egui::epaint::Primitive::Mesh(m) = p.primitive {
                    let (mut one, mut other) = (0f64, 0f64);
                    for t in m.indices.chunks(3) { let [a, b, c] = [0, 1, 2].map(|i| m.vertices[t[i] as usize].pos); let x = (b - a).rot90().dot(c - a) as f64 / 2.0; if x > 0.0 { one += x } else { other -= x } }
                    let o = one.min(other) as f32;
                    if o > worst.0 { worst = (o, format!("{r:?} at {scale}")); }
                } }
                out.drop_without_applying_deltas();
            }
        } }
        worst
    }
    #[test] fn round_shapes_have_no_lines_in_them() {
        for wide in [0.0, 60.0] {
            let size = |s: f32| vec2(s + wide, s);
            let egui = over(size, &|p, r| { p.rect_filled(r, egui::CornerRadius::same((r.height() / 2.0) as u8), Color32::WHITE); });
            println!("egui's own, {wide} wider: {egui:?}");
            for round in [100.0, 9.0, 16.0] {
                let o = over(size, &|p, r| fill(p, r, round, Color32::WHITE));
                assert!(o.0 < 0.01, "{wide} wider, round {round}: {o:?}");
            }
        }
    }
}

#[cfg(test)]
mod theme {
    use super::*;
    #[test] fn light_colours_draw_their_lines_dark() {
        let (dark, light) = (Kit::new("purple"), Kit::new("purple-light"));
        assert!(dark.p.dark && !light.p.dark);
        assert_eq!(dark.edge(0.16), white(0.16));
        assert_eq!(light.edge(0.16), Color32::from_black_alpha(25));
    }
    #[test] fn the_colours_stay_when_the_system_changes_its_mind() {
        let ctx = Context::default();
        let k = Kit::new("purple");
        k.dress(&ctx);
        for system in [egui::Theme::Light, egui::Theme::Dark] {
            let input = egui::RawInput { system_theme: Some(system), ..Default::default() };
            let mut ink = None;
            ctx.run_ui(input, |ui| ink = ui.visuals().override_text_color).drop_without_applying_deltas();
            assert_eq!(ink, Some(k.p.fg), "{system:?}");
        }
    }
}

#[cfg(test)]
mod fallback_tests {
    use super::*;

    #[test]
    fn japanese_has_letters_where_the_computer_has_a_font_for_it() {
        if system().is_empty() { return; }
        let ctx = Context::default();
        fonts(&ctx);
        let _ = ctx.run_ui(Default::default(), |_| {});
        assert!(ctx.fonts_mut(|f| f.has_glyph(&FontId::proportional(14.0), '日')));
    }
}
