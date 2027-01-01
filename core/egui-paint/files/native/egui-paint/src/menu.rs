//! A menu flows out of what was pressed (the kit's `goo`). Its lines are the description's, read again in every picture, so a switch turns where it stands.

use crate::{Painter, icons};
use egui::{Align2, Id, Order, Rect, Sense, pos2, vec2};
use serde_json::{Value, json};
use turbo_egui::{goo::{self, Goo}, icons as ic, kit::{self, Glass, GooShape, see}};
use turbo_screens::{Act, MenuItem};

/// a menu is this wide, and wider where a line would otherwise be cut, up to the second
const WIDE: f32 = 236.0;
const WIDEST: f32 = 340.0;
const ROW: f32 = 44.0;

pub(crate) struct Open { pub id: Id, goo: Goo, pub items: Vec<MenuItem>, /** the groups that were gone into */ path: Vec<usize>, /** what lay on the button */ face: Option<&'static str>, /** how wide it is */ wide: f32, /** of a pick: what each line gives */ pub values: Option<Vec<String>>, /** how far down a long one is */ scroll: f32, /** the button's glass was coloured, so the menu's is too */ pub tinted: bool }

fn lines<'a>(items: &'a [MenuItem], path: &[usize]) -> (&'a [MenuItem], Option<&'a str>) {
    let (mut all, mut title) = (items, None);
    for &i in path { let Some(m) = all.get(i) else { break }; (all, title) = (&m.under, Some(m.label.as_str())); }
    (all, title)
}
fn high(items: &[MenuItem], path: &[usize]) -> f32 { let (all, back) = lines(items, path); 14.0 + (all.len() + usize::from(back.is_some())) as f32 * ROW }

impl Painter {
    fn words_wide(&self, ui: &egui::Ui, text: &str, size: f32, weight: f32) -> f32 { ui.painter().layout_job(kit::job(text, size, weight, self.k.p.fg, WIDEST)).size().x }
    /// The room a number with its two keys takes.
    fn counter_wide(&self, ui: &egui::Ui, a: &turbo_screens::Amount) -> f32 { 68.0 + self.words_wide(ui, [a.text.as_str(), a.unit.as_str()].join(" ").trim(), 13.0, 600.0).max(20.0) }
    /// What the longest line needs, those of the groups too: nothing moves sideways when one is gone into.
    fn needed(&self, ui: &egui::Ui, items: &[MenuItem]) -> f32 {
        items.iter().map(|it| {
            let before = if it.icon.is_some() { 40.0 } else { 14.0 };
            let after = if it.switch.is_some() { 44.0 } else if !it.under.is_empty() || it.on { 24.0 } else { 0.0 } + it.amount.as_ref().map_or(0.0, |a| self.counter_wide(ui, a));
            (14.0 + before + self.words_wide(ui, &it.label, 15.0, 450.0) + 6.0 + after + 12.0).max(self.needed(ui, &it.under))
        }).fold(0.0, f32::max)
    }

    /// Whether this one's glass has become its menu: the menu draws it until it is the button again.
    pub(crate) fn became_menu(&self, id: Id) -> bool { self.menu.as_ref().is_some_and(|m| m.id == id && !m.goo.plain) }

    /// Whoever can open a menu says so in every picture: its menu is read anew while it is open. `open`: it was asked for now, from here.
    pub(crate) fn menu_of(&mut self, ui: &egui::Ui, id: Id, items: &[MenuItem], from: Rect, face: Option<&'static str>, open: bool) {
        if let Some(m) = self.menu.as_mut().filter(|m| m.id == id && !items.is_empty()) { m.items = items.to_vec(); }
        if !open || items.is_empty() { return; }
        let all = ui.ctx().content_rect();
        // one longer than the window scrolls inside its glass
        let tall = high(items, &[]).min(all.height() - 20.0);
        let wide = self.needed(ui, items).ceil().clamp(WIDE, WIDEST).min(all.width() - 20.0);
        let mut goo = Goo::new(from, goo::place(from, vec2(wide, tall), all, self.k.l.glass), self.k.l.menu, false);
        goo.plain = !self.k.l.glass;
        self.menu = Some(Open { id, goo, items: items.to_vec(), path: Vec::new(), face, wide, values: None, scroll: 0.0, tinted: false });
        ui.ctx().request_repaint();
    }

