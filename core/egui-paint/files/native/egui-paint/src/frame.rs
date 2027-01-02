//! What stands around the sections: the bar at the top, the foot and what runs, the dock, the sheet, a question, a message.

use crate::{Painter, icons};
use egui::{Align2, Id, Order, Rect, Sense, Ui, UiBuilder, Vec2, pos2, vec2};
use serde_json::{Value, json};
use turbo_egui::{dock, icons as ic, kit::{self, Glass}};
use turbo_screens::{Area, Ask, Part, Screen, Section, Window};

const EDGE: f32 = 12.0;
/// a page is no wider than this, two cards beside each other from the second
const WIDE: f32 = 1080.0;
const TWO: f32 = 700.0;
/// how wide the column at the start is
const RAIL: f32 = 240.0;

fn layer<R>(ctx: &egui::Context, id: &str, order: Order, r: Rect, f: impl FnOnce(&mut Ui) -> R) -> R {
    egui::Area::new(Id::unique(id)).order(order).fixed_pos(r.min).constrain(false).fade_in(false).show(ctx, |ui| { ui.set_clip_rect(ctx.content_rect()); ui.allocate_rect(r, Sense::hover()); f(ui) }).inner
}

/// Where the pages are drawn. `rect`: the page and what belongs to it; sheets, questions and menus lie over the whole window. `reserved`: what the app keeps at the
/// bottom of `rect` for bars of its own. `docked`: the painter's dock is wanted.
pub(crate) struct Place { pub rect: Rect, pub reserved: f32, pub docked: bool }

/// The menu's layer, on top of whatever else is in front.
pub(crate) fn menu_layer() -> egui::LayerId { egui::LayerId::new(Order::Foreground, Id::unique("painter menu")) }

