//! Short ways to write the parts.
use crate::*;

pub fn act(name: &str) -> Act { Act { act: name.into(), ..Act::default() } }
impl Act {
    pub fn of(mut self, v: impl Into<Value>) -> Act { self.of = v.into(); self }
    pub fn after(mut self, a: Ask) -> Act { self.ask = Some(a); self }
    /// Asked first, as something that cannot be undone.
    pub fn sure(self, title: impl Into<String>, text: &str, yes: &str) -> Act { self.after(Ask { title: title.into(), text: text.into(), yes: yes.into(), bad: true, ..Ask::default() }) }
}
/// A short message: 4.5 seconds, or 9 when there is something to take back.
pub fn say(text: impl Into<String>, undo: Option<Act>) -> Say { Say { text: text.into(), seconds: if undo.is_some() { 9.0 } else { 4.5 }, undo } }
pub fn button(label: impl Into<String>, a: Act) -> Button { Button { label: label.into(), tone: Tone::Plain, wide: false, enabled: true, icon: None, act: a } }
impl Button {
    pub fn tone(mut self, t: Tone) -> Button { self.tone = t; self }
    pub fn strong(self) -> Button { self.tone(Tone::Strong) }
    pub fn bad(self) -> Button { self.tone(Tone::Bad) }
    pub fn wide(mut self) -> Button { self.wide = true; self }
    pub fn when(mut self, on: bool) -> Button { self.enabled = on; self }
    pub fn icon(mut self, i: Icon) -> Button { self.icon = Some(i); self }
    pub fn part(self) -> Part { Part::Buttons { buttons: vec![self] } }
}
pub fn key(icon: Icon, label: impl Into<String>, a: Act) -> Key { Key { icon, label: label.into(), word: String::new(), on: false, enabled: true, bad: false, act: Some(a), menu: vec![], name: "" } }
pub fn menu_key(icon: Icon, label: impl Into<String>, menu: Vec<MenuItem>) -> Key { Key { act: None, menu, ..key(icon, label, Act::default()) } }
impl Key {
    pub fn word(mut self, w: &str) -> Key { self.word = w.into(); self }
    pub fn when(mut self, on: bool) -> Key { self.enabled = on; self }
    pub fn lit(mut self, on: bool) -> Key { self.on = on; self }
    pub fn bad(mut self) -> Key { self.bad = true; self }
    pub fn named(mut self, n: impl PageName) -> Key { self.name = n.name(); self }
}
pub fn item(label: impl Into<String>, a: Act) -> MenuItem { MenuItem { label: label.into(), act: a, icon: None, on: false, bad: false, group: false, switch: None, amount: None, under: vec![] } }
/// Several under one name.
pub fn group(label: impl Into<String>, icon: Icon, under: Vec<MenuItem>) -> MenuItem { MenuItem { under, ..item(label, Act::default()).icon(icon) } }
impl MenuItem {
    pub fn switch(mut self, on: bool) -> MenuItem { self.switch = Some(on); self }
    pub fn amount(mut self, a: Amount) -> MenuItem { self.amount = Some(a); self }
    pub fn icon(mut self, i: Icon) -> MenuItem { self.icon = Some(i); self }
    pub fn lit(mut self, on: bool) -> MenuItem { self.on = on; self }
    pub fn bad(mut self) -> MenuItem { self.bad = true; self }
    pub fn apart(mut self) -> MenuItem { self.group = true; self }
}
pub fn text(tone: Tone, t: impl Into<String>) -> Part { Part::Text { text: t.into(), tone } }
pub fn quiet(t: impl Into<String>) -> Part { text(Tone::Quiet, t) }
pub fn switch(label: &str, on: bool, a: Act) -> Part { Part::Switch { label: label.into(), note: String::new(), on, act: a } }
pub fn input(id: &str, label: &str, now: impl Into<String>, kind: Typing) -> Input { Input { id: id.into(), label: label.into(), text: now.into(), lines: 1, kind } }
impl From<Input> for Part { fn from(field: Input) -> Part { Part::Field { field, save: None, live: None, left: None } } }
pub fn field(id: &str, label: &str, now: impl Into<String>, kind: Typing) -> Part { input(id, label, now, kind).into() }
pub fn area(id: &str, label: &str, now: impl Into<String>, lines: u32) -> Part { Input { lines, ..input(id, label, now, Typing::Words) }.into() }
pub fn options<'a>(all: impl IntoIterator<Item = (&'a str, &'a str)>) -> Vec<Choice> { all.into_iter().map(|(i, l)| Choice { id: i.into(), label: l.into(), group: String::new() }).collect() }
pub fn pick(label: &str, options: Vec<Choice>, on: impl Into<String>, a: Act) -> Part { Part::Pick { label: label.into(), options, on: on.into(), act: a } }
/// One of a few.
pub fn choices(all: Vec<Choice>, on: &str, a: Act) -> Part { Part::Choices { options: all, on: vec![on.into()], many: false, act: a, set: Spread::Chips, beside: None } }
pub fn own(name: OwnPart) -> Part { Part::Own { name } }
impl From<Line> for Part { fn from(l: Line) -> Part { Part::Line(Box::new(l)) } }
impl From<Header> for Part { fn from(h: Header) -> Part { Part::Header(Box::new(h)) } }
impl From<Tile> for Part { fn from(t: Tile) -> Part { Part::Tile(Box::new(t)) } }
impl From<Remark> for Part { fn from(r: Remark) -> Part { Part::Remark(Box::new(r)) } }
pub fn section(id: impl Into<String>, title: impl Into<String>, set: Set, parts: Vec<Part>) -> Section { Section { id: id.into(), title: title.into(), set, parts, ..Section::default() } }
/// The foot of a page or sheet: buttons beside each other. `text` can stand between them.
pub fn foot(all: impl IntoIterator<Item = Button>) -> Vec<Part> { all.into_iter().map(Button::part).collect() }
/// The usual one.
pub fn card(id: impl Into<String>, title: impl Into<String>, parts: Vec<Part>) -> Section { section(id, title, Set::Card, parts) }
/// A section a page has only once: its name is its id too.
pub fn named(name: impl PageName, title: impl Into<String>, set: Set, parts: Vec<Part>) -> Section { section(name.name(), title, set, parts).named(name) }
impl Section {
    pub fn bare(mut self) -> Section { self.set = Set::Bare; self }
    pub fn wide(mut self) -> Section { self.wide = true; self }
    pub fn named(mut self, n: impl PageName) -> Section { self.name = n.name(); self }
}
/// The place of the highest number.
pub fn highest(v: impl IntoIterator<Item = f64>) -> usize { v.into_iter().enumerate().fold((0, f64::MIN), |b, (i, x)| if x > b.1 { (i, x) } else { b }).0 }
pub fn bars(all: Vec<Bar>) -> Part { let most = highest(all.iter().map(|b| b.value)); Part::Bars { bars: all, most, scales: vec![] } }
