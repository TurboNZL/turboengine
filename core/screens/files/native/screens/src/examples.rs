//! Screens that use every part, every field and every value there is, for painters to be tried on. Each struct is written out in full here, without `..`, so that a
//! new field does not compile until an example shows it; tests/module.rs checks that no field is left at nothing and that every value of every list is used.
use crate::*;
use serde_json::json;

fn act_() -> Act { Act { act: "press".into(), of: json!({ "id": 1 }), ask: None } }
fn asked() -> Act { Act { ask: Some(ask()), ..act_() } }
fn ask() -> Ask { Ask { title: "Delete it?".into(), text: "It cannot be brought back.".into(), yes: "Delete".into(), no: "Keep it".into(), bad: true, icon: Some(Icon::Trash2), field: Some(Input { id: "sure".into(), label: "Type its name".into(), text: "Milk".into(), lines: 1, kind: Typing::Words }) } }
fn menu() -> Vec<MenuItem> {
    let one = |label: &str| MenuItem { label: label.into(), act: act_(), icon: Some(Icon::Check), on: false, bad: false, group: false, switch: None, amount: None, under: vec![] };
    vec![MenuItem { on: true, ..one("Chosen") }, MenuItem { switch: Some(true), ..one("Shuffle") }, MenuItem { amount: Some(Amount { less: None, set: None, ..amount() }), ..one("Memories") }, MenuItem { under: vec![one("Play next"), one("Play last")], ..one("Queue") }, MenuItem { icon: Some(Icon::Trash2), act: asked(), bad: true, group: true, ..one("Delete") }]
}
fn by() -> By { By { picture: picture(), label: "Go to Anna".into(), act: act_() } }
fn sign(shown: bool) -> Sign { Sign { icon: Icon::Check, label: "Pinned".into(), mark: Mark::Bad, shown } }
fn spans() -> Vec<Span> { vec![Span { text: "Rest it for ".into(), bold: false, italic: true, code: false, act: None }, Span { text: "10 minutes".into(), bold: true, italic: false, code: true, act: Some(act_()) }] }
/// A written page with every kind of block.
fn blocks() -> Vec<Block> {
    let say = |t: &str| vec![Span { text: t.into(), ..Span::default() }];
    let item = |depth, mark: &str, t: &str, ticked| Block::Item { depth, mark: mark.into(), spans: say(t), ticked, act: Option::is_some(&ticked).then(act_) };
    vec![Block::Heading { level: 1, spans: say("Shopping") }, Block::Paragraph { spans: spans() }, Block::Heading { level: 3, spans: say("For Saturday") }, item(0, "•", "Bread", None), item(1, "2.", "Rye", None), item(0, "•", "Milk", Some(false)), item(0, "•", "Eggs", Some(true)), Block::Quote { spans: say("Ask Anna first.") }, Block::Code { text: "2 l + 1 l = 3 l\n  kept as written".into() }, Block::Rule]
}
fn button_() -> Button { Button { label: "Go on".into(), tone: Tone::Strong, wide: true, enabled: true, icon: Some(Icon::Plus), act: act_() } }
fn key_() -> Key { Key { icon: Icon::Check, label: "Done".into(), word: "3".into(), on: true, enabled: true, bad: true, act: Some(act_()), menu: vec![], name: "Done" } }
fn menu_key_() -> Key { Key { act: None, menu: menu(), word: String::new(), on: false, bad: false, name: "More", ..key_() } }
fn amount() -> Amount { Amount { text: "2".into(), unit: "kg".into(), of: "Flour".into(), less: Some(act_()), more: Some(act_()), set: Some(act_()) } }
fn picture() -> Picture { Picture { url: "https://example.org/a.jpg".into(), name: "Anna".into(), icon: Some(Icon::Plus), round: true, shape: Cut::Square } }
fn rating() -> Rating { Rating { label: "Rated 8.4 by 120".into(), number: "8.4".into(), count: "120".into(), word: "AVG".into(), band: Band::Good } }
fn line() -> Line { Line { id: "line".into(), rank: "1".into(), picture: Some(picture()), icon: Some(Icon::Check), lead: "2 kg".into(), title: "Flour".into(), note: "White".into(), share: Some(0.6), badge: "New".into(), value: "2 left".into(), mark: Mark::Good, guess: true, dim: true, ticked: Some(true), playing: Some(true), rating: Some(rating()), long: true, act: Some(act_()), amount: Some(amount()), buttons: vec![button_()], keys: vec![key_(), menu_key_()], menu: menu(), menu_act: Some(act_()), swipe_right: Some(Swipe { icon: Icon::Check, word: "Done".into(), act: act_(), bad: true, leaves: true }), swipe_left: Some(Swipe { icon: Icon::Trash2, word: "Bin".into(), act: act_(), bad: true, leaves: true }) } }
fn tile() -> Tile { Tile { id: "tile".into(), title: "Pancakes".into(), note: "20 minutes".into(), picture: picture(), badge: "12:04".into(), mark: Mark::Bad, share: Some(0.4), by: Some(by()), act: Some(act_()), menu: menu(), rating: Some(rating()), menu_act: Some(act_()) } }
fn choices_() -> Vec<Choice> { ["Red", "Green", "Blue"].map(|c| Choice { id: c.to_lowercase(), label: c.into(), group: "Colours".into() }).into() }
fn sample() -> (String, String, Vec<(String, String)>, Vec<String>) { ("Search".into(), "Add".into(), vec![("Milk".into(), "2".into())], vec!["Edit".into(), "Delete".into()]) }

