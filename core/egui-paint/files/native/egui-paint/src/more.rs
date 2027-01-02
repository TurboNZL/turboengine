//! Pictures and things with pictures, reading (steps, running text, comments), the drawn things and the samples of a look.

use crate::{Painter, icons};
use egui::{Align2, Color32, Id, Mesh, Rect, Sense, Shape, Stroke, Ui, UiBuilder, Vec2, pos2, vec2, text::{LayoutJob, TextFormat}, text_selection::LabelSelectionState};
use serde_json::{Value, json};
use turbo_egui::{icons as ic, kit::{self, Glass, Palette, blend, see}};
use turbo_screens::*;

/// what a rating adds under a tile's words
const RATED: f32 = 30.0;
const BEHIND_BADGE: Color32 = Color32::from_black_alpha(200);

fn text_job(text: &str, size: f32, weight: f32, ink: Color32, wide: f32, rows: usize) -> LayoutJob {
    let mut j = kit::job(text, size, weight, ink, wide);
    j.wrap = egui::text::TextWrapping { max_width: wide, max_rows: rows, break_anywhere: false, overflow_character: Some('…') };
    j
}
fn hex(s: &str) -> Option<Color32> { Color32::from_hex(s).ok() }

impl Painter {
    /// A picture, or what stands in for one that is not there: the first letter of its name, or an icon.
    pub(crate) fn picture(&mut self, ui: &Ui, p: &Picture, r: Rect, round: f32) { self.picture_in(ui, p, r, egui::CornerRadius::same(round as u8)); }
    fn picture_in(&mut self, ui: &Ui, p: &Picture, r: Rect, corners: egui::CornerRadius) {
        let k = self.k.clone();
        let corners = if p.round { egui::CornerRadius::same((r.width().min(r.height()) / 2.0) as u8) } else { corners };
        ui.painter().rect_filled(r, corners, see(k.p.fg, 0.06));
        let high = r.width().min(r.height());
        if let Some(c) = p.name.chars().next() { kit::text(ui.painter(), r.center(), Align2::CENTER_CENTER, &c.to_uppercase().to_string(), if high > 80.0 { 28.0 } else { 16.0 }, 650.0, k.p.muted, 40.0); }
        else if let Some(i) = p.icon.and_then(|i| icons::of(&self.kitchen, i)) { ic::draw(ui.painter(), i, Rect::from_center_size(r.center(), Vec2::splat((high * 0.42).clamp(14.0, 34.0))), see(k.p.muted, 0.6)); }
        if p.url.is_empty() { return; }
        if let Some(t) = (self.kitchen.photo)(ui.ctx(), &p.url) {
            // fills the room and is cut where it is too wide or too high, never stretched
            let (have, want) = (t.size.x / t.size.y.max(1.0), r.width() / r.height().max(1.0));
            let part = if have > want { vec2(want / have, 1.0) } else { vec2(1.0, have / want) };
            let uv = Rect::from_center_size(pos2(0.5, 0.5), part);
            ui.painter().add(egui::epaint::RectShape::filled(r, corners, Color32::WHITE).with_texture(t.id, uv));
        }
    }

    fn tile_words(&self, ui: &Ui, t: &Tile, wide: f32) -> (std::sync::Arc<egui::Galley>, std::sync::Arc<egui::Galley>) {
        let room = (wide - 24.0 - if t.by.is_some() { 44.0 } else { 0.0 } - if t.menu.is_empty() && t.menu_act.is_none() { 0.0 } else { 30.0 }).max(30.0);
        (ui.painter().layout_job(text_job(&t.title, 14.0, 650.0, self.k.p.fg, room, 2)), ui.painter().layout_job(text_job(&t.note, 12.0, 450.0, self.k.p.muted, room, 2)))
    }
    fn tile_picture(t: &Tile, wide: f32, ratio: f32) -> f32 { if t.picture.round { (wide - 24.0).min(200.0) + 24.0 } else { wide / ratio } }
    pub(crate) fn tile_high(&self, ui: &Ui, t: &Tile, wide: f32, ratio: f32) -> f32 {
        let (title, note) = self.tile_words(ui, t, wide);
        Self::tile_picture(t, wide, ratio) + (title.size().y.max(34.0) + note.size().y).max(if t.by.is_some() { 34.0 } else { 0.0 }) + if t.rating.is_some() { RATED } else { 0.0 } + 20.0
    }

    /// Something with a picture, beside others like it. `high`: as tall as its neighbours.
    pub(crate) fn tile(&mut self, ui: &mut Ui, id: Id, t: &Tile, r: Rect, ratio: f32) {
        let k = self.k.clone();
        let mut own = ui.new_child(UiBuilder::new().id_salt(id).max_rect(r));
        let ui = &mut own;
        let holds = !t.menu.is_empty() || t.menu_act.is_some();
        let q = (t.act.is_some() || holds).then(|| kit::press(ui, r, id.with("tile"), &t.title));
        kit::card(ui.painter(), &k, r, k.l.card);
        let top = Self::tile_picture(t, r.width(), ratio);
        let pic = if t.picture.round { Rect::from_center_size(pos2(r.center().x, r.top() + top / 2.0), Vec2::splat(top - 24.0)) } else { Rect::from_min_size(r.min, vec2(r.width(), top)) };
        // the picture meets the words squarely
        let top_round = k.l.card as u8;
        self.picture_in(ui, &t.picture, pic, egui::CornerRadius { nw: top_round, ne: top_round, sw: 0, se: 0 });
        if !t.badge.is_empty() {
            let (back, ink) = match t.mark { Mark::None => (BEHIND_BADGE, Color32::WHITE), Mark::Good => (k.p.good, Color32::BLACK), Mark::Warn => (k.p.warn, Color32::BLACK), Mark::Bad => (k.p.bad, Color32::BLACK), Mark::Accent => (k.p.accent, k.p.accent_ink) };
            let g = ui.painter().layout_job(kit::job(&t.badge, 11.0, 650.0, ink, 120.0));
            let b = Rect::from_min_size(pic.right_bottom() - vec2(g.size().x + 18.0, 26.0), vec2(g.size().x + 12.0, 20.0));
            kit::fill(ui.painter(), b, 6.0, back);
            ui.painter().galley(b.center() - g.size() / 2.0, g, ink);
        }
        if let Some(share) = t.share { let at = Rect::from_min_size(pos2(pic.left(), pic.bottom() - 4.0), vec2(pic.width(), 4.0)); kit::fill(ui.painter(), at, 2.0, see(k.p.fg, 0.1)); kit::fill(ui.painter(), Rect::from_min_size(at.min, vec2(at.width() * share.clamp(0.0, 1.0) as f32, 4.0)), 2.0, k.p.accent); }
        if let Some(q) = &q { kit::glow(ui, &k, q, r, k.l.card); kit::ring(ui, &k, q, r, k.l.card); }
        if q.as_ref().is_some_and(|q| q.gained_focus()) { ui.scroll_to_rect(r.expand(90.0), None); }
        if holds && q.as_ref().is_some_and(|q| q.has_focus()) && ui.input_mut(|i| i.consume_key(egui::Modifiers::SHIFT, egui::Key::F10)) { self.menu_for(ui, id.with("menu"), &t.menu, t.menu_act.as_ref(), r, None, true); }
        let mut left = r.left() + 12.0;
        let y = r.top() + top + 10.0;
        if let Some(by) = &t.by { self.by(ui, id.with("by"), by, Rect::from_min_size(pos2(left, y), Vec2::splat(34.0))); left += 44.0; }
        let (title, note) = self.tile_words(ui, t, r.width());
        let h = title.size().y.max(34.0);
        ui.painter().galley(pos2(left, y), title, k.p.fg);
        let low = note.size().y;
        ui.painter().galley(pos2(left, y + h), note, k.p.muted);
        if let Some(x) = &t.rating { let wide = self.rating_wide(ui, x); self.rating(ui, id.with("rating"), x, pos2(left + wide / 2.0, y + h + low + 16.0)); }
        if holds {
            let at = Rect::from_center_size(pos2(r.right() - 20.0, y + 14.0), Vec2::splat(34.0));
            let dotted = kit::key(ui, &k, at.center(), 34.0, ic::MORE, &self.kitchen.words.change.replace("{}", &t.title), false, true).clicked();
            self.menu_for(ui, id.with("menu"), &t.menu, t.menu_act.as_ref(), at, Some(ic::MORE), dotted);
        }
        if let Some(q) = q {
            if holds && (q.secondary_clicked() || q.long_touched()) && let Some(p) = q.interact_pointer_pos() { self.menu_for(ui, id.with("menu"), &t.menu, t.menu_act.as_ref(), Rect::from_center_size(p, Vec2::splat(42.0)), None, true); }
            if q.clicked() && let Some(a) = &t.act { self.desk.use_(a, Value::Null); }
        }
    }

