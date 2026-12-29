//! The first screen: how far the pairing is, in the core's words about the app and the painter's about everything else.

use crate::{Painter, icons};
use egui::{Align2, Id, Rect, Sense, Ui, Vec2, pos2, vec2};
use serde_json::{Value, json};
use turbo_egui::{icons as ic, kit::{self, Glass}};
use turbo_screens::{Input, Join, Step, Typing};

/// how long the moment of success stays before the app goes on
const DONE: f64 = 1.5;

impl Painter {
    pub(crate) fn join(&mut self, ui: &mut Ui, glass: &mut Glass, j: &Join, all: Rect) {
        egui::ScrollArea::vertical().id_salt("join").auto_shrink(false).show(ui, |ui| {
            let top = ui.cursor().min.y;
            let wide = (all.width() - 40.0).min(400.0);
            let id = Id::unique("painter join");
            // in the middle of the window, by how high it came out
            let was = self.heights.get(&id).copied().unwrap_or(0.0);
            let from = top + ((all.height() - was) / 2.0).max(24.0);
            let high = self.join_column(ui, glass, id, j, Rect::from_min_size(pos2(all.center().x - wide / 2.0, from), vec2(wide, 0.0)));
            if (high - was).abs() > 0.5 { self.heights.insert(id, high); ui.ctx().request_discard("the first screen changed its height"); ui.ctx().request_repaint(); }
            ui.allocate_rect(Rect::from_min_max(pos2(all.left(), top), pos2(all.right(), from + high + 24.0)), Sense::hover());
        });
    }

    /// Words in the middle, over several lines where needed. Answers their height.
    #[allow(clippy::too_many_arguments)]
    fn middle(&self, ui: &Ui, middle: f32, y: f32, text: &str, size: f32, weight: f32, ink: egui::Color32, wide: f32) -> f32 {
        let mut job = kit::wrapped(text, size, weight, ink, wide);
        job.wrap.break_anywhere = false;
        job.wrap.max_rows = 8;
        job.halign = egui::Align::Center;
        let g = ui.painter().layout_job(job);
        let h = g.size().y;
        ui.painter().galley(pos2(middle, y), g, ink);
        h
    }