pub(crate) fn draw(me: &mut Painter, ui: &mut Ui, w: &Window, place: Place, glass: &mut Glass) {
    let ctx = ui.ctx().clone();
    let all = ctx.content_rect();
    let Place { rect, reserved, .. } = place;
    // the menu's layer is made first, so that it lies over the dock's
    if ctx.cumulative_frame_nr() == 0 { egui::Area::new(Id::unique("painter menu")).order(Order::Foreground).interactable(false).show(&ctx, |_| {}); }
    let s = &w.screen;
    if let Some(ms) = w.again { ctx.request_repaint_after(std::time::Duration::from_millis(ms as u64)); }
    // the first screen stands instead of the rest
    if let Some(j) = &s.join {
        let mut under = ui.new_child(UiBuilder::new().max_rect(rect));
        under.set_clip_rect(rect);
        me.join(&mut under, glass, j, rect);
        if let Some((ask, core)) = me.desk.waiting.as_ref().and_then(|(a, _)| a.ask.clone()).map(|a| (a, false)).or_else(|| s.asking.as_ref().map(|a| (a.ask.clone(), true))) { me.question(&ctx, glass, &ask, core.then_some(s)); }
        me.said(&ctx, glass, rect, rect.bottom() - reserved - EDGE);
        me.menus(&ctx, glass);
        return;
    }
    let asked: Option<(Ask, bool)> = me.desk.waiting.as_ref().and_then(|(a, _)| a.ask.clone()).map(|a| (a, false)).or_else(|| s.asking.as_ref().map(|a| (a.ask.clone(), true)));
    let over = asked.is_some() || s.sheet.is_some() || me.desk.picking.is_some();

    // ---- the bar, and under it the page
    let wide = (rect.width() - EDGE * 2.0).min(WIDE);
    let left = rect.center().x - wide / 2.0;
    let docked = place.docked && !w.tabs.is_empty() && !s.full;
    let high_tabs = docked && me.tabs_on_top && rect.width() > TWO;
    let head = if high_tabs { dock::HIGH + 8.0 } else { 0.0 };
    let bar = Rect::from_min_size(pos2(left, rect.top() + EDGE + head), vec2(wide, 50.0));
    let barred = s.find.is_some() || s.back.is_some();
    let top = if barred { bar.bottom() + 6.0 } else { bar.top() - EDGE };
    // with glass the page goes on under the bar and fades there; without, and behind a sheet, it stops below it
    let soft = me.k.l.glass && !over;
    if barred && !soft { me.bar(ui, s, bar); }

    // what stays at the bottom, from the dock up
    let dock_high = if docked && !high_tabs { dock::HIGH + EDGE } else { 0.0 };
    let foot_high = if s.foot.is_empty() { 0.0 } else { 62.0 + 8.0 };
    let run_high = if w.running.is_empty() { 0.0 } else { w.running.len() as f32 * 52.0 + 8.0 };
    let low = reserved + dock_high + foot_high + run_high;

    let view = Rect::from_min_max(pos2(rect.left(), if soft { rect.top() } else { top }), rect.max);
    let under_bar = top - view.top();
    let mut under = ui.new_child(UiBuilder::new().max_rect(view));
    under.set_clip_rect(view);
    me.seen = egui::Rangef::new(top, rect.bottom() - low);
    let look = (s.look != me.look).then(|| s.look.clone());
    me.look = s.look.clone();
    // a page that has just come slides in and brightens
    let mut slide = 0.0;
    if let Some((from, at)) = me.came {
        let now = ctx.input(|i| i.time);
        let at = if at < 0.0 { me.came = Some((from, now)); now } else { at };
        let t = ((now - at) / 0.24).min(1.0) as f32;
        if t >= 1.0 || kit::calm() { me.came = None; } else {
            let there = 1.0 - (1.0 - t).powi(3);
            slide = from * 40.0 * (1.0 - there);
            under.set_opacity(there);
            ctx.request_repaint();
        }
    }
    let scrolled = egui::ScrollArea::vertical().id_salt(("page", &w.key)).auto_shrink(false).show(&mut under, |ui| {
        let origin = ui.cursor().min.y + under_bar;
        let end = me.page(ui, glass, s, Rect::from_min_size(pos2(left + slide, origin + 6.0), vec2(wide, 0.0)), wide > TWO, look.as_deref());
        ui.allocate_rect(Rect::from_min_max(pos2(rect.left(), origin - under_bar), pos2(rect.right(), end + low + EDGE)), Sense::hover());
        // the end is in sight: there is more
        if let Some(more) = &s.more && end - ui.clip_rect().bottom() < 200.0 { let id = Id::unique(("more", &w.key)); let n = s.sections.iter().map(|x| x.parts.len()).sum::<usize>(); if ui.data_mut(|d| { let was = d.get_temp::<usize>(id); d.insert_temp(id, n); was != Some(n) }) { me.desk.use_(more, Value::Null); } }
    }).state.clamped_offset().y;
    if soft && barred {
        glass.edge = [top - rect.top() + 16.0, (scrolled / 16.0).clamp(0.0, 1.0)];
        layer(&ctx, "painter bar", Order::Middle, bar, |ui| me.bar(ui, s, bar));
    } else if soft && !s.full {
        // the big title has gone up: a small one stands in the middle in its place
        let there = ((scrolled - 24.0) / 32.0).clamp(0.0, 1.0);
        glass.edge = [head + 76.0, (scrolled / 32.0).clamp(0.0, 1.0)];
        if there > 0.0 && !high_tabs && !s.title.is_empty() {
            let words = ctx.layer_painter(egui::LayerId::new(Order::Middle, Id::unique("painter head")));
            let g = words.layout_job(kit::job(&s.title, 16.0, 650.0, me.k.p.fg.gamma_multiply(there), rect.width() - 120.0));
            words.galley(pos2(rect.center().x - g.size().x / 2.0, rect.top() + 30.0 - g.size().y / 2.0), g, me.k.p.fg);
        }
    }
    // under a sheet or a question the page is dimmed and hears nothing
    if over { ui.painter().rect_filled(all, 0.0, egui::Color32::from_black_alpha(if me.k.p.dark { 130 } else { 70 })); }

    // ---- what lies on glass
    if !over {
        if docked {
            let tabs: Vec<(String, &str, &str)> = w.tabs.iter().map(|t| (icons::of(&me.kitchen, t.icon).unwrap_or(ic::MORE).to_owned(), t.label.as_str(), t.count.as_str())).collect();
            let tabs: Vec<dock::Tab> = tabs.iter().map(|(icon, label, count)| dock::Tab { icon, label, count }).collect();
            let r = Rect::from_center_size(pos2(all.center().x, if high_tabs { rect.top() + EDGE + dock::HIGH / 2.0 } else { all.bottom() - EDGE - dock::HIGH / 2.0 }), vec2((all.width() - EDGE * 2.0).min(130.0 * tabs.len() as f32), dock::HIGH));
            let at = w.tabs.iter().position(|t| t.id == w.tab).unwrap_or(0);
            if let Some(i) = layer(&ctx, "painter dock", Order::Middle, r, |ui| me.dock.draw(ui, &me.k, glass, r, at, &tabs)) && let Some(t) = w.tabs.get(i) {
                me.desk.out.push(crate::Sent { act: "tab".into(), of: Value::Null, value: json!(t.id), fields: Default::default() });
            }
        }
        let wide = (rect.width() - EDGE * 2.0).min(620.0);
        let mut bottom = rect.bottom() - reserved - EDGE - dock_high;
        if !s.foot.is_empty() {
            let r = Rect::from_min_size(pos2(rect.center().x - wide / 2.0, bottom - 62.0), vec2(wide, 62.0));
            glass.bar(&me.k, r, 31.0);
            layer(&ctx, "painter foot", Order::Middle, r, |ui| me.foot(ui, &s.foot, r.shrink(9.0)));
            bottom -= foot_high;
        }
        if !w.running.is_empty() {
            let r = Rect::from_min_size(pos2(rect.center().x - wide / 2.0, bottom - (run_high - 8.0)), vec2(wide, run_high - 8.0));
            glass.bar(&me.k, r, 24.0);
            layer(&ctx, "painter running", Order::Middle, r, |ui| { let mut y = r.top(); for l in &w.running { let id = Id::unique(("running", &l.id)); y += me.line(ui, id, l, Rect::from_min_size(pos2(r.left() + 6.0, y), vec2(r.width() - 8.0, 0.0)), None); } });
        }
        me.said(&ctx, glass, rect, rect.bottom() - low - EDGE * 1.5);
    }
    if me.desk.picking.is_some() && asked.is_none() { me.pick_over(&ctx, glass); }
    else if let Some(sheet) = &s.sheet && asked.is_none() {
        if me.sheet != sheet.key { me.sheet = sheet.key.clone(); for p in &sheet.parts { if let Part::Field { field, .. } = p { me.desk.fields.remove(&field.id); } } }
        me.sheet_over(&ctx, glass, sheet);
    } else if s.sheet.is_none() { me.sheet.clear(); }
    if let Some((ask, core)) = &asked { me.question(&ctx, glass, ask, core.then_some(s)); }
    me.menus(&ctx, glass);
}

