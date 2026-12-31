//! The feedback toolbar for the egui apps: draw and pin notes on the running app, send the session.
//!
//! The app keeps one [`Feedback`], calls [`Feedback::draw`] after it has drawn its page, hands
//! `wants_shot`/`shot` through from `turbo_egui::Page`, and sends what `take_outbox` gives on a thread.

mod pick;
mod send;
mod session;
mod store;

pub use send::{Outbox, parse_repo};
pub use session::{Kind, Mark, Session, slug};

use egui::{Color32, Context, Id, Order, Pos2, Rect, Sense, Stroke, Vec2, pos2, vec2};
use std::{collections::BTreeMap, path::PathBuf};
use turbo_egui::kit::{self, Kit};

#[derive(Clone, Copy, PartialEq)]
enum Tool { Off, Select, Pen, Pin }

pub struct Feedback {
    pub session: Session,
    draft: Option<PathBuf>,
    pictures: BTreeMap<String, Vec<u8>>,
    tool: Tool,
    drawing: Vec<[f32; 2]>,
    noting: Option<usize>,
    /// What else there was under the element being noted, the smallest first, and which of them it is.
    chain: (Vec<(Rect, String)>, usize),
    reviewing: bool,
    /// Discard was pressed once.
    armed: bool,
    /// None: open. Some(false): closed and the app not yet told.
    shut: Option<bool>,
    /// 0: none wanted. 1: draw a frame without the bar. 2: that frame is drawn, take it.
    picture: u8,
    page: String,
    outbox: Option<Outbox>,
    status: String,
    log: String,
}

/// Where the picture of a page is kept while the session is unsent.
fn beside(draft: &std::path::Path, page: &str) -> PathBuf { draft.with_extension(format!("{}.png", slug(page))) }

fn now() -> String { chrono::Local::now().format("%Y-%m-%d %H:%M").to_string() }

impl Feedback {
    /// `draft`: a file the unsent session is kept in, so it outlives the app being closed. In a browser it is only a name in local storage.
    pub fn new(app: &str, draft: Option<PathBuf>) -> Feedback {
        let kept = draft.as_ref().and_then(|p| store::read(p)).and_then(|b| serde_json::from_slice(&b).ok()).and_then(|v| Session::from_json(&v));
        let session = kept.unwrap_or_else(|| Session { app: app.into(), started: now(), ..Default::default() });
        let pictures = session.pages().iter().filter_map(|page| Some((page.to_string(), store::read(&beside(draft.as_deref()?, page))?))).collect();
        Feedback { session, draft, pictures, tool: Tool::Off, drawing: Vec::new(), noting: None, chain: Default::default(), reviewing: false, armed: false, shut: None, picture: 0, page: String::new(), outbox: None, status: String::new(), log: String::new() }
    }

    /// What the app has to say for itself: sent with the session as log.txt. The newest 64 KiB are kept.
    pub fn log(&mut self, line: &str) {
        self.log.push_str(line);
        self.log.push('\n');
        if self.log.len() > 65_536 { let mut cut = self.log.len() - 65_536; while !self.log.is_char_boundary(cut) { cut += 1; } self.log.drain(..cut); }
    }

    fn keep(&self) {
        if let Some(p) = &self.draft { store::write(p, self.session.to_json().to_string().as_bytes()); }
    }

    fn marked(&mut self) { self.keep(); self.picture = 1; self.status.clear(); }

    /// Once after Discard was pressed twice: switch your setting off and drop this. It draws nothing from then on.
    pub fn closed(&mut self) -> bool {
        let told = self.shut == Some(false);
        if told { self.shut = Some(true); }
        told
    }

    pub fn wants_shot(&mut self) -> bool { self.picture == 2 }

    pub fn shot(&mut self, rgba: Vec<u8>, size: [u32; 2]) {
        self.picture = 0;
        let mut out = Vec::new();
        let mut enc = png::Encoder::new(&mut out, size[0], size[1]);
        enc.set_color(png::ColorType::Rgba);
        enc.set_depth(png::BitDepth::Eight);
        if enc.write_header().and_then(|mut w| w.write_image_data(&rgba)).is_ok() {
            if let Some(p) = &self.draft { store::write(&beside(p, &self.page), &out); }
            self.pictures.insert(self.page.clone(), out);
        }
    }

    /// Once after "Send" was pressed. Tell [`Feedback::sent`] how it went.
    pub fn take_outbox(&mut self) -> Option<Outbox> { self.outbox.take() }

