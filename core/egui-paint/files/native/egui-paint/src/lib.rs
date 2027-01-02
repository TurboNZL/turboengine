//! Paints a described screen with the egui kit, and answers with what the person did. The counterpart of `turbonzl.kit.paint` on the phone: it has no word, colour
//! or rule of its own. An app keeps one `Painter`, gives it each description of its window, and sends what comes back to its core.

mod frame;
mod icons;
mod join;
mod menu;
mod more;
mod parts;

use std::collections::{BTreeMap, HashMap};
use serde_json::Value;
use turbo_egui::{dock::Dock, glass, kit::{self, Glass, Kit}};
use turbo_screens::{Act, Choice, OwnPart, Say, Window, Words};

/// What the painter cannot know by itself. `icon`: the app's drawing for a name of its list, where the kit has none. `photo`: the picture at an address, once it is
/// there (the app loads and keeps it). `own`: what the app draws itself, in the room it is given; it answers how high it came out. `camera`: a code can be scanned.
pub struct Kitchen {
    pub words: Words,
    pub icon: fn(&str) -> Option<&'static str>,
    pub photo: Box<dyn FnMut(&egui::Context, &str) -> Option<egui::load::SizedTexture>>,
    pub own: Box<dyn FnMut(&mut egui::Ui, egui::Rect, OwnPart) -> f32>,
    pub camera: bool,
}
impl Kitchen {
    /// With the kit's icons, no pictures, nothing of its own and no camera.
    pub fn new(words: Words) -> Kitchen { Kitchen { words, icon: |_| None, photo: Box::new(|_, _| None), own: Box::new(|_, _, _| 0.0), camera: false } }
}

/// A choice with headings, open as a sheet.
pub(crate) struct Picks { pub label: String, pub options: Vec<Choice>, pub on: String, pub act: Act }

/// What the person did, as it goes to the core: the action with its `of`, what the part gave, and the text of every field in sight.
#[derive(Clone, Debug, PartialEq)]
pub struct Sent { pub act: String, pub of: Value, pub value: Value, pub fields: BTreeMap<String, String> }

/// The order rows are shown in until the core says another: `base` is the core's, and `held` the row being dragged, with where the pointer took it.
pub(crate) struct Arranging { pub base: Vec<String>, pub order: Vec<String>, pub held: Option<(String, f32)> }

/// A row dragged by its grip to another place in its section. `base`: the rows as the core had them; once it has others, this is over.
pub(crate) struct Sorting { pub section: egui::Id, pub base: Vec<String>, pub from: usize, pub to: usize, pub grab: f32, pub held: bool, pub turn: u32 }

