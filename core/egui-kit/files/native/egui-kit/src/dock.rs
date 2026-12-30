//! The kit's glass dock (compose-kit, liquid/LiquidBottomTabs.kt and DampedDragAnimation.kt, after Backdrop's catalog app, Apache 2.0): the whole bar takes the
//! pointer, the lens springs to it, follows it and is held where it was taken. The values are the kit's. What is seen through the lens is the bar once more, in the accent colour.

use crate::icons;
use crate::kit::{self, Glass, Kit, Lens, Pane, Spring, Tabs, see};
use egui::{Align2, Color32, Context, Id, LayerId, Order, Painter, Rect, Role, Sense, Ui, Vec2, WidgetInfo, pos2, vec2};

pub const HIGH: f32 = 64.0;
const VALUE: (f32, f32) = (1.0, 1000.0);

/// `count`: said on the icon; nothing when empty.
pub struct Tab<'a> { pub icon: &'a str, pub label: &'a str, pub count: &'a str }

/// `value`: where the lens is, counted in tabs. `wanted`: where it goes. `down`: it is big, under a press or on its way.
#[derive(Default)]
pub struct Dock { value: Spring, wanted: f32, down: bool, held: Option<Held>, press: Spring, wide: Spring, high: Spring, speed: Spring, lit: Spring, pull: Spring, ready: bool, /** it was held: somebody wants to choose its pages */ pub asked: bool, /** until the finger that did that is gone */ deaf: bool }
/// `off`: how far the middle of the lens is from the pointer; `x`: where the pointer was
struct Held { off: f32, x: f32, /** where and when it began; none once it has moved */ still: Option<(f32, f64)> }
const HOLD: f64 = 0.5;

/// Compose's EaseOut
fn ease_out(x: f32) -> f32 { (x * std::f32::consts::FRAC_PI_2).sin() }