    pub fn sent(&mut self, how: Result<(), String>) {
        match how {
            Ok(()) => { self.clear(); self.status = "Sent".into(); }
            Err(e) => self.status = e,
        }
    }

    fn clear(&mut self) {
        if let Some(p) = &self.draft { for page in self.session.pages() { store::remove(&beside(p, page)); } }
        self.session = Session { app: std::mem::take(&mut self.session.app), started: now(), ..Default::default() };
        self.pictures.clear();
        self.reviewing = false;
        self.noting = None;
        if let Some(p) = &self.draft { store::remove(p); }
    }

    fn pack(&mut self) {
        let pages = self.session.pages();
        let pictured: Vec<&str> = self.pictures.keys().map(String::as_str).filter(|p| pages.contains(p)).collect();
        let mut files = vec![("notes.md".to_string(), self.session.notes(&pictured).into_bytes()), ("annotations.json".to_string(), format!("{:#}", self.session.to_json()).into_bytes())];
        for (page, png) in self.pictures.iter().filter(|(p, _)| pages.contains(&p.as_str())) { files.push((format!("{}.png", slug(page)), png.clone())); }
        if !self.log.is_empty() { files.push(("log.txt".into(), self.log.clone().into_bytes())); }
        let dir = format!("{}/{}", slug(&self.session.app), chrono::Local::now().format("%Y-%m-%d-%H%M%S"));
        self.outbox = Some(Outbox { dir, files });
        self.status = "Sending".into();
    }

    /// Draws the marks of `page` and the toolbar over whatever is there.
    pub fn draw(&mut self, ctx: &Context, k: &Kit, page: &str) {
        if self.shut.is_some() { return; }
        if self.page != page { self.page = page.into(); self.drawing.clear(); self.noting = None; }
        let screen = ctx.content_rect();
        let ink = Color32::from_rgb(0xff, 0x3b, 0x30);
        // read before the toolbar paints: only the app is there to be picked
        let choosing = matches!(self.tool, Tool::Select | Tool::Pin) && !self.reviewing && self.noting.is_none();
        let under = match ctx.input(|i| i.pointer.interact_pos().or(i.pointer.hover_pos())).filter(|_| choosing) { Some(p) => pick::at(ctx, p), None => Vec::new() };
        let mut over = false;
        if self.tool != Tool::Off && !self.reviewing {
            // takes the pointer, so the app under it does not react
            egui::Area::new(Id::unique("feedback-catch")).order(Order::Foreground).fixed_pos(screen.min).show(ctx, |ui| {
                let q = ui.allocate_response(screen.size(), Sense::click_and_drag());
                let at = q.interact_pointer_pos();
                over = q.hovered() || q.clicked();
                match self.tool {
                    Tool::Pen => {
                        if let Some(p) = at.filter(|_| q.dragged()) { self.drawing.push([p.x, p.y]); }
                        if q.drag_stopped() && self.drawing.len() > 1 {
                            let points = std::mem::take(&mut self.drawing);
                            self.session.marks.push(Mark { page: self.page.clone(), kind: Kind::Pen(points), note: String::new(), element: String::new() });
                            self.marked();
                        }
                    }
                    Tool::Pin => if let Some(p) = at.filter(|_| q.clicked() && self.noting.is_none()) {
                        let element = under.first().map(|u| u.1.clone()).unwrap_or_default();
                        self.session.marks.push(Mark { page: self.page.clone(), kind: Kind::Pin([p.x, p.y]), note: String::new(), element });
                        self.noting = Some(self.session.marks.len() - 1);
                        self.chain = Default::default();
                        self.keep();
                    },
                    Tool::Select => if q.clicked() && self.noting.is_none() && let Some((r, element)) = under.first() {
                        self.session.marks.push(Mark { page: self.page.clone(), kind: Kind::Element([r.min.x, r.min.y, r.width(), r.height()]), note: String::new(), element: element.clone() });
                        self.noting = Some(self.session.marks.len() - 1);
                        self.chain = (under.clone(), 0);
                        self.keep();
                    },
                    Tool::Off => {}
                }
            });
        }
        let marks = egui::Area::new(Id::unique("feedback-marks")).order(Order::Foreground).fixed_pos(screen.min).interactable(false);
        ctx.move_to_top(marks.layer());
        let paint = marks.show(ctx, |ui| { let mut p = ui.painter().clone(); p.set_clip_rect(screen); p }).inner;
        let line = |points: &[[f32; 2]]| { for w in points.windows(2) { paint.line_segment([pos2(w[0][0], w[0][1]), pos2(w[1][0], w[1][1])], Stroke::new(3.0, ink)); } };
        let dot = |at: Pos2, n: usize| { paint.circle_filled(at, 11.0, ink); kit::text(&paint, at, egui::Align2::CENTER_CENTER, &n.to_string(), 12.0, 700.0, Color32::WHITE, 30.0); };
        let outline = |r: Rect| { paint.extend(egui::Shape::dashed_line(&[r.left_top(), r.right_top(), r.right_bottom(), r.left_bottom(), r.left_top()], Stroke::new(2.0, ink), 6.0, 4.0)); };
        if over && self.tool == Tool::Select && self.noting.is_none() && let Some((r, _)) = under.first() {
            paint.rect_filled(*r, 4.0, ink.gamma_multiply(0.18));
            outline(*r);
        }
        for (i, m) in self.session.marks.iter().filter(|m| m.page == self.page).enumerate() {
            match &m.kind {
                Kind::Pen(points) => line(points),
                Kind::Pin([x, y]) => dot(pos2(*x, *y), i + 1),
                Kind::Element([x, y, w, h]) => { outline(Rect::from_min_size(pos2(*x, *y), vec2(*w, *h))); dot(pos2(x.max(11.0), y.max(11.0)), i + 1); }
            }
        }
        line(&self.drawing);
        // the picture is of the app and the marks, without the toolbar
        if self.picture > 0 {
            self.picture = 2;
            ctx.request_repaint();
            return;
        }
        if self.noting.is_some() { self.note(ctx, k, screen); }
        if self.reviewing { self.review(ctx, k, screen); }
        self.bar(ctx, k, screen);
    }

