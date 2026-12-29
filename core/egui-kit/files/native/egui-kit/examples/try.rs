//! Everything the kit has, on one page to try by hand. `cargo run --release --example try`, or without a window:
//! `cargo run --release --example try -- --shot out.png [--size 900x640] [--scale 1.5] [--steps "wait 1; click 10,10; wait 1"]`

use egui::{Align2, Color32, Context, Id, Order, Rect, Sense, Ui, Vec2, pos2, vec2};
use turbo_egui::{Page, dock, glass, goo::Goo, icons as ic, kit::{self, Glass, GooShape, Kit, Palette, see}};

const WIDE: f32 = 236.0;
const ROW: f32 = 44.0;
const NOTES: [&str; 4] = ["select this with the mouse, then Ctrl+C", "double-click a word, triple-click a line", "drag across several rows to take them all", "press the dots, or right-click the row"];
struct Demo { k: Kit, dock: dock::Dock, at: usize, menu: Option<Goo>, loud: f32, text: String }

fn layer<R>(ctx: &Context, id: &str, order: Order, r: Rect, f: impl FnOnce(&mut Ui) -> R) -> R {
    egui::Area::new(Id::unique(id)).order(order).fixed_pos(r.min).constrain(false).fade_in(false).show(ctx, |ui| { ui.set_clip_rect(ctx.content_rect()); ui.allocate_rect(r, Sense::hover()); f(ui) }).inner
}

impl Page for Demo {
    fn palette(&self) -> &Palette { &self.k.p }
    fn draw(&mut self, ui: &mut Ui) -> Glass {
        let ctx = ui.ctx().clone();
        let mut glass = Glass::default();
        let all = ctx.content_rect();
        // the menu's layer is made first, so that it lies over the dock's
        if ctx.cumulative_frame_nr() == 0 { egui::Area::new(Id::unique("menu")).order(Order::Foreground).interactable(false).show(&ctx, |_| {}); }
        let k = self.k.clone();
        let mut open = None;
        kit::select(ui, Id::unique("title"), pos2(20.0, 34.0), Align2::LEFT_CENTER, "The egui kit", 24.0, 650.0, k.p.fg, all.width() - 40.0);
        let wide = (all.width() - 24.0).min(620.0);
        let left = all.center().x - wide / 2.0;

        let (_, x) = kit::button(ui, &k, pos2(left, 70.0), "Play", Some(ic::PLAY), true);
        let (_, x) = kit::button(ui, &k, pos2(x + 8.0, 70.0), "Shuffle", Some(ic::SHUFFLE), false);
        kit::key(ui, &k, pos2(x + 30.0, 92.0), 44.0, ic::SEARCH, "Search", false, false);
        kit::key(ui, &k, pos2(x + 80.0, 92.0), 44.0, ic::SETTINGS, "Settings", false, true);
        kit::field(ui, &k, Rect::from_min_size(pos2(left, 130.0), vec2(wide, 44.0)), Id::unique("field"), &mut self.text, "Type here", false);
        if let Some(s) = kit::slider(ui, &k, &mut glass, Rect::from_min_size(pos2(left + 8.0, 190.0), vec2(wide - 16.0, 28.0)), Id::unique("loud"), self.loud, "Loudness", &|v| format!("{:.0} %", v * 100.0), 0.05, false) { self.loud = s.value; }

        let (mut y, mut i) = (234.0, 0);
        while y < all.bottom() {
            let r = Rect::from_min_size(pos2(left, y), vec2(wide, 56.0));
            let dots = Rect::from_center_size(pos2(r.right() - 28.0, r.center().y), Vec2::splat(36.0));
            // the row before its words, so that the words lie over it and take the drag
            let row = ui.interact(r, Id::unique(("row", i)), Sense::click());
            let d = kit::press(ui, dots, Id::unique(("dots", i)), "More");
            let p = ui.painter();
            kit::card(p, &k, r, 14.0);
            kit::fill(p, Rect::from_min_size(r.min + vec2(8.0, 8.0), Vec2::splat(40.0)), 8.0, [k.p.accent, k.p.top, k.p.bad, k.p.good][i % 4]);
            ic::draw(p, ic::MORE, Rect::from_center_size(dots.center(), Vec2::splat(18.0)), k.p.fg);
            let a = kit::select(ui, Id::unique(("name", i)), r.min + vec2(60.0, 20.0), Align2::LEFT_CENTER, &format!("Row {}", i + 1), 15.0, 550.0, k.p.fg, wide - 120.0);
            let b = kit::select(ui, Id::unique(("note", i)), r.min + vec2(60.0, 39.0), Align2::LEFT_CENTER, NOTES[i % NOTES.len()], 12.0, 450.0, k.p.muted, wide - 120.0);
            if d.clicked() { open = Some(dots); }
            if let Some(q) = [&row, &a, &b].into_iter().find(|q| q.secondary_clicked()) && let Some(at) = q.interact_pointer_pos() { open = Some(Rect::from_center_size(at, Vec2::splat(36.0))); }
            y += 64.0;
            i += 1;
        }
        glass::mark(&ctx, Order::Background);

        let tabs = [("Home", ic::HOUSE), ("Library", ic::LIBRARY), ("Settings", ic::SETTINGS)].map(|(label, icon)| dock::Tab { icon, label, count: "" });
        let r = Rect::from_center_size(pos2(all.center().x, all.bottom() - 12.0 - dock::HIGH / 2.0), vec2((all.width() - 24.0).min(130.0 * tabs.len() as f32), dock::HIGH));
        if let Some(i) = layer(&ctx, "dock", Order::Middle, r, |ui| self.dock.draw(ui, &k, &mut glass, r, self.at, &tabs)) { self.at = i; }
        glass::mark(&ctx, Order::Middle);
        self.menus(&ctx, &mut glass, all, open);
        glass::mark(&ctx, Order::Foreground);
        glass::mark(&ctx, Order::Tooltip);
        glass
    }
}