    /// Whose it is: a picture that can be pressed by itself.
    fn by(&mut self, ui: &Ui, id: Id, by: &By, r: Rect) {
        let q = kit::press(ui, r, id, &by.label);
        self.picture(ui, &by.picture, r, r.width() / 2.0);
        kit::ring(ui, &self.k, &q, r, r.width() / 2.0);
        if q.clicked() { self.desk.use_(&by.act, Value::Null); }
    }

    fn sign_wide(&self, ui: &Ui, s: &Sign) -> f32 { 13.0 + if s.shown { 5.0 + ui.painter().layout_job(kit::job(&s.label, 12.0, 450.0, self.k.p.muted, 200.0)).size().x } else { 0.0 } }
    fn sign(&mut self, ui: &Ui, id: Id, s: &Sign, at: egui::Pos2) {
        let k = self.k.clone();
        let ink = match s.mark { Mark::None => k.p.muted, Mark::Good => k.p.good, Mark::Warn => k.p.warn, Mark::Bad => k.p.bad, Mark::Accent => k.p.accent };
        let Some(icon) = icons::of(&self.kitchen, s.icon) else { return };
        ic::draw(ui.painter(), icon, Rect::from_min_size(at - vec2(0.0, 6.5), Vec2::splat(13.0)), ink);
        // an icon alone says its word to a screen reader
        let q = ui.interact(Rect::from_min_size(at - vec2(0.0, 8.0), vec2(self.sign_wide(ui, s), 16.0)), id, Sense::hover());
        q.widget_info(|| egui::WidgetInfo::labeled(egui::Role::Label, true, &s.label));
        if s.shown { kit::text(ui.painter(), at + vec2(18.0, 0.0), Align2::LEFT_CENTER, &s.label, 12.0, 450.0, k.p.muted, 200.0); }
    }

    /// Running text with its links and times, which can be pressed; all of it can be selected. Answers its height, whether it was cut, and whether it was pressed
    /// somewhere that is no link.
    #[allow(clippy::too_many_arguments)]
    fn spans(&mut self, ui: &Ui, id: Id, spans: &[Span], at: egui::Pos2, size: f32, wide: f32, rows: usize, fade: f32, struck: bool) -> (f32, bool, bool) {
        let k = self.k.clone();
        let mut job = LayoutJob::default();
        let mut ends = Vec::with_capacity(spans.len());
        let mut chars = 0;
        for s in spans {
            let link = s.act.is_some();
            let weight = if s.bold { 700.0 } else if link { 600.0 } else { 450.0 };
            let ink = see(if link { k.p.accent } else { k.p.fg }, fade);
            let mut f: TextFormat = kit::job(&s.text, size, weight, ink, wide).sections.remove(0).format;
            if link { f.underline = Stroke::new(1.0, ink); }
            if struck { f.strikethrough = Stroke::new(1.0, ink); }
            f.italics = s.italic;
            if s.code { f.font_id = kit::code(size * 0.92); f.background = see(k.p.fg, 0.10 * fade); }
            job.append(&s.text, 0.0, f);
            chars += s.text.chars().count();
            ends.push(chars);
        }
        job.wrap = egui::text::TextWrapping { max_width: wide, max_rows: rows, break_anywhere: false, overflow_character: Some('…') };
        let g = ui.painter().layout_job(job);
        let (high, cut) = (g.size().y, g.elided);
        let q = ui.interact(Rect::from_min_size(at, g.size()), id, Sense::click_and_drag());
        let span_at = |p: egui::Pos2| { let c = g.cursor_from_pos(p - at).index.0; ends.iter().position(|&e| c < e) };
        if q.hover_pos().and_then(span_at).is_some_and(|i| spans[i].act.is_some()) { ui.ctx().set_cursor_icon(egui::CursorIcon::PointingHand); }
        let on_link = q.clicked().then(|| q.interact_pointer_pos().and_then(span_at).and_then(|i| spans[i].act.as_ref())).flatten();
        if let Some(a) = on_link { self.desk.use_(a, Value::Null); }
        let missed = q.clicked() && on_link.is_none();
        // a link is there by its name for the keyboard and a screen reader
        let mut before = 0;
        for (i, s) in spans.iter().enumerate() {
            if s.act.is_some() {
                let from = g.pos_from_cursor(egui::text::CCursor::new(before)).translate(at.to_vec2());
                let link = ui.interact(Rect::from_min_size(from.min, vec2(1.0, from.height())), id.with(("link", i)), Sense::hover());
                link.widget_info(|| egui::WidgetInfo::labeled(egui::Role::Link, true, &s.text));
            }
            before = ends[i];
        }
        LabelSelectionState::label_text_selection(ui, &q, at, g, see(k.p.fg, fade), Stroke::NONE);
        (high, cut, missed)
    }

