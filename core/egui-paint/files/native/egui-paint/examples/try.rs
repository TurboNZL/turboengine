//! A small app described with `turbo-screens` and drawn by the painter, so that its parts can be tried by hand. `cargo run --release --example try`, in a browser
//! built for wasm32, or without a window: `-- --shot out.png [--tab lists] [--size 900x640] [--scale 1.5] [--palette purple-light] [--steps "click 10,10; wait 1"]`, and
//! `-- --shot out.png --example "part slider"` for one of the screens module's examples (`--list` names them).

use egui::Context;
use serde_json::Value;
use turbo_egui::{Page, kit::{Glass, Palette}};
use turbo_egui_paint::{Kitchen, Painter, Sent};
use turbo_screens::*;

struct Demo { painter: Painter, tab: String, palette: String, shuffle: bool, offline: bool, quality: String, sort: String, filter: Vec<String>, loud: f64, rows: i64, name: String, done: Vec<bool>, pairing: Option<Step>, find: String, place: String, shown: Option<Window> }

const SONGS: [(&str, &str); 7] = [("Night Drive", "The Lanterns · 3:41"), ("Paper Boats", "Ada Mori · 2:58"), ("Slow Tide", "Fen · 4:12"), ("Copper Sky", "The Lanterns · 3:05"), ("Little Wires", "Oto Vale · 3:33"), ("Harbour Lights", "Ada Mori · 4:47"), ("Second Winter", "Fen · 3:19")];