/// One of every part, with every field in use. A part that is not here fails the tests.
pub fn full(kind: &str) -> Part {
    let (search, word, lines, items) = sample();
    match kind {
        "text" => Part::Text { text: "Words".into(), tone: Tone::Plain },
        "switch" => Part::Switch { label: "Tell me".into(), note: "Once a day".into(), on: true, act: act_() },
        "choices" => Part::Choices { options: choices_(), on: vec!["red".into(), "blue".into()], many: true, act: act_(), set: Spread::Chips, beside: Some(button_()) },
        "pick" => Part::Pick { label: "Colour".into(), options: choices_(), on: "green".into(), act: act_() },
        "swatches" => Part::Swatches { options: vec![Swatch { id: "ink".into(), label: "Ink".into(), colour: "#101018".into(), inner: "#7aa2ff".into() }, Swatch { id: "red".into(), label: "Red".into(), colour: "#cc3344".into(), inner: String::new() }], on: "ink".into(), act: act_() },
        "slider" => Part::Slider { label: "Strength".into(), said: "40 %".into(), value: 40.0, min: 10.0, max: 100.0, steps: Some(9), act: act_() },
        "number" => Part::Number { label: "Portions".into(), note: "For four".into(), amount: amount() },
        "buttons" => Part::Buttons { buttons: vec![button_()] },
        "field" => Part::Field { field: Input { id: "name".into(), label: "Name".into(), text: "Anna".into(), lines: 1, kind: Typing::Title }, save: Some(button_()), live: Some(act_()), left: Some(act_()) },
        "line" => line().into(),
        "tile" => tile().into(),
        "picture" => Part::Picture(picture()),
        "header" => Header { picture: picture(), title: "Boathouse".into(), by: "The Lanterns".into(), open: Some(act_()), facts: "1998 · 9 songs · 41 min".into(), rating: Some(rating()), buttons: vec![button_()], keys: vec![key_(), menu_key_()] }.into(),
        "shelf" => Part::Shelf { items: vec![tile(), Tile { id: "other".into(), ..tile() }] },
        "links" => Part::Links { links: vec![Link { title: "History".into(), note: "120 things".into(), icon: Icon::Check, act: act_() }] },
        "step" => Part::Step { number: 2, spans: spans(), done: true, now: true, act: Some(act_()) },
        "markdown" => Part::Markdown { blocks: blocks(), act: Some(act_()) },
        "prose" => Part::Prose { spans: (0..12).flat_map(|_| spans()).collect(), lines: 3 },
        "remark" => Remark { id: "remark".into(), by: by(), name: "Anna".into(), strong: true, note: "2 days ago".into(), above: Some(sign(true)), spans: spans(), keys: vec![key_(), menu_key_()], signs: vec![sign(false)], fold: Some(Fold { label: "3 replies".into(), open: Some(true), act: act_() }), inset: true, menu: menu() }.into(),
        "map" => Part::Map { boxes: vec![Solid { x: 1.0, y: 1.0, z: 0.5, w: 2.0, d: 1.0, h: 2.0, colour: "#5588cc".into(), tag: "1".into(), label: "Bread".into(), note: "2 things".into(), on: true, faint: true, act: Some(act_()) }], path: vec![(0.0, 0.0), (3.0, 2.0)], label: "Map of the shop".into(), front: true },
        "numbers" => Part::Numbers { numbers: vec![Number { big: "12".into(), small: "this week".into() }, Number { big: "3 h".into(), small: "today".into() }], tiles: true },
        "bars" => Part::Bars { bars: vec![Bar { label: "Mon".into(), said: "Monday: 3".into(), value: 3.0, line: Some(1.0) }, Bar { label: "Tue".into(), said: "Tuesday: 5".into(), value: 5.0, line: Some(2.0) }], most: 1, scales: vec![Scale { name: "Things".into(), most: "5".into() }, Scale { name: "Hours".into(), most: "2 h".into() }] },
        "heat" => Part::Heat { rows: vec!["Mon".into(), "Tue".into()], columns: vec!["0".into(), "12".into()], cells: vec![vec![0.1, 1.0], vec![0.4, 0.7]], said: vec![vec!["Monday night: 1".into(), "Monday noon: 9".into()], vec!["Tuesday night: 4".into(), "Tuesday noon: 6".into()]], most: (0, 1) },
        "meter" => Part::Meter { label: "Reading".into(), note: "3 of 5".into(), share: 0.6 },
        "code" => Part::Code { text: "https://example.org".into(), label: "A code to point a camera at".into() },
        "busy" => Part::Busy { text: "Looking".into() },
        "calendar" => crate::calendar("2027-01", "2027-01-14", "2027-01-02", &act_(), &act_()),
        "arrange" => Part::Arrange { rows: vec![Arranged { id: "h".into(), label: "Home".into(), icon: Icon::Plus, on: true, fixed: false, full: false }, Arranged { id: "l".into(), label: "Library".into(), icon: Icon::Plus, on: true, fixed: false, full: false }, Arranged { id: "s".into(), label: "Search".into(), icon: Icon::Trash2, on: true, fixed: false, full: false }, Arranged { id: "set".into(), label: "Settings".into(), icon: Icon::Check, on: true, fixed: true, full: false }, Arranged { id: "i".into(), label: "History".into(), icon: Icon::Trash2, on: false, fixed: false, full: false }, Arranged { id: "u".into(), label: "Artists".into(), icon: Icon::Plus, on: false, fixed: false, full: true }], flip: act_(), shift: act_() },
        "blank" => Part::Blank { icon: Icon::Check, text: "Nothing is missing".into() },
        "appearance" => Part::Appearance { act: "look".into(), search, add: word, title: "My things".into(), lines, menu: items },
        "lookSample" => Part::LookSample { search, button: word, title: "My things".into(), lines, menu: items },
        "textSample" => Part::TextSample { text: "This is how they look".into(), size: 120.0, font: Lettering::Smallcaps, edge: Edge::Shadow, colour: "#ffffff".into(), back: "#000000".into(), strength: 60.0 },
        "own" => Part::Text { text: "What an app draws itself has no example here".into(), tone: Tone::Quiet },
        other => panic!("no example of {other}"),
    }
}

