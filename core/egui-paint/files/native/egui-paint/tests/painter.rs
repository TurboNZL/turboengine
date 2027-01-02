//! The painter without a window or a graphics card: every example is drawn, and what is pressed by its spoken name sends what the description says.

use egui::{Event, PointerButton, Pos2, RawInput, Rect, accesskit, pos2, vec2};
use serde_json::{Value, json};
use turbo_egui_paint::{Kitchen, Painter, Sent};
use turbo_screens::*;

struct Desk { ctx: egui::Context, painter: Painter, window: Window, time: f64, nodes: Vec<(String, Rect)>, sent: Vec<Sent>, size: egui::Vec2 }
impl Desk {
    fn new(window: Window, size: egui::Vec2) -> Desk {
        let ctx = egui::Context::default();
        ctx.enable_accesskit();
        let painter = Painter::new(&ctx, "purple", Kitchen::new(Words::of("Test")));
        let mut d = Desk { ctx, painter, window, time: 0.0, nodes: Vec::new(), sent: Vec::new(), size };
        d.run(20);
        d
    }
    fn frame(&mut self, events: Vec<Event>) {
        self.time += 1.0 / 60.0;
        let input = RawInput { time: Some(self.time), screen_rect: Some(Rect::from_min_size(Pos2::ZERO, self.size)), events, focused: true, ..Default::default() };
        let (painter, window, sent) = (&mut self.painter, &self.window, &mut self.sent);
        let mut out = self.ctx.run_ui(input, |ui| sent.extend(painter.draw(ui, window).1));
        if let Some(t) = out.platform_output.accesskit_update.take() {
            self.nodes = t.nodes.iter().filter_map(|(_, n): &(accesskit::NodeId, accesskit::Node)| { let b = n.bounds()?; Some((n.label()?.to_owned(), Rect::from_min_max(pos2(b.x0 as f32, b.y0 as f32), pos2(b.x1 as f32, b.y1 as f32)))) }).collect();
        }
        out.drop_without_applying_deltas();
    }
    fn run(&mut self, n: usize) { for _ in 0..n { self.frame(Vec::new()); } }
    fn press(&mut self, name: &str) {
        let at = self.nodes.iter().rfind(|n| n.0 == name).unwrap_or_else(|| panic!("nothing is called {name:?}; there is {:?}", self.nodes.iter().map(|n| &n.0).collect::<Vec<_>>())).1.center();
        let button = |pressed| Event::PointerButton { pos: at, button: PointerButton::Primary, pressed, modifiers: Default::default() };
        self.frame(vec![Event::PointerMoved(at)]);
        self.frame(vec![button(true)]);
        self.frame(vec![button(false)]);
        self.run(60);
    }
    fn took(&mut self) -> Vec<(String, Value)> { std::mem::take(&mut self.sent).into_iter().map(|s| (s.act, s.value)).collect() }
}

fn page(parts: Vec<Part>) -> Window {
    Window { key: "t".into(), depth: 0, tab: "one".into(), tabs: Tabs::new(vec![Tab { id: "one".into(), label: "One".into(), icon: Icon::Check, count: String::new() }, Tab { id: "two".into(), label: "Two".into(), icon: Icon::Plus, count: String::new() }], Icon::Settings, &Words::of("Test")),
        screen: Screen { title: "Page".into(), sections: vec![card("c", "Card", parts)], ..Screen::default() }, running: Vec::new(), again: None }
}

#[test] fn every_example_is_drawn_on_a_phone_and_on_a_desktop() {
    let all = examples::examples(|_| unreachable!("the engine has no parts of an app's own"));
    assert!(all.len() > 40);
    for (name, window) in all {
        println!("{name}");
        for size in [vec2(380.0, 700.0), vec2(1200.0, 800.0)] { Desk::new(window.clone(), size); }
    }
}

