//! Sections and the kinds of part in them. Each takes the room it is given from the top down and answers how high it came out.

use crate::{Arranging, Painter, icons};
use egui::{Align2, Color32, CornerRadius, Id, Rect, Sense, Stroke, StrokeKind, Ui, UiBuilder, Vec2, pos2, vec2, text::LayoutJob, text_selection::LabelSelectionState};
use serde_json::{Value, json};
use std::collections::HashMap;
use turbo_egui::{icons as ic, kit::{self, Glass, see}};
use turbo_screens::*;

const ROWS_APART: f32 = 2.0;
const AHEAD: f32 = 200.0;

fn at(left: f32, top: f32, wide: f32) -> Rect { Rect::from_min_size(pos2(left, top), vec2(wide, 0.0)) }
// rows and tiles come in thousands and are named without being written out as JSON, which would be done for every one of them in every picture
fn kind(p: &Part) -> String { match p { Part::Line(_) => "line".into(), Part::Tile(_) => "tile".into(), _ => serde_json::to_value(p).ok().and_then(|v| v["part"].as_str().map(str::to_owned)).unwrap_or_default() } }

/// A steady name for each part, the same in the next description: its own id, its field's id, or its kind with what it does. Two that would have the same are counted.
fn steady(all: &[Part]) -> Vec<String> {
    let mut seen = HashMap::new();
    all.iter().map(|p| {
        let own = match p { Part::Line(l) => l.id.clone(), Part::Tile(t) => t.id.clone(), Part::Remark(m) => m.id.clone(), Part::Field { field, .. } => field.id.clone(), _ => String::new() };
        let what = match p { Part::Switch { act, .. } | Part::Choices { act, .. } | Part::Pick { act, .. } | Part::Swatches { act, .. } | Part::Slider { act, .. } => format!("{} {}", act.act, act.of), _ => String::new() };
        let name = format!("{} {}", kind(p), if own.is_empty() { what } else { own });
        let n = seen.entry(name.clone()).or_insert(0);
        *n += 1;
        format!("{name} {n}")
    }).collect()
}

/// The box of a thing that can be ticked, 22 across.
pub(crate) fn tick_box(painter: &egui::Painter, k: &kit::Kit, c: egui::Pos2, on: bool) {
    painter.rect(Rect::from_center_size(c, Vec2::splat(22.0)), k.l.tick.min(11.0), if on { k.l.tick_fill } else { Color32::TRANSPARENT }, Stroke::new(1.5, if on && k.l.tick_fill.a() > 0 { k.l.tick_fill } else if on { k.l.tick_ink } else { see(k.p.muted, 0.8) }), StrokeKind::Inside);
    if on { ic::draw(painter, ic::CHECK, Rect::from_center_size(c, Vec2::splat(14.0)), k.l.tick_ink); }
}

fn colour(k: &kit::Kit, m: Mark) -> Option<Color32> { match m { Mark::None => None, Mark::Good => Some(k.p.good), Mark::Warn => Some(k.p.warn), Mark::Bad => Some(k.p.bad), Mark::Accent => Some(k.p.accent) } }

fn wrapped(text: &str, size: f32, weight: f32, ink: Color32, wide: f32, rows: usize) -> LayoutJob {
    let mut j = kit::job(text, size, weight, ink, wide);
    j.wrap = egui::text::TextWrapping { max_width: wide, max_rows: rows, break_anywhere: false, overflow_character: Some('…') };
    j
}

impl Painter {
    /// Running text that can be selected. Answers its height.
    #[allow(clippy::too_many_arguments)]
    pub(crate) fn paragraph(&mut self, ui: &Ui, id: Id, pos: egui::Pos2, text: &str, size: f32, weight: f32, ink: Color32, wide: f32) -> f32 {
        let g = ui.painter().layout_job(wrapped(text, size, weight, ink, wide, usize::MAX));
        let h = g.size().y;
        let q = ui.interact(Rect::from_min_size(pos, g.size()), id, Sense::click_and_drag());
        LabelSelectionState::label_text_selection(ui, &q, pos, g, ink, Stroke::NONE);
        h
    }

    /// A section and the room over it. Answers both together.
    pub(crate) fn section(&mut self, ui: &mut Ui, glass: &mut Glass, id: Id, x: &Section, r: Rect) -> f32 {
        let k = self.k.clone();
        let gap = k.l.card.min(10.0).max(10.0);
        match x.set {
            Set::Card => {
                let top = r.top() + gap;
                let was = self.heights.get(&id).copied().unwrap_or(0.0);
                let open = matches!(k.l.id.as_str(), "groove" | "wired" | "play");
                if was > 0.0 && !open { kit::card(ui.painter(), &k, Rect::from_min_size(pos2(r.left(), top), vec2(r.width(), was)), k.l.card); }
                let (pad, inner) = if open { (4.0, r.width() - 8.0) } else { (18.0, r.width() - 36.0) };
                let mut y = top + if open { 6.0 } else { 18.0 };
                if !x.title.is_empty() {
                    // small grey capitals over a line, or a large heading on the page itself
                    if k.l.id == "wired" {
                        y += self.paragraph(ui, id.with("title"), pos2(r.left() + pad, y), &x.title.to_uppercase(), 13.0, 700.0, k.p.muted, inner) + 4.0;
                        ui.painter().hline(r.x_range(), y, Stroke::new(2.0, see(k.p.fg, 0.28)));
                        y += 12.0;
                    } else {
                        let (size, weight) = match k.l.id.as_str() { "groove" => (22.0, 300.0), "play" => (20.0, 700.0), _ => (16.0, 700.0) };
                        y += self.paragraph(ui, id.with("title"), pos2(r.left() + pad, y), &x.title, size, weight, k.p.fg, inner) + 12.0;
                    }
                }
                y += self.parts(ui, glass, id, &x.parts, at(r.left() + pad, y, inner), 12.0);
                let high = y + if open { 8.0 } else { 18.0 } - top;
                if (high - was).abs() > 0.5 { self.heights.insert(id, high); ui.ctx().request_discard("a card changed its height"); ui.ctx().request_repaint(); }
                gap + high
            }
            set => {
                let mut y = r.top();
                if !x.title.is_empty() { y += 14.0; y += self.paragraph(ui, id.with("title"), pos2(r.left() + 6.0, y), &x.title, 14.0, 650.0, k.p.muted, r.width() - 12.0) + 5.0; } else { y += gap; }
                let names = steady(&x.parts);
                if set == Set::Grid {
                    // as many across as fit the narrowest a tile of this shape may be
                    let cut = x.parts.iter().find_map(|p| if let Part::Tile(t) = p { Some(t.picture.shape) } else { None }).unwrap_or_default();
                    let (least, fewest) = match cut { Cut::Wide => (240.0, 1), Cut::Tall => (150.0, 2), Cut::Usual | Cut::Square => (176.0, 2) };
                    let across = (((r.width() + 10.0) / (least + 10.0)) as usize).max(fewest);
                    let each = (r.width() - 10.0 * (across - 1) as f32) / across as f32;
                    for (row, (parts, names)) in x.parts.chunks(across).zip(names.chunks(across)).enumerate() {
                        y += if row == 0 { 0.0 } else { 10.0 };
                        // tiles in a row are as high as the highest
                        let high = parts.iter().map(|p| if let Part::Tile(t) = p { self.tile_high(ui, t, each, ratio(t.picture.shape, 4.0 / 3.0)) } else { 0.0 }).fold(0.0, f32::max);
                        let mut tallest = high;
                        for (i, (p, name)) in parts.iter().zip(names).enumerate() {
                            let cell = at(r.left() + i as f32 * (each + 10.0), y, each);
                            if let Part::Tile(t) = p { self.tile(ui, id.with(name), t, Rect::from_min_size(cell.min, vec2(each, high)), ratio(t.picture.shape, 4.0 / 3.0)); } else { tallest = tallest.max(self.part(ui, glass, id.with(name), p, cell)); }
                        }
                        y += tallest;
                    }
                    return y - r.top();
                }
                if set == Set::Lines && x.area != turbo_screens::Area::Rail && let Some(shift) = &x.shift { return self.sorted(ui, glass, id, &x.parts, &names, shift, at(r.left(), y, r.width())) + y - r.top(); }
                // what a row not laid out yet is taken to be as high as: the one laid out last
                let mut usual = None;
                for (i, (p, name)) in x.parts.iter().zip(&names).enumerate() {
                    let id = id.with(name);
                    y += if i == 0 { 0.0 } else if set == Set::Lines { ROWS_APART } else { 10.0 };
                    y += match p {
                        // a row far out of sight takes the room it took last and is not laid out: a long list costs what is seen of it
                        Part::Line(l) => match self.heights.get(&id).copied().or(usual) {
                            Some(h) if y + h < ui.clip_rect().top() - AHEAD || y > ui.clip_rect().bottom() + AHEAD => h,
                            _ => {
                                let edge = if set == Set::Lines { (i == 0, i + 1 == x.parts.len()) } else { (true, true) };
                                let h = self.line(ui, id, l, at(r.left(), y, r.width()), Some(edge));
                                self.heights.insert(id, h);
                                usual = Some(h);
                                h
                            }
                        },
                        _ => self.part(ui, glass, id, p, at(r.left(), y, r.width())),
                    };
                }
                y - r.top()
            }
        }
    }