/// The other values of what has several, and the ends: nothing chosen, nothing left to press, an empty list, words too long for the line.
fn others() -> Vec<Section> {
    let long = "A name so long that it cannot stand on one line of a phone, however small the letters are";
    vec![
        section("tones", "Tones", Set::Card, Tone::ALL.iter().map(|t| text(*t, format!("{t:?}"))).collect()),
        section("buttons", "Buttons", Set::Card, Tone::ALL.iter().map(|t| button(format!("{t:?}"), act_()).tone(*t).part()).chain([button("Not now", act_()).when(false).part(), button(long, act_()).part()]).collect()),
        section("marks", "Marks", Set::Lines, Mark::ALL.iter().map(|m| Line { id: format!("{m:?}"), title: format!("{m:?}"), value: "3".into(), mark: *m, ..Line::default() }.into()).collect()),
        section("rows", "", Set::Lines, vec![
            Line { id: "plain".into(), title: "Only a title".into(), swipe_right: Some(Swipe { icon: Icon::Check, word: "Done".into(), act: act_(), bad: false, leaves: false }), swipe_left: Some(Swipe { icon: Icon::Trash2, word: "Bin".into(), act: act_(), bad: true, leaves: true }), ..Line::default() }.into(), Line { id: "open".into(), title: "Not ticked".into(), ticked: Some(false), act: Some(act_()), ..Line::default() }.into(),
            Line { id: "long".into(), title: long.into(), note: long.into(), menu: menu(), ..Line::default() }.into(), Line { id: "long too".into(), title: long.into(), note: long.into(), long: true, ..Line::default() }.into(),
            Line { id: "letter".into(), title: "No picture".into(), picture: Some(Picture { name: "Anna".into(), ..Picture::default() }), ..Line::default() }.into(), Line { id: "stand-in".into(), title: "No picture either".into(), picture: Some(Picture { icon: Some(Icon::Plus), ..Picture::default() }), ..Line::default() }.into(),
        ]),
        Section { shift: Some(act_()), ..section("own order", "In your own order", Set::Lines, ["First", "Second", "Third"].into_iter().map(|t| Line { id: format!("own {t}"), title: t.into(), menu: menu(), ..Line::default() }.into()).collect()) },
        Section { area: Area::Rail, ..section("rail", "Tags", Set::Lines, ["Baking", "Garden", "Money"].into_iter().map(|t| Line { id: format!("tag {t}"), title: t.into(), value: "3".into(), act: Some(act_()), ..Line::default() }.into()).collect()) },
        section("spreads", "Choices", Set::Card, Spread::ALL.iter().map(|s| Part::Choices { options: options([("a", "First"), ("b", "Second"), ("c", "Third")]), on: vec!["b".into()], many: false, act: act_(), set: *s, beside: None }).collect()),
        section("fields", "Fields", Set::Card, Typing::ALL.iter().map(|k| field(&format!("{k:?}"), &format!("{k:?}"), "", *k)).chain([area("area", "More words", "One\nTwo", 4), Part::Field { field: input("saved", "With a key", "As it was", Typing::Words), save: Some(button("Save", act_())), live: None, left: None }]).collect()),
        section("ends", "At its end", Set::Bare, vec![Part::Number { label: String::new(), note: String::new(), amount: Amount { text: "0".into(), of: "Flour".into(), more: Some(act_()), ..Amount::default() } }, Part::Slider { label: "All the way".into(), said: String::new(), value: 1.0, min: 0.0, max: 1.0, steps: None, act: act_() }, Part::Meter { label: "Not begun".into(), note: "0 of 5".into(), share: 0.0 }, switch("Off", false, act_())]),
        section("steps", "Steps", Set::Card, vec![Part::Step { number: 1, spans: vec![Span { text: "Mix ".into(), ..Span::default() }, Span { text: "flour".into(), bold: true, ..Span::default() }], done: false, now: false, act: None }]),
        section("remarks", "Remarks", Set::Bare, [(true, Some(false)), (false, None)].into_iter().enumerate().map(|(i, (first, open))| Remark { id: format!("r{i}"), by: By { picture: Picture { name: "Bo".into(), round: true, ..Picture::default() }, label: "Go to Bo".into(), act: act_() }, name: "Bo".into(), strong: false, note: "now".into(), above: None, spans: vec![Span { text: long.into(), ..Span::default() }], keys: vec![Key { word: "12".into(), ..key(Icon::Plus, "Like", act_()) }], signs: vec![], fold: Some(Fold { label: "3 replies".into(), open, act: act_() }), inset: !first, menu: vec![] }.into()).collect()),
        section("prose", "", Set::Card, vec![Part::Prose { spans: vec![Span { text: "All of it".into(), ..Span::default() }], lines: 0 }]),
        section("written", "", Set::Card, vec![Part::Markdown { blocks: blocks(), act: None }]),
        section("map", "From a corner", Set::Card, vec![Part::Map { boxes: vec![Solid { w: 2.0, d: 1.0, h: 2.0, colour: "#5588cc".into(), label: "Fridge".into(), ..Solid::default() }], path: vec![], label: "My kitchen".into(), front: false }]),
        section("captions", "Captions", Set::Card, Lettering::ALL.iter().flat_map(|f| Edge::ALL.iter().map(move |e| Part::TextSample { text: format!("{f:?}, {e:?}"), size: 100.0, font: *f, edge: *e, colour: "#ffffff".into(), back: "#000000".into(), strength: 0.0 })).collect()),
        section("shapes", "Shapes", Set::Lines, Cut::ALL.iter().map(|c| Line { id: format!("cut {c:?}"), title: format!("{c:?}"), rank: "2".into(), picture: Some(Picture { name: "Anna".into(), shape: *c, ..Picture::default() }), playing: Some(false), ..Line::default() }.into()).collect()),
        section("bands", "Bands", Set::Lines, Band::ALL.iter().map(|b| Line { id: format!("band {b:?}"), title: format!("{b:?}"), rating: Some(Rating { band: *b, label: format!("{b:?}"), number: "5".into(), ..Rating::default() }), ..Line::default() }.into()).collect()),
        section("tall", "Tall", Set::Grid, (0..3).map(|i| Tile { id: format!("tall {i}"), title: format!("Short {i}"), picture: Picture { name: "Anna".into(), shape: Cut::Tall, ..Picture::default() }, ..Tile::default() }.into()).collect()),
        section("tiles", "Tiles", Set::Grid, (0..5).map(|i| Tile { id: format!("tile {i}"), title: if i == 2 { long.into() } else { format!("Thing {i}") }, act: Some(act_()), ..Tile::default() }.into()).collect()),
        section("none", "", Set::Lines, vec![]),
    ]
}