/// What one page remembers while it shows: the text of its fields, and an action waiting for its yes.
#[derive(Default)]
pub(crate) struct Desk {
    /// by id: what the core said last, and what is in the box now
    pub fields: HashMap<String, (String, String)>,
    pub waiting: Option<(Act, Value)>,
    /// a slider that is being moved, and where it is
    pub sliding: HashMap<egui::Id, f32>,
    /// rows being put in order: by id
    pub arranging: HashMap<egui::Id, Arranging>,
    /// the choice that is open as a sheet
    pub picking: Option<egui::Id>,
    /// an amount that is being typed
    pub typing: Option<(egui::Id, String)>,
    /// a menu that was asked of the core, and where it is to open: which, from where, and the icon it grows out of
    pub asked_menu: Option<(egui::Id, egui::Rect, Option<&'static str>)>,
    pub out: Vec<Sent>,
}
impl Desk {
    fn texts(&self) -> BTreeMap<String, String> { self.fields.iter().map(|(i, (_, now))| (i.clone(), now.clone())).collect() }
    pub fn send(&mut self, a: &Act, value: Value) { let fields = self.texts(); self.out.push(Sent { act: a.act.clone(), of: a.of.clone(), value, fields }); }
    /// Sends, or asks first where the action says so.
    pub fn use_(&mut self, a: &Act, value: Value) { if a.ask.is_some() { self.waiting = Some((a.clone(), value)); } else { self.send(a, value); } }
}

pub struct Painter {
    pub k: Kit,
    pub(crate) kitchen: Kitchen,
    pub(crate) dock: Dock,
    pub(crate) desk: Desk,
    pub(crate) menu: Option<menu::Open>,
    /// the page and the sheet that are remembered
    pub(crate) key: String,
    pub(crate) sheet: String,
    /// how high a card or a dialog was in the last picture: its ground is drawn before what lies on it
    pub(crate) heights: HashMap<egui::Id, f32>,
    /// the row that is being swiped, or is on its way back
    pub(crate) swiping: Option<parts::Swiping>,
    pub(crate) sorting: Option<Sorting>,
    /// What of the page is not under the bar, the dock or the foot.
    pub(crate) seen: egui::Rangef,
    /// The next row drawn has a grip; what the grip heard is left in `gripped`.
    pub(crate) movable: bool,
    pub(crate) gripped: Option<egui::Response>,
    /// the box in the bar: which `turn` of the core's it shows
    pub(crate) find: Option<(u32, String)>,
    pub(crate) message: Option<(Say, f64)>,
    pub(crate) look: String,
    pub(crate) picks: Option<Picks>,
    /// On a wide window the tabs stand at the top, as a website's do, not in the dock at the bottom. For the app to set.
    pub tabs_on_top: bool,
    /// where the page shown stands: its tab's place and whether it has a way back
    stood: (usize, bool),
    /// a page that has just come: from which side (1 the right, -1 the left), and when (below 0: not drawn yet)
    pub(crate) came: Option<(f32, f64)>,
}

impl Painter {
    pub fn new(ctx: &egui::Context, palette: &str, kitchen: Kitchen) -> Painter {
        let k = Kit::new(palette);
        kit::fonts_of(ctx, &k.l);
        k.dress(ctx);
        Painter::inside(k, kitchen)
    }
    /// For an app that has set up egui's fonts and style itself, with the same kit. When its palette changes, set `k` anew.
    pub fn inside(k: Kit, kitchen: Kitchen) -> Painter {
        Painter { k, kitchen, dock: Dock::default(), desk: Desk::default(), menu: None, key: String::new(), sheet: String::new(), heights: HashMap::new(), swiping: None, sorting: None, seen: egui::Rangef::EVERYTHING, movable: false, gripped: None, find: None, message: None, look: String::new(), picks: None, tabs_on_top: false, stood: (0, false), came: None }
    }
    /// A short message, said once; it goes by itself.
    pub fn say(&mut self, s: Say) { self.message = Some((s, -1.0)); }
    /// Puts other colours on, dark or light, by their id in the kit's list: the app does this when its core says they changed.
    pub fn wear(&mut self, ctx: &egui::Context, palette: &str) { self.k = Kit::of(&self.k.l.id, palette); self.k.dress(ctx); }
    /// Another of the engine's UI styles (`turbo_egui::look::all` names them), in these colours. It brings its own letters; `wear` keeps the style.
    pub fn wear_look(&mut self, ctx: &egui::Context, look: &str, palette: &str) {
        self.k = Kit::of(look, palette);
        kit::fonts_of(ctx, &self.k.l);
        self.k.dress(ctx);
        // everything that was measured or opened in the other style
        (self.dock, self.menu) = (Dock::default(), None);
        self.heights.clear();
        ctx.request_discard("another style");
        ctx.request_repaint();
    }
    /// One picture of this window, which is all the painter's. The glass goes to whoever draws (`turbo_egui::Page`); the rest to the core.
    pub fn draw(&mut self, ui: &mut egui::Ui, w: &Window) -> (Glass, Vec<Sent>) {
        let mut glass = Glass::default();
        let ctx = ui.ctx().clone();
        let rect = ctx.content_rect();
        let sent = self.paint(ui, w, frame::Place { rect, reserved: 0.0, docked: true }, &mut glass);
        for order in [egui::Order::Background, egui::Order::Middle, egui::Order::Foreground, egui::Order::Tooltip] { glass::mark(&ctx, order); }
        (glass, sent)
    }
    /// One picture of a described page inside an app's own window: the page, its bar, foot and what runs stand in `rect`, with `reserved` at its bottom left clear
    /// for the app's bars. No dock: the app has its own (`Window::tabs` says what it would hold). Sheets, questions and menus lie over the whole window.
    ///
    /// The glass is added to the app's `glass`, and the app leaves the layer marks (`glass::mark`) after everything of a layer, its own and this. While `covers` is
    /// true, leave your own bars out: their words would show through a sheet or a question, as the painter's dock would.
    pub fn draw_in(&mut self, ui: &mut egui::Ui, rect: egui::Rect, reserved: f32, glass: &mut Glass, w: &Window) -> Vec<Sent> {
        self.paint(ui, w, frame::Place { rect, reserved, docked: false }, glass)
    }
    /// A sheet, a question or a long choice lies over the page of this window.
    pub fn covers(&self, w: &Window) -> bool { self.desk.waiting.is_some() || self.desk.picking.is_some() || w.screen.asking.is_some() || w.screen.sheet.is_some() }
    fn paint(&mut self, ui: &mut egui::Ui, w: &Window, place: frame::Place, glass: &mut Glass) -> Vec<Sent> {
        let stands = (w.tabs.iter().position(|t| t.id == w.tab).unwrap_or(0), w.screen.back.is_some());
        // another page comes in from the side it is on: a later tab or a page deeper from the right
        if self.key != w.key && !self.key.is_empty() {
            let from_left = if stands.0 != self.stood.0 { stands.0 < self.stood.0 } else { self.stood.1 && !stands.1 };
            self.came = Some((if from_left { -1.0 } else { 1.0 }, -1.0));
        }
        self.stood = stands;
        if self.key != w.key { self.key = w.key.clone(); self.desk = Desk::default(); self.menu = None; self.find = None; self.look.clear(); self.picks = None; self.sorting = None; self.heights.clear(); }
        glass.plain = !self.k.l.glass;
        frame::draw(self, ui, w, place, glass);
        std::mem::take(&mut self.desk.out)
    }
}