    pub(crate) fn prose(&mut self, ui: &Ui, id: Id, spans: &[Span], lines: u32, r: Rect) -> f32 {
        let k = self.k.clone();
        let open_id = id.with("open");
        let open = ui.data(|d| d.get_temp::<bool>(open_id).unwrap_or(false));
        let rows = if lines > 0 && !open { lines as usize } else { usize::MAX };
        let (mut high, cut, _) = self.spans(ui, id.with("text"), spans, r.min, 14.0, r.width(), rows, 1.0, false);
        if cut || open {
            let word = if open { self.kitchen.words.show_less.clone() } else { self.kitchen.words.show_more.clone() };
            let g = ui.painter().layout_job(kit::job(&word, 13.0, 650.0, k.p.accent, 200.0));
            let b = Rect::from_min_size(pos2(r.left() - 8.0, r.top() + high + 2.0), g.size() + vec2(16.0, 12.0));
            let q = kit::press(ui, b, id.with("more"), &word);
            kit::glow(ui, &k, &q, b, b.height() / 2.0);
            ui.painter().galley(b.min + vec2(8.0, 6.0), g, k.p.accent);
            if q.clicked() { ui.data_mut(|d| d.insert_temp(open_id, !open)); ui.ctx().request_repaint(); }
            high += b.height() + 2.0;
        }
        high
    }

    /// A written page. With an `act` a press beside its links and boxes goes back to writing it.
    pub(crate) fn markdown(&mut self, ui: &mut Ui, id: Id, blocks: &[Block], act: Option<&Act>, r: Rect) -> f32 {
        const SIZE: f32 = 15.0;
        let k = self.k.clone();
        // the press behind everything is taken first, so that what is drawn on it comes before it; as high as the page was
        let was = self.heights.get(&id).copied().unwrap_or(0.0);
        let mut pressed = act.is_some() && was > 0.0 && ui.interact(Rect::from_min_size(r.min, vec2(r.width(), was)), id.with("write"), Sense::click()).clicked();
        let (left, wide, mut y) = (r.left(), r.width(), r.top());
        for (i, b) in blocks.iter().enumerate() {
            let id = id.with(i);
            if i > 0 { y += 7.0; }
            match b {
                Block::Heading { level, spans } => {
                    let size = SIZE * match level { 1 => 1.5, 2 => 1.3, 3 => 1.15, _ => 1.05 };
                    let strong: Vec<Span> = spans.iter().map(|s| Span { bold: true, ..s.clone() }).collect();
                    let (h, _, missed) = self.spans(ui, id, &strong, pos2(left, y), size, wide, usize::MAX, 1.0, false);
                    y += h; pressed |= missed;
                }
                Block::Paragraph { spans } => { let (h, _, missed) = self.spans(ui, id, spans, pos2(left, y), SIZE, wide, usize::MAX, 1.0, false); y += h; pressed |= missed; }
                Block::Item { depth, mark, spans, ticked, act } => {
                    let from = left + f32::from(*depth) * 16.0;
                    let column = if ticked.is_some() { 32.0 } else { 22.0 };
                    let done = *ticked == Some(true);
                    let (h, _, missed) = self.spans(ui, id.with("text"), spans, pos2(from + column, y), SIZE, (left + wide - from - column).max(40.0), usize::MAX, if done { 0.6 } else { 1.0 }, done);
                    pressed |= missed;
                    if let Some(on) = *ticked {
                        // the box stands by the first line
                        let c = pos2(from + 11.0, y + SIZE * 0.62);
                        let name = spans.iter().map(|s| s.text.as_str()).collect::<String>();
                        let q = kit::named(ui, Rect::from_center_size(c, Vec2::splat(30.0)), id.with("box"), &name, Some(on), if act.is_some() { Sense::click() } else { Sense::hover() });
                        kit::glow(ui, &k, &q, Rect::from_center_size(c, Vec2::splat(30.0)), 15.0);
                        crate::parts::tick_box(ui.painter(), &k, c, on);
                        if q.clicked() && let Some(a) = act { self.desk.use_(a, Value::Null); }
                    } else { kit::text(ui.painter(), pos2(from, y), Align2::LEFT_TOP, mark, SIZE, 650.0, k.p.accent, column); }
                    y += h.max(if ticked.is_some() { 22.0 } else { 0.0 });
                }
                Block::Quote { spans } => {
                    let (h, _, missed) = self.spans(ui, id, spans, pos2(left + 13.0, y + 2.0), SIZE, wide - 13.0, usize::MAX, 0.65, false);
                    kit::fill(ui.painter(), Rect::from_min_size(pos2(left, y), vec2(3.0, h + 4.0)), 1.5, k.p.accent);
                    y += h + 4.0; pressed |= missed;
                }
                Block::Code { text } => {
                    let mut job = LayoutJob::single_section(text.clone(), TextFormat { font_id: kit::code(SIZE * 0.85), color: k.p.fg, ..Default::default() });
                    job.wrap = egui::text::TextWrapping { max_width: wide - 20.0, max_rows: usize::MAX, break_anywhere: false, overflow_character: None };
                    let g = ui.painter().layout_job(job);
                    let ground = Rect::from_min_size(pos2(left, y), vec2(wide, g.size().y + 20.0));
                    kit::fill(ui.painter(), ground, k.l.card.min(10.0), see(k.p.fg, 0.07));
                    let q = ui.interact(ground, id, Sense::click_and_drag());
                    pressed |= q.clicked();
                    LabelSelectionState::label_text_selection(ui, &q, ground.min + vec2(10.0, 10.0), g, k.p.fg, Stroke::NONE);
                    y += ground.height();
                }
                Block::Rule => { ui.painter().hline(left..=left + wide, y + 4.0, Stroke::new(1.0, k.p.line)); y += 9.0; }
            }
        }
        if pressed && let Some(a) = act { self.desk.use_(a, Value::Null); }
        // a page of little still has room to press
        let high = (y - r.top()).max(if act.is_some() { 120.0 } else { 0.0 });
        if act.is_some() && (high - was).abs() > 0.5 { self.heights.insert(id, high); ui.ctx().request_discard("a written page changed its height"); ui.ctx().request_repaint(); }
        high
    }