    fn join_column(&mut self, ui: &mut Ui, glass: &mut Glass, id: Id, j: &Join, r: Rect) -> f32 {
        let k = self.k.clone();
        let (x, w, c) = (r.left(), r.width(), r.center().x);
        let mut y = r.top();
        if j.step != Step::Welcome && ui.input_mut(|i| i.consume_key(egui::Modifiers::NONE, egui::Key::Escape)) { self.desk.use_(&j.back, Value::Null); }
        // what the app is about, in a row
        let n = j.icons.len();
        for (i, icon) in j.icons.iter().enumerate() {
            let at = pos2(c + (i as f32 - (n as f32 - 1.0) / 2.0) * 64.0, y + 26.0);
            kit::card(ui.painter(), &k, Rect::from_center_size(at, Vec2::splat(52.0)), 26.0);
            if let Some(d) = icons::of(&self.kitchen, *icon) { ic::draw(ui.painter(), d, Rect::from_center_size(at, Vec2::splat(24.0)), k.p.accent); }
        }
        if n > 0 { y += 74.0; }
        let words = &self.kitchen.words;
        let (head, line) = match j.step {
            Step::Welcome => (words.welcome.clone(), j.line.clone()),
            Step::Working => (words.connecting.clone(), if j.found.is_empty() { words.looking.clone() } else { words.found.clone() }),
            Step::Done => (words.done.clone(), words.ready.replace("{}", &j.found)),
            Step::Failed => (words.failed.clone(), j.why.clone()),
        };
        y += self.middle(ui, c, y, &head, 28.0, 700.0, k.p.fg, w) + 10.0;
        y += self.middle(ui, c, y, &line, 15.0, 450.0, k.p.muted, w) + 22.0;
        let wide_button = |me: &mut Painter, ui: &Ui, y: &mut f32, name: &str, label: &str, icon: Option<&str>, strong: bool| {
            let q = kit::button_in(ui, &me.k, Rect::from_min_size(pos2(x, *y), vec2(w, 48.0)), id.with(name), label, icon, strong, false, true);
            *y += 56.0;
            q.clicked()
        };
        match j.step {
            Step::Welcome => {
                if self.kitchen.camera { let label = self.kitchen.words.scan.clone(); if wide_button(self, ui, &mut y, "scan", &label, Some(ic::SEARCH), true) { self.desk.use_(&j.scan, Value::Null); } }
                let code = Input { id: "code".into(), label: self.kitchen.words.code.clone(), text: String::new(), lines: 1, kind: Typing::Code };
                let (high, typed) = self.input(ui, id.with("code"), &code, Rect::from_min_size(pos2(x, y), vec2(w, 0.0)));
                let entered = ui.data(|d| d.get_temp::<bool>(id.with("code").with("left")).unwrap_or(false)) && ui.input(|i| i.key_pressed(egui::Key::Enter));
                y += high + 8.0;
                let label = self.kitchen.words.use_code.clone();
                let pressed = wide_button(self, ui, &mut y, "use", &label, None, !self.kitchen.camera);
                if (pressed || entered) && !typed.trim().is_empty() { self.desk.use_(&j.code, json!(typed.trim())); }
                for (name, label, open) in [("how", self.kitchen.words.find_code.clone(), 0), ("other", self.kitchen.words.other.clone(), 1)] {
                    if open == 1 && j.other.is_empty() { continue; }
                    let key = id.with(name);
                    let shown = ui.data(|d| d.get_temp::<bool>(key).unwrap_or(false));
                    let t = Rect::from_min_size(pos2(x, y), vec2(w, 34.0));
                    let q = kit::press(ui, t, key.with("fold"), &label);
                    kit::glow(ui, &k, &q, t, 17.0);
                    kit::text(ui.painter(), t.center(), Align2::CENTER_CENTER, &label, 14.0, 600.0, k.p.accent, w);
                    if q.clicked() { ui.data_mut(|d| d.insert_temp(key, !shown)); ui.ctx().request_repaint(); }
                    y += 38.0;
                    if !shown { continue; }
                    if open == 0 {
                        for (i, step) in j.how.iter().enumerate() {
                            let at = pos2(x + 13.0, y + 13.0);
                            ui.painter().circle_filled(at, 12.0, k.p.accent);
                            kit::text(ui.painter(), at, Align2::CENTER_CENTER, &(i + 1).to_string(), 12.0, 700.0, k.p.accent_ink, 20.0);
                            y += self.paragraph(ui, id.with(("how", i)), pos2(x + 36.0, y + 4.0), step, 14.0, 450.0, k.p.fg, w - 36.0).max(20.0) + 14.0;
                        }
                    } else { y += self.parts(ui, glass, id.with("parts"), &j.other, Rect::from_min_size(pos2(x, y), vec2(w, 0.0)), 10.0) + 8.0; }
                }
            }
            Step::Working => {
                let at = pos2(c, y + 16.0);
                let turn = if kit::calm() { 0.0 } else { ui.ctx().request_repaint(); (ui.input(|i| i.time) % 1.0) as f32 * std::f32::consts::TAU };
                ui.painter().add(egui::Shape::line((0..=32).map(|i| at + 14.0 * Vec2::angled(turn + i as f32 / 32.0 * 0.8 * std::f32::consts::TAU)).collect(), egui::Stroke::new(3.0, k.p.accent)));
                y += 40.0;
            }
            Step::Done => {
                let at = pos2(c, y + 24.0);
                ui.painter().circle_filled(at, 24.0, k.p.good);
                ic::draw(ui.painter(), ic::CHECK, Rect::from_center_size(at, Vec2::splat(28.0)), k.p.bg);
                y += 56.0;
                let now = ui.input(|i| i.time);
                let since = ui.data_mut(|d| *d.get_temp_mut_or(id.with("done"), now));
                let told = ui.data(|d| d.get_temp::<bool>(id.with("told")).unwrap_or(false));
                if now - since >= DONE && !told { ui.data_mut(|d| d.insert_temp(id.with("told"), true)); self.desk.use_(&j.opened, Value::Null); }
                else if !told { ui.ctx().request_repaint_after(std::time::Duration::from_millis(100)); }
            }
            Step::Failed => {
                if let Some(help) = &j.help && wide_button(self, ui, &mut y, "help", &j.fix, None, true) { self.desk.use_(help, Value::Null); }
                let back = self.kitchen.words.back.clone();
                if wide_button(self, ui, &mut y, "back", &back, None, false) { self.desk.use_(&j.back, Value::Null); }
                if !j.detail.is_empty() {
                    y += self.paragraph(ui, id.with("details"), pos2(x, y), &self.kitchen.words.details.clone(), 12.0, 650.0, k.p.muted, w) + 4.0;
                    y += self.paragraph(ui, id.with("detail"), pos2(x, y), &j.detail, 12.0, 450.0, k.p.muted, w) + 8.0;
                    let label = self.kitchen.words.copy.clone();
                    let t = Rect::from_min_size(pos2(x, y), vec2(110.0, 38.0));
                    if kit::button_in(ui, &k, t, id.with("copy"), &label, None, false, false, true).clicked() { ui.ctx().copy_text(j.detail.clone()); self.desk.use_(&j.copy, json!(j.detail)); }
                    y += 46.0;
                }
            }
        }
        y - r.top()
    }
}