#[test] fn what_is_pressed_sends_what_the_description_says() {
    let sure = Act { act: "forget".into(), ..Act::default() }.sure("Forget it?", "", "Yes, forget");
    let mut d = Desk::new(page(vec![
        switch("Shuffle", false, act("shuffle")),
        choices(options([("a", "First"), ("b", "Second")]), "a", act("which")),
        pick("Sort", options([("t", "Title"), ("n", "Newest")]), "t", act("sort")),
        button("Forget", sure).part(),
        Line { id: "l".into(), title: "A song".into(), menu: vec![group("Add to", Icon::Plus, vec![item("Morning", act("add"))]), item("Loop", act("loop")).switch(true)], act: Some(act("play")), ..Line::default() }.into(),
    ]), vec2(700.0, 800.0));
    assert!(d.sent.is_empty(), "nothing is sent by itself: {:?}", d.sent);
    d.press("Shuffle");
    assert_eq!(d.took(), [("shuffle".into(), json!(true))]);
    d.press("Second");
    assert_eq!(d.took(), [("which".into(), json!("b"))]);
    d.press("Title");
    assert_eq!(d.took(), [], "a pick opens its menu");
    d.press("Newest");
    assert_eq!(d.took(), [("sort".into(), json!("n"))]);
    // asked first: nothing goes until the yes
    d.press("Forget");
    assert_eq!(d.took(), []);
    d.press("Cancel");
    assert_eq!(d.took(), []);
    d.press("Forget");
    d.press("Yes, forget");
    assert_eq!(d.took(), [("forget".into(), Value::Null)]);
    d.press("A song");
    assert_eq!(d.took(), [("play".into(), Value::Null)]);
    d.press("Change A song");
    d.press("Add to");
    d.press("Morning");
    assert_eq!(d.took(), [("add".into(), Value::Null)]);
    d.press("Change A song");
    d.press("Loop");
    assert_eq!(d.took(), [("loop".into(), json!(false))], "a switch in a menu gives the new side");
    // the switch left its menu open; Escape puts it away
    d.frame(vec![Event::Key { key: egui::Key::Escape, physical_key: None, pressed: true, repeat: false, modifiers: Default::default() }]);
    d.run(60);
    d.press("Two");
    assert_eq!(d.took(), [("tab".into(), json!("two"))]);
}

/// A touchpad's tap, or a slow picture: press and release arrive together.
#[test] fn a_tap_that_is_over_within_one_picture_counts() {
    let mut d = Desk::new(page(vec![switch("Shuffle", false, act("shuffle")), button("Go", act("go")).part()]), vec2(700.0, 800.0));
    for (name, sends) in [("Go", "go"), ("Shuffle", "shuffle"), ("Two", "tab")] {
        let at = d.nodes.iter().rfind(|n| n.0 == name).expect(name).1.center();
        d.frame(vec![Event::PointerMoved(at)]);
        d.frame([true, false].map(|pressed| Event::PointerButton { pos: at, button: PointerButton::Primary, pressed, modifiers: Default::default() }).into());
        d.run(60);
        assert_eq!(d.took().into_iter().map(|s| s.0).collect::<Vec<_>>(), [sends], "{name}");
    }
}

#[test] fn pictures_reading_and_drawings_send_what_they_should() {
    let tile = |t: &str| Tile { id: t.into(), title: t.into(), picture: Picture::default(), act: Some(act(t)), menu: vec![item(format!("Play {t}"), act("play"))], ..Tile::default() };
    let mut groups = options([("a", "Ant"), ("b", "Bee")]);
    groups[0].group = "Small".into();
    groups[1].group = "Smaller".into();
    let mut d = Desk::new(page(vec![
        tile("Album").into(),
        Part::Shelf { items: vec![tile("Shelved")] },
        Part::Step { number: 1, spans: vec![Span { text: "Mix".into(), ..Span::default() }], done: false, now: false, act: Some(act("step")) },
        Remark { id: "r".into(), by: By { picture: Picture::default(), label: "Go to Bo".into(), act: act("by") }, name: "Bo".into(), strong: false, note: String::new(), above: None, spans: vec![], keys: vec![], signs: vec![], fold: Some(Fold { label: "2 replies".into(), open: Some(false), act: act("fold") }), inset: false, menu: vec![] }.into(),
        Part::Map { boxes: vec![Solid { w: 2.0, d: 2.0, h: 2.0, colour: "#5588cc".into(), label: "Fridge".into(), act: Some(act("fridge")), ..Solid::default() }], path: vec![], label: "Map".into(), front: false },
        pick("Animal", groups, "a", act("animal")),
    ]), vec2(500.0, 2400.0));
    for (name, sends, value) in [("Album", "Album", Value::Null), ("Shelved", "Shelved", Value::Null), ("1", "step", Value::Null), ("Go to Bo", "by", Value::Null), ("2 replies", "fold", Value::Null), ("Fridge", "fridge", Value::Null)] {
        d.press(name);
        assert_eq!(d.took(), [(sends.into(), value)], "{name}");
    }
    d.press("Change Album");
    d.press("Play Album");
    assert_eq!(d.took(), [("play".into(), Value::Null)]);
    d.press("Ant");
    d.press("Bee");
    assert_eq!(d.took(), [("animal".into(), json!("b"))], "a choice with headings opens as a sheet");
}