fn window(screen: Screen) -> Window {
    Window { key: "example".into(), depth: 1, tab: "one".into(), tabs: Tabs::new(vec![Tab { id: "one".into(), label: "One".into(), icon: Icon::Check, count: "3".into() }, Tab { id: "two".into(), label: "Two".into(), icon: Icon::Plus, count: String::new() }], Icon::Check, &Words::of("Example")), screen, running: vec![Line { id: "timer".into(), title: "Pasta".into(), value: "4:10".into(), keys: vec![key(Icon::Trash2, "Stop", act_())], ..Line::default() }], again: Some(1000.0) }
}
/// Everything a page can have at once, but the first screen, which stands instead of the rest.
fn page(sections: Vec<Section>) -> Screen {
    Screen {
        title: "Example".into(), join: None, back: Some(act_()), full: false, find: Some(Find { hint: "Search".into(), clear: "Clear".into(), text: "mi".into(), turn: 1, live: act_(), enter: act_() }),
        by_title: vec![key_()], tools: vec![menu_key_(), Key { enabled: false, ..key_() }], places: Some(Places { all: options([("red", "Red"), ("green", "Green"), ("blue", "Blue")]), at: "red".into(), go: act_() }), top: vec![quiet("On every place")],
        sections, more: Some(act_()), foot: vec![button("Back", act_()).when(false).part(), text(Tone::Quiet, "Step 1 of 7"), button("Next", act_()).strong().part()], sheet: None, asking: None, look: "parts line".into(),
    }
}
fn join(step: Step) -> Screen {
    let bad = step == Step::Failed;
    let said = |s: &str| if bad { s.to_string() } else { String::new() };
    Screen { title: "Example".into(), join: Some(Join {
        step, app: "Example".into(), line: "Open Example on your computer.".into(), how: vec!["Open Example on your computer.".into(), "Go to Settings.".into(), "Point this phone at the code.".into()], icons: vec![Icon::Plus, Icon::Check], found: if step == Step::Done { "Home".into() } else { String::new() },
        why: said("Your server did not answer."), fix: said("Try again"), help: bad.then(act_), detail: said("Status 502"), other: vec![field("address", "Address", "", Typing::Address), field("token", "Token", "", Typing::Secret)], scan: act_(), code: act_(), copy: act_(), back: act_(), opened: act_(),
    }), ..Screen::default() }
}

