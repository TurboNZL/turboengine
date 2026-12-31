//! The kit's gooey menu (compose-kit 0c255bf, Goo.kt): what opened a menu is the menu while it is open. Its glass grows and flows into the menu's shape,
//! leaves nothing behind, and goes back the same way. The values and the geometry are the kit's; only the drawing differs (a shader works the whole shape out, so no outline is walked).

use crate::kit::calm;
use egui::{Pos2, Rect, Vec2};

fn mix(a: f32, b: f32, t: f32) -> f32 { a + (b - a) * t }
fn smooth(a: f32, b: f32, v: f32) -> f32 { let t = ((v - a) / (b - a)).clamp(0.0, 1.0); t * t * (3.0 - 2.0 * t) }

/// A spring that does not swing past its end.
#[derive(Clone, Copy, Default)]
struct Pull { x: f32, v: f32 }
impl Pull { fn step(&mut self, to: f32, speed: f32, dt: f32) { let d = self.x - to; let b = self.v + speed * d; let e = (-speed * dt).exp(); self.x = to + (d + b * dt) * e; self.v = (self.v - speed * b * dt) * e; } }

/// A rounded box by its middle and half its size.
#[derive(Clone, Copy, Default, Debug)]
pub struct Blob { pub cx: f32, pub cy: f32, pub hx: f32, pub hy: f32, pub r: f32 }

const OPENS: f32 = 15.0;
const CLOSES: f32 = 32.0;
const ROWS_AT: f32 = 0.5;
const ROW_GAP: f32 = 0.03;
const ROW_FADE: f32 = 0.2;

/// Where a menu of this size ends up. In glass it grows over its button, corner on corner, as if the button had become it; a flat look hangs it beside the button.
pub fn place(from: Rect, size: Vec2, screen: Rect, glass: bool) -> Rect {
    let (out, edge) = (if glass { 4.0 } else { 0.0 }, 10.0);
    let x = if from.center().x > screen.center().x { from.right() + out - size.x } else { from.left() - out };
    let (under, over) = if glass { (from.top() - out, from.bottom() + out) } else { (from.bottom() + edge, from.top() - edge) };
    let y = if under + size.y <= screen.bottom() - edge { under } else { over - size.y };
    Rect::from_min_size(Pos2::new(x.clamp(screen.left() + edge, (screen.right() - size.x - edge).max(screen.left() + edge)), y.clamp(screen.top() + edge, (screen.bottom() - size.y - edge).max(screen.top() + edge))), size)
}

/// `from`: what was pressed, `panel`: where the menu ends up. `whole`: what was pressed is glass of its own, and that glass is what becomes the menu; else a drop swells there first.
/// The whole picture follows from one number, how far open it is, so closing is the same way back and can begin at any moment.
pub struct Goo {
    /** a look without glass: the menu only grows where it lies, from the corner nearest its button */ pub plain: bool,
    from: Rect, pub panel: Rect, corner: f32, whole: bool, open: Pull,
    /** the last of the button's glass, drawn along behind the menu and into it */ pub tail: Blob, pub menu: Blob, /** softness, where the neck is, how wide */ pub neck: [f32; 3],
    rows: f32, out: f32, closing: bool, settled: bool,
}