impl Painter {
    /// The bar at the top: the way back and the title, or the box to find things in, and the tools.
    fn bar(&mut self, ui: &mut Ui, s: &Screen, r: Rect) {
        let k = self.k.clone();
        let mut end = r.right();
        for key in s.tools.iter().rev() { end = self.key(ui, Id::unique(("tool", &key.label)), key, end, r.center().y, 46.0, false) - 8.0; }
        let mut start = r.left();
        if let Some(back) = &s.back {
            if kit::key(ui, &k, pos2(start + 23.0, r.center().y), 46.0, ic::LEFT, &self.kitchen.words.back, false, false).clicked() { self.desk.use_(back, Value::Null); }
            start += 54.0;
        }
        let room = Rect::from_min_max(pos2(start, r.top() + 2.0), pos2(end, r.bottom() - 2.0));
        if let Some(f) = &s.find {
            let held = self.find.get_or_insert((f.turn, f.text.clone()));
            if held.0 != f.turn { *held = (f.turn, f.text.clone()); }
            let mut text = held.1.clone();
            let id = Id::unique("painter find");
            let round = kit::corner(&k, room.height());
            kit::fill(ui.painter(), room, round, k.l.inset);
            if k.l.glass { kit::rim(ui.painter(), room, round, 1.0, |_| k.edge(0.16)); } else { kit::outlined(ui.painter(), room, round, k.l.tonal_line); }
            ic::draw(ui.painter(), ic::SEARCH, Rect::from_center_size(pos2(room.left() + 22.0, room.center().y), Vec2::splat(17.0)), k.p.muted);
            let q = kit::field(ui, &k, Rect::from_min_max(pos2(room.left() + 40.0, room.top()), pos2(room.right() - 40.0, room.bottom())), id, &mut text, &f.hint, true);
            if !text.is_empty() && kit::key(ui, &k, pos2(room.right() - 22.0, room.center().y), 32.0, ic::CLOSE, &f.clear, false, true).clicked() { text.clear(); }
            if text != self.find.as_ref().map_or("", |x| &x.1) { self.find = Some((f.turn, text.clone())); self.desk.use_(&f.live, json!(text)); }
            if q.lost_focus() && ui.input(|i| i.key_pressed(egui::Key::Enter)) { self.desk.use_(&f.enter, Value::Null); }
        } else if !s.title.is_empty() {
            kit::card(ui.painter(), &k, room, if k.l.glass { 100.0 } else { k.l.card });
            kit::select(ui, Id::unique("painter title"), pos2(room.left() + 18.0, room.center().y), Align2::LEFT_CENTER, &s.title, 16.0, 650.0, k.p.fg, room.width() - 36.0);
        }
    }