    /// A step of a method. With an `act` somebody is working by it, so it is large and can be ticked.
    #[allow(clippy::too_many_arguments)]
    pub(crate) fn step(&mut self, ui: &mut Ui, id: Id, number: usize, spans: &[Span], done: bool, now: bool, act: Option<&Act>, r: Rect) -> f32 {
        let k = self.k.clone();
        let (pad, size, round) = if act.is_some() { (16.0, 21.0, 34.0) } else { (0.0, 16.0, 26.0) };
        let wide = r.width() - 2.0 * pad - round - 12.0;
        // its ground is drawn first, as high as it was
        let was = self.heights.get(&id).copied().unwrap_or(0.0);
        let nth = number.to_string();
        if let Some(a) = act && was > 0.0 {
            let card = Rect::from_min_size(r.min, vec2(r.width(), was));
            let q = kit::press(ui, card, id.with("card"), &nth);
            kit::card(ui.painter(), &k, card, k.l.card);
            kit::glow(ui, &k, &q, card, k.l.card);
            if now { kit::rim(ui.painter(), card, k.l.card, 2.0, |_| k.p.accent); }
            if q.clicked() { self.desk.use_(a, Value::Null); }
        }
        let c = r.min + vec2(pad + round / 2.0, pad + round / 2.0 + 1.0);
        ui.painter().circle_filled(c, round / 2.0, if done { k.p.good } else { k.p.accent });
        if done {
            ic::draw(ui.painter(), ic::CHECK, Rect::from_center_size(c, Vec2::splat(18.0)), k.p.bg);
            let q = ui.interact(Rect::from_center_size(c, Vec2::splat(round)), id.with("done"), Sense::hover());
            let said = self.kitchen.words.step_finished.replace("{}", &nth);
            q.widget_info(|| egui::WidgetInfo::labeled(egui::Role::Label, true, &said));
        } else { kit::text(ui.painter(), c, Align2::CENTER_CENTER, &nth, 14.0, 700.0, k.p.accent_ink, round); }
        let (h, ..) = self.spans(ui, id.with("text"), spans, r.min + vec2(pad + round + 12.0, pad + 2.0), size, wide, usize::MAX, if done { 0.5 } else { 1.0 }, false);
        let high = h.max(round) + 2.0 * pad + 2.0;
        if act.is_some() && (high - was).abs() > 0.5 { self.heights.insert(id, high); ui.ctx().request_discard("a step changed its height"); ui.ctx().request_repaint(); }
        high
    }

    /// What somebody said about something.
    pub(crate) fn remark(&mut self, ui: &mut Ui, id: Id, m: &Remark, r: Rect) -> f32 {
        let k = self.k.clone();
        let inset = if m.inset { 46.0 } else { 0.0 };
        // the whole of it hears a held finger or the other button, under what lies on it
        let was = self.heights.get(&id).copied().unwrap_or(40.0);
        let all = (!m.menu.is_empty()).then(|| ui.interact(Rect::from_min_size(r.min, vec2(r.width(), was)), id.with("all"), Sense::click()));
        let left = r.left() + inset + 46.0;
        let wide = r.right() - left;
        self.by(ui, id.with("by"), &m.by, Rect::from_min_size(pos2(r.left() + inset, r.top()), Vec2::splat(36.0)));
        let mut y = r.top();
        if let Some(s) = &m.above { self.sign(ui, id.with("above"), s, pos2(left, y + 7.0)); y += 17.0; }
        let note = ui.painter().layout_job(kit::job(&m.note, 12.0, 450.0, k.p.muted, wide * 0.5));
        let name = kit::text(ui.painter(), pos2(left, y + 9.0), Align2::LEFT_CENTER, &m.name, 14.0, 650.0, if m.strong { k.p.accent } else { k.p.fg }, (wide - note.size().x - 8.0).max(20.0));
        ui.painter().galley(pos2(name.right() + 8.0, y + 9.0 - note.size().y / 2.0), note, k.p.muted);
        y += 21.0;
        y += self.spans(ui, id.with("text"), &m.spans, pos2(left, y), 14.0, wide, usize::MAX, 1.0, false).0 + 3.0;
        if !m.keys.is_empty() || !m.signs.is_empty() {
            let mut x = left - 9.0;
            for (i, key) in m.keys.iter().enumerate() {
                let w = if key.word.is_empty() { 36.0 } else { kit::chip_wide(ui.painter(), &k, &key.word, true) };
                self.key(ui, id.with(("key", i)), key, x + w, y + 18.0, 36.0, true);
                x += w + 4.0;
            }
            for (i, s) in m.signs.iter().enumerate() { self.sign(ui, id.with(("sign", i)), s, pos2(x + 4.0, y + 18.0)); x += self.sign_wide(ui, s) + 10.0; }
            y += 38.0;
        }
        if let Some(f) = &m.fold {
            let g = ui.painter().layout_job(kit::job(&f.label, 13.0, 650.0, k.p.accent, wide - 40.0));
            let arrow = if f.open.is_some() { 20.0 } else { 0.0 };
            let b = Rect::from_min_size(pos2(left - 8.0, y), vec2(g.size().x + arrow + 16.0, 30.0));
            let q = kit::press(ui, b, id.with("fold"), &f.label);
            kit::glow(ui, &k, &q, b, 15.0);
            if let Some(open) = f.open {
                // the arrow that points on, turned down, or up while it is open
                let turn = ui.ctx().animate_bool_with_time(id.with("turn"), open, 0.18) * std::f32::consts::PI;
                let c = pos2(b.left() + 15.0, b.center().y);
                let spin = egui::emath::Rot2::from_angle(turn);
                let at = |x: f32, y: f32| c + spin * vec2(x, y);
                ui.painter().add(Shape::line(vec![at(-4.0, -2.0), at(0.0, 2.0), at(4.0, -2.0)], Stroke::new(1.6, k.p.accent)));
            }
            ui.painter().galley(pos2(b.left() + 8.0 + arrow, b.center().y - g.size().y / 2.0), g, k.p.accent);
            if q.clicked() { self.desk.use_(&f.act, Value::Null); }
            y += 30.0;
        }
        let high = (y - r.top()).max(36.0);
        if let Some(q) = all {
            let at = Rect::from_center_size(q.interact_pointer_pos().unwrap_or(r.min), Vec2::splat(42.0));
            self.menu_of(ui, id.with("menu"), &m.menu, at, None, q.secondary_clicked() || q.long_touched());
            if (high - was).abs() > 0.5 { self.heights.insert(id, high); }
        }
        high
    }