#[test] fn the_first_screen_takes_a_code() {
    let screen = examples::examples(|_| unreachable!()).into_iter().find(|x| x.0 == "join Welcome").expect("the example").1;
    let mut d = Desk::new(screen, vec2(500.0, 900.0));
    d.press("The code");
    d.press("Connect");
    assert_eq!(d.took(), [], "nothing is sent for an empty box");
    d.press("Where do I find it?");
    d.press("Other ways to connect");
    assert!(d.nodes.iter().any(|n| n.0 == "Address"), "the app's own fields");
}

/// Rows far out of sight are not laid out, so that a long list costs what is seen of it.
#[test] fn a_long_list_costs_what_is_seen_of_it() {
    let rows = (0..2000).map(|i| Line { id: i.to_string(), title: format!("Song {i}"), note: "Somebody".into(), act: Some(act("play")), ..Line::default() }.into()).collect();
    let mut window = page(vec![]);
    window.screen.sections = vec![section("s", "", Set::Lines, rows)];
    let mut d = Desk::new(window, vec2(400.0, 700.0));
    let t = std::time::Instant::now();
    d.run(60);
    println!("one picture of 2000 rows: {:.2} ms", t.elapsed().as_secs_f64() * 1000.0 / 60.0);
    assert!(d.nodes.iter().any(|n| n.0 == "Song 0") && !d.nodes.iter().any(|n| n.0 == "Song 1500"));
}

/// An app with a window of its own: the page stands in the room it is given, without a dock, and leaves the app's bars their place.
#[test] fn a_page_can_stand_inside_an_apps_window() {
    let ctx = egui::Context::default();
    ctx.enable_accesskit();
    let mut painter = Painter::new(&ctx, "purple", Kitchen::new(Words::of("Test")));
    let mut parts: Vec<Part> = (0..30).map(|i| button(format!("Button {i}"), act("go")).part()).collect();
    parts.push(button("Forget", Act { act: "forget".into(), ..Act::default() }.sure("Forget it?", "", "Yes")).part());
    let window = page(parts);
    let rect = Rect::from_min_size(pos2(200.0, 0.0), vec2(600.0, 700.0));
    let mut time = 0.0;
    let mut frame = |painter: &mut Painter, events: Vec<Event>| {
        time += 1.0 / 60.0;
        let input = RawInput { time: Some(time), screen_rect: Some(Rect::from_min_size(Pos2::ZERO, vec2(800.0, 700.0))), events, focused: true, ..Default::default() };
        let mut nodes = Vec::new();
        let mut out = ctx.run_ui(input, |ui| { let mut glass = Default::default(); painter.draw_in(ui, rect, 100.0, &mut glass, &window); });
        if let Some(t) = out.platform_output.accesskit_update.take() {
            nodes = t.nodes.iter().filter_map(|(_, n)| { let b = n.bounds()?; Some((n.label()?.to_owned(), Rect::from_min_max(pos2(b.x0 as f32, b.y0 as f32), pos2(b.x1 as f32, b.y1 as f32)))) }).collect::<Vec<_>>();
        }
        out.drop_without_applying_deltas();
        nodes
    };
    let mut nodes = Vec::new();
    for _ in 0..10 { nodes = frame(&mut painter, vec![]); }
    let find = |nodes: &[(String, Rect)], name: &str| nodes.iter().find(|n| n.0 == name).map(|n| n.1);
    assert!(find(&nodes, "Two").is_none() && find(&nodes, "One").is_none(), "no dock of the painter's");
    assert!(find(&nodes, "Button 0").is_some_and(|r| r.left() >= 200.0 && r.right() <= 800.0));
    // scrolled to the end, the last button stands clear of what the app keeps at the bottom
    let scroll = Event::MouseWheel { unit: egui::MouseWheelUnit::Point, delta: vec2(0.0, -5000.0), phase: egui::TouchPhase::Move, source: egui::MouseWheelSource::Wheel, modifiers: Default::default() };
    frame(&mut painter, vec![Event::PointerMoved(pos2(500.0, 300.0))]);
    frame(&mut painter, vec![scroll]);
    for _ in 0..90 { nodes = frame(&mut painter, vec![]); }
    let last = find(&nodes, "Forget").expect("the last button");
    assert!(last.bottom() <= 600.0 && last.bottom() > 500.0, "{last:?}");
    assert!(!painter.covers(&window));
    let button = |pressed| Event::PointerButton { pos: last.center(), button: PointerButton::Primary, pressed, modifiers: Default::default() };
    frame(&mut painter, vec![Event::PointerMoved(last.center())]);
    frame(&mut painter, vec![button(true)]);
    frame(&mut painter, vec![button(false)]);
    for _ in 0..30 { nodes = frame(&mut painter, vec![]); }
    assert!(painter.covers(&window) && find(&nodes, "Yes").is_some(), "the question lies over the window");
}