    /// The title of a page that was not opened from another, then places, what is on every place, and the sections. Answers where it ends.
    fn page(&mut self, ui: &mut Ui, glass: &mut Glass, s: &Screen, r: Rect, two: bool, look: Option<&str>) -> f32 {
        let k = self.k.clone();
        // on a wide window the rail stands at the start, and stays in sight while the page goes by if it is short enough
        let (mut r, mut two, mut rail_end) = (r, two, r.top());
        if two && s.sections.iter().any(|x| x.area == Area::Rail) {
            let id = Id::unique("painter rail");
            let high: f32 = ui.data(|d| d.get_temp(id)).unwrap_or(0.0);
            let top = if high <= self.seen.span() - 12.0 { r.top().max(self.seen.min + 6.0) } else { r.top() };
            let mut y = top;
            for (i, x) in s.sections.iter().enumerate().filter(|x| x.1.area == Area::Rail) { y += self.stand(ui, glass, s, i, x, Rect::from_min_size(pos2(r.left(), y), vec2(RAIL, 0.0)), look); }
            ui.data_mut(|d| d.insert_temp(id, y - top));
            rail_end = r.top() + (y - top);
            r.min.x += RAIL + 10.0;
            two = r.width() > TWO;
        }
        let mut y = r.top();
        let tools: &[turbo_screens::Key] = if s.find.is_none() && s.back.is_none() { &s.tools } else { &[] };
        if s.back.is_none() && (!s.title.is_empty() || !s.by_title.is_empty() || !tools.is_empty()) {
            let mut end = r.right();
            for key in s.by_title.iter().chain(tools).rev() { end = self.key(ui, Id::unique(("by title", &key.label)), key, end, y + 24.0, 44.0, false) - 8.0; }
            kit::select(ui, Id::unique("painter title"), pos2(r.left() + 4.0, y + 24.0), Align2::LEFT_CENTER, &s.title, k.l.title, k.l.title_weight, k.p.fg, end - r.left() - 8.0);
            y += 56.0;
        }
        if let Some(places) = &s.places {
            let mut x = r.left();
            let mut row = ui.new_child(UiBuilder::new().max_rect(Rect::from_min_size(pos2(r.left(), y), vec2(r.width(), 40.0))));
            egui::ScrollArea::horizontal().id_salt("places").scroll_bar_visibility(egui::scroll_area::ScrollBarVisibility::AlwaysHidden).show(&mut row, |ui| {
                x = ui.cursor().min.x;
                let from = x;
                for c in &places.all {
                    let id = Id::unique(("place", &c.id));
                    let on = c.id == places.at;
                    let wide = if k.l.id == "groove" || k.l.id == "wired" {
                        // words, the open one bright and underlined
                        let caps = k.l.id == "wired";
                        let words = if caps { c.label.to_uppercase() } else { c.label.clone() };
                        let (size, weight) = if caps { (13.0, 700.0) } else { (18.0, 400.0) };
                        let g = ui.painter().layout_job(kit::job(&words, size, weight, if on { k.p.fg } else { k.p.muted }, 300.0));
                        let t = Rect::from_min_size(pos2(x, y), vec2(g.size().x + 20.0, 38.0));
                        let q = kit::named(ui, t, id, &c.label, Some(on), Sense::click());
                        kit::glow(ui, &k, &q, t, 0.0);
                        ui.painter().galley(t.center() - g.size() / 2.0, g, k.p.fg);
                        if on { kit::fill(ui.painter(), Rect::from_min_max(pos2(t.left(), t.bottom() - 3.0), t.right_bottom()), 0.0, k.p.accent); }
                        kit::ring(ui, &k, &q, t, 2.0);
                        if q.clicked() { self.desk.use_(&places.go, json!(c.id)); }
                        t.width()
                    } else {
                        let wide = kit::chip_wide(ui.painter(), &k, &c.label, false);
                        if kit::chip(ui, &k, Rect::from_min_size(pos2(x, y), vec2(wide, 38.0)), id, &c.label, None, on).clicked() { self.desk.use_(&places.go, json!(c.id)); }
                        wide
                    };
                    x += wide + 6.0;
                }
                ui.allocate_rect(Rect::from_min_max(pos2(from, y), pos2(x, y + 40.0)), Sense::hover());
            });
            y += 48.0;
        }
        if !s.top.is_empty() { y += 4.0; y += self.parts(ui, glass, Id::unique("painter top"), &s.top, Rect::from_min_size(pos2(r.left(), y), vec2(r.width(), 0.0)), 10.0) + 6.0; }
        // on a wide window, what the layout put at the side stands in a column of its own
        let at_side = |x: &&Section| x.area == Area::Side;
        let shown = || s.sections.iter().enumerate().filter(|x| x.1.area != Area::Rail);
        if two && shown().any(|x| at_side(&x.1)) && !shown().all(|x| at_side(&x.1)) {
            let side = (r.width() * 0.34).min(360.0);
            let main = r.width() - side - 10.0;
            let (mut left, mut right) = (y, y);
            for (i, x) in shown() {
                let (from, w, y) = if at_side(&x) { (r.left() + main + 10.0, side, &mut right) } else { (r.left(), main, &mut left) };
                *y += self.stand(ui, glass, s, i, x, Rect::from_min_size(pos2(from, *y), vec2(w, 0.0)), look);
            }
            return left.max(right).max(rail_end);
        }
        // else cards stand in two columns where there is room, each under the one that ends higher: a short card leaves no hole beside a tall one
        let (mut left, mut right) = (y, y);
        for (i, x) in shown() {
            let half = two && !x.wide && x.set == turbo_screens::Set::Card;
            let w = if half { (r.width() - 10.0) / 2.0 } else { r.width() };
            let second = half && right < left;
            let y = if !half { left.max(right) } else if second { right } else { left };
            let at = Rect::from_min_size(pos2(r.left() + if second { w + 10.0 } else { 0.0 }, y), vec2(w, 0.0));
            let end = y + self.stand(ui, glass, s, i, x, at, look);
            if !half { (left, right) = (end, end); } else if second { right = end; } else { left = end; }
        }
        left.max(right).max(rail_end)
    }