    pub(crate) fn bars(&mut self, ui: &Ui, id: Id, bars: &[Bar], most: usize, scales: &[Scale], r: Rect) -> f32 {
        if bars.is_empty() { return 0.0; }
        let k = self.k.clone();
        let (x, mut y, w) = (r.left(), r.top(), r.width());
        let top = bars.iter().map(|b| b.value).fold(1.0, f64::max);
        let high = bars.iter().filter_map(|b| b.line).fold(1.0, f64::max);
        let at = ui.data(|d| d.get_temp::<usize>(id)).filter(|i| *i < bars.len());
        let said = match at { Some(i) => bars[i].said.clone(), None => self.kitchen.words.most.replace("{}", &bars.get(most).map_or(String::new(), |b| b.said.clone())) };
        y += self.paragraph(ui, id.with("said"), pos2(x, y), &said, 12.0, 450.0, k.p.muted, w) + 6.0;
        // the bars step back a little for the line that crosses them
        let bar = if scales.is_empty() { k.p.accent } else { see(k.p.accent, 0.62) };
        if scales.len() == 2 {
            for (i, s) in scales.iter().enumerate() {
                let words = format!("{}, {}", s.name, self.kitchen.words.up_to.replace("{}", &s.most));
                let g = ui.painter().layout_job(kit::job(&words, 11.0, 550.0, k.p.fg, w / 2.0 - 24.0));
                let left = if i == 0 { x } else { x + w - g.size().x - 22.0 };
                let swatch = if i == 0 { Rect::from_min_size(pos2(left + 3.0, y + 1.0), vec2(10.0, 12.0)) } else { Rect::from_min_size(pos2(left, y + 5.5), vec2(16.0, 3.0)) };
                kit::fill(ui.painter(), swatch, 2.0, if i == 0 { bar } else { k.p.fg });
                ui.painter().galley(pos2(left + 22.0, y), g, k.p.fg);
            }
            y += 20.0;
        }
        let area = Rect::from_min_size(pos2(x, y), vec2(w, 150.0));
        let q = ui.interact(area, id.with("area"), Sense::click());
        let all: String = bars.iter().map(|b| b.said.as_str()).collect::<Vec<_>>().join(", ").chars().take(600).collect();
        q.widget_info(|| egui::WidgetInfo::labeled(egui::Role::Image, true, &all));
        if q.clicked() && let Some(p) = q.interact_pointer_pos() { ui.data_mut(|d| d.insert_temp(id, (((p.x - x) / w * bars.len() as f32) as usize).min(bars.len() - 1))); ui.ctx().request_repaint(); }
        let each = w / bars.len() as f32;
        let gap = if each > 7.0 { 2.0 } else if each > 3.0 { 1.0 } else { 0.0 };
        let round = 4.0f32.min((each - gap) / 2.0).max(0.0) as u8;
        ui.painter().hline(area.x_range(), area.bottom(), Stroke::new(1.0, see(k.p.fg, 0.18)));
        for (i, b) in bars.iter().enumerate() {
            if b.value <= 0.0 { continue; }
            let tall = ((150.0 * b.value / top) as f32).max(2.0);
            let ink = match at { None => bar, Some(a) if a == i => k.p.accent, _ => see(k.p.accent, 0.3) };
            ui.painter().rect_filled(Rect::from_min_size(pos2(x + i as f32 * each + gap / 2.0, area.bottom() - tall), vec2(each - gap, tall)), egui::CornerRadius { nw: round, ne: round, sw: 0, se: 0 }, ink);
        }
        if scales.len() == 2 {
            let spot = |i: usize, v: f64| pos2(x + (i as f32 + 0.5) * each, area.bottom() - 2.0 - (145.0 * v / high) as f32);
            // stretches that were measured; one alone between two that were not is a dot
            let mut ways: Vec<Vec<egui::Pos2>> = vec![Vec::new()];
            for (i, b) in bars.iter().enumerate() { match b.line { Some(v) => ways.last_mut().expect("one").push(spot(i, v)), None => ways.push(Vec::new()) } }
            for way in ways.into_iter().filter(|w| !w.is_empty()) {
                if way.len() == 1 { ui.painter().circle_filled(way[0], 2.5, k.p.fg); continue; }
                // a rim, so that it stands off the bars
                ui.painter().add(Shape::line(way.clone(), Stroke::new(5.0, see(k.p.bg, 0.7))));
                ui.painter().add(Shape::line(way, Stroke::new(2.2, k.p.fg)));
            }
            if let Some((i, v)) = at.and_then(|i| bars[i].line.map(|v| (i, v))) { ui.painter().circle_filled(spot(i, v), 5.5, k.p.bg); ui.painter().circle_filled(spot(i, v), 4.0, k.p.fg); }
        }
        y = area.bottom() + 6.0;
        let by = (bars.len() / 6).max(1);
        for (n, some) in bars.chunks(by).enumerate() { kit::text(ui.painter(), pos2(x + (n * by) as f32 * each, y + 7.0), Align2::LEFT_CENTER, &some[0].label, 11.0, 450.0, k.p.muted, some.len() as f32 * each); }
        y + 15.0 - r.top()
    }

    /// A table of strengths: the stronger the colour, the more.
    #[allow(clippy::too_many_arguments)]
    pub(crate) fn heat(&mut self, ui: &Ui, id: Id, rows: &[String], columns: &[String], cells: &[Vec<f64>], said: &[Vec<String>], most: (usize, usize), r: Rect) -> f32 {
        let across = cells.first().map_or(0, Vec::len);
        if across == 0 { return 0.0; }
        let k = self.k.clone();
        let (x, mut y, w) = (r.left(), r.top(), r.width());
        let at = ui.data(|d| d.get_temp::<(usize, usize)>(id)).filter(|(a, b)| *a < cells.len() && *b < across);
        let words = |(a, b): (usize, usize)| said.get(a).and_then(|l| l.get(b)).cloned().unwrap_or_default();
        let told = match at { Some(c) => words(c), None => self.kitchen.words.most.replace("{}", &words(most)) };
        y += self.paragraph(ui, id.with("said"), pos2(x, y), &told, 12.0, 450.0, k.p.muted, w) + 6.0;
        for (i, n) in rows.iter().enumerate() { kit::text(ui.painter(), pos2(x, y + 10.0 + 20.0 * i as f32), Align2::LEFT_CENTER, n, 11.0, 450.0, k.p.muted, 32.0); }
        let area = Rect::from_min_size(pos2(x + 34.0, y), vec2(w - 34.0, 20.0 * cells.len() as f32));
        let q = ui.interact(area, id.with("area"), Sense::click());
        q.widget_info(|| egui::WidgetInfo::labeled(egui::Role::Image, true, words(most)));
        let each = area.width() / across as f32;
        if q.clicked() && let Some(p) = q.interact_pointer_pos() { let c = ((((p.y - area.top()) / 20.0) as usize).min(cells.len() - 1), (((p.x - area.left()) / each) as usize).min(across - 1)); ui.data_mut(|d| d.insert_temp(id, c)); ui.ctx().request_repaint(); }
        for (row, l) in cells.iter().enumerate() {
            for (col, v) in l.iter().enumerate() {
                let c = Rect::from_min_size(area.min + vec2(col as f32 * each + 1.0, row as f32 * 20.0 + 1.0), vec2(each - 2.0, 18.0));
                ui.painter().rect_filled(c, 3.0, if *v == 0.0 { see(k.p.fg, 0.06) } else { see(k.p.accent, 0.18 + 0.82 * *v as f32) });
            }
        }
        y = area.bottom() + 6.0;
        let each = area.width() / columns.len().max(1) as f32;
        for (i, n) in columns.iter().enumerate() { kit::text(ui.painter(), pos2(area.left() + i as f32 * each, y + 7.0), Align2::LEFT_CENTER, n, 11.0, 450.0, k.p.muted, each); }
        y + 15.0 - r.top()
    }