/// Enter in a box with a button of its own is that button, once, and only when something was changed.
#[test] fn enter_saves_a_box() {
    let field = Part::Field { field: input("code", "Code", "", Typing::Code), save: Some(button("Connect", act("pair"))), live: None, left: None };
    let mut d = Desk::new(page(vec![field]), vec2(500.0, 600.0));
    let enter = || Event::Key { key: egui::Key::Enter, physical_key: None, pressed: true, repeat: false, modifiers: Default::default() };
    d.press("Code");
    d.frame(vec![enter()]);
    d.run(10);
    assert_eq!(d.took(), [], "nothing was typed");
    d.press("Code");
    d.frame(vec![Event::Text(" 1234 ".into())]);
    d.run(2);
    d.frame(vec![enter()]);
    d.run(10);
    assert_eq!(d.took(), [("pair".into(), json!("1234"))]);
}

/// What a layout puts at the side stands beside the rest on a wide window, and in its turn on a narrow one.
#[test] fn the_side_column_is_a_wide_windows() {
    let mut window = page(vec![]);
    let mut side = section("side", "", Set::Card, vec![button("Aside", act("a")).part()]);
    side.area = Area::Side;
    window.screen.sections = vec![side, section("main", "", Set::Card, vec![button("Chief", act("b")).part()])];
    for (wide, beside) in [(1200.0, true), (500.0, false)] {
        let mut d = Desk::new(window.clone(), vec2(wide, 700.0));
        d.run(10);
        let at = |name: &str| d.nodes.iter().find(|n| n.0 == name).map(|n| n.1).expect("a button");
        let (a, c) = (at("Aside"), at("Chief"));
        if beside { assert!(a.left() > c.right() && (a.top() - c.top()).abs() < 2.0, "{a:?} {c:?}"); } else { assert!(a.bottom() < c.top(), "{a:?} {c:?}"); }
    }
}

/// Every example in light colours too, and the appearance panel asks for the same colour's other half.
#[test] fn light_colours() {
    for (_, window) in examples::examples(|_| unreachable!("the engine has no parts of an app's own")) {
        let mut d = Desk::new(window, vec2(500.0, 700.0));
        d.painter.wear(&d.ctx.clone(), "purple-light");
        d.run(5);
    }
    let look = Part::Appearance { act: "look".into(), search: "s".into(), add: "a".into(), title: "t".into(), lines: vec![], menu: vec![] };
    let mut d = Desk::new(page(vec![look]), vec2(500.0, 900.0));
    d.press("Light");
    assert_eq!(d.took(), [("look".into(), json!("purple-light"))]);
    d.painter.wear(&d.ctx.clone(), "purple-light");
    d.run(10);
    d.press("Dark");
    assert_eq!(d.took(), [("look".into(), json!("purple"))]);
}