    /// Rows in the person's own order. While one is dragged the others make room; the core hears of it when it is let go. Answers the height.
    #[allow(clippy::too_many_arguments)]
    fn sorted(&mut self, ui: &mut Ui, glass: &mut Glass, id: Id, parts: &[Part], names: &[String], shift: &Act, r: Rect) -> f32 {
        let row_of = |p: &Part| match p { Part::Line(l) if !l.id.is_empty() => Some(l.id.clone()), _ => None };
        let base: Vec<String> = parts.iter().map(|p| row_of(p).unwrap_or_default()).collect();
        let high: Vec<f32> = names.iter().map(|n| self.heights.get(&id.with(n)).copied().unwrap_or(52.0)).collect();
        let mut tops = Vec::with_capacity(parts.len());
        let mut all = 0.0;
        for h in &high { tops.push(all); all += h + ROWS_APART; }
        if self.sorting.as_ref().is_some_and(|s| s.section == id && s.base != base) { self.sorting = None; }
        let (pointer, down) = ui.input(|i| (i.pointer.interact_pos(), i.pointer.primary_down()));
        // where each row stands, from its place
        let mut off = vec![0.0; parts.len()];
        let mut held = None;
        // where each row stands among the others now, for the corners
        let mut slot: Vec<usize> = (0..parts.len()).collect();
        let mut send = None;
        if let Some(s) = self.sorting.as_mut().filter(|s| s.section == id) {
            let from = s.from;
            // the rows it can go among: those next to it that can be moved themselves
            let first = (0..from).rev().take_while(|i| !base[*i].is_empty()).last().unwrap_or(from);
            let last = (from + 1..base.len()).take_while(|i| !base[*i].is_empty()).last().unwrap_or(from);
            let mut top = None;
            if s.held {
                if let Some(p) = pointer {
                    let t = (p.y - s.grab - r.top()).clamp(tops[first], tops[last] + high[last] - high[from]);
                    let mut to = from;
                    while to < last && t + high[from] > tops[to + 1] + high[to + 1] / 2.0 { to += 1; }
                    while to > first && t < tops[to - 1] + high[to - 1] / 2.0 { to -= 1; }
                    s.to = to;
                    top = Some(t);
                    // held near an edge, the page comes along as far as the rows it can go among do
                    const EDGE_ZONE: f32 = 64.0;
                    let up = ((self.seen.min + EDGE_ZONE - p.y) / EDGE_ZONE).clamp(0.0, 1.0);
                    let below = ((p.y - self.seen.max + EDGE_ZONE) / EDGE_ZONE).clamp(0.0, 1.0);
                    let by = if r.top() + tops[first] < self.seen.min { up } else { 0.0 } - if r.top() + tops[last] + high[last] > self.seen.max { below } else { 0.0 };
                    if by != 0.0 { ui.scroll_with_delta_animation(vec2(0.0, by * 700.0 * ui.input(|i| i.stable_dt.min(0.05))), egui::style::ScrollAnimation::none()); }
                }
                if !down {
                    s.held = false;
                    top = None;
                    if s.to != from { send = Some(json!({ "id": base[from], "passed": base[s.to] })); }
                }
                ui.ctx().request_repaint();
            }
            let to = s.to;
            for (i, at) in slot.iter_mut().enumerate() { *at = if i == from { to } else if i > from && i <= to { i - 1 } else if i >= to && i < from { i + 1 } else { i }; }
            for (i, n) in names.iter().enumerate() {
                let aim = if i == from { if to > from { tops[to] + high[to] - high[from] - tops[from] } else { tops[to] - tops[from] } } else if i > from && i <= to { -(high[from] + ROWS_APART) } else if i >= to && i < from { high[from] + ROWS_APART } else { 0.0 };
                let under_finger = top.filter(|_| i == from);
                let time = if kit::calm() || under_finger.is_some() { 0.0 } else { 0.15 };
                off[i] = ui.ctx().animate_value_with_time(id.with(n).with(("sort", s.turn)), under_finger.map_or(aim, |t| t - tops[from]), time);
            }
            held = Some(from);
        }
        let mut started = None;
        // the dragged one last, so that it lies over those it passes
        for i in (0..parts.len()).filter(|i| Some(*i) != held).chain(held) {
            let id = id.with(&names[i]);
            let y = tops[i] + off[i];
            let cell = Rect::from_min_size(pos2(r.left(), r.top() + y), vec2(r.width(), r.height()));
            let lifted = Some(i) == held;
            let edge = Some((lifted || slot[i] == 0, lifted || slot[i] + 1 == parts.len()));
            // the dragged one is solid: a card's own fill would let the row under it show through
            if lifted { kit::fill(ui.painter(), Rect::from_min_size(cell.min, vec2(cell.width(), high[i])), self.k.l.card, self.k.p.raised); }
            let Part::Line(l) = &parts[i] else {
                let h = self.part(ui, glass, id, &parts[i], cell);
                self.heights.insert(id, h);
                continue;
            };
            if Some(i) != held && let Some(h) = self.heights.get(&id).copied() && (cell.top() + h < ui.clip_rect().top() - AHEAD || cell.top() > ui.clip_rect().bottom() + AHEAD) { continue; }
            self.movable = !l.id.is_empty();
            let h = self.line(ui, id, l, cell, edge);
            if self.heights.insert(id, h) != Some(h) { ui.ctx().request_repaint(); }
            let Some(g) = self.gripped.take() else { continue };
            if g.drag_started() && let Some(p) = pointer { started = Some((i, p.y - cell.top())); }
            if g.has_focus() {
                let up = ui.input_mut(|i| i.consume_key(egui::Modifiers::ALT, egui::Key::ArrowUp));
                let below = ui.input_mut(|i| i.consume_key(egui::Modifiers::ALT, egui::Key::ArrowDown));
                let to = if up { i.checked_sub(1) } else if below { Some(i + 1) } else { None };
                if let Some(passed) = to.and_then(|to| base.get(to)).filter(|p| !p.is_empty()) { send = Some(json!({ "id": l.id, "passed": passed })); }
            }
        }
        if let Some((from, grab)) = started {
            let turn = self.sorting.as_ref().map_or(0, |s| s.turn.wrapping_add(1));
            // each starts from its place, whatever an earlier drag left it at
            for n in names { ui.ctx().animate_value_with_time(id.with(n).with(("sort", turn)), 0.0, 0.0); }
            self.sorting = Some(crate::Sorting { section: id, base, from, to: from, grab, held: true, turn });
        }
        if let Some(v) = send { self.desk.use_(shift, v); }
        (all - ROWS_APART).max(0.0)
    }

    /// Parts under each other. Rows that follow each other stand together, without the room between other parts.
    pub(crate) fn parts(&mut self, ui: &mut Ui, glass: &mut Glass, id: Id, all: &[Part], r: Rect, gap: f32) -> f32 {
        let names = steady(all);
        let mut y = r.top();
        for (i, (p, name)) in all.iter().zip(&names).enumerate() {
            if i > 0 && !(matches!(p, Part::Line(_)) && matches!(all[i - 1], Part::Line(_))) { y += gap; }
            y += self.part(ui, glass, id.with(name), p, at(r.left(), y, r.width()));
        }
        y - r.top()
    }

