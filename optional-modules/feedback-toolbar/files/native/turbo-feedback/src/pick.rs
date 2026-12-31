//! What is under a point, read from what the app has painted this frame: no kit or app has to name its parts.

use egui::{Context, LayerId, Pos2, Rect, Shape, vec2};

/// A painted thing. `solid` hides what was painted before it inside its bounds.
struct Painted { rect: Rect, solid: bool, words: Option<String> }

fn add(shape: &Shape, clip: Rect, out: &mut Vec<Painted>) {
    if let Shape::Vec(all) = shape { for s in all { add(s, clip, out); } return; }
    let rect = shape.visual_bounding_rect().intersect(clip);
    if !rect.is_positive() || !rect.is_finite() { return; }
    let (solid, words) = match shape {
        Shape::Text(t) => (false, Some(t.galley.job.text.trim().to_string())),
        Shape::Rect(r) => (r.fill.a() >= 200, None),
        Shape::Mesh(m) => (m.vertices.iter().filter(|v| v.color.a() >= 200).count() * 2 > m.vertices.len(), None),
        _ => (false, None),
    };
    out.push(Painted { rect, solid, words });
}

/// Call before the toolbar paints anything: what there is to pick at `at`, the smallest first, each with what it says.
pub(crate) fn at(ctx: &Context, at: Pos2) -> Vec<(Rect, String)> {
    let mut layers = vec![LayerId::background()];
    ctx.memory(|m| layers.extend(m.layer_ids().filter(|l| *l != LayerId::background())));
    // menus and sheets are above the page, as they are painted
    layers.sort_by_key(|l| l.order);
    let mut all = Vec::new();
    ctx.graphics(|g| for l in &layers { if let Some(list) = g.get(*l) { for c in list.all_entries() { add(&c.shape, c.clip_rect, &mut all); } } });
    let screen = ctx.content_rect();
    let mut found: Vec<Rect> = (0..all.len()).filter_map(|i| {
        let r = all[i].rect;
        let fits = r.contains(at) && r.width() >= 16.0 && r.height() >= 12.0 && r.area() < screen.area() * 0.9;
        let hidden = all[i + 1..].iter().any(|above| above.solid && above.rect.expand(0.5).contains_rect(r) && above.rect.area() > r.area() * 1.5);
        (fits && !hidden).then_some(r)
    }).collect();
    found.sort_by(|a, b| a.area().total_cmp(&b.area()));
    // a fill, its rim and its shadow are one thing
    found.dedup_by(|b, a| (b.min - a.min).abs().max_elem() < 4.0 && (b.size() - a.size()).abs().max_elem() < 8.0);
    found.into_iter().map(|r| (r, describe(&all, r))).collect()
}

fn describe(all: &[Painted], r: Rect) -> String {
    let mut words: Vec<&str> = Vec::new();
    for p in all { if let Some(w) = &p.words && !w.is_empty() && r.expand(2.0).contains(p.rect.center()) && !words.contains(&w.as_str()) { words.push(w); } }
    let mut said: String = words.join(" · ").chars().take(60).collect();
    said = if said.is_empty() { "no words".into() } else { format!("“{said}”") };
    let size = r.size() + vec2(0.5, 0.5);
    format!("{said}, {}x{}", size.x as i32, size.y as i32)
}