    /// A square code: black on white in every look, because a camera has to read it.
    pub(crate) fn code(&mut self, ui: &Ui, id: Id, text: &str, label: &str, r: Rect) -> f32 {
        let side = r.width().min(240.0);
        let at = Rect::from_min_size(pos2(r.center().x - side / 2.0, r.top()), Vec2::splat(side));
        kit::fill(ui.painter(), at, 12.0, Color32::WHITE);
        let q = ui.interact(at, id, Sense::hover());
        q.widget_info(|| egui::WidgetInfo::labeled(egui::Role::Image, true, label));
        if let Ok(code) = qrcodegen::QrCode::encode_text(text, qrcodegen::QrCodeEcc::Low) {
            let px = ui.ctx().pixels_per_point();
            let unit = side / (code.size() + 6) as f32;
            // edges on whole pixels of the screen, so that no line shows between two squares
            let snap = |v: f32| (v * px).round() / px;
            for y in 0..code.size() { for x in 0..code.size() {
                if !code.get_module(x, y) { continue; }
                let from = at.min + vec2((x + 3) as f32, (y + 3) as f32) * unit;
                ui.painter().rect_filled(Rect::from_min_max(pos2(snap(from.x), snap(from.y)), pos2(snap(from.x + unit), snap(from.y + unit))), 0.0, Color32::BLACK);
            } }
        }
        side
    }

    /// Words over a picture that has both light and dark in it, as large as on a video of this width.
    #[allow(clippy::too_many_arguments)]
    pub(crate) fn caption(&mut self, ui: &Ui, id: Id, text: &str, size: f64, font: Lettering, edge: Edge, colour: &str, back: &str, strength: f64, r: Rect) -> f32 {
        let high = r.width() * 7.0 / 16.0;
        let at = Rect::from_min_size(r.min, vec2(r.width(), high));
        // slanting from a dark blue over a sea green to sand
        let stops = [hex("#17324D"), hex("#4C7A8C"), hex("#E8C48A")].map(|c| c.expect("colour"));
        const N: usize = 16;
        let mut m = Mesh::default();
        for j in 0..=N { for i in 0..=N {
            let (u, v) = (i as f32 / N as f32, j as f32 / N as f32);
            let t = (u + v) / 2.0;
            m.colored_vertex(at.min + vec2(u * at.width(), v * at.height()), if t < 0.5 { blend(stops[0], stops[1], t * 2.0) } else { blend(stops[1], stops[2], t * 2.0 - 1.0) });
        } }
        for j in 0..N as u32 { for i in 0..N as u32 { let a = j * (N as u32 + 1) + i; let b = a + N as u32 + 1; m.add_triangle(a, a + 1, b); m.add_triangle(a + 1, b + 1, b); } }
        ui.painter().add(Shape::mesh(m));
        let px = (r.width() * 0.045 * size as f32 / 100.0).max(8.0);
        let ink = hex(colour).unwrap_or(Color32::WHITE);
        let wide = r.width() - 44.0;
        let make = |ink: Color32| {
            let mut job = LayoutJob::default();
            let family = if font == Lettering::Mono { egui::FontFamily::Monospace } else { egui::FontFamily::Proportional };
            let mut put = |s: &str, size: f32| { let mut f = kit::job(s, size, 500.0, ink, wide).sections.remove(0).format; f.font_id = egui::FontId::new(size, family.clone()); f.valign = egui::Align::BOTTOM; job.append(s, 0.0, f); };
            // small capitals as a browser makes them
            if font == Lettering::Smallcaps { for c in text.chars() { if c.is_lowercase() { put(&c.to_uppercase().to_string(), px * 0.8) } else { put(&c.to_string(), px) } } } else { put(text, px) }
            job.wrap = egui::text::TextWrapping::wrap_at_width(wide);
            job.halign = egui::Align::Center;
            ui.painter().layout_job(job)
        };
        let g = make(ink);
        let from = pos2(at.center().x, at.bottom() - 14.0 - g.size().y);
        let ground = Rect::from_min_size(pos2(from.x - g.size().x / 2.0 - 6.0, from.y - 2.0), g.size() + vec2(12.0, 4.0));
        ui.painter().rect_filled(ground, 2.0, see(hex(back).unwrap_or(Color32::BLACK), (strength / 100.0) as f32));
        let clip = ui.painter().with_clip_rect(at.intersect(ui.clip_rect()));
        match edge {
            Edge::Shadow => clip.galley(from + vec2(0.0, 1.5), make(Color32::BLACK), Color32::BLACK),
            Edge::Outline => for (dx, dy) in [(-1.2, 0.0), (1.2, 0.0), (0.0, -1.2), (0.0, 1.2), (-0.9, -0.9), (0.9, 0.9), (-0.9, 0.9), (0.9, -0.9)] { clip.galley(from + vec2(dx, dy), make(Color32::BLACK), Color32::BLACK); },
            Edge::None => {}
        }
        clip.galley(from, g, ink);
        let q = ui.interact(at, id, Sense::hover());
        q.widget_info(|| egui::WidgetInfo::labeled(egui::Role::Label, true, text));
        high
    }