    fn part(&mut self, ui: &mut Ui, glass: &mut Glass, id: Id, p: &Part, r: Rect) -> f32 {
        let k = self.k.clone();
        let (x, y, w) = (r.left(), r.top(), r.width());
        // names that the kit's controls make from their words stay apart from those of other parts
        let mut own = ui.new_child(UiBuilder::new().id_salt(id).max_rect(Rect::from_min_max(r.min, pos2(r.right(), r.top() + 4000.0))));
        let ui = &mut own;
        match p {
            Part::Text { text, tone } => {
                let (size, weight, ink) = match tone {
                    Tone::Plain => (16.0, 450.0, k.p.fg), Tone::Strong => (16.0, 650.0, k.p.fg), Tone::Quiet => (14.0, 450.0, k.p.muted), Tone::Title => (14.0, 650.0, k.p.fg),
                    Tone::Big => (k.l.title, k.l.title_weight, k.p.fg), Tone::Figure => (24.0, 600.0, k.p.accent), Tone::Warn => (14.0, 450.0, k.p.warn), Tone::Bad => (14.0, 450.0, k.p.bad),
                };
                self.paragraph(ui, id, r.min, text, size, weight, ink, w)
            }
            Part::Switch { label, note, on, act } => {
                let g = ui.painter().layout_job(wrapped(label, 14.0, 450.0, k.p.fg, w - 76.0, 3));
                let row = g.size().y.max(28.0) + 8.0;
                ui.painter().galley(pos2(x, y + (row - g.size().y) / 2.0), g, k.p.fg);
                let label_pressed = ui.interact(Rect::from_min_size(r.min, vec2(w - 76.0, row)), id.with("label"), Sense::click()).clicked();
                if kit::toggle(ui, &k, glass, pos2(x + w - 64.0, y + (row - 28.0) / 2.0), id.with("switch"), *on, label) || label_pressed { self.desk.use_(act, json!(!on)); }
                if note.is_empty() { row } else { row + self.paragraph(ui, id.with("note"), pos2(x, y + row), note, 12.0, 450.0, k.p.muted, w) }
            }
            Part::Choices { options, on, many: _, act, set, beside } => {
                let is = |c: &Choice| on.contains(&c.id);
                match set {
                    Spread::Chips => {
                        let (mut cx, mut cy) = (x, y);
                        for c in options {
                            let cw = kit::chip_wide(ui.painter(), &k, &c.label, false).min(w);
                            if cx + cw > x + w && cx > x { (cx, cy) = (x, cy + 44.0); }
                            if kit::chip(ui, &k, Rect::from_min_size(pos2(cx, cy), vec2(cw, 38.0)), id.with(&c.id), &c.label, None, is(c)).clicked() { self.desk.use_(act, json!(c.id)); }
                            cx += cw + 6.0;
                        }
                        if let Some(b) = beside { let bw = self.button_wide(ui, b); if cx + bw > x + w && cx > x { (cx, cy) = (x, cy + 44.0); } self.button(ui, id.with("beside"), b, Rect::from_min_size(pos2(cx, cy), vec2(bw, 38.0))); }
                        cy + 38.0 - y
                    }
                    Spread::Line => {
                        let mut row = ui.new_child(UiBuilder::new().max_rect(Rect::from_min_size(r.min, vec2(w, 42.0))));
                        row.set_clip_rect(row.max_rect().intersect(ui.clip_rect()));
                        egui::ScrollArea::horizontal().id_salt(id).scroll_bar_visibility(egui::scroll_area::ScrollBarVisibility::AlwaysHidden).show(&mut row, |ui| {
                            let from = ui.cursor().min.x;
                            let mut cx = from;
                            for c in options {
                                let cw = kit::chip_wide(ui.painter(), &k, &c.label, false);
                                if kit::chip(ui, &k, Rect::from_min_size(pos2(cx, y + 1.0), vec2(cw, 38.0)), id.with(&c.id), &c.label, None, is(c)).clicked() { self.desk.use_(act, json!(c.id)); }
                                cx += cw + 6.0;
                            }
                            if let Some(b) = beside { let bw = self.button_wide(ui, b); self.button(ui, id.with("beside"), b, Rect::from_min_size(pos2(cx, y + 1.0), vec2(bw, 38.0))); cx += bw; }
                            ui.allocate_rect(Rect::from_min_max(pos2(from, y), pos2(cx, y + 42.0)), Sense::hover());
                        });
                        42.0
                    }
                    Spread::Tiles => {
                        let each = (w - 6.0) / 2.0;
                        for (i, c) in options.iter().enumerate() {
                            let t = Rect::from_min_size(pos2(x + (i % 2) as f32 * (each + 6.0), y + (i / 2) as f32 * 50.0), vec2(each, 44.0));
                            let yes = is(c);
                            let q = kit::named(ui, t, id.with(&c.id), &c.label, Some(yes), Sense::click());
                            kit::fill(ui.painter(), t, 12.0, see(k.p.raised, 0.4));
                            kit::glow(ui, &k, &q, t, 12.0);
                            kit::rim(ui.painter(), t, 12.0, if yes { 2.0 } else { 1.0 }, |_| if yes { k.p.accent } else { see(k.p.muted, 0.35) });
                            kit::text(ui.painter(), pos2(t.left() + 12.0, t.center().y), Align2::LEFT_CENTER, &c.label, 14.0, 550.0, k.p.fg, each - 44.0);
                            if yes { ic::draw(ui.painter(), ic::CHECK, Rect::from_center_size(pos2(t.right() - 20.0, t.center().y), Vec2::splat(16.0)), k.p.accent); }
                            kit::ring(ui, &k, &q, t, 12.0);
                            if q.clicked() { self.desk.use_(act, json!(c.id)); }
                        }
                        let mut high = options.len().div_ceil(2) as f32 * 50.0 - 6.0;
                        if let Some(b) = beside { let bw = self.button_wide(ui, b); self.button(ui, id.with("beside"), b, Rect::from_min_size(pos2(x, y + high + 6.0), vec2(bw, 40.0))); high += 46.0; }
                        high.max(0.0)
                    }
                    Spread::Pill => {
                        let all = Rect::from_min_size(r.min, vec2(w, 46.0));
                        kit::fill(ui.painter(), all, kit::corner(&k, 46.0), see(k.p.fg, 0.08));
                        let weight = |c: &Choice| if c.label.chars().count() > 10 { 1.7 } else { 1.0 };
                        let unit = (w - 8.0) / options.iter().map(weight).sum::<f32>().max(1.0);
                        let mut cx = x + 4.0;
                        for c in options {
                            let s = Rect::from_min_size(pos2(cx, y + 4.0), vec2(unit * weight(c), 38.0));
                            let pressed = if is(c) { kit::chip(ui, &k, s, id.with(&c.id), &c.label, None, true).clicked() } else {
                                let q = kit::named(ui, s, id.with(&c.id), &c.label, Some(false), Sense::click());
                                kit::glow(ui, &k, &q, s, 19.0);
                                kit::text(ui.painter(), s.center(), Align2::CENTER_CENTER, &c.label, 14.0, 500.0, k.p.fg, s.width() - 8.0);
                                kit::ring(ui, &k, &q, s, 19.0);
                                q.clicked()
                            };
                            if pressed { self.desk.use_(act, json!(c.id)); }
                            cx += s.width();
                        }
                        let mut high = 46.0;
                        if let Some(b) = beside { let bw = self.button_wide(ui, b); self.button(ui, id.with("beside"), b, Rect::from_min_size(pos2(x, y + 54.0), vec2(bw, 40.0))); high += 48.0; }
                        high
                    }
                }
            }
            Part::Pick { label, options, on, act } => {
                let name = options.iter().find(|c| c.id == *on).map_or(on.as_str(), |c| c.label.as_str());
                let bw = (ui.painter().layout_job(kit::job(name, 14.0, 600.0, k.p.fg, w)).size().x + 64.0).min(w * 0.7);
                kit::text(ui.painter(), pos2(x, y + 22.0), Align2::LEFT_CENTER, label, 14.0, 450.0, k.p.fg, w - bw - 10.0);
                let b = Rect::from_min_size(pos2(x + w - bw, y), vec2(bw, 44.0));
                let q = kit::button_in(ui, &k, b, id.with("pick"), name, Some(ic::SORT), false, false, true);
                if options.iter().any(|c| !c.group.is_empty()) {
                    if q.clicked() { self.desk.picking = Some(id); }
                    if self.desk.picking == Some(id) { self.picks = Some(crate::Picks { label: label.clone(), options: options.clone(), on: on.clone(), act: act.clone() }); }
                    return 44.0;
                }
                let mut heading = String::new();
                let items: Vec<MenuItem> = options.iter().map(|c| { let apart = c.group != heading; heading.clone_from(&c.group); MenuItem { label: c.label.clone(), act: act.clone(), icon: None, on: c.id == *on, bad: false, group: apart && !c.group.is_empty(), switch: None, amount: None, under: Vec::new() } }).collect();
                self.menu_of(ui, id, &items, b, None, q.clicked());
                if let Some(m) = self.menu.as_mut().filter(|m| m.id == id) { m.values = Some(options.iter().map(|c| c.id.clone()).collect()); }
                44.0
            }
            Part::Swatches { options, on, act } => {
                let (mut cx, mut cy) = (x, y);
                for s in options {
                    if cx + 42.0 > x + w && cx > x { (cx, cy) = (x, cy + 54.0); }
                    let t = Rect::from_min_size(pos2(cx, cy), Vec2::splat(42.0));
                    let yes = s.id == *on;
                    let q = kit::named(ui, t, id.with(&s.id), &s.label, Some(yes), Sense::click());
                    let paint = ui.painter();
                    let (c, round) = (t.center(), t.width() / 2.0);
                    if yes { paint.circle_filled(c, round, k.p.accent); paint.circle_filled(c, round - 2.0, k.p.bg); }
                    let inner = round - 4.0;
                    paint.circle_filled(c, inner + 1.5, if yes { k.p.fg } else { k.p.line });
                    let hex = |s: &str| Color32::from_hex(s).ok();
                    paint.circle_filled(c, inner, hex(&s.colour).unwrap_or(Color32::GRAY));
                    if let Some(two) = hex(&s.inner) { let half = (0..=24).map(|i| c + inner * Vec2::angled((i as f32 / 24.0 - 0.5) * std::f32::consts::PI)).collect(); paint.add(egui::Shape::convex_polygon(half, two, Stroke::NONE)); }
                    kit::ring(ui, &k, &q, t, round);
                    if q.clicked() { self.desk.use_(act, json!(s.id)); }
                    cx += 54.0;
                }
                cy + 42.0 - y
            }
            Part::Slider { label, said, value, min, max, steps, act } => {
                let span = if max == min { 1.0 } else { max - min };
                let now = ((value - min) / span).clamp(0.0, 1.0) as f32;
                let shown = self.desk.sliding.get(&id).copied().unwrap_or(now);
                kit::text(ui.painter(), pos2(x + w, y + 9.0), Align2::RIGHT_CENTER, said, 14.0, 550.0, k.p.muted, w / 2.0);
                kit::text(ui.painter(), pos2(x, y + 9.0), Align2::LEFT_CENTER, label, 14.0, 450.0, k.p.fg, w / 2.0);
                let steps = steps.unwrap_or(100).max(1) as f32;
                let says = |v: f32| if said.is_empty() { format!("{:.0}", min + v as f64 * span) } else { said.clone() };
                if let Some(s) = kit::slider(ui, &k, glass, Rect::from_min_size(pos2(x + 4.0, y + 22.0), vec2(w - 8.0, 30.0)), id.with("slider"), shown, label, &says, 1.0 / steps, false) {
                    let to = (s.value * steps).round() / steps;
                    if s.done { self.desk.sliding.remove(&id); self.desk.use_(act, json!(min + to as f64 * span)); } else { self.desk.sliding.insert(id, to); }
                }
                54.0
            }
            Part::Number { label, note, amount } => {
                let aw = self.amount_wide(ui, amount);
                let mut high: f32 = 42.0;
                if !label.is_empty() {
                    let room = w - aw - 10.0;
                    let mut ty = y + if note.is_empty() { 10.0 } else { 2.0 };
                    ty += self.paragraph(ui, id.with("label"), pos2(x, ty), label, 16.0, 450.0, k.p.fg, room);
                    if !note.is_empty() { ty += self.paragraph(ui, id.with("note"), pos2(x, ty), note, 12.0, 450.0, k.p.muted, room); }
                    high = high.max(ty - y);
                }
                self.amount(ui, id, amount, pos2(if label.is_empty() { x } else { x + w - aw }, y + high / 2.0));
                high
            }
            Part::Buttons { buttons } => {
                let (mut cx, mut cy) = (x, y);
                for (i, b) in buttons.iter().enumerate() {
                    let icon = b.icon.and_then(|i| icons::of(&self.kitchen, i));
                    // a small thing to do beside others is a chip, as on the phone
                    let chip = icon.is_some() && b.tone == Tone::Plain && b.enabled && !b.wide;
                    let bw = if b.wide { w } else if chip { kit::chip_wide(ui.painter(), &k, &b.label, true) } else { self.button_wide(ui, b) }.min(w);
                    if cx + bw > x + w + 0.5 && cx > x { (cx, cy) = (x, cy + 54.0); }
                    let t = Rect::from_min_size(pos2(cx, cy + if chip { 4.0 } else { 0.0 }), vec2(bw, if chip { 38.0 } else { 46.0 }));
                    if chip { if kit::chip(ui, &k, t, id.with(i), &b.label, icon, false).clicked() { self.desk.use_(&b.act, Value::Null); } } else { self.button(ui, id.with(i), b, t); }
                    cx += bw + 8.0;
                }
                cy + 46.0 - y
            }
            Part::Field { field, save, live, left } => {
                let (mut high, now) = self.input(ui, id, field, r);
                let changed = now != field.text;
                if let Some(a) = live && self.desk.fields.get(&field.id).is_some_and(|f| f.1 != f.0) && ui.data_mut(|d| { let was = d.get_temp::<String>(id.with("told")); d.insert_temp(id.with("told"), now.clone()); was != Some(now.clone()) }) { self.desk.use_(a, json!(now)); }
                if let Some(a) = left && changed && ui.data(|d| d.get_temp::<bool>(id.with("left")).unwrap_or(false)) { self.desk.use_(a, json!(now.trim())); }
                // Enter in a box of one line is its button
                if let Some(b) = save && changed && b.enabled && field.lines <= 1 && ui.data(|d| d.get_temp::<bool>(id.with("left")).unwrap_or(false)) && ui.input(|i| i.key_pressed(egui::Key::Enter)) { self.desk.use_(&b.act, json!(now.trim())); }
                if let Some(b) = save && changed { let bw = self.button_wide(ui, b); self.button_with(ui, id.with("save"), b, Rect::from_min_size(pos2(x, y + high + 8.0), vec2(bw, 44.0)), json!(now.trim())); high += 52.0; }
                high
            }
            Part::Line(l) => self.line(ui, id, l, r, None),
            Part::Links { links } => {
                let across = if w > 700.0 { 3 } else { 2 };
                let each = (w - 8.0 * (across - 1) as f32) / across as f32;
                let mut cy = y;
                for (row, some) in links.chunks(across).enumerate() {
                    let tall = some.iter().map(|l| 28.0 + 30.0 + ui.painter().layout_job(wrapped(&l.title, 14.0, 650.0, k.p.fg, each - 28.0, 3)).size().y + ui.painter().layout_job(wrapped(&l.note, 12.0, 450.0, k.p.muted, each - 28.0, 3)).size().y).fold(0.0, f32::max);
                    for (i, l) in some.iter().enumerate() {
                        let t = Rect::from_min_size(pos2(x + i as f32 * (each + 8.0), cy), vec2(each, tall));
                        let q = kit::press(ui, t, id.with((row, i)), &l.title);
                        kit::card(ui.painter(), &k, t, k.l.card);
                        kit::glow(ui, &k, &q, t, k.l.card);
                        if let Some(icon) = icons::of(&self.kitchen, l.icon) { ic::draw(ui.painter(), icon, Rect::from_min_size(t.min + vec2(14.0, 14.0), Vec2::splat(22.0)), k.p.accent); }
                        let g = ui.painter().layout_job(wrapped(&l.title, 14.0, 650.0, k.p.fg, each - 28.0, 3));
                        let gh = g.size().y;
                        ui.painter().galley(t.min + vec2(14.0, 42.0), g, k.p.fg);
                        let note = ui.painter().layout_job(wrapped(&l.note, 12.0, 450.0, k.p.muted, each - 28.0, 3));
                        ui.painter().galley(t.min + vec2(14.0, 48.0 + gh), note, k.p.muted);
                        kit::ring(ui, &k, &q, t, k.l.card);
                        if q.clicked() { self.desk.use_(&l.act, Value::Null); }
                    }
                    cy += tall + 8.0;
                }
                (cy - 8.0 - y).max(0.0)
            }
            Part::Numbers { numbers, tiles } => {
                let across = if !tiles { numbers.len().max(1) } else if w > 700.0 { 4 } else { 2 };
                let gap = if *tiles { 8.0 } else { 24.0 };
                let each = (w - gap * (across - 1) as f32) / across as f32;
                let (pad, tall) = if *tiles { (14.0, 72.0) } else { (0.0, 44.0) };
                for (i, n) in numbers.iter().enumerate() {
                    let t = Rect::from_min_size(pos2(x + (i % across) as f32 * (each + gap), y + (i / across) as f32 * (tall + 8.0)), vec2(each, tall));
                    if *tiles { kit::card(ui.painter(), &k, t, k.l.card); }
                    self.paragraph(ui, id.with(("big", i)), t.min + vec2(pad, pad), &n.big, 22.0, 650.0, k.p.fg, each - 2.0 * pad);
                    self.paragraph(ui, id.with(("small", i)), t.min + vec2(pad, pad + 27.0), &n.small, 12.0, 450.0, k.p.muted, each - 2.0 * pad);
                }
                (numbers.len().div_ceil(across) as f32 * (tall + 8.0) - 8.0).max(0.0)
            }
            Part::Meter { label, note, share } => {
                kit::text(ui.painter(), pos2(x + w, y + 9.0), Align2::RIGHT_CENTER, note, 12.0, 450.0, k.p.muted, w / 2.0);
                kit::text(ui.painter(), pos2(x, y + 9.0), Align2::LEFT_CENTER, label, 14.0, 550.0, k.p.fg, w / 2.0);
                let to = ui.ctx().animate_value_with_time(id.with("share"), share.clamp(0.0, 1.0) as f32, 0.25);
                self.filled(ui, Rect::from_min_size(pos2(x, y + 23.0), vec2(w, 8.0)), to, true);
                31.0
            }
            Part::Busy { text } => {
                let c = pos2(x + 14.0, y + 14.0);
                let turn = if kit::calm() { 0.0 } else { ui.ctx().request_repaint(); (ui.input(|i| i.time) % 1.0) as f32 * std::f32::consts::TAU };
                let arc: Vec<egui::Pos2> = (0..=32).map(|i| c + 10.0 * Vec2::angled(turn + i as f32 / 32.0 * 0.8 * std::f32::consts::TAU)).collect();
                ui.painter().add(egui::Shape::line(arc, Stroke::new(2.5, k.p.accent)));
                kit::text(ui.painter(), pos2(x + 40.0, c.y), Align2::LEFT_CENTER, text, 14.0, 450.0, k.p.muted, w - 40.0);
                28.0
            }
            Part::Arrange { rows, flip, shift } => self.arrange(ui, id, rows, flip, shift, r),
            Part::Calendar { title, heads, days, earlier, before, later, after } => self.calendar(ui, id, title, heads, days, [(earlier, before), (later, after)], r),
            Part::Blank { icon, text } => {
                if let Some(i) = icons::of(&self.kitchen, *icon) { ic::draw(ui.painter(), i, Rect::from_center_size(pos2(x + w / 2.0, y + 36.0), Vec2::splat(34.0)), see(k.p.muted, 0.7)); }
                let mut j = wrapped(text, 14.0, 450.0, k.p.muted, w.min(360.0), 8);
                j.halign = egui::Align::Center;
                let g = ui.painter().layout_job(j);
                let h = g.size().y;
                ui.painter().galley(pos2(x + w / 2.0, y + 66.0), g, k.p.muted);
                80.0 + h
            }
            Part::Tile(t) => { let cut = ratio(t.picture.shape, 4.0 / 3.0); let h = self.tile_high(ui, t, w, cut); self.tile(ui, id, t, Rect::from_min_size(r.min, vec2(w, h)), cut); h }
            Part::Picture(p) => {
                // a square or a tall one is not made as wide as a wide window
                let wide = match p.shape { Cut::Square => w.min(320.0), Cut::Tall => w.min(260.0), Cut::Usual | Cut::Wide => w };
                let t = if p.round { Rect::from_min_size(pos2(r.center().x - 80.0, y), Vec2::splat(160.0)) } else { Rect::from_min_size(pos2(r.center().x - wide / 2.0, y), vec2(wide, wide / ratio(p.shape, 16.0 / 10.0))) };
                self.picture(ui, p, t, k.l.card);
                t.height()
            }
            Part::Header(h) => self.header(ui, id, h, r),
            Part::Shelf { items } => {
                let wide = |t: &Tile| match t.picture.shape { Cut::Square => 150.0, Cut::Tall => 130.0, Cut::Usual | Cut::Wide => 190.0 };
                let high = items.iter().map(|t| self.tile_high(ui, t, wide(t), ratio(t.picture.shape, 16.0 / 9.0))).fold(0.0, f32::max);
                let mut row = ui.new_child(UiBuilder::new().max_rect(Rect::from_min_size(r.min, vec2(w, high + 4.0))));
                row.set_clip_rect(row.max_rect().intersect(ui.clip_rect()));
                egui::ScrollArea::horizontal().id_salt(id).scroll_bar_visibility(egui::scroll_area::ScrollBarVisibility::AlwaysHidden).show(&mut row, |ui| {
                    let from = ui.cursor().min.x;
                    let mut x = from;
                    for (i, t) in items.iter().enumerate() { let each = wide(t); self.tile(ui, id.with((i, &t.id)), t, Rect::from_min_size(pos2(x, y), vec2(each, high)), ratio(t.picture.shape, 16.0 / 9.0)); x += each + 8.0; }
                    ui.allocate_rect(Rect::from_min_size(pos2(from, y), vec2((x - from - 8.0).max(0.0), high)), Sense::hover());
                });
                high
            }
            Part::Step { number, spans, done, now, act } => self.step(ui, id, *number, spans, *done, *now, act.as_ref(), r),
            Part::Prose { spans, lines } => self.prose(ui, id, spans, *lines, r),
            Part::Markdown { blocks, act } => self.markdown(ui, id, blocks, act.as_ref(), r),
            Part::Remark(m) => self.remark(ui, id, m, r),
            Part::Map { boxes, path, label, front } => self.map(ui, id, boxes, path, label, *front, r),
            Part::Bars { bars, most, scales } => self.bars(ui, id, bars, *most, scales, r),
            Part::Heat { rows, columns, cells, said, most } => self.heat(ui, id, rows, columns, cells, said, *most, r),
            Part::Code { text, label } => self.code(ui, id, text, label, r),
            Part::Appearance { act, search, add, title, lines, menu } => self.appearance(ui, glass, id, act, search, add, title, lines, menu, r),
            Part::LookSample { search, button, title, lines, menu } => self.sample(ui, search, button, title, lines, menu, r),
            Part::TextSample { text, size, font, edge, colour, back, strength } => self.caption(ui, id, text, *size, *font, *edge, colour, back, *strength, r),
            Part::Own { name } => (self.kitchen.own)(ui, r, *name),
        }
    }