impl Goo {
    pub fn new(from: Rect, panel: Rect, corner: f32, whole: bool) -> Goo {
        let mut g = Goo { plain: false, from, panel, corner, whole, open: Pull::default(), tail: Blob::default(), menu: Blob::default(), neck: [0.0, 0.0, 1.0], rows: 0.0, out: 1.0, closing: false, settled: false };
        g.shape();
        g
    }
    /// how far row `i` has come in
    pub fn row(&self, i: usize) -> f32 { ((self.rows - i as f32 * ROW_GAP) / ROW_FADE).clamp(0.0, 1.0) * self.out }
    /// how much is left of what lay on the button, and how far it has moved along
    /// How much of a plain menu is seen.
    pub fn shown(&self) -> f32 { self.open.x.clamp(0.0, 1.0) * self.out }
    pub fn face(&self) -> f32 { if self.plain { return 0.0; } 1.0 - smooth(0.12, 0.55, self.open.x) }
    pub fn along(&self) -> Vec2 { Pos2::new(self.tail.cx, self.tail.cy) - self.from.center() }
    /// 1 while it is on its way and as clear as the button it came from, 0 when it rests as a menu
    pub fn loose(&self) -> f32 { 1.0 - smooth(0.45, 0.98, self.open.x) }
    /// where the menu's corner is on its way to its place: the rows ride along with the glass
    pub fn ride(&self) -> Vec2 { self.menu_rect().min - self.panel.min }
    /// how high the lens of its edge is and how much it bends: small glass bends less, as the button does, and not at all in its very first picture
    pub fn bend(&self) -> [f32; 2] { let high = self.menu.hx.min(self.menu.hy).clamp(1.0, 24.0); [high, (48.0 - 8.0 * self.loose()) * high / 24.0 * smooth(0.0, 0.04, self.open.x)] }
    pub fn home(&self) -> Pos2 { self.from.center() }
    pub fn size(&self) -> f32 { self.from.size().min_elem() }
    pub fn close(&mut self) { (self.closing, self.settled) = (true, false); }
    /// pressed again while it was closing
    pub fn again(&mut self) { (self.closing, self.settled, self.out, self.rows) = (false, false, 1.0, 0.0); }
    pub fn closing(&self) -> bool { self.closing }
    pub fn moving(&self) -> bool { !self.settled }

    /// One picture on. False: it is the button again.
    pub fn step(&mut self, dt: f32) -> bool {
        let dt = dt.min(1.0 / 15.0);
        if self.closing {
            if calm() { return false; }
            self.out = (self.out - dt / 0.09).max(0.0);
            self.open.step(0.0, CLOSES, dt);
            self.shape();
            return self.open.x > 0.004;
        }
        if self.settled { return true; }
        if calm() { (self.open.x, self.rows) = (1.0, 100.0); }
        self.open.step(1.0, OPENS, dt);
        if self.open.x > ROWS_AT { self.rows += dt * 1.2; }
        if self.rows >= 1.2 && self.open.x >= 0.9995 { self.open = Pull { x: 1.0, v: 0.0 }; self.settled = true; }
        self.shape();
        true
    }

