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
        let painter = Painter::new(&ctx, "purple", Kitchen { words: Words::of("Test"), icon: |_| None });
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
    Window { key: "t".into(), depth: 0, tab: "one".into(), tabs: vec![Tab { id: "one".into(), label: "One".into(), icon: Icon::Check, count: String::new() }, Tab { id: "two".into(), label: "Two".into(), icon: Icon::Plus, count: String::new() }],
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