    /// Which places are in, and in what order. A row is pressed to put it in or take it out; one that is in is dragged by its grip (or moved with Alt and an arrow
    /// key), and the others make way.
    fn arrange(&mut self, ui: &mut Ui, id: Id, rows: &[Arranged], flip: &Act, shift: &Act, r: Rect) -> f32 {
        const HIGH: f32 = 54.0;
        let k = self.k.clone();
        let base: Vec<String> = rows.iter().map(|a| a.id.clone()).collect();
        let chosen = rows.iter().filter(|a| a.on).count();
        let mut s = self.desk.arranging.remove(&id).filter(|s| s.base == base).unwrap_or_else(|| Arranging { base: base.clone(), order: base.clone(), held: None });
        let mut send = None;
        for a in rows {
            let row = id.with(&a.id);
            let Some(at) = s.order.iter().position(|i| *i == a.id) else { continue };
            let pointer = ui.input(|i| i.pointer.interact_pos());
            let lifted = s.held.as_ref().filter(|h| h.0 == a.id).map(|h| h.1);
            let y = match (lifted, pointer) {
                (Some(grab), Some(p)) => (p.y - grab - r.top()).clamp(0.0, chosen.saturating_sub(1) as f32 * HIGH),
                _ => ui.ctx().animate_value_with_time(row.with("at"), at as f32 * HIGH, if kit::calm() { 0.0 } else { 0.15 }),
            };
            if lifted.is_some() { ui.ctx().animate_value_with_time(row.with("at"), y, 0.0); }
            let whole = Rect::from_min_size(pos2(r.left(), r.top() + y), vec2(r.width(), HIGH));
            if lifted.is_some() { kit::fill(ui.painter(), whole, k.l.card.min(14.0), see(k.p.fg, 0.1)); }
            let free = !a.fixed && !a.full;
            let press = Rect::from_min_size(whole.min, vec2(whole.width() - 44.0, HIGH));
            let q = ui.interact(press, row, if free { Sense::click() } else { Sense::focusable_noninteractive() });
            q.widget_info(|| egui::WidgetInfo::selected(egui::Role::CheckBox, free, a.on, &a.label));
            kit::ring(ui, &k, &q, press, k.l.card.min(14.0));
            if free && q.clicked() { self.desk.use_(flip, json!(a.id)); }
            let faint = |c: Color32| if a.full { see(c, 0.45) } else { c };
            let ink = faint(if a.on { k.p.fg } else { k.p.muted });
            let mid = whole.center().y;
            if let Some(i) = icons::of(&self.kitchen, a.icon) { ic::draw(ui.painter(), i, Rect::from_center_size(pos2(whole.left() + 23.0, mid), Vec2::splat(22.0)), ink); }
            kit::text(ui.painter(), pos2(whole.left() + 48.0, mid), Align2::LEFT_CENTER, &a.label, 15.0, 450.0, ink, whole.width() - 130.0);
            if !a.on { continue; }
            ic::draw(ui.painter(), ic::CHECK, Rect::from_center_size(pos2(whole.right() - 60.0, mid), Vec2::splat(20.0)), if a.fixed { k.p.muted } else { k.p.accent });
            let grip = Rect::from_center_size(pos2(whole.right() - 22.0, mid), Vec2::splat(44.0));
            let g = kit::named(ui, grip, row.with("grip"), &self.kitchen.words.move_it.replace("{}", &a.label), None, Sense::click_and_drag()).on_hover_cursor(egui::CursorIcon::Grab);
            kit::ring(ui, &k, &g, grip, 12.0);
            ic::draw(ui.painter(), ic::GRIP, Rect::from_center_size(grip.center(), Vec2::splat(20.0)), faint(k.p.muted));
            if g.drag_started() && let Some(p) = pointer { s.held = Some((a.id.clone(), p.y - whole.top())); }
            if let (Some(grab), Some(p)) = (lifted, pointer) {
                let to = (((p.y - grab - r.top()) / HIGH).round().max(0.0) as usize).min(chosen - 1);
                if to != at { let moved = s.order.remove(at); s.order.insert(to, moved); ui.ctx().request_repaint(); }
            }
            if g.drag_stopped() {
                s.held = None;
                if let Some(to) = s.order.iter().position(|i| *i == a.id) && Some(to) != base.iter().position(|i| *i == a.id) { send = Some((a.id.clone(), to)); }
            }
            if q.has_focus() || g.has_focus() {
                let up = ui.input_mut(|i| i.consume_key(egui::Modifiers::ALT, egui::Key::ArrowUp));
                let down = ui.input_mut(|i| i.consume_key(egui::Modifiers::ALT, egui::Key::ArrowDown));
                let to = if up && at > 0 { Some(at - 1) } else if down && at + 1 < chosen { Some(at + 1) } else { None };
                if let Some(to) = to { let moved = s.order.remove(at); s.order.insert(to, moved); send = Some((a.id.clone(), to)); }
            }
        }
        if let Some((row, to)) = send { self.desk.use_(shift, json!({ "id": row, "to": to })); }
        self.desk.arranging.insert(id, s);
        rows.len() as f32 * HIGH
    }