    /// where the glass is now
    fn shape(&mut self) {
        let t = self.open.x.clamp(0.0, 1.0);
        let (from, panel, corner) = (self.from, self.panel, self.corner);
        let (c, m) = (from.center(), panel.center());
        let up = m.y < c.y;
        let way = if up { -1.0 } else { 1.0 };
        if self.plain {
            let corner_near = egui::pos2(if c.x > m.x { panel.right() } else { panel.left() }, if up { panel.bottom() } else { panel.top() });
            let r = Rect::from_center_size(corner_near + (m - corner_near) * mix(0.85, 1.0, t), panel.size() * mix(0.85, 1.0, t));
            self.menu = Blob { cx: r.center().x, cy: r.center().y, hx: r.width() / 2.0, hy: r.height() / 2.0, r: corner };
            (self.tail, self.neck) = (Blob::default(), [0.0, 0.0, 1.0]);
            return;
        }
        let (near1, far1) = if up { (panel.bottom(), panel.top()) } else { (panel.top(), panel.bottom()) };
        let there = if self.whole { 1.0 } else { smooth(0.0, 0.08, t) };
        let (fx, fy) = (from.width() / 2.0 * there, from.height() / 2.0 * there);
        // the button's own glass: its far side runs ahead, its near side lets go of the button's place a moment later
        let far = mix(c.y + way * fy, far1, t);
        let near = mix(c.y - way * fy, near1, smooth(0.04, 0.62, t));
        let (hx, hy) = (mix(fx, panel.width() / 2.0, t), (far - near).abs() / 2.0);
        // plump on the way
        let swell = smooth(0.0, 0.3, t) * (1.0 - smooth(0.6, 1.0, t));
        self.menu = Blob { cx: mix(c.x, m.x, t), cy: (near + far) / 2.0, hx, hy, r: (mix(fx.min(fy), corner, smooth(0.0, 0.5, t)) + corner * 0.8 * swell).min(hx.min(hy)) };
        // what trails behind narrows to a drop and is drawn in
        let (gone, drawn) = (smooth(0.1, 0.78, t), smooth(0.16, 0.86, t));
        let left = mix(1.0, 0.6, gone) * (1.0 - smooth(0.8, 0.97, t));
        let (hy, hx) = (fy * left, fx.min(mix(fx, fy * 1.5, smooth(0.04, 0.5, t))) * left);
        let inside = near1 + way * (fy + 4.0);
        let lo = panel.left() + corner;
        self.tail = Blob { cx: mix(c.x, c.x.clamp(lo, lo.max(panel.right() - corner)), drawn), cy: mix(c.y, inside, drawn), hx, hy, r: hx.min(hy) };
        self.neck = [56.0 * smooth(0.02, 0.25, t) * (1.0 - smooth(0.62, 0.9, t)), self.tail.cx, (hx * 3.0).max(40.0)];
    }
    pub fn menu_rect(&self) -> Rect { Rect::from_center_size(egui::pos2(self.menu.cx, self.menu.cy), egui::vec2(self.menu.hx, self.menu.hy) * 2.0) }
}