    fn panel<R>(ctx: &Context, k: &Kit, id: &str, at: Pos2, pivot: egui::Align2, inside: impl FnOnce(&mut egui::Ui) -> R) {
        let area = egui::Area::new(Id::unique(id)).order(Order::Foreground).pivot(pivot).fixed_pos(at);
        ctx.move_to_top(area.layer());
        area.show(ctx, |ui| {
            egui::Frame::new().fill(k.p.surface).stroke(Stroke::new(1.0, k.p.line)).corner_radius(14).inner_margin(8).show(ui, inside);
        });
    }

    fn chip(ui: &mut egui::Ui, k: &Kit, label: &str, on: bool) -> bool {
        let wide = kit::chip_wide(ui.painter(), k, label, false);
        let (r, _) = ui.allocate_exact_size(vec2(wide, 34.0), Sense::hover());
        kit::chip(ui, k, Rect::from_min_size(r.min, r.size()), Id::unique(("feedback", label)), label, None, on).clicked()
    }

    fn bar(&mut self, ctx: &Context, k: &Kit, screen: Rect) {
        // it can be dragged out of the way, and stays where it was put
        let at = pos2(screen.right() - 90.0, screen.top() + 64.0);
        let area = egui::Area::new(Id::unique("feedback-bar")).order(Order::Foreground).default_pos(at).default_width(80.0).constrain_to(screen);
        ctx.move_to_top(area.layer());
        area.show(ctx, |ui| egui::Frame::new().fill(k.p.surface).stroke(Stroke::new(1.0, k.p.line)).corner_radius(14).inner_margin(8).show(ui, |ui| {
            ui.spacing_mut().item_spacing = Vec2::splat(6.0);
            ui.vertical(|ui| {
                for (label, tool) in [("Use", Tool::Off), ("Select", Tool::Select), ("Draw", Tool::Pen), ("Pin", Tool::Pin)] {
                    if Self::chip(ui, k, label, self.tool == tool) { self.tool = tool; self.drawing.clear(); self.armed = false; }
                }
                if Self::chip(ui, k, "Undo", false) && let Some(i) = self.session.marks.iter().rposition(|m| m.page == self.page) {
                    self.session.marks.remove(i);
                    self.noting = None;
                    self.armed = false;
                    self.marked();
                }
                if Self::chip(ui, k, "Send", self.reviewing) { self.reviewing = !self.reviewing; self.tool = Tool::Off; self.armed = false; }
                if Self::chip(ui, k, if self.armed { "Close?" } else { "Discard" }, self.armed) {
                    if self.armed { self.clear(); self.tool = Tool::Off; self.armed = false; self.shut = Some(false); }
                    else { self.armed = true; self.tool = Tool::Off; self.reviewing = false; self.noting = None; }
                }
                if !self.status.is_empty() { ui.set_max_width(160.0); ui.add(egui::Label::new(egui::RichText::new(&self.status).color(k.p.muted).size(12.0)).wrap()); }
            });
        }));
    }