impl Demo {
    fn window(&self) -> Window {
        let span = |t: &str| Span { text: t.into(), ..Span::default() };
        let screen = match self.tab.as_str() {
            "lists" => Screen {
                title: "Library".into(),
                find: Some(Find { hint: "Search your music".into(), clear: "Clear".into(), text: String::new(), turn: 0, live: act("find"), enter: act("found") }),
                places: Some(Places { all: options([("songs", "Songs"), ("chores", "Checklist"), ("albums", "Albums")]), at: self.place.clone(), go: act("place") }),
                sections: match self.place.as_str() {
                    "chores" => vec![section("chores", "Tick them off", Set::Lines, ["Sort the covers", "Name the unnamed", "Back up the library"].iter().zip(&self.done).enumerate().map(|(i, (t, d))| Line { id: format!("c{i}"), title: (*t).into(), ticked: Some(*d), dim: *d, act: Some(act("tick").of(i as u64)), ..Line::default() }.into()).collect())],
                    "albums" => vec![
                        section("lately", "Lately", Set::Bare, vec![Part::Shelf { items: self.albums(5) }]),
                        section("all", "All of them", Set::Grid, self.albums(8).into_iter().map(Part::from).collect()),
                    ],
                    _ => vec![section("songs", "", Set::Lines, SONGS.iter().enumerate().filter(|(_, (t, n))| format!("{t} {n}").to_lowercase().contains(&self.find.to_lowercase())).map(|(i, (t, n))| Line { rank: (i + 1).to_string(), picture: Some(Picture { url: format!("cover:{i}"), shape: Cut::Square, ..Picture::default() }), playing: (i == 1).then_some(true), rating: (i < 3).then(|| Rating { label: format!("Rated {}", 9 - i), number: format!("{}.4", 9 - i), count: "12".into(), word: "AVG".into(), band: [Band::Top, Band::Good, Band::Warn][i] }),
                        id: format!("s{i}"), title: (*t).into(), note: (*n).into(), badge: if i == 1 { "New".into() } else { String::new() }, share: (i == 2).then_some(0.6), act: Some(act("play").of(*t)),
                        menu: vec![item("Play next", act("next").of(*t)).icon(Icon::Play), item("Shuffle", act("shuffle")).icon(Icon::Shuffle).switch(self.shuffle), group("Add to", Icon::Library, vec![item("Morning", act("add").of("Morning")), item("Road", act("add").of("Road"))]), item("Memories", act("memories")).icon(Icon::Clock).amount(Amount { text: "3".into(), of: "Memories".into(), less: Some(act("less")), more: Some(act("more")), ..Amount::default() }), item("Remove", act("remove").of(*t).sure(format!("Remove {t}?"), "It stays on the server.", "Remove")).icon(Icon::Trash2).bad().apart()],
                        ..Line::default() }.into()).collect())],
                },
                ..Screen::default()
            },
            "more" => Screen {
                title: "More".into(),
                sections: vec![
                    card("week", "Listening", vec![
                        Part::Bars { bars: (0..14).map(|i| { let v = [3, 7, 4, 9, 12, 6, 2, 8, 5, 11, 4, 9, 10, 7][i]; Bar { label: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i % 7].into(), said: format!("Day {}: {v} hours", i + 1), value: v as f64, line: Some((v % 5 + 2) as f64) } }).collect(), most: 4, scales: vec![Scale { name: "Hours".into(), most: "12 h".into() }, Scale { name: "Skipped".into(), most: "6".into() }] },
                        Part::Heat { rows: ["Mon", "Wed", "Fri", "Sun"].map(str::to_owned).into(), columns: ["0", "6", "12", "18"].map(str::to_owned).into(), cells: (0..4).map(|r| (0..16).map(|c| (((r * 5 + c * 3) % 11) as f64 / 10.0).min(1.0)).collect()).collect(), said: (0..4).map(|r| (0..16).map(|c| format!("Row {} at column {}", r + 1, c + 1)).collect()).collect(), most: (0, 7) },
                    ]),
                    card("read", "Reading", vec![
                        Part::Prose { spans: vec![span("The Lanterns made their second record in a rented boathouse over one winter. "), Span { text: "Night Drive".into(), bold: true, act: Some(act("play").of("Night Drive")), ..Span::default() }, span(" was the last thing written for it, late, on a borrowed piano, and nearly left off. It is now what most people know them by. The rest of the record is quieter and takes its time, which is why it is worth playing through from the start at least once.")], lines: 3 },
                        Part::Step { number: 1, spans: vec![span("Put your music in one folder.")], done: true, now: false, act: Some(act("step")) },
                        Part::Step { number: 2, spans: vec![span("Point the server at it and wait "), Span { text: "2 minutes".into(), act: Some(act("timer")), ..Span::default() }, span(".")], done: false, now: true, act: Some(act("step")) },
                    ]),
                    section("talk", "Comments", Set::Card, vec![
                        Remark { id: "r1".into(), by: By { picture: Picture { name: "Ada".into(), round: true, ..Picture::default() }, label: "Go to Ada".into(), act: act("artist").of("Ada") }, name: "Ada".into(), strong: true, note: "2 days ago".into(), above: Some(Sign { icon: Icon::Info, label: "Pinned".into(), mark: Mark::Accent, shown: true }), spans: vec![span("The boathouse take is the one to hear.")], keys: vec![key(Icon::Play, "Like", act("like")).word("12")], signs: vec![], fold: Some(Fold { label: "3 replies".into(), open: Some(false), act: act("replies") }), inset: false, menu: vec![item("Report", act("report"))] }.into(),
                        Remark { id: "r2".into(), by: By { picture: Picture { name: "Bo".into(), round: true, ..Picture::default() }, label: "Go to Bo".into(), act: act("artist").of("Bo") }, name: "Bo".into(), strong: false, note: "yesterday".into(), above: None, spans: vec![span("Agreed, and the piano is slightly out of tune in the best way.")], keys: vec![], signs: vec![], fold: None, inset: true, menu: vec![] }.into(),
                    ]),
                    card("map", "Where the speakers are", vec![Part::Map { boxes: vec![
                        Solid { x: 0.0, y: 0.0, z: 0.0, w: 6.0, d: 4.0, h: 0.1, colour: "#3a3550".into(), faint: true, ..Solid::default() },
                        Solid { x: 0.4, y: 0.4, z: 0.1, w: 1.2, d: 0.8, h: 1.4, colour: "#7a5cc0".into(), label: "Shelf".into(), note: "left".into(), act: Some(act("speaker").of("Shelf")), ..Solid::default() },
                        Solid { x: 4.2, y: 0.5, z: 0.1, w: 1.2, d: 0.8, h: 1.4, colour: "#7a5cc0".into(), label: "Shelf".into(), note: "right".into(), on: true, act: Some(act("speaker").of("Other")), ..Solid::default() },
                        Solid { x: 1.8, y: 2.4, z: 0.1, w: 2.4, d: 1.0, h: 0.6, colour: "#4f7f9f".into(), label: "Sofa".into(), ..Solid::default() },
                    ], path: vec![(1.0, 3.6), (1.2, 2.0), (3.0, 1.4), (4.6, 1.8)], label: "The living room".into(), front: false }]),
                    card("pair", "Another device", vec![
                        Part::Code { text: "https://example.org/pair/1234".into(), label: "A code to point a camera at".into() },
                        Part::TextSample { text: "This is how the words of a song look".into(), size: 110.0, font: Lettering::Default, edge: Edge::Shadow, colour: "#ffffff".into(), back: "#000000".into(), strength: 55.0 },
                        button("See the first screen", act("pairing")).strong().wide().part(),
                    ]),
                ],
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
                        choices(turbo_egui::look::all().iter().map(|(i, l)| Choice { id: i.clone(), label: l.clone(), group: String::new() }).collect(), &self.painter.k.l.id, act("look")),
                        choices(options([("dark", "Dark"), ("light", "Light")]), if self.painter.k.p.dark { "dark" } else { "light" }, act("mode")),
                        Part::Swatches { options: Palette::all().iter().filter(|p| p.1.dark == self.painter.k.p.dark).map(|(id, p)| Swatch { id: id.clone(), label: id.clone(), colour: format!("#{:02x}{:02x}{:02x}", p.accent.r(), p.accent.g(), p.accent.b()), inner: String::new() }).collect(), on: self.palette.clone(), act: act("palette") },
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
        // the first screen, as a new device sees it
        let screen = match self.pairing {
            Some(step) => Screen { join: Some(Join { step, app: "Music".into(), line: "Open Music on your computer and choose Pair a device.".into(), how: Words::of("Music").how, icons: vec![Icon::Music, Icon::Disc3, Icon::Library], found: if step == Step::Done { "Living room".into() } else { String::new() }, why: "Your server did not answer.".into(), fix: "Try again".into(), help: (step == Step::Failed).then(|| act("retry")), detail: "Status 502".into(), other: vec![field("address", "Address", "", Typing::Address)], scan: act("scan"), code: act("code"), copy: act("copied"), back: act("stop pairing"), opened: act("opened") }), ..Screen::default() },
            None => screen,
        };
        let tab = |id: &str, label: &str, icon| Tab { id: id.into(), label: label.into(), icon, count: String::new() };
        Window { key: if self.pairing.is_some() { "pairing".into() } else { self.tab.clone() }, depth: 0, tab: self.tab.clone(), tabs: Tabs::new(vec![tab("home", "Home", Icon::House), tab("lists", "Library", Icon::Library), tab("more", "More", Icon::Info)], Icon::Settings, &Words::of("Music")), screen, running: Vec::new(), again: None }
    }

    fn albums(&self, n: usize) -> Vec<Tile> {
        const ALL: [(&str, &str); 8] = [("Boathouse", "The Lanterns"), ("Paper Boats", "Ada Mori"), ("Tides", "Fen"), ("Copper", "The Lanterns"), ("Wires", "Oto Vale"), ("Harbour", "Ada Mori"), ("Winters", "Fen"), ("Kites", "Oto Vale")];
        ALL.iter().take(n).enumerate().map(|(i, (t, by))| Tile { id: format!("a{i}"), title: (*t).into(), note: (*by).into(), picture: Picture { url: format!("cover:{i}"), name: (*t).into(), shape: Cut::Square, ..Picture::default() }, badge: if i == 1 { "New".into() } else { format!("{} songs", 8 + i) }, share: (i == 2).then_some(0.5), act: Some(act("open").of(*t)), menu: vec![item("Play", act("play").of(*t)).icon(Icon::Play), item("Shuffle", act("play").of(*t)).icon(Icon::Shuffle)], ..Tile::default() }).collect()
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
            "look" => self.painter.wear_look(ctx, &word, &self.palette),
            "mode" => { let base = self.palette.trim_end_matches("-light"); self.palette = if word == "light" { format!("{base}-light") } else { base.to_owned() }; self.painter.wear(ctx, &self.palette); }
            "palette" => { self.palette = word; self.painter.wear(ctx, &self.palette); }
            "less" => self.rows -= 1,
            "more" => self.rows += 1,
            "rows" => self.rows = word.trim().parse().unwrap_or(self.rows),
            "name" => self.name = word,
            "pairing" => self.pairing = Some(Step::Welcome),
            "code" => self.pairing = Some(if word == "1234" { Step::Done } else { Step::Failed }),
            "retry" => self.pairing = Some(Step::Working),
            "stop pairing" => self.pairing = if self.pairing == Some(Step::Failed) { Some(Step::Welcome) } else { None },
            "opened" => self.pairing = None,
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

/// Covers that need no files and no network: two colours from the number in the address.
fn covers() -> impl FnMut(&Context, &str) -> Option<egui::load::SizedTexture> {
    let mut held: std::collections::HashMap<String, egui::TextureHandle> = Default::default();
    move |ctx, url| {
        let n: usize = url.strip_prefix("cover:")?.parse().ok()?;
        let t = held.entry(url.into()).or_insert_with(|| {
            const SIDE: usize = 96;
            let inks = [[124, 92, 255], [255, 122, 89], [47, 191, 143], [240, 180, 40], [61, 139, 255], [232, 82, 140], [20, 184, 200], [160, 120, 230]];
            let (a, b) = (inks[n % 8], inks[(n + 3) % 8]);
            let pixels = (0..SIDE * SIDE).map(|i| { let (x, y) = ((i % SIDE) as f32, (i / SIDE) as f32); let t = (x + y) / (2.0 * SIDE as f32); let ring = if ((x - 62.0).hypot(y - 34.0) - 22.0).abs() < 3.0 { 1.35 } else { 1.0 }; let m = |j: usize| ((a[j] as f32 * (1.0 - t) + b[j] as f32 * t * 0.6) * ring).min(255.0) as u8; egui::Color32::from_rgb(m(0), m(1), m(2)) }).collect();
            ctx.load_texture(url, egui::ColorImage::new([SIDE, SIDE], pixels), egui::TextureOptions::LINEAR)
        });
        Some(egui::load::SizedTexture::from_handle(t))
    }
}

fn demo(ctx: &Context) -> Demo {
    let painter = Painter::new(ctx, "purple", Kitchen { photo: Box::new(covers()), ..Kitchen::new(Words::of("Music")) });
    Demo { painter, tab: "home".into(), palette: "purple".into(), shuffle: false, offline: true, quality: "mid".into(), sort: "added".into(), filter: vec!["new".into()], loud: 40.0, rows: 3, name: "Living room".into(), done: vec![true, false, false], find: String::new(), place: "songs".into(), shown: None, pairing: None }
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
            let palette = word("--palette");
            let look = word("--look");
            let mut s = turbo_egui::shot::Shot::new(size, scale, move |ctx| {
                let mut d = demo(ctx);
                if let Some(t) = tab { d.tab = t; }
                if let Some(p) = &palette { d.palette = p.clone(); d.painter.wear(ctx, p); }
                if let Some(l) = &look { d.painter.wear_look(ctx, l, &d.palette); }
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