    /// A month: its name between two arrows, the days of the week over seven columns, and a round button for each day.
    #[allow(clippy::too_many_arguments)]
    fn calendar(&mut self, ui: &mut Ui, id: Id, title: &str, heads: &[String], days: &[Day], turns: [(&Act, &String); 2], r: Rect) -> f32 {
        const TOP: f32 = 44.0;
        const HEADS: f32 = 24.0;
        const ROW: f32 = 44.0;
        let k = self.k.clone();
        let wide = r.width().min(420.0);
        let left = r.center().x - wide / 2.0;
        let each = wide / 7.0;
        for (i, ((act, name), icon)) in turns.into_iter().zip([ic::LEFT, ic::RIGHT]).enumerate() {
            let x = if i == 0 { left + each / 2.0 } else { left + wide - each / 2.0 };
            if kit::key(ui, &k, pos2(x, r.top() + TOP / 2.0), 40.0, icon, name, false, true).clicked() { self.desk.use_(act, Value::Null); }
        }
        kit::text(ui.painter(), pos2(r.center().x, r.top() + TOP / 2.0), Align2::CENTER_CENTER, title, 16.0, 600.0, k.p.fg, wide - 2.0 * each);
        for (i, head) in heads.iter().enumerate() { kit::text(ui.painter(), pos2(left + each * (i as f32 + 0.5), r.top() + TOP + HEADS / 2.0), Align2::CENTER_CENTER, head, 12.0, 550.0, k.p.muted, each); }
        for (i, d) in days.iter().enumerate() {
            if d.label.is_empty() { continue; }
            let mid = pos2(left + each * ((i % 7) as f32 + 0.5), r.top() + TOP + HEADS + ROW * ((i / 7) as f32 + 0.5));
            let spot = Rect::from_center_size(mid, Vec2::splat(each.min(40.0)));
            let round = spot.width() / 2.0;
            if d.on { ui.painter().circle_filled(mid, round, k.p.accent); } else if d.today { ui.painter().circle_stroke(mid, round - 1.0, Stroke::new(1.5, k.p.accent)); }
            if let Some(a) = &d.act {
                let q = kit::named(ui, spot, id.with(("day", i)), &d.said, Some(d.on), Sense::click());
                if !d.on { kit::glow(ui, &k, &q, spot, round); }
                kit::ring(ui, &k, &q, spot, round);
                if q.clicked() { self.desk.use_(a, Value::Null); }
            }
            kit::text(ui.painter(), mid, Align2::CENTER_CENTER, &d.label, 15.0, if d.on || d.today { 650.0 } else { 450.0 }, if d.on { k.p.accent_ink } else { k.p.fg }, each);
        }
        TOP + HEADS + ROW * days.len().div_ceil(7) as f32
    }

    fn filled(&self, ui: &Ui, r: Rect, share: f32, faint: bool) {
        if faint { kit::fill(ui.painter(), r, r.height() / 2.0, see(self.k.p.fg, 0.1)); }
        if share > 0.0 { kit::fill(ui.painter(), Rect::from_min_size(r.min, vec2((r.width() * share).max(r.height()), r.height())), r.height() / 2.0, self.k.p.accent); }
    }

    /// Something to type in, with its name over what is in it. Answers its height and the text.
    pub(crate) fn input(&mut self, ui: &mut Ui, id: Id, f: &Input, r: Rect) -> (f32, String) {
        let k = self.k.clone();
        let held = self.desk.fields.entry(f.id.clone()).or_insert_with(|| (f.text.clone(), f.text.clone()));
        // the core put something else in it
        if held.0 != f.text { *held = (f.text.clone(), f.text.clone()); }
        let mut text = held.1.clone();
        let high = if f.lines <= 1 { 56.0 } else { 30.0 + f.lines as f32 * 22.0 };
        let t = Rect::from_min_size(r.min, vec2(r.width(), high));
        let edit = id.with("edit");
        let focus = ui.memory(|m| m.has_focus(edit));
        kit::fill(ui.painter(), t, k.l.field, see(k.p.raised, 0.5));
        kit::rim(ui.painter(), t, k.l.field, if focus { 2.0 } else { 1.0 }, |_| if focus { k.p.accent } else { k.edge(0.16) });
        kit::text(ui.painter(), pos2(t.left() + 14.0, t.top() + 14.0), Align2::LEFT_CENTER, &f.label, 12.0, 450.0, if focus { k.p.accent } else { k.p.muted }, t.width() - 28.0);
        let inside = Rect::from_min_max(pos2(t.left() + 14.0, t.top() + 26.0), pos2(t.right() - 14.0, t.bottom() - 6.0));
        let secret = f.kind == Typing::Secret && !focus;
        let edit_box = if f.lines <= 1 { egui::TextEdit::singleline(&mut text).password(secret) } else { egui::TextEdit::multiline(&mut text).desired_rows(f.lines as usize) };
        let q = ui.put(inside, edit_box.id(edit).font(egui::FontId::proportional(15.0)).frame(egui::Frame::NONE).desired_width(inside.width()).margin(egui::Margin::ZERO));
        let (label, now) = (f.label.clone(), text.clone());
        q.widget_info(|| egui::WidgetInfo { label: Some(label.clone()), ..egui::WidgetInfo::text_edit(true, &now, &now, "") });
        let gone = q.lost_focus();
        ui.data_mut(|d| d.insert_temp(id.with("left"), gone));
        if let Some(held) = self.desk.fields.get_mut(&f.id) { held.1.clone_from(&text); }
        (high, text)
    }

