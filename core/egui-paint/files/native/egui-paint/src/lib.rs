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
use turbo_egui::{dock::Dock, kit::{self, Glass, Kit}};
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

/// What one page remembers while it shows: the text of its fields, and an action waiting for its yes.
#[derive(Default)]
pub(crate) struct Desk {
    /// by id: what the core said last, and what is in the box now
    pub fields: HashMap<String, (String, String)>,
    pub waiting: Option<(Act, Value)>,
    /// a slider that is being moved, and where it is
    pub sliding: HashMap<egui::Id, f32>,
    /// the choice that is open as a sheet
    pub picking: Option<egui::Id>,
    /// an amount that is being typed
    pub typing: Option<(egui::Id, String)>,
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
    /// the box in the bar: which `turn` of the core's it shows
    pub(crate) find: Option<(u32, String)>,
    pub(crate) message: Option<(Say, f64)>,
    pub(crate) look: String,
    pub(crate) picks: Option<Picks>,
}

impl Painter {
    pub fn new(ctx: &egui::Context, palette: &str, kitchen: Kitchen) -> Painter {
        let k = Kit::new(palette);
        kit::fonts(ctx);
        k.dress(ctx);
        Painter { k, kitchen, dock: Dock::default(), desk: Desk::default(), menu: None, key: String::new(), sheet: String::new(), heights: HashMap::new(), find: None, message: None, look: String::new(), picks: None }
    }
    /// A short message, said once; it goes by itself.
    pub fn say(&mut self, s: Say) { self.message = Some((s, -1.0)); }
    /// One picture of this window. The glass goes to whoever draws (`turbo_egui::Page`); the rest to the core.
    pub fn draw(&mut self, ui: &mut egui::Ui, w: &Window) -> (Glass, Vec<Sent>) {
        if self.key != w.key { self.key = w.key.clone(); self.desk = Desk::default(); self.menu = None; self.find = None; self.look.clear(); self.picks = None; self.heights.clear(); }
        let glass = frame::draw(self, ui, w);
        (glass, std::mem::take(&mut self.desk.out))
    }
}