/// The shapes of pictures, and a row that is playing and rated.
#[test] fn shapes_playing_and_ratings() {
    let tile = |i: usize| -> Part { Tile { id: i.to_string(), title: format!("Tile {i}"), picture: Picture { name: "A".into(), shape: Cut::Square, ..Picture::default() }, act: Some(act("open")), ..Tile::default() }.into() };
    let mut window = page(vec![]);
    let song = Line { id: "s".into(), rank: "3".into(), title: "Night Drive".into(), playing: Some(true), rating: Some(Rating { label: "Rated 8.4".into(), number: "8.4".into(), count: "12".into(), word: "AVG".into(), band: Band::Good }), ..Line::default() };
    window.screen.sections = vec![section("t", "", Set::Grid, (0..8).map(tile).collect()), section("s", "", Set::Lines, vec![song.into()])];
    for (wide, across) in [(380.0, 2), (1200.0, 5)] {
        let mut d = Desk::new(window.clone(), vec2(wide, 2000.0));
        d.run(10);
        let at = |name: &str| d.nodes.iter().find(|n| n.0 == name).map(|n| n.1).unwrap_or_else(|| panic!("no {name}: {:?}", d.nodes.iter().map(|n| &n.0).collect::<Vec<_>>()));
        assert_eq!((0..8).filter(|i| (at(&format!("Tile {i}")).top() - at("Tile 0").top()).abs() < 1.0).count(), across);
        at("Playing");
        at("Rated 8.4");
    }
}

/// What a list of very many rows costs, described and drawn.
#[test] #[ignore] fn ten_thousand_songs() {
    let rows = (0..10_000).map(|i| Line { id: i.to_string(), rank: i.to_string(), title: format!("Song {i}"), note: "Somebody, an album".into(), picture: Some(Picture { url: format!("c:{i}"), shape: Cut::Square, ..Picture::default() }), act: Some(act("play")), menu: vec![], ..Line::default() }.into()).collect();
    let mut window = page(vec![]);
    window.screen.sections = vec![section("s", "", Set::Lines, rows)];
    let mut d = Desk::new(window.clone(), vec2(1200.0, 800.0));
    let t = std::time::Instant::now();
    d.run(60);
    println!("one picture of 10000 rows: {:.2} ms", t.elapsed().as_secs_f64() * 1000.0 / 60.0);
    let t = std::time::Instant::now();
    for _ in 0..20 { std::hint::black_box(window.clone()); }
    println!("copying the description: {:.2} ms", t.elapsed().as_secs_f64() * 1000.0 / 20.0);
}

/// A grid's picture is drawn as high as it was measured: what a tile can be pressed on ends above the next row.
#[test] fn a_wide_picture_in_a_grid_keeps_its_shape() {
    let tile = |i: usize| -> Part { Tile { id: i.to_string(), title: format!("Tile {i}"), picture: Picture { url: "p".into(), shape: Cut::Wide, ..Picture::default() }, ..Tile::default() }.into() };
    let mut window = page(vec![]);
    window.screen.sections = vec![section("t", "", Set::Grid, (0..4).map(tile).collect())];
    let ctx = egui::Context::default();
    let mut drawn = Vec::new();
    let mut kitchen = Kitchen::new(Words::of("Test"));
    let held = ctx.load_texture("p", egui::ColorImage::new([2, 2], vec![egui::Color32::RED; 4]), Default::default());
    let id = held.id();
    kitchen.photo = Box::new(move |_, _| Some(egui::load::SizedTexture::new(id, vec2(16.0, 9.0))));
    let mut painter = Painter::new(&ctx, "purple", kitchen);
    for i in 0..10 {
        let input = RawInput { time: Some(i as f64 / 60.0), screen_rect: Some(Rect::from_min_size(Pos2::ZERO, vec2(900.0, 900.0))), ..Default::default() };
        let out = ctx.run_ui(input, |ui| { painter.draw(ui, &window); });
        drawn = out.shapes.iter().filter_map(|s| match &s.shape { egui::Shape::Rect(r) if r.fill_texture_id() == id => Some(r.rect), _ => None }).collect();
        out.drop_without_applying_deltas();
    }
    assert_eq!(drawn.len(), 4);
    for r in drawn { assert!((r.width() / r.height() - 16.0 / 9.0).abs() < 0.02, "{r:?}"); }
}

