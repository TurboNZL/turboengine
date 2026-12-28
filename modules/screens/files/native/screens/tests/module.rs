use serde_json::{json, Value};
use std::collections::{BTreeMap, BTreeSet};
use strum::VariantNames;
use turbo_screens::{examples::*, *};

fn all() -> Vec<(String, Value)> { examples(own).into_iter().map(|(n, w)| (n, serde_json::to_value(w).unwrap())).chain([("say".to_string(), serde_json::to_value(message()).unwrap())]).collect() }
fn each(v: &Value, f: &mut impl FnMut(&str, &Value)) { match v { Value::Object(o) => for (k, x) in o { f(k, x); each(x, f); }, Value::Array(l) => l.iter().for_each(|x| each(x, f)), _ => {} } }
fn nothing(v: &Value) -> bool { match v { Value::Null => true, Value::Bool(b) => !b, Value::String(s) => s.is_empty(), Value::Array(l) => l.is_empty(), _ => false } }

/// The fields as the source has them: a field nobody gives something to in an example is a field a painter may ignore without anybody noticing.
#[test]
fn every_field_is_used_in_an_example() {
    let mut used = BTreeSet::new(); for (_, w) in all() { each(&w, &mut |k, v| if !nothing(v) { used.insert(k.to_string()); }); }
    let src = include_str!("../src/lib.rs"); let mut fields = BTreeSet::new(); let mut skip = false;
    for bit in src.split([' ', '\n', '{', '(']).scan("", |was, b| { let w = *was; *was = b; Some((w, b)) }) { if bit.0.contains("#[serde") { skip = bit.1.starts_with("skip)"); } if bit.0 == "pub" { if let Some(f) = bit.1.strip_suffix(':') { if !skip { fields.insert(f.to_string()); } } skip = false; } }
    assert!(fields.len() > 80, "{}", fields.len());
    let missing: Vec<_> = fields.difference(&used).collect(); assert!(missing.is_empty(), "in no example: {missing:?}");
}
#[test]
fn every_part_is_shown_in_full() {
    for k in Part::VARIANTS.iter().filter(|k| **k != "own") {
        let v = serde_json::to_value(full(k)).unwrap(); assert_eq!(v["part"], *k);
        for (f, x) in v.as_object().unwrap() { assert!(!nothing(x), "{k}: the full example has nothing in {f}"); }
    }
}
#[test]
fn every_value_is_used_in_an_example() {
    let mut by: BTreeMap<String, BTreeSet<String>> = BTreeMap::new();
    for (_, w) in all() { each(&w, &mut |k, v| { if let Some(s) = v.as_str() { by.entry(k.into()).or_default().insert(s.into()); } }); }
    let has = |keys: &[&str], names: &[&str]| for n in names { assert!(keys.iter().any(|k| by.get(*k).is_some_and(|s| s.contains(*n))), "{keys:?}: {n} is in no example"); };
    has(&["tone"], Tone::VARIANTS); has(&["mark"], Mark::VARIANTS); has(&["set"], Set::VARIANTS); has(&["set"], Spread::VARIANTS); has(&["kind"], Typing::VARIANTS); has(&["step"], Step::VARIANTS); has(&["font"], Lettering::VARIANTS); has(&["edge"], Edge::VARIANTS);
}
#[test]
fn a_picture_without_each_field() {
    let v = json!({ "a": [{ "b": 1 }], "c": 2 });
    assert_eq!(without(&v), vec![("/a".into(), json!({ "c": 2 })), ("/a/0/b".into(), json!({ "a": [{}], "c": 2 })), ("/c".into(), json!({ "a": [{ "b": 1 }] }))]);
}

pages! { /** a page to try layouts on */ Shop { List, Often, Map, Settings } }
const GOOD: Layout = Layout { page: "Shop", put: &[(Area::Side, &["Often"]), (Area::Main, &["List"]), (Area::Title, &["Settings"])], not: &[("Map", "too small to read")] };
fn shop() -> Screen { Screen { sections: vec![section("list", "List", Set::Lines, vec![]).named(Shop::List), section("often", "Often", Set::Card, vec![]).named(Shop::Often)], tools: vec![key(Icon::Check, "Map", act("map")).named(Shop::Map), key(Icon::Plus, "Settings", act("settings")).named(Shop::Settings)], ..Screen::default() } }