    /// The page's section number `i` at its place, in sight if the description asks to look at it. Answers how high it is.
    fn stand(&mut self, ui: &mut Ui, glass: &mut Glass, s: &Screen, i: usize, x: &Section, at: Rect, look: Option<&str>) -> f32 {
        let id = Id::unique(("section", if x.id.is_empty() { i.to_string() } else { x.id.clone() }, s.places.as_ref().map(|p| p.at.clone())));
        let high = self.section(ui, glass, id, x, at);
        if look == Some(x.id.as_str()) && !x.id.is_empty() { ui.scroll_to_rect(Rect::from_min_size(at.min, vec2(at.width(), high)), Some(egui::Align::Center)); }
        high
    }

    fn foot(&mut self, ui: &mut Ui, parts: &[Part], r: Rect) {
        let k = self.k.clone();
        let many = parts.iter().map(|p| if let Part::Buttons { buttons } = p { buttons.len() } else { 1 }).sum::<usize>().max(1);
        let each = (r.width() - 8.0 * (many - 1) as f32) / many as f32;
        let mut x = r.left();
        for p in parts {
            match p {
                Part::Buttons { buttons } => for b in buttons { self.button(ui, Id::unique(("foot", &b.label)), b, Rect::from_min_size(pos2(x, r.top()), vec2(each, r.height()))); x += each + 8.0; },
                Part::Text { text, .. } => { kit::text(ui.painter(), pos2(x + each / 2.0, r.center().y), Align2::CENTER_CENTER, text, 14.0, 550.0, k.p.muted, each); x += each + 8.0; }
                _ => {}
            }
        }
    }