/// The top of an album's page, narrow and wide: everything on it can be pressed.
#[test] fn a_header_sends_what_it_says() {
    let header = Header { title: "Boathouse".into(), by: "The Lanterns".into(), open: Some(act("artist")), facts: "9 songs".into(), buttons: vec![button("Play", act("play")), button("Shuffle", act("shuffle"))], ..Header::default() };
    for size in [vec2(360.0, 800.0), vec2(1100.0, 700.0)] {
        let mut d = Desk::new(page(vec![header.clone().into()]), size);
        for name in ["The Lanterns", "Play", "Shuffle"] { d.press(name); }
        assert_eq!(d.took().iter().map(|x| x.0.as_str()).collect::<Vec<_>>(), ["artist", "play", "shuffle"]);
    }
}

/// A menu that is not carried is asked for, and opens once the next description has it; tabbing down a list scrolls it.
#[test] fn a_menu_is_asked_for_and_focus_is_followed() {
    let row = |i: usize, menu: Vec<MenuItem>| -> Part { Line { id: i.to_string(), title: format!("Song {i}"), act: Some(act("play")), menu, menu_act: Some(act("menu").of(i.to_string())), ..Line::default() }.into() };
    let mut window = page(vec![]);
    window.screen.sections = vec![section("s", "", Set::Lines, (0..40).map(|i| row(i, vec![])).collect())];
    let mut d = Desk::new(window.clone(), vec2(400.0, 500.0));
    d.press("Change Song 1");
    assert_eq!(d.took().iter().map(|x| x.0.as_str()).collect::<Vec<_>>(), ["menu"]);
    assert!(!d.nodes.iter().any(|n| n.0 == "Play next"));
    window.screen.sections[0].parts[1] = row(1, vec![item("Play next", act("next"))]);
    d.window = window;
    d.run(30);
    d.press("Play next");
    assert_eq!(d.took().iter().map(|x| x.0.as_str()).collect::<Vec<_>>(), ["next"]);
    let top = |d: &Desk| d.nodes.iter().find(|n| n.0 == "Song 0").map(|n| n.1.top());
    let before = top(&d);
    for _ in 0..30 { d.frame(vec![Event::Key { key: egui::Key::Tab, physical_key: None, pressed: true, repeat: false, modifiers: Default::default() }]); d.run(2); }
    d.run(40);
    assert!(top(&d) != before, "the list did not move: {before:?}");
}

/// A line of a menu with a number keeps its whole word, and Shift+F10 opens the menu of the row the keyboard is on.
#[test] fn a_menu_is_wide_enough_and_opens_by_key() {
    let count = Amount { text: "12".into(), of: "Memories".into(), less: Some(act("less")), more: Some(act("more")), ..Amount::default() };
    let row: Part = Line { id: "a".into(), title: "Song".into(), act: Some(act("play")), menu: vec![item("Memories", act("m")).icon(Icon::Play).amount(count)], ..Line::default() }.into();
    let mut d = Desk::new(page(vec![row]), vec2(700.0, 500.0));
    let key = |k, modifiers| Event::Key { key: k, physical_key: None, pressed: true, repeat: false, modifiers };
    for _ in 0..3 {
        d.frame(vec![key(egui::Key::Tab, Default::default())]);
        d.run(2);
        d.frame(vec![key(egui::Key::F10, egui::Modifiers::SHIFT)]);
        d.run(40);
        if d.nodes.iter().any(|n| n.0 == "Memories") { break; }
    }
    let at = |name: &str| d.nodes.iter().find(|n| n.0 == name).map(|n| n.1).unwrap_or_else(|| panic!("no {name}: {:?}", d.nodes.iter().map(|n| &n.0).collect::<Vec<_>>()));
    // icon 40, the word about 68, then the keys: they start clear of it
    assert!(at("Less: Memories").left() - at("Memories").left() >= 40.0 + 68.0, "{:?} {:?}", at("Memories"), at("Less: Memories"));
    assert!(at("More: Memories").right() <= at("Memories").right());
}

/// A tile's rating is heard, and the tile makes room for it.
#[test] fn a_tile_can_be_rated() {
    let tile = |rating: Option<Rating>| -> Part { Tile { id: "a".into(), title: "Album".into(), note: "Somebody".into(), rating, ..Tile::default() }.into() };
    let mut window = page(vec![]);
    window.screen.sections = vec![section("t", "", Set::Grid, vec![tile(Some(Rating { label: "Rated 8".into(), number: "8".into(), word: "AVG".into(), ..Rating::default() }))])];
    let d = Desk::new(window, vec2(400.0, 600.0));
    let at = |name: &str| d.nodes.iter().find(|n| n.0 == name).map(|n| n.1).unwrap_or_else(|| panic!("no {name}"));
    assert!(at("Rated 8").top() > 100.0);
}

