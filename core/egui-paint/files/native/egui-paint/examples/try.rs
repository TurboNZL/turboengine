//! A small app described with `turbo-screens` and drawn by the painter, so that its parts can be tried by hand. `cargo run --release --example try`, in a browser
//! built for wasm32, or without a window: `-- --shot out.png [--tab lists] [--size 900x640] [--scale 1.5] [--steps "click 10,10; wait 1"]`, and
//! `-- --shot out.png --example "part slider"` for one of the screens module's examples (`--list` names them).

use egui::Context;
use serde_json::Value;
use turbo_egui::{Page, kit::{Glass, Kit, Palette}};
use turbo_egui_paint::{Kitchen, Painter, Sent};
use turbo_screens::*;

struct Demo { painter: Painter, tab: String, palette: String, shuffle: bool, offline: bool, quality: String, sort: String, filter: Vec<String>, loud: f64, rows: i64, name: String, done: Vec<bool>, find: String, place: String, shown: Option<Window> }

const SONGS: [(&str, &str); 7] = [("Night Drive", "The Lanterns · 3:41"), ("Paper Boats", "Ada Mori · 2:58"), ("Slow Tide", "Fen · 4:12"), ("Copper Sky", "The Lanterns · 3:05"), ("Little Wires", "Oto Vale · 3:33"), ("Harbour Lights", "Ada Mori · 4:47"), ("Second Winter", "Fen · 3:19")];

impl Demo {
    fn window(&self) -> Window {
        let screen = match self.tab.as_str() {
            "lists" => Screen {
                title: "Library".into(),
                find: Some(Find { hint: "Search your music".into(), clear: "Clear".into(), text: String::new(), turn: 0, live: act("find"), enter: act("found") }),
                places: Some(Places { all: options([("songs", "Songs"), ("chores", "Checklist"), ("albums", "Albums")]), at: self.place.clone(), go: act("place") }),
                sections: match self.place.as_str() {
                    "chores" => vec![section("chores", "Tick them off", Set::Lines, ["Sort the covers", "Name the unnamed", "Back up the library"].iter().zip(&self.done).enumerate().map(|(i, (t, d))| Line { id: format!("c{i}"), title: (*t).into(), ticked: Some(*d), dim: *d, act: Some(act("tick").of(i as u64)), ..Line::default() }.into()).collect())],
                    "albums" => vec![section("none", "", Set::Bare, vec![Part::Blank { icon: Icon::Disc3, text: "Albums are tiles, and tiles are not painted yet.".into() }])],
                    _ => vec![section("songs", "", Set::Lines, SONGS.iter().enumerate().filter(|(_, (t, n))| format!("{t} {n}").to_lowercase().contains(&self.find.to_lowercase())).map(|(i, (t, n))| Line {
                        id: format!("s{i}"), title: (*t).into(), note: (*n).into(), picture: Some(Picture { name: (*t).into(), ..Picture::default() }), badge: if i == 1 { "New".into() } else { String::new() }, share: (i == 2).then_some(0.6), act: Some(act("play").of(*t)),
                        menu: vec![item("Play next", act("next").of(*t)).icon(Icon::Play), item("Shuffle", act("shuffle")).icon(Icon::Shuffle).switch(self.shuffle), group("Add to", Icon::Library, vec![item("Morning", act("add").of("Morning")), item("Road", act("add").of("Road"))]), item("Remove", act("remove").of(*t).sure(format!("Remove {t}?"), "It stays on the server.", "Remove")).icon(Icon::Trash2).bad().apart()],
                        ..Line::default() }.into()).collect())],
                },
                ..Screen::default()
            },
            "settings" => Screen {
                title: "Settings".into(),
                sections: vec![
                    card("play", "Playing", vec![
                        switch("Shuffle", self.shuffle, act("shuffle")),
                        Part::Switch { label: "Keep songs for offline".into(), note: "On this device only".into(), on: self.offline, act: act("offline") },
                        Part::Choices { options: options([("low", "Small"), ("mid", "Normal"), ("high", "Best")]), on: vec![self.quality.clone()], many: false, act: act("quality"), set: Spread::Pill, beside: None },
                        Part::Slider { label: "Loudness".into(), said: format!("{:.0} %", self.loud), value: self.loud, min: 0.0, max: 100.0, steps: Some(20), act: act("loud") },
                        pick("Sort by", options([("title", "Title"), ("artist", "Artist"), ("added", "Date added")]), self.sort.clone(), act("sort")),
                    ]),
                    card("look", "Colours", vec![
                        Part::Swatches { options: Palette::all().iter().filter(|p| p.1.dark).map(|(id, p)| Swatch { id: id.clone(), label: id.clone(), colour: format!("#{:02x}{:02x}{:02x}", p.accent.r(), p.accent.g(), p.accent.b()), inner: String::new() }).collect(), on: self.palette.clone(), act: act("palette") },
                        Part::Choices { options: options([("fav", "Favourites"), ("new", "New"), ("live", "Live"), ("local", "On this device")]), on: self.filter.clone(), many: true, act: act("filter"), set: Spread::Chips, beside: None },
                    ]),
                    card("device", "This device", vec![
                        Part::Number { label: "Rows kept".into(), note: "Press the number to type one".into(), amount: Amount { text: self.rows.to_string(), of: "Rows kept".into(), less: (self.rows > 0).then(|| act("less")), more: Some(act("more")), set: Some(act("rows")), unit: String::new() } },
                        Part::Field { field: input("name", "Name of this device", self.name.clone(), Typing::Title), save: Some(button("Save", act("name")).strong()), live: None, left: None },
                        Part::Buttons { buttons: vec![button("Look for updates", act("update")).icon(Icon::Clock), button("Forget this device", act("forget").sure("Forget this device?", "You would have to pair it again.", "Forget")).bad()] },
                    ]),
                ],
                ..Screen::default()
            },
            _ => Screen {
                title: "Listen".into(),
                tools: vec![menu_key(Icon::Info, "About", vec![item("Version 1", act("about")), item("Website", act("site")).icon(Icon::ExternalLink)])],
                sections: vec![
                    section("figures", "This week", Set::Bare, vec![Part::Numbers { numbers: [("214", "songs played"), ("11 h", "of listening"), ("3", "new albums"), ("7", "day streak")].map(|(b, s)| Number { big: b.into(), small: s.into() }).into(), tiles: true }]),
                    card("go", "Carry on", vec![
                        Part::Text { text: "Night Drive, by The Lanterns. Words on a card can be selected and copied.".into(), tone: Tone::Quiet },
                        Part::Meter { label: "The album".into(), note: "4 of 9".into(), share: 0.44 },
                        Part::Buttons { buttons: vec![button("Play", act("play")).strong().icon(Icon::Play), button("Shuffle all", act("shuffle")).icon(Icon::Shuffle)] },
                    ]),
                    section("places", "Go to", Set::Bare, vec![Part::Links { links: vec![Link { title: "History".into(), note: "1 204 plays".into(), icon: Icon::Clock, act: act("history") }, Link { title: "Artists".into(), note: "87".into(), icon: Icon::User, act: act("artists") }] }]),
                ],
                ..Screen::default()
            },
        };
        let tab = |id: &str, label: &str, icon| Tab { id: id.into(), label: label.into(), icon, count: String::new() };
        Window { key: self.tab.clone(), depth: 0, tab: self.tab.clone(), tabs: vec![tab("home", "Home", Icon::House), tab("lists", "Library", Icon::Library), tab("settings", "Settings", Icon::Settings)], screen, running: Vec::new(), again: None }
    }