    /// A short message over what stays at the bottom, with its way back.
    fn said(&mut self, ctx: &egui::Context, glass: &mut Glass, all: Rect, bottom: f32) {
        let now = ctx.input(|i| i.time);
        let Some((say, since)) = &mut self.message else { return };
        if *since < 0.0 { *since = now; }
        if now - *since > say.seconds { self.message = None; return; }
        ctx.request_repaint_after(std::time::Duration::from_secs_f64((say.seconds - (now - *since)).max(0.05)));
        let say = say.clone();
        let k = self.k.clone();
        let wide = (all.width() - EDGE * 2.0).min(460.0);
        let r = Rect::from_min_size(pos2(all.center().x - wide / 2.0, bottom - 56.0), vec2(wide, 56.0));
        glass.bar(&k, r, 28.0);
        layer(ctx, "painter message", Order::Middle, r, |ui| {
            let mut end = r.right() - 8.0;
            if let Some(undo) = &say.undo {
                let b = Rect::from_min_size(pos2(end - 92.0, r.center().y - 20.0), vec2(92.0, 40.0));
                if kit::button_in(ui, &k, b, Id::unique("painter undo"), &self.kitchen.words.undo, None, false, false, true).clicked() { self.desk.use_(undo, Value::Null); self.message = None; }
                end = b.left() - 8.0;
            }
            kit::text(ui.painter(), pos2(r.left() + 20.0, r.center().y), Align2::LEFT_CENTER, &say.text, 14.0, 500.0, k.p.fg, end - r.left() - 24.0);
        });
    }