#[test]
fn a_layout_places_and_leaves_out() {
    assert_eq!(GOOD.faults::<Shop>(), Vec::<String>::new()); assert_eq!(unnamed::<Shop>(&shop()), Vec::<String>::new());
    let mut s = shop(); GOOD.arrange(&mut s);
    assert_eq!(s.sections.iter().map(|x| (x.name, x.area)).collect::<Vec<_>>(), [("Often", Area::Side), ("List", Area::Main)]);
    assert_eq!((s.by_title.iter().map(|k| k.name).collect::<Vec<_>>(), s.tools.len()), (vec!["Settings"], 0));
}
#[test]
fn nothing_can_be_forgotten() {
    let said = |l: Layout, w: &str| { let f = l.faults::<Shop>(); assert!(f.iter().any(|x| x.contains(w)), "{w}: {f:?}"); };
    said(Layout { not: &[], ..GOOD }, "Map is neither placed nor left out"); said(Layout { not: &[("Map", " ")], ..GOOD }, "without a reason"); said(Layout { not: &[("Map", "x"), ("Maps", "x")], ..GOOD }, "there is no Maps"); said(Layout { not: &[("Map", "x"), ("List", "x")], ..GOOD }, "List stands there more than once"); said(Layout { page: "Cook", ..GOOD }, "names of Shop");
    // what has no place is still in sight, at the end
    let mut s = shop(); Layout { put: &[(Area::Main, &["Often"])], not: &[], ..GOOD }.arrange(&mut s); assert_eq!(s.sections.iter().map(|x| x.name).collect::<Vec<_>>(), ["Often", "List"]); assert_eq!(s.tools.len(), 2);
    let mut s = shop(); s.sections.push(section("new", "New", Set::Card, vec![])); s.tools.push(key(Icon::Plus, "Add", act("add"))); assert_eq!(unnamed::<Shop>(&s).len(), 2);
    let shop = shop(); let mut seen: BTreeSet<&str> = names_on(&shop).collect(); assert_eq!(unseen::<Shop>(&seen), Vec::<String>::new()); seen.remove("Map"); assert_eq!(unseen::<Shop>(&seen), ["Shop: Map was on no screen the tests came to"]);
    let s = named(Shop::Often, "Often", Set::Card, vec![]); assert_eq!((s.id.as_str(), s.name), ("Often", "Often")); assert_eq!((say("a", None).seconds, say("a", Some(act("b"))).seconds), (4.5, 9.0));
    let list = [("A list", Where::On("Shop", "List")), ("What you often buy", Where::On("Shop", "Often")), ("Settings", Where::On("Shop", "Settings")), ("Voice", Where::Missing(""))]; let f = feature_faults(&list, &[(Shop::PAGE, Shop::NAMES)]);
    assert_eq!(f, ["Voice: missing without a reason", "Shop: Map belongs to no feature in the list"]);
}
/// The shared Compose painter's names, in the engine; an app has no copy of the kit there.
#[test]
fn the_kits_names_are_up_to_date() {
    let dir = std::path::Path::new(env!("CARGO_MANIFEST_DIR")).join("../../../../compose-kit/files/apps/android/kit/src/main/kotlin/turbonzl/kit/paint"); if !dir.exists() { return; }
    let all = [("PartKind", Part::VARIANTS), ("Tone", Tone::VARIANTS), ("MarkKind", Mark::VARIANTS), ("SetKind", Set::VARIANTS), ("Spread", Spread::VARIANTS), ("Typing", Typing::VARIANTS), ("Step", Step::VARIANTS), ("Lettering", Lettering::VARIANTS), ("Edges", Edge::VARIANTS), ("Area", Area::VARIANTS)];
    let want = format!("// Written by the screens module (WRITE=1 cargo test, in modules/screens/files/native/screens). Do not edit.\n@file:Suppress(\"EnumEntryName\")\n\npackage turbonzl.kit.paint\n\n{}\n{}", all.iter().map(|(n, v)| kotlin(n, v)).collect::<String>(), kotlin_words());
    let file = dir.join("Names.kt"); if std::env::var_os("WRITE").is_some() { std::fs::write(&file, &want).unwrap(); }
    assert!(std::fs::read_to_string(&file).unwrap_or_default() == want, "the kit's Names.kt is old: WRITE=1 cargo test");
}
/// The same for the shared web painter.
#[test]
fn the_web_kits_names_are_up_to_date() {
    let dir = std::path::Path::new(env!("CARGO_MANIFEST_DIR")).join("../../../../web-kit/files/web/paint"); if !dir.exists() { return; }
    let all = [("PartKind", Part::VARIANTS), ("Tone", Tone::VARIANTS), ("MarkKind", Mark::VARIANTS), ("SetKind", Set::VARIANTS), ("Spread", Spread::VARIANTS), ("Typing", Typing::VARIANTS), ("Step", Step::VARIANTS), ("Lettering", Lettering::VARIANTS), ("Edges", Edge::VARIANTS), ("Area", Area::VARIANTS)];
    let want = format!("// Written by the screens module (WRITE=1 cargo test, in modules/screens/files/native/screens). Do not edit.\n{}{}", all.iter().map(|(n, v)| typescript(n, v)).collect::<String>(), typescript_words());
    let file = dir.join("names.ts"); if std::env::var_os("WRITE").is_some() { std::fs::write(&file, &want).unwrap(); }
    assert!(std::fs::read_to_string(&file).unwrap_or_default() == want, "the web kit's names.ts is old: WRITE=1 cargo test");
}
#[test]
fn names_for_other_languages() {
    assert_eq!(kotlin("Icon", &["package", "plus"]), "enum class Icon { `package`, plus }\n"); assert_eq!(typescript("Tone", &["a", "b"]), "export type Tone = 'a' | 'b';\n"); assert_eq!(typescript("Own", &[]), "export type Own = never;\n");
    let k = kotlin_words(); assert!(k.contains("fun less(of: String): String = j.getString(\"less\").replace(\"{}\", of)") && k.contains("val notTicked: String = j.getString(\"not_ticked\")") && k.contains("val how: List<String>"), "{k}"); assert!(typescript_words().contains("not_ticked: string"));
    let w = serde_json::to_value(Words::of("TurboKeep")).unwrap(); assert_eq!(w["welcome"], "Welcome to TurboKeep"); assert!(!w.to_string().contains("{app}"));
    for n in Words::NAMES { assert!(w[n].as_str().is_some_and(|s| !s.is_empty()), "{n}"); }
}