    fn note(&mut self, ctx: &Context, k: &Kit, screen: Rect) {
        let Some(i) = self.noting.filter(|i| *i < self.session.marks.len()) else { self.noting = None; return };
        let (mut done, mut bigger) = (false, false);
        let more = self.chain.1 + 1 < self.chain.0.len();
        // at the end of the screen the pin is not in
        let (at, pivot) = match self.session.marks[i].kind {
            Kind::Pin([_, y]) | Kind::Element([_, y, ..]) if y > screen.center().y => (screen.center_top() + vec2(0.0, 24.0), egui::Align2::CENTER_TOP),
            _ => (screen.center_bottom() - vec2(0.0, 24.0), egui::Align2::CENTER_BOTTOM),
        };
        Self::panel(ctx, k, "feedback-note", at, pivot, |ui| {
            ui.set_width((screen.width() - 80.0).min(320.0));
            let box_ = ui.add(egui::TextEdit::multiline(&mut self.session.marks[i].note).desired_width(f32::INFINITY).desired_rows(3).hint_text("What about this spot?").text_color(k.p.fg).background_color(k.p.bg));
            if !box_.has_focus() && !box_.lost_focus() { box_.request_focus(); }
            // the draft follows what is typed: closing the app loses nothing
            if box_.changed() { self.keep(); }
            ui.add(egui::Label::new(egui::RichText::new(&self.session.marks[i].element).color(k.p.muted).size(12.0)).wrap());
            ui.horizontal(|ui| {
                done = Self::chip(ui, k, "Done", true);
                if more { bigger = Self::chip(ui, k, "Bigger", false); }
            });
        });
        if bigger && let Some((r, element)) = self.chain.0.get(self.chain.1 + 1).cloned() {
            self.chain.1 += 1;
            self.session.marks[i].kind = Kind::Element([r.min.x, r.min.y, r.width(), r.height()]);
            self.session.marks[i].element = element;
            self.keep();
        }
        if done { self.noting = None; self.marked(); }
    }

    fn review(&mut self, ctx: &Context, k: &Kit, screen: Rect) {
        let (mut send, mut drop) = (false, false);
        let count = self.session.marks.len();
        Self::panel(ctx, k, "feedback-review", screen.center(), egui::Align2::CENTER_CENTER, |ui| {
            ui.set_width((screen.width() - 80.0).min(360.0));
            ui.label(egui::RichText::new(format!("{count} mark{} to send", if count == 1 { "" } else { "s" })).color(k.p.fg));
            ui.add(egui::TextEdit::multiline(&mut self.session.general).desired_width(f32::INFINITY).desired_rows(4).hint_text("Anything else?").text_color(k.p.fg).background_color(k.p.bg));
            ui.horizontal(|ui| {
                send = Self::chip(ui, k, "Send now", true);
                drop = Self::chip(ui, k, "Throw away", false);
            });
        });
        if send && (count > 0 || !self.session.general.trim().is_empty()) { self.reviewing = false; self.keep(); self.pack(); }
        if drop { self.clear(); }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn session() -> Session {
        let pin = Mark { page: "Library / Albums".into(), kind: Kind::Pin([10.0, 20.0]), note: "too round".into(), element: String::new() };
        let pen = Mark { page: "Library / Albums".into(), kind: Kind::Pen(vec![[0.0, 0.0], [1.0, 1.0]]), note: String::new(), element: String::new() };
        let part = Mark { page: "Library / Albums".into(), kind: Kind::Element([1.0, 2.0, 30.0, 40.0]), note: String::new(), element: "“Play”, 30x40".into() };
        Session { app: "TurboMusic".into(), started: "2026-12-30 15:00".into(), general: String::new(), marks: vec![pin, pen, part] }
    }

    #[test]
    fn notes_number_the_marks_by_page() {
        let notes = session().notes(&["Library / Albums"]);
        assert!(notes.contains("## Library / Albums") && notes.contains("(library-albums.png)"));
        assert!(notes.contains("1. too round\n2. Drawn mark\n3. (element, no text) (on “Play”, 30x40)"));
    }

    #[test]
    fn a_draft_comes_back() {
        let s = session();
        assert_eq!(Session::from_json(&s.to_json()).unwrap().marks, s.marks);
    }

    #[test]
    fn only_a_repository_is_one() {
        assert_eq!(parse_repo("https://github.com/a/b.git"), Some(("a", "b")));
        assert_eq!(parse_repo("a/b/c"), None);
        assert_eq!(parse_repo("../b"), None);
    }
}
