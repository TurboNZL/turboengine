//! A screen as data. The core says what is on it, in which order and in which words; a painter draws each kind of part once and sends back what the person did.
//! Nothing here knows an app or a platform. See README.md.
use serde::Serialize;
use serde_json::Value;
use strum::VariantNames;

pub mod examples;
mod calendar;
mod layout;
mod names;
mod settings;
mod short;
mod words;
pub use calendar::*;
pub use layout::*;
pub use names::*;
pub use settings::*;
pub use short::*;
pub use words::*;

include!(concat!(env!("OUT_DIR"), "/names.rs"));

impl Cut { fn is_usual(&self) -> bool { *self == Cut::Usual } }
fn is_false(b: &bool) -> bool { !*b }

/// Everything there is to see. `key` says which page this is: a new one slides in, the same one is only drawn again. `depth`: how far in it is, which gives the direction.
#[derive(Clone, Debug, Serialize)]
pub struct Window {
    pub key: String,
    pub depth: usize,
    pub tab: String,
    pub tabs: Tabs,
    pub screen: Screen,
    /// What runs on every page: floats over the dock.
    pub running: Vec<Line>,
    /// Describe it once more after this many milliseconds, because a word on it will have changed.
    #[serde(skip_serializing_if = "Option::is_none")] pub again: Option<f64>,
}
/// A place in the dock. `count`: nothing when there is none.
#[derive(Clone, Debug, Serialize)]
pub struct Tab { pub id: String, pub label: String, pub icon: Icon, #[serde(skip_serializing_if = "String::is_empty")] pub count: String }

/// What the dock holds. Every app's dock has the settings in it (owner, 2026-12-30): there is no other way to fill one, so no app can differ. The first screen and
/// whatever stands without a dock use `Tabs::none()`.
#[derive(Clone, Debug, Default, Serialize)]
#[serde(transparent)]
pub struct Tabs { all: Vec<Tab> }
impl Tabs {
    /// `places`, and the settings after them (`id` "settings", the kit's word) with the app's icon for them. Where the places already have "settings", because a
    /// person may set their order, it stays where it is.
    pub fn new(mut places: Vec<Tab>, settings: Icon, words: &Words) -> Tabs {
        if !places.iter().any(|t| t.id == "settings") { places.push(Tab { id: "settings".into(), label: words.settings.clone(), icon: settings, count: String::new() }); }
        Tabs { all: places }
    }
    pub fn none() -> Tabs { Tabs::default() }
}
impl std::ops::Deref for Tabs { type Target = [Tab]; fn deref(&self) -> &[Tab] { &self.all } }

/// A short message that goes away by itself after `seconds`. It is a deed, not a part of the page: it is said once. `undo` is offered beside it. Made with `say`.
#[derive(Clone, Debug, Serialize)]
pub struct Say { pub text: String, pub seconds: f64, #[serde(skip_serializing_if = "Option::is_none")] pub undo: Option<Act> }

/// The first screen, drawn by the kit (ConnectPage). `why`: one plain sentence; `fix` and `help`: the one button that helps; `detail`: for whoever is asked to help,
/// folded away. `icons`: what the app is about, circling its emblem. `code`: takes what was typed; `other`: for the few who have an address and a token.
#[derive(Clone, Debug, Default, Serialize)]
pub struct Join {
    pub step: Step,
    pub app: String,
    pub line: String,
    pub how: Vec<String>,
    #[serde(skip_serializing_if = "Vec::is_empty")] pub icons: Vec<Icon>,
    #[serde(skip_serializing_if = "String::is_empty")] pub found: String,
    #[serde(skip_serializing_if = "String::is_empty")] pub why: String,
    #[serde(skip_serializing_if = "String::is_empty")] pub fix: String,
    #[serde(skip_serializing_if = "Option::is_none")] pub help: Option<Act>,
    #[serde(skip_serializing_if = "String::is_empty")] pub detail: String,
    pub other: Vec<Part>,
    pub scan: Act,
    pub code: Act,
    pub copy: Act,
    pub back: Act,
    pub opened: Act,
}

#[derive(Clone, Debug, Default, Serialize)]
pub struct Screen {
    pub title: String,
    /// Instead of everything else.
    #[serde(skip_serializing_if = "Option::is_none")] pub join: Option<Join>,
    /// The way back, on a page that was opened from another.
    #[serde(skip_serializing_if = "Option::is_none")] pub back: Option<Act>,
    /// Over the whole screen, without the dock, and the screen stays on.
    #[serde(skip_serializing_if = "is_false")] pub full: bool,
    #[serde(skip_serializing_if = "Option::is_none")] pub find: Option<Find>,
    /// Beside the title, at the end of its line.
    #[serde(skip_serializing_if = "Vec::is_empty")] pub by_title: Vec<Key>,
    /// Keys at the end of the bar.
    #[serde(skip_serializing_if = "Vec::is_empty")] pub tools: Vec<Key>,
    /// Places within the page.
    #[serde(skip_serializing_if = "Option::is_none")] pub places: Option<Places>,
    /// Under the places, on every one of them.
    #[serde(skip_serializing_if = "Vec::is_empty")] pub top: Vec<Part>,
    pub sections: Vec<Section>,
    /// Sent when the person comes to the end: there is more.
    #[serde(skip_serializing_if = "Option::is_none")] pub more: Option<Act>,
    /// What to do with this page: always in sight, in reach of a thumb. Beside each other; each button in a part of its own.
    #[serde(skip_serializing_if = "Vec::is_empty")] pub foot: Vec<Part>,
    #[serde(skip_serializing_if = "Option::is_none")] pub sheet: Option<Sheet>,
    /// A question that is open now, whatever the person was doing.
    #[serde(skip_serializing_if = "Option::is_none")] pub asking: Option<Asking>,
    /// The section to bring into sight when this changes.
    #[serde(skip_serializing_if = "String::is_empty")] pub look: String,
}
/// Using one sends `go` with its id.
#[derive(Clone, Debug, Serialize)]
pub struct Places { pub all: Vec<Choice>, pub at: String, pub go: Act }
/// The box in the bar. The painter keeps what is being typed; `turn` goes up when the core has put something else in it.
#[derive(Clone, Debug, Serialize)]
pub struct Find { pub hint: String, pub clear: String, pub text: String, pub turn: u32, pub live: Act, pub enter: Act }
/// `id`: the same section keeps it, so that a painter changes what it has drawn instead of drawing it anew. `wide`: over the whole width where cards stand side by side.
/// `area`: where this platform's layout has put it. `name`: the steady name a layout knows it by (`named`).
/// `shift`: its rows are in the person's own order (`Set::Lines`, every row with an `id`): each has a grip to drag it by. Sent with `{ "id", "passed" }`: the row
/// that was moved, and the farthest row it went past, on the far side of which it now stands.
#[derive(Clone, Debug, Default, Serialize)]
pub struct Section { pub id: String, pub title: String, pub set: Set, pub parts: Vec<Part>, #[serde(skip_serializing_if = "is_false")] pub wide: bool, #[serde(skip_serializing_if = "Area::is_main")] pub area: Area, #[serde(skip_serializing_if = "Option::is_none")] pub shift: Option<Act>, #[serde(skip)] pub name: &'static str }
/// Slides up over the screen; `close` is sent when the person puts it away. A new `key` is a new sheet, with empty fields. `button`: beside the title.
#[derive(Clone, Debug, Serialize)]
pub struct Sheet { pub key: String, pub title: String, #[serde(skip_serializing_if = "Option::is_none")] pub button: Option<Button>, pub parts: Vec<Part>, #[serde(skip_serializing_if = "Vec::is_empty")] pub foot: Vec<Part>, pub close: Act }

/// What using a part does. The painter sends `{act, of, value, fields}`: `of` as it stands here; `value` what the part gives (a switch: true or false; a choice: the id
/// that was pressed, also where many can be on; a slider: the number; a field or an amount: its text); `fields` the text of every field in sight by id.
#[derive(Clone, Debug, Default, Serialize)]
pub struct Act {
    pub act: String,
    #[serde(skip_serializing_if = "Value::is_null")] pub of: Value,
    /// Asked first; the action goes only after a yes.
    #[serde(skip_serializing_if = "Option::is_none")] pub ask: Option<Ask>,
}
/// Without a `no` the painter takes the word for Cancel from `Words`.
#[derive(Clone, Debug, Default, Serialize)]
pub struct Ask {
    pub title: String,
    #[serde(skip_serializing_if = "String::is_empty")] pub text: String,
    pub yes: String,
    #[serde(skip_serializing_if = "String::is_empty")] pub no: String,
    #[serde(skip_serializing_if = "is_false")] pub bad: bool,
    #[serde(skip_serializing_if = "Option::is_none")] pub icon: Option<Icon>,
    /// Something to type; yes works only once there is text, which goes along in `fields`.
    #[serde(skip_serializing_if = "Option::is_none")] pub field: Option<Input>,
}
#[derive(Clone, Debug, Serialize)]
pub struct Asking { pub ask: Ask, pub yes: Act, pub no: Act }

/// `lines`: how many lines high it starts; 1 is a single line. `kind`: which keyboard.
#[derive(Clone, Debug, Serialize)]
pub struct Input { pub id: String, pub label: String, pub text: String, pub lines: u32, pub kind: Typing }
/// `group`: a heading over it and what follows.
#[derive(Clone, Debug, Default, Serialize)]
pub struct Choice { pub id: String, pub label: String, #[serde(skip_serializing_if = "String::is_empty")] pub group: String }
/// A round sample of a colour; with `inner`, half of it is a second colour.
#[derive(Clone, Debug, Default, Serialize)]
pub struct Swatch { pub id: String, pub label: String, pub colour: String, #[serde(skip_serializing_if = "String::is_empty")] pub inner: String }
/// `wide`: over the whole width.
#[derive(Clone, Debug, Serialize)]
pub struct Button { pub label: String, pub tone: Tone, #[serde(skip_serializing_if = "is_false")] pub wide: bool, pub enabled: bool, #[serde(skip_serializing_if = "Option::is_none")] pub icon: Option<Icon>, pub act: Act }
/// A button with only an icon. With a `menu` it opens that. `on`: the icon is filled in. `word`: written beside the icon. `name`: what a layout knows it by.
#[derive(Clone, Debug, Serialize)]
pub struct Key { pub icon: Icon, pub label: String, #[serde(skip_serializing_if = "String::is_empty")] pub word: String, #[serde(skip_serializing_if = "is_false")] pub on: bool, pub enabled: bool, #[serde(skip_serializing_if = "is_false")] pub bad: bool, #[serde(skip_serializing_if = "Option::is_none")] pub act: Option<Act>, #[serde(skip_serializing_if = "Vec::is_empty")] pub menu: Vec<MenuItem>, #[serde(skip)] pub name: &'static str }
/// `group`: a line above it. With `switch` it can be on or off, with `amount` it counts: both leave the menu open, and the next description changes them where they
/// are. With `under` it opens those in the menu's place, and a line leads back; its own `act` is not sent then.
#[derive(Clone, Debug, Serialize)]
pub struct MenuItem { pub label: String, pub act: Act, #[serde(skip_serializing_if = "Option::is_none")] pub icon: Option<Icon>, #[serde(skip_serializing_if = "is_false")] pub on: bool, #[serde(skip_serializing_if = "is_false")] pub bad: bool, #[serde(skip_serializing_if = "is_false")] pub group: bool, #[serde(skip_serializing_if = "Option::is_none")] pub switch: Option<bool>, #[serde(skip_serializing_if = "Option::is_none")] pub amount: Option<Amount>, #[serde(skip_serializing_if = "Vec::is_empty")] pub under: Vec<MenuItem> }
/// A number to change: less, more, or typed (`set` with the text). A side with no action is at its end. `of`: what it is a number of, for a screen reader.
#[derive(Clone, Debug, Default, Serialize)]
pub struct Amount { pub text: String, #[serde(skip_serializing_if = "String::is_empty")] pub unit: String, pub of: String, #[serde(skip_serializing_if = "Option::is_none")] pub less: Option<Act>, #[serde(skip_serializing_if = "Option::is_none")] pub more: Option<Act>, #[serde(skip_serializing_if = "Option::is_none")] pub set: Option<Act> }

/// What swiping a `Line` to one side does: the icon and the word lie under it and light up once it is pulled far enough. `bad`: in the colour of harm. `leaves`: the
/// act takes the row away, so it slides off. A swipe is a shortcut: what it does is also reachable without one, by the row's menu or elsewhere.
#[derive(Clone, Debug, Serialize)]
pub struct Swipe { pub icon: Icon, pub word: String, pub act: Act, #[serde(skip_serializing_if = "is_false")] pub bad: bool, #[serde(skip_serializing_if = "is_false")] pub leaves: bool }

/// The one row of every list.
#[derive(Clone, Debug, Default, Serialize)]
pub struct Line {
    /// The same thing keeps its id, so that it can be seen to move.
    #[serde(skip_serializing_if = "String::is_empty")] pub id: String,
    /// Its place in a list of the most this or that.
    #[serde(skip_serializing_if = "String::is_empty")] pub rank: String,
    #[serde(skip_serializing_if = "Option::is_none")] pub picture: Option<Picture>,
    #[serde(skip_serializing_if = "Option::is_none")] pub icon: Option<Icon>,
    /// In front of the title, stronger.
    #[serde(skip_serializing_if = "String::is_empty")] pub lead: String,
    pub title: String,
    #[serde(skip_serializing_if = "String::is_empty")] pub note: String,
    /// A line under it filled this far, 0 to 1.
    #[serde(skip_serializing_if = "Option::is_none")] pub share: Option<f64>,
    /// A word that stands out, behind the title: "Update".
    #[serde(skip_serializing_if = "String::is_empty")] pub badge: String,
    /// At the end, in the colour of `mark`.
    #[serde(skip_serializing_if = "String::is_empty")] pub value: String,
    pub mark: Mark,
    /// The mark is a guess: drawn as a ring instead of a full dot.
    #[serde(skip_serializing_if = "is_false")] pub guess: bool,
    #[serde(skip_serializing_if = "is_false")] pub dim: bool,
    /// Can be ticked, and whether it is.
    #[serde(skip_serializing_if = "Option::is_none")] pub ticked: Option<bool>,
    /// This is the one that is playing (or, `false`, paused): its title in the accent, and a sign where its number stood.
    #[serde(skip_serializing_if = "Option::is_none")] pub playing: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")] pub rating: Option<Rating>,
    /// May take more than one line.
    #[serde(skip_serializing_if = "is_false")] pub long: bool,
    #[serde(skip_serializing_if = "Option::is_none")] pub act: Option<Act>,
    #[serde(skip_serializing_if = "Option::is_none")] pub amount: Option<Amount>,
    /// With words on them, where an icon would not say it.
    #[serde(skip_serializing_if = "Vec::is_empty")] pub buttons: Vec<Button>,
    #[serde(skip_serializing_if = "Vec::is_empty")] pub keys: Vec<Key>,
    #[serde(skip_serializing_if = "Vec::is_empty")] pub menu: Vec<MenuItem>,
    /// Where a menu would be too much to say for every row: what asks for it. The core then puts `menu` on this one, and the painter opens it where it was asked for.
    #[serde(skip_serializing_if = "Option::is_none")] pub menu_act: Option<Act>,
    /// Pulled to the right, and to the left.
    #[serde(skip_serializing_if = "Option::is_none")] pub swipe_right: Option<Swipe>,
    #[serde(skip_serializing_if = "Option::is_none")] pub swipe_left: Option<Swipe>,
}
/// A score at the end of a row: a star in the colour of its band, the number, how many gave it, a word ("AVG"). `label`: the whole of it for a screen reader.
#[derive(Clone, Debug, Default, Serialize)]
pub struct Rating { pub label: String, pub number: String, #[serde(skip_serializing_if = "String::is_empty")] pub count: String, #[serde(skip_serializing_if = "String::is_empty")] pub word: String, pub band: Band }
/// The top of a page about one thing (an album, a channel): its picture large, the title, whose it is (`by`, pressed with `open`), a line of facts, a rating, and what
/// can be done with all of it.
#[derive(Clone, Debug, Default, Serialize)]
pub struct Header { pub picture: Picture, pub title: String, #[serde(skip_serializing_if = "String::is_empty")] pub by: String, #[serde(skip_serializing_if = "Option::is_none")] pub open: Option<Act>, #[serde(skip_serializing_if = "String::is_empty")] pub facts: String, #[serde(skip_serializing_if = "Option::is_none")] pub rating: Option<Rating>, #[serde(skip_serializing_if = "Vec::is_empty")] pub buttons: Vec<Button>, #[serde(skip_serializing_if = "Vec::is_empty")] pub keys: Vec<Key> }
/// `name` stands in for a picture that is not there (its first letter), or else `icon`.
#[derive(Clone, Debug, Default, Serialize)]
pub struct Picture { pub url: String, #[serde(skip_serializing_if = "String::is_empty")] pub name: String, #[serde(skip_serializing_if = "Option::is_none")] pub icon: Option<Icon>, #[serde(skip_serializing_if = "is_false")] pub round: bool, #[serde(skip_serializing_if = "Cut::is_usual")] pub shape: Cut }
/// Something with a picture, beside others like it. `badge`: on the picture (a length, LIVE), in the colour of `mark`. `share`: a line along the picture's lower edge,
/// filled this far. `by`: whose it is, with a picture and an action of its own.
#[derive(Clone, Debug, Default, Serialize)]
pub struct Tile { #[serde(skip_serializing_if = "String::is_empty")] pub id: String, pub title: String, #[serde(skip_serializing_if = "String::is_empty")] pub note: String, pub picture: Picture, #[serde(skip_serializing_if = "String::is_empty")] pub badge: String, pub mark: Mark, #[serde(skip_serializing_if = "Option::is_none")] pub share: Option<f64>, #[serde(skip_serializing_if = "Option::is_none")] pub by: Option<By>, #[serde(skip_serializing_if = "Option::is_none")] pub act: Option<Act>, #[serde(skip_serializing_if = "Vec::is_empty")] pub menu: Vec<MenuItem>, /** a score, under the words */ #[serde(skip_serializing_if = "Option::is_none")] pub rating: Option<Rating>, /** as `Line::menu_act` */ #[serde(skip_serializing_if = "Option::is_none")] pub menu_act: Option<Act> }
/// `label`: what pressing it does, for a screen reader.
#[derive(Clone, Debug, Default, Serialize)]
pub struct By { pub picture: Picture, pub label: String, pub act: Act }
/// A small icon that says something: "Pinned". Without `shown` only a screen reader says the word.
#[derive(Clone, Debug, Serialize)]
pub struct Sign { pub icon: Icon, pub label: String, pub mark: Mark, #[serde(skip_serializing_if = "is_false")] pub shown: bool }
/// What somebody said about something. `strong`: whose it is about. `above` and `signs`: over the name and behind the keys. `inset`: an answer to the one before.
/// `fold`: the quiet line under it that opens its answers (`open`), or only fetches something (none).
#[derive(Clone, Debug, Serialize)]
pub struct Remark { pub id: String, pub by: By, pub name: String, #[serde(skip_serializing_if = "is_false")] pub strong: bool, #[serde(skip_serializing_if = "String::is_empty")] pub note: String, #[serde(skip_serializing_if = "Option::is_none")] pub above: Option<Sign>, pub spans: Vec<Span>, #[serde(skip_serializing_if = "Vec::is_empty")] pub keys: Vec<Key>, #[serde(skip_serializing_if = "Vec::is_empty")] pub signs: Vec<Sign>, #[serde(skip_serializing_if = "Option::is_none")] pub fold: Option<Fold>, #[serde(skip_serializing_if = "is_false")] pub inset: bool, #[serde(skip_serializing_if = "Vec::is_empty")] pub menu: Vec<MenuItem> }
#[derive(Clone, Debug, Serialize)]
pub struct Fold { pub label: String, #[serde(skip_serializing_if = "Option::is_none")] pub open: Option<bool>, pub act: Act }
#[derive(Clone, Debug, Serialize)]
pub struct Link { pub title: String, pub note: String, pub icon: Icon, pub act: Act }
#[derive(Clone, Debug, Serialize)]
pub struct Number { pub big: String, pub small: String }
/// `said`: what a touch on it tells. `line`: the height of the line over it; none where it was not measured.
#[derive(Clone, Debug, Serialize)]
pub struct Bar { pub label: String, pub said: String, pub value: f64, #[serde(skip_serializing_if = "Option::is_none")] pub line: Option<f64> }
/// What a height means: its name and what the highest one stands for.
#[derive(Clone, Debug, Serialize)]
pub struct Scale { pub name: String, pub most: String }
/// A box of a map: its corner, its size, a colour (#rrggbb). `faint`: only there to close the room in.
#[derive(Clone, Debug, Default, Serialize)]
pub struct Solid { pub x: f64, pub y: f64, pub z: f64, pub w: f64, pub d: f64, pub h: f64, pub colour: String, #[serde(skip_serializing_if = "String::is_empty")] pub tag: String, #[serde(skip_serializing_if = "String::is_empty")] pub label: String, #[serde(skip_serializing_if = "String::is_empty")] pub note: String, #[serde(skip_serializing_if = "is_false")] pub on: bool, #[serde(skip_serializing_if = "is_false")] pub faint: bool, #[serde(skip_serializing_if = "Option::is_none")] pub act: Option<Act> }
/// A piece of running text: `act` makes it a link (in a step, a time that starts a timer). `bold`, `italic` and `code` are how it is written.
#[derive(Clone, Debug, Default, Serialize)]
pub struct Span { pub text: String, #[serde(skip_serializing_if = "is_false")] pub bold: bool, #[serde(skip_serializing_if = "is_false")] pub italic: bool, #[serde(skip_serializing_if = "is_false")] pub code: bool, #[serde(skip_serializing_if = "Option::is_none")] pub act: Option<Act> }

macro_rules! names { ($($(#[$m:meta])* $n:ident { $first:ident $(, $v:ident)* $(,)? })*) => { $($(#[$m])* #[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Serialize, VariantNames)] #[serde(rename_all = "camelCase")] #[strum(serialize_all = "camelCase")] pub enum $n { #[default] $first $(, $v)* } impl $n { pub const ALL: &'static [$n] = &[$n::$first $(, $n::$v)*]; })* } }
names! {
    /// How a picture is cut. `usual`: as its place has it (a tile 4 by 3; on a shelf or in a row 16 by 9). `tall`: 9 by 16. A grid fits more of the narrow ones across.
    Cut { Usual, Square, Wide, Tall }
    /// The colour of a rating's star.
    Band { Top, Good, Warn, Bad, Muted }
    Step { Welcome, Working, Done, Failed }
    /// How words or a button look: `Strong` is the one thing to do here, `Figure` the number a card is about, `Warn` something to know about, `Bad` an error or something
    /// that cannot be undone.
    Tone { Plain, Quiet, Title, Big, Figure, Strong, Warn, Bad }
    /// How things stand: nothing to say, fine, running out, gone.
    Mark { None, Good, Warn, Bad, Accent }
    /// A card; no card, each part a line of the page by itself; one card for a list, each part its own row; tiles beside each other.
    Set { Card, Bare, Lines, Grid }
    /// How a few choices stand: beside each other on as many lines as it takes, in one line that scrolls sideways, two and two with a tick, or joined in one pill.
    Spread { Chips, Line, Tiles, Pill }
    Typing { Words, Title, Number, Address, Secret, Code }
    Lettering { Default, Smallcaps, Mono }
    Edge { None, Shadow, Outline }
}

/// A day of `Part::Calendar`; one with no label is a blank. `said`: the whole date, for a screen reader.
#[derive(Clone, Debug, Default, Serialize)]
pub struct Day { pub label: String, #[serde(skip_serializing_if = "String::is_empty")] pub said: String, #[serde(skip_serializing_if = "is_false")] pub on: bool, #[serde(skip_serializing_if = "is_false")] pub today: bool, #[serde(skip_serializing_if = "Option::is_none")] pub act: Option<Act> }

/// A row of `Part::Arrange`. `fixed`: it stays as it is. `full`: it is out, and there is no room to put it in.
#[derive(Clone, Debug, Serialize)]
pub struct Arranged { pub id: String, pub label: String, pub icon: Icon, #[serde(skip_serializing_if = "is_false")] pub on: bool, #[serde(skip_serializing_if = "is_false")] pub fixed: bool, #[serde(skip_serializing_if = "is_false")] pub full: bool }

/// One piece of a written page (`Part::Markdown`), top to bottom. The app's core reads its own writing; a painter never sees the marks.
#[derive(Clone, Debug, Serialize, VariantNames)]
#[serde(tag = "block", rename_all = "camelCase")]
#[strum(serialize_all = "camelCase")]
pub enum Block {
    /// `level` 1 is the largest.
    Heading { level: u8, spans: Vec<Span> },
    Paragraph { spans: Vec<Span> },
    /// A line of a list, `depth` lists deep. `mark`: its dot or number. With `ticked` it is a line of a checklist, drawn with a box for its mark; `act` ticks it.
    Item { depth: u8, mark: String, spans: Vec<Span>, #[serde(skip_serializing_if = "Option::is_none")] ticked: Option<bool>, #[serde(skip_serializing_if = "Option::is_none")] act: Option<Act> },
    Quote { spans: Vec<Span> },
    /// Kept as it is written.
    Code { text: String },
    Rule,
}

#[derive(Clone, Debug, Serialize, VariantNames)]
#[serde(tag = "part", rename_all = "camelCase")]
#[strum(serialize_all = "camelCase")]
pub enum Part {
    Text { text: String, tone: Tone },
    Switch { label: String, #[serde(skip_serializing_if = "String::is_empty")] note: String, on: bool, act: Act },
    /// `many`: any number can be on, otherwise one of them. `beside`: a key in the same line that belongs with them.
    Choices { options: Vec<Choice>, on: Vec<String>, #[serde(skip_serializing_if = "is_false")] many: bool, act: Act, set: Spread, #[serde(skip_serializing_if = "Option::is_none")] beside: Option<Button> },
    /// One of many: opens a menu.
    Pick { label: String, options: Vec<Choice>, on: String, act: Act },
    Swatches { options: Vec<Swatch>, on: String, act: Act },
    /// Sends its number when it is let go. `steps`: how many it goes in from one end to the other, else it is smooth. `said`: the value in words, beside the label.
    Slider { label: String, #[serde(skip_serializing_if = "String::is_empty")] said: String, value: f64, min: f64, max: f64, #[serde(skip_serializing_if = "Option::is_none")] steps: Option<u32>, act: Act },
    /// Without a label only the number stands there.
    Number { #[serde(skip_serializing_if = "String::is_empty")] label: String, #[serde(skip_serializing_if = "String::is_empty")] note: String, amount: Amount },
    Buttons { buttons: Vec<Button> },
    /// Something to type. With `save`, a button by that name shows while the text differs from `text`; `live` is sent with every change, `left` when it is left or Done is pressed and the text differs.
    Field { field: Input, #[serde(skip_serializing_if = "Option::is_none")] save: Option<Button>, #[serde(skip_serializing_if = "Option::is_none")] live: Option<Act>, #[serde(skip_serializing_if = "Option::is_none")] left: Option<Act> },
    Line(Box<Line>),
    Header(Box<Header>),
    Tile(Box<Tile>),
    Picture(Picture),
    /// Things with their pictures in one line that scrolls sideways.
    Shelf { items: Vec<Tile> },
    /// Places to go, as a table of cards.
    Links { links: Vec<Link> },
    /// A step of a method. With an `act` somebody is working by it.
    Step { number: usize, spans: Vec<Span>, #[serde(skip_serializing_if = "is_false")] done: bool, #[serde(skip_serializing_if = "is_false")] now: bool, #[serde(skip_serializing_if = "Option::is_none")] act: Option<Act> },
    /// Running text, with links and times to press. With `lines` it shows that many until somebody wants the rest; 0 shows all of it.
    Prose { spans: Vec<Span>, lines: u32 },
    /// A written page to read: headings, lists, quotes, code, with links and boxes to tick. All of it can be selected. With `act` a press anywhere else goes back to
    /// writing it (writing is a `Field` of several lines; the core says which of the two there is).
    Markdown { blocks: Vec<Block>, #[serde(skip_serializing_if = "Option::is_none")] act: Option<Act> },
    Remark(Box<Remark>),
    /// A month to pick a day in, made by `calendar`. `heads`: the seven days over the columns. `days`: row by row, seven to a row, with blank ones before the first.
    /// `before` and `after` are the months the two arrows go to.
    Calendar { title: String, heads: Vec<String>, days: Vec<Day>, earlier: Act, before: String, later: Act, after: String },
    /// Boxes on a floor, drawn in the order they are given; as large as fits. Tapping one sends its `act`. `path`: a line walked over the floor. Seen from a corner, or
    /// from the front, where every name has room.
    Map { boxes: Vec<Solid>, path: Vec<(f64, f64)>, label: String, #[serde(skip_serializing_if = "is_false")] front: bool },
    /// Figures side by side; `tiles`: each on a card of its own.
    Numbers { numbers: Vec<Number>, #[serde(skip_serializing_if = "is_false")] tiles: bool },
    /// Bars over time; `most` is the one told until another is touched. With a line over them, `scales` says what the bars and the line are, each with a scale of its own.
    Bars { bars: Vec<Bar>, most: usize, #[serde(skip_serializing_if = "Vec::is_empty")] scales: Vec<Scale> },
    /// A table of strengths, 0 to 1, with what a touch on each tells; `most` is (row, column). `columns` stand at equal distances.
    Heat { rows: Vec<String>, columns: Vec<String>, cells: Vec<Vec<f64>>, said: Vec<Vec<String>>, most: (usize, usize) },
    /// A name, a note and a line filled for `share` (0 to 1).
    Meter { label: String, note: String, share: f64 },
    /// A square code for a camera.
    Code { text: String, label: String },
    /// Something is being done.
    Busy { text: String },
    /// There is nothing here, and why.
    Blank { icon: Icon, text: String },
    /// Which of the app's places are in, and in what order: each row is pressed to put it in or take it out, and those that are in are dragged by a grip. `flip` is
    /// sent with the row's id; `shift` with `{ "id", "to" }`, its new place among those that are in, from 0. The rows come with those first, in their order.
    Arrange { rows: Vec<Arranged>, flip: Act, shift: Act },
    /// The kit's own panel of styles and colours; it sends `act` with `of` = style, palette or follow.
    Appearance { act: String, search: String, add: String, title: String, lines: Vec<(String, String)>, menu: Vec<String> },
    /// The look being worn, in small: a search field with a key, a title, a few lines with a word beside them, and a menu.
    LookSample { search: String, button: String, title: String, lines: Vec<(String, String)>, menu: Vec<String> },
    /// Words over a picture, as captions are drawn: `size` in per cent of the usual, `strength` of the background from 0 to 100.
    TextSample { text: String, size: f64, font: Lettering, edge: Edge, colour: String, back: String, strength: f64 },
    /// Something the platform has a whole part of its own for; it draws itself. Each has its reason in the app's native/screens.json.
    Own { name: OwnPart },
}