/// Another tab's page slides in and then rests; tabs asked for at the top stand there on a wide window and stay at the bottom of a narrow one.
#[test] fn pages_come_in_and_tabs_can_stand_at_the_top() {
    let mut first = page(vec![button("Go", act("go")).part()]);
    first.key = "one".into();
    let mut d = Desk::new(first.clone(), vec2(1100.0, 700.0));
    let at = |d: &Desk, name: &str| d.nodes.iter().rfind(|n| n.0 == name).map(|n| n.1).expect("named");
    let rest = at(&d, "Go").left();
    let low = at(&d, "Two").top();
    let mut second = first.clone();
    (second.key, second.tab) = ("two".into(), "two".into());
    d.window = second;
    d.run(3);
    assert!(at(&d, "Go").left() > rest + 5.0, "a later tab comes from the right: {} {rest}", at(&d, "Go").left());
    d.run(30);
    assert!((at(&d, "Go").left() - rest).abs() < 1.0);
    d.painter.tabs_on_top = true;
    d.run(30);
    assert!(at(&d, "Two").top() < 60.0 && low > 500.0, "{:?}", at(&d, "Two"));
    assert!(at(&d, "Go").top() > at(&d, "Two").bottom());
    d.size = vec2(400.0, 700.0);
    d.run(30);
    assert!(at(&d, "Two").top() > 500.0);
}

#[test] fn a_written_page_ticks_links_and_goes_back_to_writing() {
    let span = |t: &str| Span { text: t.into(), ..Span::default() };
    let mut d = Desk::new(page(vec![Part::Markdown { blocks: vec![
        Block::Item { depth: 0, mark: "•".into(), spans: vec![span("Milk")], ticked: Some(false), act: Some(act("tick")) },
        Block::Paragraph { spans: vec![Span { text: "Anna".into(), act: Some(act("open")), ..Span::default() }] },
        Block::Paragraph { spans: vec![span("Just words")] },
    ], act: Some(act("write")) }]), vec2(400.0, 800.0));
    assert!(d.sent.is_empty(), "nothing is sent by itself: {:?}", d.sent);
    d.press("Milk");
    assert_eq!(d.took(), [("tick".into(), Value::Null)]);
    // on the link, on words that are no link, and on the empty page under them
    let tick = d.nodes.iter().rfind(|n| n.0 == "Milk").unwrap().1.center();
    let at = |d: &mut Desk, p: Pos2| { d.nodes.push(("here".into(), Rect::from_center_size(p, vec2(2.0, 2.0)))); d.press("here"); d.took().into_iter().map(|t| t.0).collect::<Vec<_>>() };
    assert_eq!(at(&mut d, tick + vec2(5.0, 28.0)), ["open"]);
    assert_eq!(at(&mut d, tick + vec2(5.0, 53.0)), ["write"]);
    assert_eq!(at(&mut d, tick + vec2(200.0, 90.0)), ["write"]);
}

#[test]
fn a_row_swipes_to_either_side_and_an_up_and_down_drag_does_nothing() {
    let way = |word: &str, act: &str| Some(Swipe { icon: Icon::Check, word: word.into(), act: Act { act: act.into(), ..Act::default() }, bad: false, leaves: false });
    let row = Line { id: "a".into(), title: "Milk".into(), act: Some(Act { act: "open".into(), ..Act::default() }), swipe_right: way("Done", "done"), swipe_left: way("Bin", "bin"), ..Line::default() };
    let mut d = Desk::new(page(vec![row.into()]), vec2(400.0, 700.0));
    let drag = |d: &mut Desk, by: egui::Vec2| {
        let from = d.nodes.iter().rfind(|n| n.0 == "Milk").unwrap().1.center();
        let button = |pos, pressed| Event::PointerButton { pos, button: PointerButton::Primary, pressed, modifiers: Default::default() };
        d.frame(vec![Event::PointerMoved(from)]);
        d.frame(vec![button(from, true)]);
        for i in 1..=10 { d.frame(vec![Event::PointerMoved(from + by * (i as f32 / 10.0))]); }
        d.run(20);
        d.frame(vec![button(from + by, false)]);
        d.run(90);
        d.took().into_iter().map(|t| t.0).collect::<Vec<_>>()
    };
    assert_eq!(drag(&mut d, vec2(160.0, 0.0)), ["done"]);
    assert_eq!(drag(&mut d, vec2(-160.0, 0.0)), ["bin"]);
    assert_eq!(drag(&mut d, vec2(40.0, 0.0)), Vec::<String>::new(), "not far enough");
    assert_eq!(drag(&mut d, vec2(20.0, 160.0)), Vec::<String>::new(), "up and down is the page's");
    d.press("Milk");
    assert_eq!(d.took().into_iter().map(|t| t.0).collect::<Vec<_>>(), ["open"]);
}