    /// The look being worn, in small.
    #[allow(clippy::too_many_arguments)]
    pub(crate) fn sample(&mut self, ui: &Ui, search: &str, button: &str, title: &str, lines: &[(String, String)], menu: &[String], r: Rect) -> f32 {
        let k = self.k.clone();
        let high = 96.0 + lines.len() as f32 * 22.0 + 8.0;
        let high = high.max(52.0 + menu.len() as f32 * 26.0 + 20.0);
        let at = Rect::from_min_size(r.min, vec2(r.width(), high));
        kit::fill(ui.painter(), at, k.l.card.min(18.0), k.p.bg);
        kit::rim(ui.painter(), at, k.l.card.min(18.0), 1.0, |_| k.edge(0.14));
        let w = r.width();
        let field = Rect::from_min_size(at.min + vec2(10.0, 10.0), vec2(w - 98.0, 32.0));
        kit::fill(ui.painter(), field, 16.0, see(k.p.raised, 0.7));
        kit::text(ui.painter(), pos2(field.left() + 12.0, field.center().y), Align2::LEFT_CENTER, search, 12.0, 450.0, k.p.muted, field.width() - 20.0);
        let b = Rect::from_min_size(pos2(field.right() + 8.0, field.top()), vec2(70.0, 32.0));
        kit::fill(ui.painter(), b, 16.0, k.p.accent);
        kit::text(ui.painter(), b.center(), Align2::CENTER_CENTER, button, 12.0, 650.0, k.p.accent_ink, 60.0);
        let room = if menu.is_empty() { w - 28.0 } else { w * 0.6 - 20.0 };
        kit::text(ui.painter(), at.min + vec2(14.0, 66.0), Align2::LEFT_CENTER, title, 18.0, 700.0, k.p.fg, room);
        for (i, (name, word)) in lines.iter().enumerate() {
            let y = at.top() + 96.0 + i as f32 * 22.0;
            kit::text(ui.painter(), pos2(at.left() + 14.0, y), Align2::LEFT_CENTER, name, 13.0, 500.0, k.p.fg, room * 0.6);
            kit::text(ui.painter(), pos2(at.left() + 14.0 + room, y), Align2::RIGHT_CENTER, word, 12.0, 450.0, k.p.muted, room * 0.35);
        }
        if !menu.is_empty() {
            let m = Rect::from_min_size(pos2(at.left() + w * 0.62, at.top() + 52.0), vec2(w * 0.38 - 10.0, menu.len() as f32 * 26.0 + 10.0));
            kit::fill(ui.painter(), m, k.l.menu.min(14.0), k.p.surface);
            kit::rim(ui.painter(), m, k.l.menu.min(14.0), 1.0, |_| k.edge(0.2));
            for (i, t) in menu.iter().enumerate() { kit::text(ui.painter(), pos2(m.left() + 12.0, m.top() + 18.0 + i as f32 * 26.0), Align2::LEFT_CENTER, t, 12.0, 500.0, k.p.fg, m.width() - 20.0); }
        }
        high
    }

    /// Colours, dark or light, and a sample of the look. Only Liquid Glass exists for egui, so no other look is offered.
    #[allow(clippy::too_many_arguments)]
    pub(crate) fn appearance(&mut self, ui: &mut Ui, glass: &mut Glass, id: Id, act_: &str, search: &str, add: &str, title: &str, lines: &[(String, String)], menu: &[String], r: Rect) -> f32 {
        let _ = glass;
        let k = self.k.clone();
        let (x, mut y, w) = (r.left(), r.top(), r.width());
        let words = (self.kitchen.words.colours.clone(), self.kitchen.words.colours_note.clone(), self.kitchen.words.preview.clone());
        y += self.paragraph(ui, id.with("colours"), pos2(x, y), &words.0, 14.0, 650.0, k.p.fg, w) + 2.0;
        y += self.paragraph(ui, id.with("note"), pos2(x, y), &words.1, 12.0, 450.0, k.p.muted, w) + 10.0;
        // dark or light: the same colour's other half
        let all = Palette::all();
        let worn = all.iter().find(|p| p.1.dark == k.p.dark && p.1.accent == k.p.accent && p.1.bg == k.p.bg).map(|p| p.0.clone()).unwrap_or_default();
        let mut cx = x;
        for (label, dark) in [(self.kitchen.words.dark.clone(), true), (self.kitchen.words.light.clone(), false)] {
            let wide = kit::chip_wide(ui.painter(), &k, &label, false);
            if kit::chip(ui, &k, Rect::from_min_size(pos2(cx, y), vec2(wide, 38.0)), id.with(("mode", dark)), &label, None, dark == k.p.dark).clicked() && dark != k.p.dark {
                let other = if dark { worn.strip_suffix("-light").unwrap_or(&worn).to_owned() } else { format!("{worn}-light") };
                self.desk.use_(&Act { act: act_.into(), of: json!("palette"), ask: None }, json!(other));
            }
            cx += wide + 6.0;
        }
        (cx, y) = (x, y + 50.0);
        for (name, p) in all.into_iter().filter(|p| p.1.dark == k.p.dark) {
            if cx + 42.0 > x + w && cx > x { (cx, y) = (x, y + 54.0); }
            let t = Rect::from_min_size(pos2(cx, y), Vec2::splat(42.0));
            let yes = p.accent == k.p.accent && p.bg == k.p.bg;
            let q = kit::named(ui, t, id.with(&name), &name, Some(yes), Sense::click());
            if yes { ui.painter().circle_stroke(t.center(), 20.0, Stroke::new(2.0, k.p.accent)); }
            ui.painter().circle(t.center(), 17.0, p.accent, Stroke::new(1.0, k.p.line));
            kit::ring(ui, &k, &q, t, 21.0);
            if q.clicked() { self.desk.use_(&Act { act: act_.into(), of: json!("palette"), ask: None }, json!(name)); }
            cx += 54.0;
        }
        y += 56.0;
        y += self.paragraph(ui, id.with("preview"), pos2(x, y), &words.2, 12.0, 450.0, k.p.muted, w) + 6.0;
        y += self.sample(ui, search, add, title, lines, menu, Rect::from_min_size(pos2(x, y), vec2(w, 0.0)));
        y - r.top()
    }