/// Every example by name. `own` gives the parts an app draws itself.
pub fn examples(own: impl Fn(OwnPart) -> Part) -> Vec<(String, Window)> {
    let mut out: Vec<(String, Window)> = Part::VARIANTS.iter().filter(|k| **k != "own").map(|k| (format!("part {k}"), window(page(vec![Section { id: format!("parts {k}"), title: "One".into(), set: Set::Card, parts: vec![full(k)], wide: true, area: Area::Side, name: "One", shift: None }])))).collect();
    for name in OWN_PARTS { out.push((format!("own {name:?}"), window(page(vec![section("own", "", Set::Bare, vec![own(*name)])])))); }
    out.extend(others().into_iter().map(|s| (format!("more {}", s.id), window(Screen { back: None, find: None, ..page(if s.area == Area::Rail { vec![s, section("beside", "Beside the rail", Set::Card, vec![quiet("The page")])] } else { vec![s] }) }))));
    out.push(("sheet".into(), window(Screen { sheet: Some(Sheet { key: "sheet".into(), title: "A sheet".into(), button: Some(button("Clear", act_())), parts: vec![field("sheet", "Name", "", Typing::Words)], foot: vec![button("Save", act_()).strong().part()], close: act_() }), ..page(vec![]) })));
    out.push(("asking".into(), window(Screen { asking: Some(Asking { ask: ask(), yes: act_(), no: act_() }), ..page(vec![]) })));
    out.push(("full".into(), window(Screen { full: true, ..page(vec![section("step", "", Set::Bare, vec![full("step")])]) })));
    out.push(("empty".into(), window(Screen::default())));
    out.extend(Step::ALL.iter().map(|s| (format!("join {s:?}"), window(join(*s)))));
    out
}
/// A message with everything it can have.
pub fn message() -> Say { Say { text: "Put on the list".into(), seconds: 9.0, undo: Some(act_()) } }
/// The same picture without one field, for every field it has: a painter that draws both alike ignores that field. Each comes with the way to it.
pub fn without(v: &Value) -> Vec<(String, Value)> {
    fn walk(v: &Value, at: &str, whole: &Value, out: &mut Vec<(String, Value)>) {
        match v {
            Value::Object(o) => for (k, x) in o { let to = format!("{at}/{k}"); let mut w = whole.clone(); w.pointer_mut(at).and_then(Value::as_object_mut).unwrap().remove(k); out.push((to.clone(), w)); walk(x, &to, whole, out); },
            Value::Array(l) => for (i, x) in l.iter().enumerate() { walk(x, &format!("{at}/{i}"), whole, out); },
            _ => {}
        }
    }
    let mut out = vec![]; walk(v, "", v, &mut out); out
}