    /// A pane in the middle or at the bottom, over the dimmed page. Its height is what was on it in the last picture.
    fn pane(&mut self, ctx: &egui::Context, glass: &mut Glass, id: Id, wide: f32, at_bottom: bool, inside: impl FnOnce(&mut Painter, &mut Ui, &mut Glass, Rect) -> f32) {
        let all = ctx.content_rect();
        let wide = wide.min(all.width() - EDGE * 2.0);
        let was = self.heights.get(&id).copied().unwrap_or(200.0).min(all.height() - EDGE * 2.0);
        let y = if at_bottom { all.bottom() - EDGE - was } else { all.center().y - was / 2.0 };
        let r = Rect::from_min_size(pos2(all.center().x - wide / 2.0, y), vec2(wide, was));
        glass.sheet(&self.k, r, 30.0, 1.0);
        // over the app's own layers, whichever of them was pressed last
        ctx.move_to_top(egui::LayerId::new(Order::Middle, Id::unique("painter pane")));
        let high = layer(ctx, "painter pane", Order::Middle, all, |ui| {
            ui.interact(all, id.with("under"), Sense::click_and_drag());
            let mut held = ui.new_child(UiBuilder::new().max_rect(r));
            held.set_clip_rect(r);
            egui::ScrollArea::vertical().id_salt(id).auto_shrink(false).show(&mut held, |ui| {
                let top = ui.cursor().min.y;
                let high = inside(self, ui, glass, Rect::from_min_size(pos2(r.left() + 18.0, top + 18.0), vec2(r.width() - 36.0, 0.0))) + 36.0;
                ui.allocate_rect(Rect::from_min_size(pos2(r.left(), top), vec2(r.width(), high)), Sense::hover());
                high
            }).inner
        });
        if (high.min(all.height() - EDGE * 2.0) - was).abs() > 0.5 { ctx.request_discard("a pane changed its height"); ctx.request_repaint(); }
        self.heights.insert(id, high);
    }

    fn sheet_over(&mut self, ctx: &egui::Context, glass: &mut Glass, s: &turbo_screens::Sheet) {
        let k = self.k.clone();
        let id = Id::unique(("sheet", &s.key));
        self.pane(ctx, glass, id, 560.0, true, |me, ui, glass, r| {
            let mut end = r.right();
            if kit::key(ui, &k, pos2(end - 18.0, r.top() + 18.0), 36.0, ic::CLOSE, &me.kitchen.words.close, false, false).clicked() || ui.input_mut(|i| i.consume_key(egui::Modifiers::NONE, egui::Key::Escape)) { me.desk.use_(&s.close, Value::Null); }
            end -= 44.0;
            if let Some(b) = &s.button { let w = me.button_wide(ui, b); me.button(ui, id.with("title button"), b, Rect::from_min_size(pos2(end - w, r.top()), vec2(w, 36.0))); end -= w + 8.0; }
            kit::select(ui, id.with("title"), pos2(r.left() + 4.0, r.top() + 18.0), Align2::LEFT_CENTER, &s.title, 20.0, 700.0, k.p.fg, end - r.left() - 8.0);
            let mut y = r.top() + 48.0;
            y += me.parts(ui, glass, id, &s.parts, Rect::from_min_size(pos2(r.left(), y), vec2(r.width(), 0.0)), 12.0);
            if !s.foot.is_empty() { me.foot(ui, &s.foot, Rect::from_min_size(pos2(r.left(), y + 12.0), vec2(r.width(), 46.0))); y += 58.0; }
            y - r.top()
        });
    }