    pub(crate) fn button_wide(&self, ui: &Ui, b: &Button) -> f32 { 40.0 + if b.icon.is_some() { 24.0 } else { 0.0 } + ui.painter().layout_job(kit::job(&b.label, 14.0, 600.0, self.k.p.fg, 400.0)).size().x }
    pub(crate) fn button(&mut self, ui: &Ui, id: Id, b: &Button, r: Rect) { self.button_with(ui, id, b, r, Value::Null); }
    fn button_with(&mut self, ui: &Ui, id: Id, b: &Button, r: Rect, value: Value) {
        let icon = b.icon.and_then(|i| icons::of(&self.kitchen, i));
        if kit::button_in(ui, &self.k, r, id, &b.label, icon, b.tone == Tone::Strong, b.tone == Tone::Bad, b.enabled).clicked() { self.desk.use_(&b.act, value); }
    }

    /// A key that ends at `end`. With a word it stands beside its icon; with a menu it opens that. Answers where it starts.
    #[allow(clippy::too_many_arguments)]
    pub(crate) fn key(&mut self, ui: &mut Ui, id: Id, key: &Key, end: f32, middle: f32, size: f32, bare: bool) -> f32 {
        let k = self.k.clone();
        let Some(icon) = icons::of(&self.kitchen, key.icon) else { return end };
        let wide = if key.word.is_empty() { size } else { kit::chip_wide(ui.painter(), &k, &key.word, true) };
        let r = Rect::from_center_size(pos2(end - wide / 2.0, middle), vec2(wide, if key.word.is_empty() { size } else { 38.0 }));
        let mut own = ui.new_child(UiBuilder::new().id_salt(id).max_rect(r));
        if !key.enabled { own.disable(); own.multiply_opacity(0.45); }
        let ui = &mut own;
        let q = if self.became_menu(id) {
            // heard still, and not painted: it would show through the menu's corner
            kit::press(ui, r, if key.word.is_empty() { ui.scope_id().with(("key", key.label.as_str())) } else { id }, &key.label)
        } else if !key.word.is_empty() {
            kit::chip(ui, &k, r, id, &key.word, Some(icon), key.on)
        } else if key.bad && !key.on {
            let q = kit::press(ui, r, id, &key.label);
            kit::glow(ui, &k, &q, r, size / 2.0);
            ic::draw(ui.painter(), icon, Rect::from_center_size(r.center(), Vec2::splat(size * 0.46)), k.p.bad);
            kit::ring(ui, &k, &q, r, size / 2.0);
            q
        } else {
            kit::key(ui, &k, r.center(), size, icon, &key.label, key.on, bare)
        };
        let pressed = q.clicked();
        if !key.menu.is_empty() {
            self.menu_of(ui, id, &key.menu, r, key.word.is_empty().then_some(icon), pressed);
            if let Some(m) = self.menu.as_mut().filter(|m| m.id == id) { m.tinted = key.on && !bare; }
        }
        else if pressed && let Some(a) = &key.act { self.desk.use_(a, Value::Null); }
        r.left()
    }

    fn amount_words(a: &Amount) -> String { format!("{} {}", a.text, a.unit).trim().to_owned() }
    fn amount_wide(&self, ui: &Ui, a: &Amount) -> f32 { 76.0 + (ui.painter().layout_job(kit::job(&Self::amount_words(a), 15.0, 600.0, self.k.p.fg, 300.0)).size().x + 12.0).max(40.0) }
    /// Less, the number (pressed, it can be typed), more. `at`: its left end, half way down.
    fn amount(&mut self, ui: &mut Ui, id: Id, a: &Amount, at: egui::Pos2) {
        let k = self.k.clone();
        let wide = self.amount_wide(ui, a);
        for (x, icon, act, name) in [(at.x + 19.0, ic::MINUS, &a.less, self.kitchen.words.less.replace("{}", &a.of)), (at.x + wide - 19.0, ic::PLUS, &a.more, self.kitchen.words.more.replace("{}", &a.of))] {
            let mut own = ui.new_child(UiBuilder::new().id_salt(id.with(&name)));
            if act.is_none() { own.disable(); own.multiply_opacity(0.35); }
            if kit::key(&own, &k, pos2(x, at.y), 38.0, icon, &name, false, false).clicked() && let Some(act) = act { self.desk.use_(act, Value::Null); }
        }
        let room = Rect::from_min_max(pos2(at.x + 40.0, at.y - 16.0), pos2(at.x + wide - 40.0, at.y + 16.0));
        if let Some((_, text)) = self.desk.typing.as_mut().filter(|t| t.0 == id) {
            let q = ui.put(room, egui::TextEdit::singleline(text).id(id.with("typed")).font(egui::FontId::proportional(15.0)).align(egui::Align2::CENTER_CENTER));
            if q.lost_focus() {
                let (done, text) = (ui.input(|i| i.key_pressed(egui::Key::Enter)), text.clone());
                if done && let Some(set) = &a.set { self.desk.use_(set, json!(text)); }
                self.desk.typing = None;
            } else { q.request_focus(); }
            return;
        }
        kit::text(ui.painter(), room.center(), Align2::CENTER_CENTER, &Self::amount_words(a), 15.0, 600.0, k.p.fg, room.width() + 4.0);
        if a.set.is_some() && kit::press(ui, room, id.with("number"), &a.of).clicked() { self.desk.typing = Some((id, a.text.clone())); }
    }