impl Dock {
    /// Draws it into a layer of its own at `r` and answers with the tab that was chosen.
    pub fn draw(&mut self, ui: &Ui, k: &Kit, glass: &mut Glass, r: Rect, at: usize, tabs: &[Tab<'_>]) -> Option<usize> {
        let ctx = ui.ctx();
        let n = tabs.len();
        if !k.l.glass { return self.plain(ui, k, glass, r, at, tabs); }
        let each = (r.width() - 8.0) / n as f32;
        let last = (n - 1).max(1) as f32;
        if !self.ready { self.ready = true; self.value = Spring::at(at as f32); self.wanted = at as f32; (self.wide, self.high) = (Spring::at(1.0), Spring::at(1.0)); }
        let mut out = None;
        // each page has a name and a place for the keyboard and a screen reader; the bar over them takes the pointer
        let mut focus = None;
        for (i, t) in tabs.iter().enumerate() {
            let b = Rect::from_min_size(pos2(r.left() + 4.0 + i as f32 * each, r.top() + 4.0), vec2(each, r.height() - 8.0));
            let q = ui.interact(b, Id::unique(("dock", i)), Sense::click());
            q.widget_info(|| WidgetInfo::selected(Role::Tab, true, i == at, t.label));
            if q.has_focus() { focus = Some(b); }
            if q.clicked() { out = Some(i); }
        }
        let q = ui.interact(r, Id::unique("dock bar"), Sense::click_and_drag()).on_hover_cursor(egui::CursorIcon::PointingHand);
        let pointer = ctx.input(|i| i.pointer.interact_pos());
        let now = ctx.input(|i| i.time);
        if self.deaf && !ctx.input(|i| i.pointer.any_down()) { self.deaf = false; }
        if q.contains_pointer() && ctx.input(|i| i.pointer.secondary_clicked()) { self.asked = true; }
        if self.held.as_ref().and_then(|h| h.still).is_some_and(|s| now - s.1 > HOLD) { (self.held, self.deaf, self.asked, self.wanted, self.down) = (None, true, true, at as f32, true); }
        if let (true, Some(p)) = (!self.deaf && q.is_pointer_button_down_on() && ctx.input(|i| i.pointer.primary_down()), pointer) {
            let finger = (p.x - r.left() - 4.0) / each - 0.5;
            if self.held.is_none() { let d = self.value.x - finger; self.held = Some(Held { off: if d.abs() <= 0.5 { d } else { 0.0 }, x: p.x, still: Some((p.x, now)) }); self.down = true; }
            if let Some(h) = &mut self.held { self.wanted = (finger + h.off).clamp(0.0, last); self.pull.x += p.x - h.x; h.x = p.x; if h.still.is_some_and(|s| (s.0 - p.x).abs() > 6.0) { h.still = None; } else if h.still.is_some() { ctx.request_repaint(); } }
        } else if self.held.take().is_some() {
            self.wanted = self.wanted.round();
            // also a press on the page that is open: it goes back to its start
            out = Some(self.wanted as usize);
        } else if let Some(p) = pointer.filter(|_| !self.deaf && out.is_none() && q.clicked()) {
            // pressed and let go within one picture: the bar never saw it held
            let i = (((p.x - r.left() - 4.0) / each).max(0.0) as usize).min(n - 1);
            out = Some(i);
        } else if out.is_none() && self.wanted != at as f32 { self.wanted = at as f32; self.down = true; }
        if let Some(i) = out && self.wanted != i as f32 { self.wanted = i as f32; self.down = true; }

        let dt = kit::dt(ctx);
        let held = self.held.is_some();
        let mut moving = self.value.step(self.wanted, VALUE, dt, 0.001);
        if self.down && !held && (self.value.x - self.wanted).abs() < last * 0.025 { self.down = false; moving = true; }
        let to = if self.down { 1.0 } else { 0.0 };
        let big = if self.down { 78.0 / 56.0 } else { 1.0 };
        moving |= self.press.step(to, VALUE, dt, 0.001);
        moving |= self.wide.step(big, (0.6, 250.0), dt, 0.001);
        moving |= self.high.step(big, (0.7, 250.0), dt, 0.001);
        moving |= self.speed.step(if held { self.value.v / last } else { 0.0 }, (0.5, 300.0), dt, 0.01);
        moving |= self.lit.step(if held { 1.0 } else { 0.0 }, (0.5, 300.0), dt, 0.001);
        if !held { moving |= self.pull.step(0.0, (1.0, 300.0), dt, 0.5); }
        if moving { ctx.request_repaint(); }

        let press = self.press.x.clamp(0.0, 1.0);
        let part = (self.pull.x / r.width()).clamp(-1.0, 1.0);
        // the whole bar leans a little after the pointer
        let lean = 4.0 * part.signum() * ease_out(part.abs());
        let seen = glass.dim;
        let grown = Rect::from_center_size(r.center() + vec2(lean, 0.0), r.size() * (1.0 + 16.0 / r.width() * press));
        let mid = r.left() + 4.0 + (self.value.x + 0.5) * each + lean;
        let pane = Pane { rect: grown, round: 100.0, fill: see(k.p.surface, 0.40), alpha: seen, thick: false, bend: [24.0, 24.0], rim: 1.0, lit: [mid, self.lit.x.max(0.0)] };
        glass.panes.push(pane);
        row(ui.painter(), r.translate(vec2(lean, 0.0)), each, tabs, 1.0, k.p.fg, k);
        if let Some(b) = focus { kit::rim(ui.painter(), b.expand(1.0), 100.0, 2.0, |_| k.p.accent); }

        let v = self.speed.x / 10.0;
        let size = vec2(each * self.wide.x / (1.0 - (v * 0.75).clamp(-0.2, 0.2)), 56.0 * self.high.x * (1.0 - (v * 0.25).clamp(-0.2, 0.2)));
        let inner = Rect::from_center_size(r.center() + vec2(lean, 0.0), vec2(r.width(), 56.0));
        glass.lens = Some(Lens { rect: Rect::from_center_size(pos2(mid, r.center().y), size), press, alpha: seen, row: Pane { rect: inner, bend: [24.0 * press, 24.0 * press], rim: press, alpha: 1.0, ..pane } });
        // see glass.rs: this layer is only drawn into what the lens shows
        row(&accent(ctx), r.translate(vec2(lean, 0.0)), each, tabs, 1.0 + 0.2 * press, k.p.accent, k);
        out
    }
}
impl Dock {
    /// The dock of the looks without glass: a slab of the bar's colour; the open place has a pill behind it (Expressive), a line under it (Wired), or only its ink.
    fn plain(&mut self, ui: &Ui, k: &Kit, glass: &mut Glass, r: Rect, at: usize, tabs: &[Tab<'_>]) -> Option<usize> {
        let ctx = ui.ctx();
        let screen = ctx.content_rect();
        // where the dock has the window's whole width it is part of its foot
        let slab = if r.width() > screen.width() - 48.0 { Rect::from_min_max(pos2(screen.left(), r.top()), screen.max) } else { r };
        glass.slab(slab, k.l.bar, k.l.bar_fill, glass.dim);
        let p = ui.painter();
        if k.l.tab == Tabs::Underline { kit::outlined(p, slab, k.l.bar, Some(k.p.line)); }
        let each = r.width() / tabs.len().max(1) as f32;
        let x = if k.l.lively { kit::spring(ctx, Id::unique("dock at"), at as f32, (0.75, 420.0)).x } else { kit::ease(ctx, Id::unique(("dock on", at)), true, 0.0, 0.0); kit::spring(ctx, Id::unique("dock at"), at as f32, (1.0, 1500.0)).x };
        let under = Rect::from_min_size(pos2(r.left() + x * each, r.top()), vec2(each, r.height()));
        if k.l.tab == Tabs::Pill { kit::fill(p, under.shrink(6.0), 100.0, k.l.tonal); }
        if k.l.tab == Tabs::Underline { kit::fill(p, Rect::from_min_max(pos2(under.left(), r.bottom() - 3.0), under.right_bottom()), 0.0, k.p.accent); }
        let mut out = None;
        for (i, t) in tabs.iter().enumerate() {
            let b = Rect::from_min_size(pos2(r.left() + i as f32 * each, r.top()), vec2(each, r.height()));
            let q = ui.interact(b, Id::unique(("dock", i)), Sense::click()).on_hover_cursor(egui::CursorIcon::PointingHand);
            q.widget_info(|| WidgetInfo::selected(Role::Tab, true, i == at, t.label));
            if q.clicked() { out = Some(i); }
            if q.secondary_clicked() || q.long_touched() { self.asked = true; out = None; }
            let ink = if i == at { k.l.tab_ink } else { k.p.muted };
            let c = b.center();
            let s = kit::squeeze(ui, &q, 0.92);
            icons::draw(p, t.icon, Rect::from_center_size(c - vec2(0.0, 9.0), Vec2::splat(22.0 * s)), ink);
            kit::text(p, c + vec2(0.0, 13.0), Align2::CENTER_CENTER, t.label, 11.0, if i == at && k.l.expressive() { 800.0 } else { 500.0 }, ink, each);
            if !t.count.is_empty() {
                let g = p.layout_job(kit::job(t.count, 9.0, 700.0, k.p.bg, 40.0));
                let pill = Rect::from_center_size(c + vec2(13.0, -18.0), vec2((g.size().x + 8.0).max(14.0), 14.0));
                kit::fill(p, pill, 100.0, k.p.fg);
                p.galley(pill.center() - g.size() / 2.0, g, k.p.bg);
            }
            kit::ring(ui, k, &q, b.shrink(3.0), k.l.control);
        }
        out
    }
}
fn accent(ctx: &Context) -> Painter { ctx.layer_painter(LayerId::new(Order::Tooltip, Id::unique("dock accent"))) }
fn row(p: &Painter, r: Rect, each: f32, tabs: &[Tab<'_>], big: f32, ink: Color32, k: &Kit) {
    // letters in small steps of size, not a new set for every picture
    let size = (11.0 * big * 5.0).round() / 5.0;
    for (i, t) in tabs.iter().enumerate() {
        let c = pos2(r.left() + 4.0 + (i as f32 + 0.5) * each, r.center().y);
        icons::draw(p, t.icon, Rect::from_center_size(c - vec2(0.0, 9.0 * big), Vec2::splat(23.0 * big)), ink);
        kit::text(p, c + vec2(0.0, 12.5 * big), Align2::CENTER_CENTER, t.label, size, 500.0, ink, each);
        if !t.count.is_empty() {
            let g = p.layout_job(kit::job(t.count, 9.0 * big, 700.0, k.p.bg, 40.0));
            let pill = Rect::from_center_size(c + vec2(13.0 * big, -18.0 * big), vec2((g.size().x + 8.0).max(14.0 * big), 14.0 * big));
            kit::fill(p, pill, 100.0, k.p.fg);
            p.galley(pill.center() - g.size() / 2.0, g, k.p.bg);
        }
    }
}