    /// A choice with headings: all of it, to scroll through.
    fn pick_over(&mut self, ctx: &egui::Context, glass: &mut Glass) {
        let Some(p) = self.picks.take() else { return };
        let k = self.k.clone();
        let id = Id::unique(("picking", &p.label));
        let mut shut = false;
        self.pane(ctx, glass, id, 420.0, true, |me, ui, _, r| {
            if kit::key(ui, &k, pos2(r.right() - 18.0, r.top() + 18.0), 36.0, ic::CLOSE, &me.kitchen.words.close, false, false).clicked() || ui.input_mut(|i| i.consume_key(egui::Modifiers::NONE, egui::Key::Escape)) { shut = true; }
            kit::text(ui.painter(), pos2(r.left() + 4.0, r.top() + 18.0), Align2::LEFT_CENTER, &p.label, 20.0, 700.0, k.p.fg, r.width() - 56.0);
            let mut y = r.top() + 42.0;
            let mut group = String::new();
            for o in &p.options {
                if o.group != group { group.clone_from(&o.group); y += 12.0; kit::text(ui.painter(), pos2(r.left() + 6.0, y + 8.0), Align2::LEFT_CENTER, &group, 14.0, 650.0, k.p.muted, r.width() - 12.0); y += 22.0; }
                let t = Rect::from_min_size(pos2(r.left(), y), vec2(r.width(), 40.0));
                let q = kit::named(ui, t, id.with(&o.id), &o.label, Some(o.id == p.on), Sense::click());
                kit::glow(ui, &k, &q, t, 12.0);
                kit::text(ui.painter(), pos2(t.left() + 8.0, t.center().y), Align2::LEFT_CENTER, &o.label, 16.0, 450.0, k.p.fg, t.width() - 44.0);
                if o.id == p.on { ic::draw(ui.painter(), ic::CHECK, Rect::from_center_size(pos2(t.right() - 16.0, t.center().y), Vec2::splat(18.0)), k.p.accent); }
                kit::ring(ui, &k, &q, t, 12.0);
                if q.clicked() { me.desk.use_(&p.act, json!(o.id)); shut = true; }
                y += 42.0;
            }
            y - r.top()
        });
        if shut { self.desk.picking = None; ctx.request_repaint(); } else { self.picks = Some(p); }
    }

    /// The question before something is done. `core`: the screen whose own question this is, open until the core takes it away.
    fn question(&mut self, ctx: &egui::Context, glass: &mut Glass, ask: &Ask, core: Option<&Screen>) {
        let k = self.k.clone();
        let id = Id::unique(("asking", &ask.title));
        self.pane(ctx, glass, id, 380.0, false, |me, ui, _, r| {
            let mut y = r.top();
            if let Some(icon) = ask.icon.and_then(|i| icons::of(&me.kitchen, i)) { ic::draw(ui.painter(), icon, Rect::from_center_size(pos2(r.center().x, y + 14.0), Vec2::splat(26.0)), if ask.bad { k.p.bad } else { k.p.accent }); y += 40.0; }
            y += me.paragraph(ui, id.with("title"), pos2(r.left(), y), &ask.title, 19.0, 700.0, k.p.fg, r.width()) + 8.0;
            if !ask.text.is_empty() { y += me.paragraph(ui, id.with("text"), pos2(r.left(), y), &ask.text, 14.0, 450.0, k.p.muted, r.width()) + 10.0; }
            let mut ready = true;
            if let Some(f) = &ask.field { let (high, now) = me.input(ui, id.with("field"), f, Rect::from_min_size(pos2(r.left(), y), vec2(r.width(), 0.0))); ready = !now.trim().is_empty(); y += high + 10.0; }
            y += 6.0;
            let each = (r.width() - 8.0) / 2.0;
            let no = if ask.no.is_empty() { me.kitchen.words.cancel.clone() } else { ask.no.clone() };
            let said_no = kit::button_in(ui, &k, Rect::from_min_size(pos2(r.left(), y), vec2(each, 46.0)), id.with("no"), &no, None, false, false, true).clicked() || ui.input_mut(|i| i.consume_key(egui::Modifiers::NONE, egui::Key::Escape));
            let said_yes = kit::button_in(ui, &k, Rect::from_min_size(pos2(r.left() + each + 8.0, y), vec2(each, 46.0)), id.with("yes"), &ask.yes, None, !ask.bad, ask.bad, ready).clicked();
            if said_no || said_yes {
                match core.and_then(|s| s.asking.as_ref()) {
                    Some(a) => me.desk.send(if said_yes { &a.yes } else { &a.no }, Value::Null),
                    None => if let Some((a, v)) = me.desk.waiting.take() && said_yes { me.desk.send(&a, v); },
                }
                // what was typed in the question is gone afterwards
                if let Some(f) = &ask.field { me.desk.fields.remove(&f.id); }
                ui.ctx().request_repaint();
            }
            y + 46.0 - r.top()
        });
    }
}