impl Demo {
    fn menus(&mut self, ctx: &Context, glass: &mut Glass, all: Rect, open: Option<Rect>) {
        let k = &self.k;
        let items = [("Play", ic::PLAY), ("Play next", ic::PLAY_NEXT), ("Play last", ic::PLAY_LAST), ("Shuffle", ic::SHUFFLE), ("Remove", ic::REMOVE)];
        if let (Some(from), None) = (open, &self.menu) {
            let high = 14.0 + items.len() as f32 * ROW;
            let x = (if from.center().x > all.center().x { from.right() - WIDE } else { from.left() }).clamp(10.0, (all.right() - WIDE - 10.0).max(10.0));
            let down = from.bottom() + 10.0 + high <= all.bottom() - 10.0;
            let y = (if down { from.bottom() + 10.0 } else { from.top() - 10.0 - high }).max(10.0);
            self.menu = Some(Goo::new(from, Rect::from_min_size(pos2(x, y), vec2(WIDE, high)), k.l.menu, false));
            ctx.request_repaint();
        }
        let Some(mut m) = self.menu.take() else { return };
        if !m.step(kit::dt(ctx)) { ctx.request_repaint(); return; }
        if m.moving() { ctx.request_repaint(); }
        glass.goo = Some(GooShape { body: m.tail, menu: m.menu, neck: m.neck, fill: see(k.p.surface, 0.40), bend: m.bend(), loose: m.loose() });
        let mut out = false;
        egui::Area::new(Id::unique("menu")).order(Order::Foreground).fixed_pos(all.min).constrain(false).fade_in(false).interactable(!m.closing()).show(ctx, |ui| {
            ui.set_clip_rect(all);
            let q = ui.allocate_rect(all, if m.closing() { Sense::hover() } else { Sense::click() });
            out = q.clicked() || q.secondary_clicked();
            if m.face() > 0.0 { ic::draw(ui.painter(), ic::MORE, Rect::from_center_size(m.home() + m.along(), Vec2::splat(m.size() * 0.46)), see(k.p.fg, m.face())); }
            let p = m.panel;
            let clip = m.menu_rect().intersect(all);
            for (i, (label, icon)) in items.iter().enumerate() {
                let g = m.row(i);
                let r = Rect::from_min_size(pos2(p.left() + 7.0, p.top() + 7.0 + i as f32 * ROW), vec2(WIDE - 14.0, ROW)).translate(m.ride() + vec2(0.0, (1.0 - g) * 6.0));
                let q = ui.interact(r, Id::unique(("menu row", i)), Sense::click());
                let mut paint = ui.painter().with_clip_rect(clip);
                paint.set_opacity(g);
                if q.hovered() { paint.rect_filled(r, k.l.menu - 7.0, Color32::from_white_alpha(14)); }
                ic::draw(&paint, icon, Rect::from_center_size(pos2(r.left() + 21.0, r.center().y), Vec2::splat(18.0)), k.p.fg);
                kit::text(&paint, pos2(r.left() + 40.0, r.center().y), Align2::LEFT_CENTER, label, 15.0, 450.0, k.p.fg, WIDE - 80.0);
                if q.clicked() { out = true; }
            }
        });
        if out { m.close(); ctx.request_repaint(); }
        self.menu = Some(m);
    }
}

fn demo(ctx: &Context) -> Demo {
    let k = Kit::new("purple");
    kit::fonts(ctx);
    k.dress(ctx);
    Demo { k, dock: Default::default(), at: 0, menu: None, loud: 0.4, text: String::new() }
}

fn main() {
    #[cfg(not(target_arch = "wasm32"))]
    {
        let args: Vec<String> = std::env::args().skip(1).collect();
        let word = |w: &str| args.iter().position(|a| a == w).and_then(|i| args.get(i + 1)).cloned();
        if let Some(file) = word("--shot") {
            let size = word("--size").and_then(|s| s.split_once('x').and_then(|(w, h)| Some([w.parse().ok()?, h.parse().ok()?]))).unwrap_or([900.0, 640.0]);
            let mut s = turbo_egui::shot::Shot::new(size, word("--scale").and_then(|s| s.parse().ok()).unwrap_or(1.0), demo);
            s.run(1.0);
            s.steps(&word("--steps").unwrap_or_default());
            s.png(&file);
            if !s.copied.is_empty() { println!("copied: {:?}", s.copied); }
            return;
        }
    }
    turbo_egui::window::run("The egui kit", demo);
}