    /// The one row of every list. `edge`: it stands on the page with a ground of its own, and whether it is the first and the last of its list.
    pub(crate) fn line(&mut self, ui: &mut Ui, id: Id, l: &Line, r: Rect, edge: Option<(bool, bool)>) -> f32 {
        let k = self.k.clone();
        let fade = if l.dim { 0.5 } else { 1.0 };
        // pulled aside: everything of the row is drawn that far over, and the finger is still heard where the row stands
        let off = self.swiping.as_ref().filter(|s| s.id == id).map_or(0.0, |s| s.x);
        let stands = r;
        let r = r.translate(vec2(off, 0.0));
        let mut left = r.left() + match (edge, &l.picture) { (None, _) => 2.0, (Some(_), Some(_)) => 8.0, _ => 14.0 };
        let mut own = ui.new_child(UiBuilder::new().id_salt(id).max_rect(Rect::from_min_max(r.min, pos2(r.right(), r.top() + 400.0))));
        let ui = &mut own;

        // what stands at its end, and whether that leaves the words no room
        let below = l.buttons.len() + l.keys.len() + if l.amount.is_some() { 3 } else { 0 } + usize::from(!l.value.is_empty()) > 4;
        let value = ui.painter().layout_job(kit::job(&l.value, 14.0, 550.0, if l.mark == Mark::Accent { k.p.accent } else { k.p.muted }, r.width() * 0.4));
        let value_wide = if l.value.is_empty() { 0.0 } else { value.size().x + 20.0 };
        let dots = (!l.menu.is_empty() || l.menu_act.is_some()) && l.value.is_empty() && l.amount.is_none() && l.buttons.is_empty() && l.keys.is_empty();
        let ends = l.amount.as_ref().map_or(0.0, |a| self.amount_wide(ui, a)) + l.buttons.iter().map(|b| self.button_wide(ui, b) + 8.0).sum::<f32>() + l.keys.iter().map(|x| if x.word.is_empty() { 40.0 } else { kit::chip_wide(ui.painter(), &k, &x.word, true) }).sum::<f32>();
        let rating = l.rating.as_ref().map(|x| (x, self.rating_wide(ui, x)));
        let rating_wide = rating.map_or(0.0, |x| x.1 + 8.0);
        let movable = std::mem::take(&mut self.movable);
        let grip_wide = if movable { 40.0 } else { 0.0 };
        let right = r.right() - 4.0 - grip_wide - rating_wide - value_wide - if below { 0.0 } else { ends } - if dots { 40.0 } else { 0.0 };

        let tick = l.ticked.map(|t| { let at = left; left += 34.0; (at, t) });
        let rank = (!l.rank.is_empty() || l.playing.is_some() && l.picture.is_none()).then(|| { let at = left; left += 26.0; at });
        let mark = colour(&k, l.mark).filter(|_| l.mark != Mark::Accent).map(|c| { let at = left; left += 22.0; (at, c) });
        let picture = l.picture.as_ref().map(|p| { let small = if edge.is_some() { 48.0 } else { 38.0 }; let size = if p.round { Vec2::splat(small) } else { match p.shape { Cut::Square => Vec2::splat(small), Cut::Tall => vec2(small * 9.0 / 12.0, small * 4.0 / 3.0), cut => { let w: f32 = match (cut, edge.is_some()) { (Cut::Wide, true) => 160.0, (Cut::Wide, false) => 128.0, (_, true) => 116.0, _ => 76.0 }; vec2(w.min(r.width() * 0.42), w.min(r.width() * 0.42) * 9.0 / 16.0) } } }; let at = left; left += size.x + 12.0; (at, p, size) });
        let icon = l.icon.and_then(|i| icons::of(&self.kitchen, i)).map(|i| { let at = left; left += 28.0; (at, i) });

        let room = (right - left).max(24.0);
        let beside = l.long && !l.note.is_empty() && l.ticked.is_some();
        let ink = see(k.p.fg, fade);
        let badge = (!l.badge.is_empty()).then(|| ui.painter().layout_job(kit::job(&l.badge, 11.0, 650.0, k.p.accent_ink, 80.0)));
        let badge_wide = badge.as_ref().map_or(0.0, |g| g.size().x + 24.0);
        let mut job = LayoutJob::default();
        let part = |t: &str, weight: f32, ink: Color32| { let mut f = kit::job(t, 16.0, weight, ink, room).sections.remove(0).format; if l.ticked == Some(true) { f.strikethrough = Stroke::new(1.0, see(k.p.fg, 0.6)); } (t.to_owned(), f) };
        if !l.lead.is_empty() { let (t, f) = part(&format!("{} ", l.lead), 700.0, ink); job.append(&t, 0.0, f); }
        let (t, f) = part(&l.title, if l.long { 450.0 } else { 550.0 }, if l.playing.is_some() { see(k.p.accent, fade) } else { ink }); job.append(&t, 0.0, f);
        if beside { let (t, f) = part(&format!(", {}", l.note), 450.0, see(k.p.muted, fade)); job.append(&t, 0.0, f); }
        job.wrap = egui::text::TextWrapping { max_width: (room - badge_wide).max(24.0), max_rows: if l.long { 6 } else if l.amount.is_some() || l.picture.is_some() { 2 } else { 1 }, break_anywhere: !l.long && l.picture.is_none(), overflow_character: Some('…') };
        let title = ui.painter().layout_job(job);
        let note = (!l.note.is_empty() && !beside).then(|| ui.painter().layout_job(wrapped(&l.note, 12.0, 450.0, see(k.p.muted, fade), room, if l.long { 3 } else if l.picture.is_some() { 2 } else { 1 })));
        let words = title.size().y + note.as_ref().map_or(0.0, |g| g.size().y + 2.0) + if l.share.is_some() { 8.0 } else { 0.0 };
        let pad = if l.long { 11.0 } else { 6.0 };
        let top_row = (words + pad * 2.0).max(picture.as_ref().map_or(0.0, |p| p.2.y + 10.0)).max(if edge.is_some() { 52.0 } else { 46.0 });
        let high = top_row + if below { 46.0 } else { 0.0 };
        let row = Rect::from_min_size(r.min, vec2(r.width(), high));
        let place = Rect::from_min_size(stands.min, vec2(stands.width(), high));

        // the row hears first, so that what lies on it is in front of it
        let holds = !l.menu.is_empty() || l.menu_act.is_some();
        let swipes = l.swipe_right.is_some() || l.swipe_left.is_some();
        let pressable = l.act.is_some() || holds || swipes;
        let q = pressable.then(|| kit::named(ui, place, id.with("row"), &l.title, l.ticked, Sense::click()));
        if swipes && let Some(q) = &q { self.swipe(ui, id, l, place, q.is_pointer_button_down_on()); }
        if off != 0.0 { self.under(ui, l, place, off); ui.set_clip_rect(ui.clip_rect().intersect(place.expand2(vec2(0.0, 4.0)))); }
        // the light and the focus ring have the row's own corners
        let ends = edge.map_or((12.0, 12.0), |(first, last)| (if first { k.l.card } else { 5.0 }, if last { k.l.card } else { 5.0 }));
        if edge.is_some() {
            let (a, b) = ends;
            let round = CornerRadius { nw: a as u8, ne: a as u8, sw: b as u8, se: b as u8 };
            ui.painter().rect(row, round, k.l.card_fill, if k.l.glass { Stroke::new(1.0, k.edge(0.09)) } else { k.l.card_line.map_or(Stroke::NONE, |c| Stroke::new(1.0, c)) }, StrokeKind::Inside);
        }
        if let Some(q) = &q { kit::glow_ends(ui, &k, q, row, ends); kit::ring_ends(ui, &k, q, row, ends); }

        let mid = r.top() + top_row / 2.0;
        if let Some((at, on)) = tick {
            tick_box(ui.painter(), &k, pos2(at + 11.0, mid), on);
        }
        if let Some(at) = rank {
            match l.playing {
                Some(on) => self.playing_sign(ui, id.with("playing"), on, pos2(at + 8.0, mid)),
                None => { kit::text(ui.painter(), pos2(at, mid), Align2::LEFT_CENTER, &l.rank, 14.0, 550.0, k.p.muted, 24.0); }
            }
        }
        // a full dot is known, a ring is a guess
        if let Some((at, c)) = mark { let m = pos2(at + 5.0, mid); if l.guess { ui.painter().circle_stroke(m, 4.0, Stroke::new(2.0, c)); } else { ui.painter().circle_filled(m, 5.0, c); } }
        if let Some((at, p, size)) = picture {
            let spot = Rect::from_min_size(pos2(at, mid - size.y / 2.0), size);
            // the corner goes with the size: what suits a wide picture is a blob on a small cover
            self.picture(ui, p, spot, (size.y * 0.12).min((k.l.card - 6.0).clamp(4.0, 12.0)));
            if let Some(on) = l.playing.filter(|_| rank.is_none()) {
                ui.painter().rect_filled(spot, (k.l.card - 6.0).clamp(4.0, 12.0), Color32::from_black_alpha(130));
                self.playing_sign(ui, id.with("playing"), on, spot.center());
            }
        }
        if let Some((at, i)) = icon { ic::draw(ui.painter(), i, Rect::from_center_size(pos2(at + 9.0, mid), Vec2::splat(18.0)), k.p.accent); }

        let mut y = mid - words / 2.0;
        let title_size = title.size();
        // a row that does nothing when pressed can be selected and copied
        let text = |ui: &Ui, name: &str, pos: egui::Pos2, g: std::sync::Arc<egui::Galley>, ink: Color32| {
            if pressable { ui.painter().galley(pos, g, ink); return; }
            let q = ui.interact(Rect::from_min_size(pos, g.size()), id.with(name), Sense::click_and_drag());
            LabelSelectionState::label_text_selection(ui, &q, pos, g, ink, Stroke::NONE);
        };
        text(ui, "title", pos2(left, y), title, ink);
        if let Some(g) = badge {
            let t = Rect::from_min_size(pos2(left + title_size.x + 8.0, y), vec2(g.size().x + 16.0, 18.0));
            kit::fill(ui.painter(), t, 9.0, k.p.accent);
            ui.painter().galley(t.center() - g.size() / 2.0, g, k.p.accent_ink);
        }
        y += title_size.y;
        if let Some(g) = note { y += 2.0; let h = g.size().y; text(ui, "note", pos2(left, y), g, k.p.muted); y += h; }
        if let Some(share) = l.share { self.filled(ui, Rect::from_min_size(pos2(left, y + 4.0), vec2(room, 4.0)), share.clamp(0.0, 1.0) as f32, false); }

        if !l.value.is_empty() { ui.painter().galley(pos2(right + 10.0, mid - value.size().y / 2.0), value, k.p.muted); }
        if let Some((x, w)) = rating { self.rating(ui, id.with("rating"), x, pos2(right + value_wide + 4.0 + w / 2.0, mid)); }
        let end_mid = if below { r.top() + top_row + 19.0 } else { mid };
        let mut end = r.right() - 4.0 - grip_wide;
        for (i, key) in l.keys.iter().enumerate().rev() { end = self.key(ui, id.with(("key", i)), key, end, end_mid, 40.0, true); }
        for (i, b) in l.buttons.iter().enumerate().rev() { let w = self.button_wide(ui, b); self.button(ui, id.with(("button", i)), b, Rect::from_min_size(pos2(end - w, end_mid - 20.0), vec2(w, 40.0))); end -= w + 8.0; }
        if let Some(a) = &l.amount { let w = self.amount_wide(ui, a); self.amount(ui, id.with("amount"), a, pos2(end - w, end_mid)); }
        let mut dotted = false;
        if dots {
            let name = self.kitchen.words.change.replace("{}", &l.title);
            let t = Rect::from_center_size(pos2(r.right() - 24.0 - grip_wide, mid), Vec2::splat(40.0));
            dotted = kit::key(ui, &k, t.center(), 40.0, ic::MORE, &name, false, true).clicked();
            self.menu_for(ui, id.with("menu"), &l.menu, l.menu_act.as_ref(), t, Some(ic::MORE), dotted);
        }
        if movable {
            let grip = Rect::from_center_size(pos2(r.right() - 24.0, mid), Vec2::splat(40.0));
            let g = kit::named(ui, grip, id.with("grip"), &self.kitchen.words.move_it.replace("{}", &l.title), None, Sense::click_and_drag()).on_hover_cursor(egui::CursorIcon::Grab);
            kit::ring(ui, &k, &g, grip, 12.0);
            ic::draw(ui.painter(), ic::GRIP, Rect::from_center_size(grip.center(), Vec2::splat(20.0)), k.p.muted);
            self.gripped = Some(g);
        }
        if let Some(q) = q {
            if holds && !dotted && (q.secondary_clicked() || q.long_touched()) && let Some(p) = q.interact_pointer_pos() { self.menu_for(ui, id.with("menu"), &l.menu, l.menu_act.as_ref(), Rect::from_center_size(p, Vec2::splat(42.0)), None, true); }
            else if holds && !dots { self.menu_for(ui, id.with("menu"), &l.menu, l.menu_act.as_ref(), row, None, false); }
            if q.clicked() && let Some(a) = &l.act { self.desk.use_(a, Value::Null); }
            // the keyboard's way to the menu
            if holds && q.has_focus() && ui.input_mut(|i| i.consume_key(egui::Modifiers::SHIFT, egui::Key::F10)) { self.menu_for(ui, id.with("menu"), &l.menu, l.menu_act.as_ref(), row, None, true); }
            // tabbed to: brought into sight, with what is around it
            if q.gained_focus() { ui.scroll_to_rect(row.expand(90.0), None); }
        }
        high
    }
}

/// A row pulled aside. `from`: where the finger came down, while it is down. `level`: it went sideways rather than up or down, once that is known.
pub(crate) struct Swiping { pub id: Id, pub x: f32, from: Option<egui::Pos2>, level: Option<bool>, gone: Option<(f32, f64)> }
/// How far a row is pulled before letting go does it.
const FAR: f32 = 84.0;