    fn hear(&mut self, ctx: &Context, s: Sent) {
        let word = s.value.as_str().unwrap_or("").to_owned();
        let of = s.of.as_str().unwrap_or("").to_owned();
        match s.act.as_str() {
            "tab" => self.tab = word,
            "place" => self.place = word,
            "find" | "found" => if s.act == "find" { self.find = word },
            "shuffle" => { self.shuffle = s.value.as_bool().unwrap_or(!self.shuffle); self.painter.say(say(if self.shuffle { "Shuffle is on" } else { "Shuffle is off" }, None)); }
            "offline" => self.offline = s.value == Value::Bool(true),
            "quality" => self.quality = word,
            "sort" => self.sort = word,
            "filter" => if let Some(i) = self.filter.iter().position(|x| *x == word) { self.filter.remove(i); } else { self.filter.push(word) },
            "loud" => self.loud = s.value.as_f64().unwrap_or(self.loud),
            "palette" => { self.palette = word; self.painter.k = Kit::new(&self.palette); self.painter.k.dress(ctx); }
            "less" => self.rows -= 1,
            "more" => self.rows += 1,
            "rows" => self.rows = word.trim().parse().unwrap_or(self.rows),
            "name" => self.name = word,
            "tick" => if let Some(d) = s.of.as_u64().and_then(|i| self.done.get_mut(i as usize)) { *d = !*d },
            "remove" => self.painter.say(say(format!("{of} removed"), Some(act("back")))),
            other => self.painter.say(say(format!("{other} {of}").trim(), None)),
        }
    }
}

impl Page for Demo {
    fn palette(&self) -> &Palette { &self.painter.k.p }
    fn draw(&mut self, ui: &mut egui::Ui) -> Glass {
        let window = self.shown.clone().unwrap_or_else(|| self.window());
        let (glass, sent) = self.painter.draw(ui, &window);
        if !sent.is_empty() { ui.ctx().request_repaint(); }
        if self.shown.is_none() { for s in sent { self.hear(ui.ctx(), s); } }
        glass
    }
}

fn demo(ctx: &Context) -> Demo {
    let painter = Painter::new(ctx, "purple", Kitchen { words: Words::of("The try page"), icon: |_| None });
    Demo { painter, tab: "home".into(), palette: "purple".into(), shuffle: false, offline: true, quality: "mid".into(), sort: "added".into(), filter: vec!["new".into()], loud: 40.0, rows: 3, name: "Living room".into(), done: vec![true, false, false], find: String::new(), place: "songs".into(), shown: None }
}

fn main() {
    #[cfg(not(target_arch = "wasm32"))]
    {
        let args: Vec<String> = std::env::args().skip(1).collect();
        let word = |w: &str| args.iter().position(|a| a == w).and_then(|i| args.get(i + 1)).cloned();
        let examples = || turbo_screens::examples::examples(|_| unreachable!("no parts of its own"));
        if args.iter().any(|a| a == "--list") { for (name, _) in examples() { println!("{name}"); } return; }
        if let Some(file) = word("--shot") {
            let size = word("--size").and_then(|s| s.split_once('x').and_then(|(w, h)| Some([w.parse().ok()?, h.parse().ok()?]))).unwrap_or([900.0, 700.0]);
            let scale = word("--scale").and_then(|s| s.parse().ok()).unwrap_or(1.0);
            let (tab, example) = (word("--tab"), word("--example"));
            let mut s = turbo_egui::shot::Shot::new(size, scale, move |ctx| {
                let mut d = demo(ctx);
                if let Some(t) = tab { d.tab = t; }
                if let Some(name) = example { d.shown = Some(examples().into_iter().find(|x| x.0 == name).unwrap_or_else(|| panic!("no example {name}")).1); }
                d
            });
            s.run(1.0);
            s.steps(&word("--steps").unwrap_or_default());
            s.png(&file);
            return;
        }
    }
    turbo_egui::window::run("The egui painter", demo);
}