/// A menu beside a line of a menu: the same glass, let out sideways at that line, and drawn in there again.
pub struct Side { pub row: usize, pub panel: Rect, line: Rect, corner: f32, open: Pull, pub want: bool, hurry: bool, pub blob: Blob, /** as the menu's */ pub neck: [f32; 3], rows: f32 }
const DRAWN_IN: f32 = 48.0;
impl Side {
    /// `line`: the line it belongs to, as wide as the menu; `panel`: where it ends up, to the left or the right of it.
    pub fn new(row: usize, line: Rect, panel: Rect, corner: f32) -> Side { let mut s = Side { row, panel, line, corner, open: Pull::default(), want: true, hurry: false, blob: Blob::default(), neck: [0.0, 0.0, 1.0], rows: 0.0 }; s.shape(); s }
    pub fn rect(&self) -> Rect { Rect::from_center_size(egui::pos2(self.blob.cx, self.blob.cy), egui::vec2(self.blob.hx, self.blob.hy) * 2.0) }
    pub fn row(&self, i: usize) -> f32 { ((self.rows - i as f32 * ROW_GAP) / ROW_FADE).clamp(0.0, 1.0) * smooth(0.55, 0.9, self.open.x) }
    pub fn moving(&self) -> bool { !self.want || self.open.x < 0.9995 || self.rows < 1.2 }
    /// The menu itself goes: this one leaves with it, from wherever the menu's edge is by then.
    pub fn follow(&mut self, menu: Rect) { (self.want, self.hurry) = (false, true); let y = self.line.center().y.clamp(menu.top(), menu.bottom()); self.line = Rect::from_x_y_ranges(menu.x_range(), y - 22.0..=y + 22.0); }
    /// One picture on. False: it is gone.
    pub fn step(&mut self, dt: f32) -> bool {
        let dt = dt.min(1.0 / 15.0);
        if calm() { if !self.want { return false; } (self.open.x, self.rows) = (1.0, 100.0); }
        self.open.step(if self.want { 1.0 } else { 0.0 }, if self.want { OPENS * 1.3 } else if self.hurry { DRAWN_IN * 2.0 } else { DRAWN_IN }, dt);
        if self.want && self.open.x >= 0.9995 { self.open = Pull { x: 1.0, v: 0.0 }; }
        if self.open.x > ROWS_AT { self.rows += dt * 1.6; }
        self.shape();
        self.want || self.open.x > 0.01
    }
    fn shape(&mut self) {
        let (t, l, p) = (self.open.x.clamp(0.0, 1.0), self.line, self.panel);
        let right = p.center().x > l.center().x;
        let (way, edge, near) = if right { (1.0, l.right(), p.left()) } else { (-1.0, l.left(), p.right()) };
        // it starts as a drop inside the menu, where nothing of it is seen
        let small = (l.height() * 0.32).min(12.0);
        let (from, to) = (mix(edge - way * (small * 2.0 + 6.0), near, smooth(0.0, 0.7, t)), mix(edge - way * 6.0, near + way * p.width(), t));
        let (hx, hy) = ((to - from).abs() / 2.0, mix(small, p.height() / 2.0, t));
        self.blob = Blob { cx: (from + to) / 2.0, cy: mix(l.center().y, p.center().y, t), hx, hy, r: mix(small, self.corner, smooth(0.0, 0.5, t)).min(hx.min(hy)) };
        self.neck = [30.0 * smooth(0.02, 0.2, t) * (1.0 - smooth(0.6, 0.9, t)), (edge + near) / 2.0, 44.0];
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    fn goo() -> Goo { Goo::new(Rect::from_min_size(Pos2::new(780.0, 12.0), Vec2::splat(50.0)), Rect::from_min_size(Pos2::new(594.0, 72.0), egui::vec2(236.0, 280.0)), 24.0, true) }
    #[test] fn the_button_becomes_the_menu_and_the_button_again() {
        let mut g = goo();
        // the first picture is the button itself
        assert_eq!((g.menu.cx, g.menu.cy, g.menu.hx, g.menu.hy, g.face()), (805.0, 37.0, 25.0, 25.0, 1.0));
        assert_eq!((g.loose(), g.bend()[1]), (1.0, 0.0), "as clear as the button");
        let mut n = 0;
        while g.moving() { assert!(g.step(1.0 / 60.0)); n += 1; assert!(n < 120); }
        assert_eq!((g.menu_rect(), g.face(), g.tail.hx), (g.panel, 0.0, 0.0), "nothing is left where the button was");
        assert_eq!((g.loose(), g.ride(), g.bend()), (0.0, Vec2::ZERO, [24.0, 48.0]), "at rest it is a menu to read");
        g.close();
        for _ in 0..3 { g.step(1.0 / 60.0); }
        // it can turn round half way
        g.again();
        while g.moving() { g.step(1.0 / 60.0); }
        assert!(g.row(5) == 1.0);
        g.close();
        n = 0;
        while g.step(1.0 / 60.0) { n += 1; assert!(n < 40); }
        assert!((g.menu.cy - 37.0).abs() < 2.0 && (g.menu.hx - 25.0).abs() < 1.0);
    }
    #[test] fn a_side_menu_comes_out_of_its_line_and_goes_back() {
        let line = Rect::from_min_size(Pos2::new(100.0, 200.0), egui::vec2(236.0, 44.0));
        for panel in [Rect::from_min_size(Pos2::new(342.0, 193.0), egui::vec2(236.0, 102.0)), Rect::from_min_size(Pos2::new(-142.0, 193.0), egui::vec2(236.0, 102.0))] {
            let mut s = Side::new(1, line, panel, 24.0);
            assert!(line.contains_rect(s.rect()), "it starts inside its line: {:?}", s.rect());
            let mut n = 0;
            while s.moving() { assert!(s.step(1.0 / 60.0)); n += 1; assert!(n < 120); }
            assert!((s.rect().min - panel.min).length() < 0.01 && (s.rect().max - panel.max).length() < 0.01, "{:?}", s.rect());
            assert_eq!((s.neck[0], s.row(5)), (0.0, 1.0));
            s.want = false;
            n = 0;
            while s.step(1.0 / 60.0) { n += 1; assert!(n < 30); }
            assert!(s.rect().height() < 30.0);
        }
    }
}