impl Painter {
    /// Follows the finger by itself, not through a drag of the row's own: that would take an up and down one from the page.
    fn swipe(&mut self, ui: &Ui, id: Id, l: &Line, place: Rect, down_on: bool) {
        let (pos, down, pressed, fast, now, dt) = ui.input(|i| (i.pointer.interact_pos(), i.pointer.primary_down(), i.pointer.primary_pressed(), i.pointer.velocity().x, i.time, i.stable_dt.min(0.05)));
        if down_on && pressed && self.swiping.as_ref().is_none_or(|s| s.from.is_none()) { self.swiping = Some(Swiping { id, x: 0.0, from: pos, level: None, gone: None }); }
        let Some(mut s) = self.swiping.take() else { return };
        if s.id != id { self.swiping = Some(s); return }
        match (s.from, down) {
            (Some(from), true) => {
                if let Some(at) = pos {
                    let d = at - from;
                    if s.level.is_none() && d.length() > 8.0 { s.level = Some(d.x.abs() > d.y.abs() * 1.2); }
                    if s.level == Some(true) {
                        // a side with nothing on it gives a little and no more
                        let there = if d.x > 0.0 { &l.swipe_right } else { &l.swipe_left };
                        s.x = if there.is_some() { d.x } else { d.x * 0.25 };
                        ui.ctx().set_cursor_icon(egui::CursorIcon::Grabbing);
                    }
                }
            }
            (Some(_), false) => {
                s.from = None;
                let there = if s.x > 0.0 { &l.swipe_right } else { &l.swipe_left };
                let flung = fast.abs() > 900.0 && fast * s.x > 0.0 && s.x.abs() > FAR * 0.4;
                if let Some(w) = there.as_ref().filter(|_| s.x.abs() > FAR || flung) {
                    self.desk.use_(&w.act, Value::Null);
                    if w.leaves { s.gone = Some((s.x.signum(), now + 0.5)); }
                }
            }
            (None, _) => match s.gone {
                // off the side until the core has taken it away; one that is still here then comes back
                Some((side, until)) if now < until => s.x += (side * place.width() - s.x) * (dt * 18.0).min(1.0),
                _ => { s.gone = None; s.x -= s.x * (dt * 14.0).min(1.0); }
            },
        }
        if s.from.is_none() && s.gone.is_none() && s.x.abs() < 0.5 { return }
        ui.ctx().request_repaint();
        self.swiping = Some(s);
    }

    /// What lies under the row, in the strip it has left uncovered.
    fn under(&self, ui: &Ui, l: &Line, place: Rect, off: f32) {
        let k = &self.k;
        let Some(w) = (if off > 0.0 { &l.swipe_right } else { &l.swipe_left }) else { return };
        let strip = if off > 0.0 { Rect::from_min_max(place.min, pos2(place.left() + off.min(place.width()), place.bottom())) } else { Rect::from_min_max(pos2(place.right() + off.max(-place.width()), place.top()), place.max) };
        let armed = off.abs() > FAR;
        let ink = if w.bad { k.p.bad } else { k.p.accent };
        let p = ui.painter().with_clip_rect(ui.clip_rect().intersect(strip));
        kit::fill(&p, place, k.l.card.min(12.0), see(ink, if armed { 0.24 } else { 0.10 }));
        let at = pos2(if off > 0.0 { place.left() + FAR / 2.0 } else { place.right() - FAR / 2.0 }, place.center().y);
        let grow = (off.abs() / FAR).min(1.0) * if armed { 1.0 } else { 0.86 };
        let disc = at - vec2(0.0, 8.0);
        if armed { p.circle_filled(disc, 16.0, ink); }
        let on = if !armed { ink } else if w.bad { Color32::WHITE } else { k.p.accent_ink };
        if let Some(i) = icons::of(&self.kitchen, w.icon) { ic::draw(&p, i, Rect::from_center_size(disc, Vec2::splat(19.0 * grow)), on); }
        kit::text(&p, at + vec2(0.0, 16.0), Align2::CENTER_CENTER, &w.word, 11.0, 650.0, ink, FAR);
    }
}

/// How wide a picture cut like this is for its height; `usual` where the place has its own.
pub(crate) fn ratio(cut: Cut, usual: f32) -> f32 { match cut { Cut::Usual => usual, Cut::Square => 1.0, Cut::Wide => 16.0 / 9.0, Cut::Tall => 9.0 / 16.0 } }

impl Painter {
    /// A large picture with what is said of the thing beside it, or under it where the page is narrow.
    fn header(&mut self, ui: &mut Ui, id: Id, h: &Header, r: Rect) -> f32 {
        let k = self.k.clone();
        let beside = r.width() >= 560.0;
        let side = if beside { 200.0 } else { (r.width() * 0.6).min(220.0) };
        let tall = side / ratio(h.picture.shape, 1.0).max(1.0);
        let pic = Rect::from_min_size(pos2(if beside { r.left() } else { r.center().x - side / 2.0 }, r.top()), vec2(side, tall));
        self.picture(ui, &h.picture, pic, k.l.card.min(16.0));
        let (x, w, mut y) = if beside { (pic.right() + 20.0, r.width() - side - 20.0, r.top() + 8.0) } else { (r.left(), r.width(), pic.bottom() + 14.0) };
        y += self.paragraph(ui, id.with("title"), pos2(x, y), &h.title, 28.0, 750.0, k.p.fg, w) + 6.0;
        if !h.by.is_empty() {
            match &h.open {
                None => y += self.paragraph(ui, id.with("by"), pos2(x, y), &h.by, 16.0, 600.0, k.p.fg, w) + 4.0,
                Some(act) => {
                    let g = ui.painter().layout_job(kit::job(&h.by, 16.0, 600.0, k.p.accent, w));
                    let at = Rect::from_min_size(pos2(x, y), g.size());
                    let q = kit::named(ui, at, id.with("by"), &h.by, None, Sense::click());
                    ui.painter().galley(at.min, g, k.p.accent);
                    kit::ring(ui, &k, &q, at, 6.0);
                    if q.clicked() { self.desk.use_(act, Value::Null); }
                    y += at.height() + 4.0;
                }
            }
        }
        if !h.facts.is_empty() { y += self.paragraph(ui, id.with("facts"), pos2(x, y), &h.facts, 13.0, 450.0, k.p.muted, w) + 8.0; }
        if let Some(rating) = &h.rating { let wide = self.rating_wide(ui, rating); self.rating(ui, id.with("rating"), rating, pos2(x + wide / 2.0, y + 12.0)); y += 32.0; }
        // the buttons, then the keys, on as many lines as they need
        let mut at = x;
        if !h.buttons.is_empty() || !h.keys.is_empty() {
            y += 6.0;
            for (i, b) in h.buttons.iter().enumerate() {
                let wide = self.button_wide(ui, b);
                if at > x && at + wide > x + w { at = x; y += 52.0; }
                self.button(ui, id.with(("button", i)), b, Rect::from_min_size(pos2(at, y), vec2(wide, 44.0)));
                at += wide + 8.0;
            }
            for (i, key) in h.keys.iter().enumerate() {
                let wide = if key.word.is_empty() { 44.0 } else { kit::chip_wide(ui.painter(), &k, &key.word, true) };
                if at > x && at + wide > x + w { at = x; y += 52.0; }
                self.key(ui, id.with(("key", i)), key, at + wide, y + 22.0, 44.0, false);
                at += wide + 8.0;
            }
            y += 44.0;
        }
        y.max(pic.bottom()) - r.top() + 4.0
    }

    /// Three bars for what is playing, two for what is paused.
    fn playing_sign(&self, ui: &Ui, id: Id, on: bool, at: egui::Pos2) {
        let ink = self.k.p.accent;
        let bars: &[(f32, f32)] = if on { &[(-5.0, 9.0), (0.0, 15.0), (5.0, 11.0)] } else { &[(-3.5, 13.0), (3.5, 13.0)] };
        for (x, high) in bars { kit::fill(ui.painter(), Rect::from_center_size(at + vec2(*x, 0.0), vec2(3.0, *high)), 1.5, ink); }
        let words = &self.kitchen.words;
        let name = if on { &words.playing } else { &words.paused };
        ui.interact(Rect::from_center_size(at, Vec2::splat(18.0)), id, Sense::hover()).widget_info(|| egui::WidgetInfo::labeled(egui::Role::Image, true, name));
    }
    fn rating_words(&self, ui: &Ui, x: &Rating) -> [std::sync::Arc<egui::Galley>; 3] {
        let k = &self.k;
        let lay = |t: &str, size: f32, weight: f32, ink: Color32| ui.painter().layout_job(kit::job(t, size, weight, ink, 90.0));
        [lay(&x.number, 13.0, 700.0, k.p.fg), lay(&x.count, 11.0, 500.0, k.p.muted), lay(&x.word, 10.0, 700.0, k.p.muted)]
    }
    pub(crate) fn rating_wide(&self, ui: &Ui, x: &Rating) -> f32 { 30.0 + self.rating_words(ui, x).iter().filter(|g| !g.text().is_empty()).map(|g| g.size().x + 4.0).sum::<f32>() }
    /// A star in the colour of its band, then the number, the count and the word.
    pub(crate) fn rating(&self, ui: &Ui, id: Id, x: &Rating, middle: egui::Pos2) {
        let k = &self.k;
        let wide = self.rating_wide(ui, x);
        let r = Rect::from_center_size(middle, vec2(wide, 24.0));
        kit::fill(ui.painter(), r, 12.0, see(k.p.fg, 0.07));
        let ink = match x.band { Band::Top => k.p.top, Band::Good => k.p.good, Band::Warn => k.p.warn, Band::Bad => k.p.bad, Band::Muted => k.p.muted };
        star(ui.painter(), pos2(r.left() + 14.0, middle.y), 6.0, ink);
        let mut at = r.left() + 24.0;
        for g in self.rating_words(ui, x) {
            if g.text().is_empty() { continue; }
            let size = g.size();
            ui.painter().galley(pos2(at, middle.y - size.y / 2.0), g, k.p.fg);
            at += size.x + 4.0;
        }
        ui.interact(r, id, Sense::hover()).widget_info(|| egui::WidgetInfo::labeled(egui::Role::Image, true, &x.label));
    }
}

/// A full five-pointed star.
fn star(p: &egui::Painter, c: egui::Pos2, size: f32, ink: Color32) {
    let at = |i: usize| c + size * if i % 2 == 0 { 1.0 } else { 0.45 } * egui::Vec2::angled(std::f32::consts::TAU * (i as f32 / 10.0 - 0.25));
    let mut m = egui::Mesh::default();
    m.colored_vertex(c, ink);
    for i in 0..10 { m.colored_vertex(at(i), ink); }
    for i in 0..10u32 { m.add_triangle(0, 1 + i, 1 + (i + 1) % 10); }
    p.add(egui::Shape::mesh(m));
}