    pub(crate) fn map(&mut self, ui: &Ui, id: Id, boxes: &[Solid], path: &[(f64, f64)], label: &str, front: bool, r: Rect) -> f32 {
        let k = self.k.clone();
        let flat = |x: f64, y: f64, z: f64| { let (x, y, z) = (x as f32, y as f32, z as f32); if front { vec2(x, y * 0.58 - z * 0.5) } else { vec2((x - y) * 0.866, (x + y) * 0.5 - z * 0.62) } };
        let corners = boxes.iter().flat_map(|b| [b.x, b.x + b.w].into_iter().flat_map(move |x| [b.y, b.y + b.d].into_iter().flat_map(move |y| [flat(x, y, b.z), flat(x, y, b.z + b.h)])));
        let seen: Vec<Vec2> = corners.chain(path.iter().map(|p| flat(p.0, p.1, 0.0))).collect();
        if seen.is_empty() { return 0.0; }
        let (lo, hi) = seen.iter().fold((Vec2::splat(f32::MAX), Vec2::splat(f32::MIN)), |(a, b), v| (a.min(*v), b.max(*v)));
        const RIM: f32 = 14.0;
        let wide = r.width();
        let scale = ((wide - 2.0 * RIM) / (hi.x - lo.x).max(0.1)).min((430.0 - 2.0 * RIM) / (hi.y - lo.y).max(0.1));
        let high = (hi.y - lo.y) * scale + 2.0 * RIM;
        let from = r.min + vec2((wide - (hi.x - lo.x) * scale) / 2.0 - lo.x * scale, RIM - lo.y * scale);
        let at = |x: f64, y: f64, z: f64| from + flat(x, y, z) * scale;
        let room = Rect::from_min_size(r.min, vec2(wide, high));
        let q = ui.interact(room, id, Sense::click());
        q.widget_info(|| egui::WidgetInfo::labeled(egui::Role::Image, true, label));
        let way: Vec<egui::Pos2> = path.iter().map(|p| at(p.0, p.1, 0.0)).collect();
        if way.len() > 1 { ui.painter().extend(Shape::dashed_line(&way, Stroke::new(2.5, k.p.accent), 5.0, 6.0)); ui.painter().circle_filled(way[0], 5.0, k.p.accent); }
        // each box: the near face, the side one where it is seen from a corner, and its lid
        let drawn: Vec<Vec<Vec<egui::Pos2>>> = boxes.iter().map(|b| {
            let (x, y, z, x2, y2, z2) = (b.x, b.y, b.z, b.x + b.w, b.y + b.d, b.z + b.h);
            let near = vec![at(x, y2, z2), at(x2, y2, z2), at(x2, y2, z), at(x, y2, z)];
            let side = vec![at(x2, y, z2), at(x2, y2, z2), at(x2, y2, z), at(x2, y, z)];
            let lid = vec![at(x, y, z2), at(x2, y, z2), at(x2, y2, z2), at(x, y2, z2)];
            let colour = hex(&b.colour).unwrap_or(Color32::GRAY);
            let a = if b.faint { 0.18 } else { 1.0 };
            let edge = if b.on { k.p.accent } else { blend(colour, Color32::BLACK, 0.5) };
            let faces: Vec<(Vec<egui::Pos2>, Color32)> = [Some((near, blend(colour, Color32::BLACK, 0.25))), (!front).then(|| (side, blend(colour, Color32::BLACK, 0.42))), Some((lid, blend(colour, Color32::WHITE, 0.12)))].into_iter().flatten().collect();
            for (f, ink) in &faces { ui.painter().add(Shape::convex_polygon(f.clone(), see(*ink, a), Stroke::new(if b.on { 2.0 } else { 1.0 }, see(edge, a)))); }
            faces.into_iter().map(|f| f.0).collect()
        }).collect();
        // the names: the chosen one first, then those with something to tell. One that finds no room is left out; its box can still be pressed.
        const TRIES: [(f32, f32); 13] = [(0.0, 0.0), (0.0, -8.0), (0.0, 8.0), (0.0, -16.0), (0.0, 16.0), (-24.0, 0.0), (24.0, 0.0), (0.0, -26.0), (0.0, 26.0), (-36.0, -14.0), (36.0, -14.0), (-36.0, 14.0), (36.0, 14.0)];
        let mut order: Vec<usize> = (0..boxes.len()).filter(|&i| !boxes[i].label.is_empty()).collect();
        order.sort_by_key(|&i| std::cmp::Reverse(usize::from(boxes[i].on) * 2 + usize::from(!boxes[i].note.is_empty())));
        let mut names: Vec<(usize, Rect)> = Vec::new();
        for i in order {
            let b = &boxes[i];
            let ink = if b.on { k.p.accent_ink } else { Color32::WHITE };
            let full = [b.tag.as_str(), b.label.as_str()].iter().filter(|s| !s.is_empty()).copied().collect::<Vec<_>>().join(" ");
            let title = ui.painter().layout_job(kit::job(&full, 12.0, 650.0, ink, wide));
            let note = (!b.note.is_empty()).then(|| ui.painter().layout_job(kit::job(&b.note, 11.0, 450.0, ink, wide)));
            let size = vec2(title.size().x.max(note.as_ref().map_or(0.0, |g| g.size().x)) + 12.0, title.size().y + note.as_ref().map_or(0.0, |g| g.size().y) + 6.0);
            let lid = drawn[i].last().expect("a lid");
            let c = lid.iter().fold(Vec2::ZERO, |a, p| a + p.to_vec2()) / lid.len() as f32;
            let spot = TRIES.iter().map(|(dx, dy)| Rect::from_min_size(pos2((c.x - size.x / 2.0 + dx).clamp(room.left(), (room.right() - size.x).max(room.left())), (c.y - size.y / 2.0 + dy).clamp(room.top(), (room.bottom() - size.y).max(room.top()))), size)).find(|s| names.iter().all(|n| !n.1.intersects(*s)));
            let Some(spot) = spot else { continue };
            ui.painter().rect_filled(spot, 8.0, if b.on { k.p.accent } else { Color32::from_rgba_unmultiplied(0x12, 0x10, 0x1a, 0xd1) });
            let mut y = spot.top() + 3.0;
            for g in [Some(title), note].into_iter().flatten() { let h = g.size().y; ui.painter().galley(pos2(spot.center().x - g.size().x / 2.0, y), g, ink); y += h; }
            names.push((i, spot));
        }
        // a drawing says nothing to a screen reader: every box that does something is there for it by its name
        for (i, b) in boxes.iter().enumerate() {
            let (Some(a), false) = (&b.act, b.label.is_empty()) else { continue };
            let spot = names.iter().find(|n| n.0 == i).map_or_else(|| Rect::from_points(&drawn[i][drawn[i].len() - 1]), |n| n.1);
            let called = format!("{} {}", b.label, b.note);
            let q = kit::named(ui, spot, id.with(("box", i)), called.trim(), Some(b.on), Sense::click());
            kit::ring(ui, &k, &q, spot, 8.0);
            if q.clicked() { self.desk.use_(a, Value::Null); }
        }
        if q.clicked() && let Some(p) = q.interact_pointer_pos() {
            let inside = |f: &[egui::Pos2]| { let side = |a: egui::Pos2, b: egui::Pos2| (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x); let s: Vec<f32> = (0..f.len()).map(|i| side(f[i], f[(i + 1) % f.len()])).collect(); s.iter().all(|v| *v >= 0.0) || s.iter().all(|v| *v <= 0.0) };
            if let Some(a) = (0..boxes.len()).rev().find(|&i| boxes[i].act.is_some() && drawn[i].iter().any(|f| inside(f))).and_then(|i| boxes[i].act.as_ref()) { self.desk.use_(a, Value::Null); }
        }
        high
    }
}