    /// A row's or a tile's menu: the one it carries, or else `ask` for it and open it where it was asked for, once a description has it.
    #[allow(clippy::too_many_arguments)]
    pub(crate) fn menu_for(&mut self, ui: &egui::Ui, id: Id, items: &[MenuItem], ask: Option<&Act>, from: Rect, face: Option<&'static str>, open: bool) {
        if open && items.is_empty() && let Some(ask) = ask { self.desk.asked_menu = Some((id, from, face)); self.desk.use_(ask, Value::Null); return; }
        match self.desk.asked_menu.filter(|a| a.0 == id && !items.is_empty()) {
            Some((_, from, face)) => { self.desk.asked_menu = None; self.menu_of(ui, id, items, from, face, true); }
            None => self.menu_of(ui, id, items, from, face, open),
        }
    }

    pub(crate) fn menus(&mut self, ctx: &egui::Context, glass: &mut Glass) {
        let Some(mut m) = self.menu.take() else { return };
        let k = self.k.clone();
        let all = ctx.content_rect();
        if !m.goo.step(kit::dt(ctx)) { ctx.request_repaint(); return; }
        if m.goo.moving() { ctx.request_repaint(); }
        if k.l.glass { glass.goo = Some(GooShape { body: m.goo.tail, menu: m.goo.menu, neck: m.goo.neck, fill: if m.tinted { see(kit::blend(k.p.surface, k.p.accent, 0.34), if k.p.dark { 0.55 } else { 0.68 }) } else { see(k.p.surface, if k.p.dark { 0.40 } else { 0.60 }) }, bend: m.goo.bend(), loose: m.goo.loose() }); }
        let (mut out, mut into) = (false, None);
        let (items, back) = lines(&m.items, &m.path);
        let most = (high(&m.items, &m.path) - m.goo.panel.height()).max(0.0);
        if most > 0.0 && ctx.input(|i| i.pointer.hover_pos()).is_some_and(|p| m.goo.panel.contains(p)) { m.scroll -= ctx.input(|i| i.smooth_scroll_delta.y); }
        m.scroll = m.scroll.clamp(0.0, most);
        let scroll = m.scroll;
        ctx.move_to_top(crate::frame::menu_layer());
        egui::Area::new(Id::unique("painter menu")).order(Order::Foreground).fixed_pos(all.min).constrain(false).fade_in(false).interactable(!m.goo.closing()).show(ctx, |ui| {
            ui.set_clip_rect(all);
            let q = ui.allocate_rect(all, if m.goo.closing() { Sense::hover() } else { Sense::click() });
            out = q.clicked() || q.secondary_clicked() || ui.input_mut(|i| i.consume_key(egui::Modifiers::NONE, egui::Key::Escape));
            if let Some(face) = m.face.filter(|_| m.goo.face() > 0.0) { ic::draw(ui.painter(), face, Rect::from_center_size(m.goo.home() + m.goo.along(), egui::Vec2::splat(m.goo.size() * 0.46)), see(k.p.fg, m.goo.face())); }
            if !k.l.glass {
                let (r, a) = (m.goo.menu_rect(), m.goo.shown());
                let mut under = ui.painter().clone();
                under.multiply_opacity(a);
                under.add(egui::epaint::Shadow { offset: [0, 6], blur: 18, spread: 0, color: egui::Color32::from_black_alpha(70) }.as_shape(r, k.l.menu));
                kit::fill(&under, r, k.l.menu, k.l.menu_fill);
                kit::outlined(&under, r, k.l.menu, k.l.menu_line);
            }
            let p = m.goo.panel;
            let clip = m.goo.menu_rect().intersect(all);
            let row_at = |i: usize| Rect::from_min_size(pos2(p.left() + 7.0, p.top() + 7.0 + i as f32 * ROW), vec2(m.wide - 14.0, ROW)).translate(m.goo.ride() + vec2(0.0, (1.0 - m.goo.row(i)) * 6.0 - scroll));
            let mut n = 0;
            let heard = |r: Rect| { let part = r.intersect(m.goo.menu_rect()); if part.is_positive() { part } else { Rect::NOTHING } };
            if let Some(title) = back {
                let r = row_at(n);
                let q = kit::press(ui, heard(r), Id::unique("painter menu back"), &self.kitchen.words.back);
                let mut paint = ui.painter().with_clip_rect(clip);
                paint.set_opacity(m.goo.row(n));
                ic::draw(&paint, ic::LEFT, Rect::from_center_size(pos2(r.left() + 21.0, r.center().y), egui::Vec2::splat(18.0)), k.p.muted);
                kit::text(&paint, pos2(r.left() + 40.0, r.center().y), Align2::LEFT_CENTER, title, 15.0, 600.0, k.p.muted, m.wide - 70.0);
                if q.clicked() { into = Some(None); }
                n += 1;
            }
            for (i, it) in items.iter().enumerate() {
                let r = row_at(n);
                let id = Id::unique(("painter menu row", n));
                let q = kit::named(ui, heard(r), id, &it.label, it.switch, Sense::click());
                let mut paint = ui.painter().with_clip_rect(clip);
                paint.set_opacity(m.goo.row(n));
                n += 1;
                let ink = if it.bad { k.p.bad } else { k.p.fg };
                if it.group { paint.hline(r.x_range().shrink(8.0), r.top(), egui::Stroke::new(1.0, see(k.p.fg, 0.14))); }
                if q.hovered() { kit::fill(&paint, r, (k.l.menu - 7.0).max(0.0), k.over(0.055)); }
                if let Some(icon) = it.icon.and_then(|i| icons::of(&self.kitchen, i)) { ic::draw(&paint, icon, Rect::from_center_size(pos2(r.left() + 21.0, r.center().y), egui::Vec2::splat(18.0)), ink); }
                let left = r.left() + if it.icon.is_some() { 40.0 } else { 14.0 };
                let mut end = r.right() - 12.0;
                if let Some(on) = it.switch {
                    let t = Rect::from_min_size(pos2(end - 36.0, r.center().y - 10.0), vec2(36.0, 20.0));
                    kit::fill(&paint, t, 10.0, if on { k.p.accent } else { see(k.p.fg, 0.2) });
                    kit::fill(&paint, Rect::from_center_size(pos2(if on { t.right() - 10.0 } else { t.left() + 10.0 }, t.center().y), egui::Vec2::splat(16.0)), 8.0, egui::Color32::WHITE);
                    end -= 44.0;
                } else if !it.under.is_empty() { ic::draw(&paint, ic::BESIDE, Rect::from_center_size(pos2(end - 8.0, r.center().y), egui::Vec2::splat(16.0)), k.p.muted); end -= 24.0;
                } else if it.on { ic::draw(&paint, ic::CHECK, Rect::from_center_size(pos2(end - 8.0, r.center().y), egui::Vec2::splat(16.0)), k.p.accent); end -= 24.0; }
                if let Some(a) = &it.amount {
                    let words = [a.text.as_str(), a.unit.as_str()].join(" ");
                    let taken = self.counter_wide(ui, a);
                    for (x, icon, act, name) in [(end - 14.0, ic::PLUS, &a.more, self.kitchen.words.more.replace("{}", &a.of)), (end - taken + 14.0, ic::MINUS, &a.less, self.kitchen.words.less.replace("{}", &a.of))] {
                        let b = Rect::from_center_size(pos2(x, r.center().y), egui::Vec2::splat(30.0));
                        let q = kit::press(ui, b, id.with(&name), &name);
                        ic::draw(&paint, icon, b.shrink(7.0), if act.is_some() { k.p.fg } else { see(k.p.fg, 0.3) });
                        if q.clicked() && let Some(a) = act { self.desk.use_(a, Value::Null); }
                    }
                    kit::text(&paint, pos2(end - taken / 2.0, r.center().y), Align2::CENTER_CENTER, words.trim(), 13.0, 600.0, k.p.fg, taken - 56.0);
                    end -= taken + 6.0;
                }
                kit::text(&paint, pos2(left, r.center().y), Align2::LEFT_CENTER, &it.label, 15.0, 450.0, ink, (end - left).max(10.0));
                if q.clicked() {
                    if !it.under.is_empty() { into = Some(Some(i)); }
                    // a switch and a counter leave the menu open: the next description changes them where they are
                    else if it.amount.is_none() { let value = m.values.as_ref().and_then(|v| v.get(i)).map(|v| json!(v)).or_else(|| it.switch.map(|on| json!(!on))).unwrap_or(Value::Null); self.desk.use_(&it.act, value); out |= it.switch.is_none(); }
                }
            }
        });
        if let Some(to) = into {
            match to { Some(i) => m.path.push(i), None => { m.path.pop(); } }
            let tall = high(&m.items, &m.path).min(all.height() - 20.0);
            m.scroll = 0.0;
            let up = m.goo.panel.center().y < m.goo.home().y;
            if up { m.goo.panel.min.y = m.goo.panel.max.y - tall; } else { m.goo.panel.max.y = m.goo.panel.min.y + tall; }
            m.goo.again();
            ctx.request_repaint();
        }
        if out { m.goo.close(); ctx.request_repaint(); }
        self.menu = Some(m);
    }
}