#[test]
fn a_row_dragged_by_its_grip_says_what_it_went_past() {
    let row = |id: &str, t: &str| -> Part { Line { id: id.into(), title: t.into(), ..Line::default() }.into() };
    let mut w = page(vec![row("a", "Milk"), row("b", "Eggs"), row("c", "Tea")]);
    let s = &mut w.screen.sections[0];
    (s.set, s.shift) = (Set::Lines, Some(Act { act: "order".into(), ..Act::default() }));
    // each from the core's own order: nothing here answers
    let drag = |of: &str, by: f32| {
        let mut d = Desk::new(w.clone(), vec2(400.0, 700.0));
        let from = d.nodes.iter().rfind(|n| n.0 == format!("Move {of}")).unwrap().1.center();
        let button = |pos, pressed| Event::PointerButton { pos, button: PointerButton::Primary, pressed, modifiers: Default::default() };
        d.frame(vec![Event::PointerMoved(from)]);
        d.frame(vec![button(from, true)]);
        for i in 1..=10 { d.frame(vec![Event::PointerMoved(from + vec2(0.0, by * (i as f32 / 10.0)))]); }
        d.run(20);
        d.frame(vec![button(from + vec2(0.0, by), false)]);
        d.run(90);
        d.took().into_iter().map(|t| format!("{} {}", t.0, t.1)).collect::<Vec<_>>()
    };
    assert_eq!(drag("Milk", 130.0), [r#"order {"id":"a","passed":"c"}"#]);
    assert_eq!(drag("Tea", -60.0), [r#"order {"id":"c","passed":"b"}"#]);
    assert_eq!(drag("Eggs", 8.0), Vec::<String>::new(), "not past another");
}

#[test]
fn a_row_held_at_the_edge_takes_the_page_along() {
    let mut w = page((0..60).map(|i| Line { id: format!("{i}"), title: format!("Row {i}"), ..Line::default() }.into()).collect());
    let s = &mut w.screen.sections[0];
    (s.set, s.shift) = (Set::Lines, Some(Act { act: "order".into(), ..Act::default() }));
    let mut d = Desk::new(w, vec2(400.0, 700.0));
    let from = d.nodes.iter().rfind(|n| n.0 == "Move Row 1").unwrap().1.center();
    let to = pos2(from.x, 690.0);
    let button = |pos, pressed| Event::PointerButton { pos, button: PointerButton::Primary, pressed, modifiers: Default::default() };
    d.frame(vec![Event::PointerMoved(from)]);
    d.frame(vec![button(from, true)]);
    for i in 1..=10 { d.frame(vec![Event::PointerMoved(from + (to - from) * (i as f32 / 10.0))]); }
    d.run(600);
    d.frame(vec![button(to, false)]);
    d.run(30);
    let sent: Vec<_> = d.took().into_iter().map(|t| format!("{} {}", t.0, t.1)).collect();
    assert_eq!(sent, [r#"order {"id":"1","passed":"59"}"#]);
}

#[test]
fn a_rail_stands_beside_a_wide_page_and_not_on_a_narrow_one() {
    for (wide, shown) in [(1000.0, true), (400.0, false)] {
        let mut w = page(vec![Line { title: "In the rail".into(), act: Some(Act { act: "tag".into(), ..Act::default() }), ..Line::default() }.into()]);
        w.screen.sections[0].area = turbo_screens::Area::Rail;
        let d = Desk::new(w, vec2(wide, 700.0));
        assert_eq!(d.nodes.iter().any(|n| n.0.contains("In the rail")), shown, "at {wide}");
    }
}
