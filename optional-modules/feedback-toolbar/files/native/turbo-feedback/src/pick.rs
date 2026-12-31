//! What is under a point, read from what the app has painted this frame: no kit or app has to name its parts.

use egui::{Context, LayerId, Pos2, Rect, Shape, vec2};

/// A painted thing. `solid` hides what was painted before it inside its bounds. `layer` counts from the back.
struct Painted { rect: Rect, solid: bool, words: Option<String>, layer: usize }

fn add(shape: &Shape, clip: Rect, layer: usize, out: &mut Vec<Painted>) {
    if let Shape::Vec(all) = shape { for s in all { add(s, clip, layer, out); } return; }
    let rect = shape.visual_bounding_rect().intersect(clip);
    if !rect.is_positive() || !rect.is_finite() { return; }
    let (solid, words) = match shape {
        Shape::Text(t) => (false, Some(t.galley.job.text.trim().to_string())),
        Shape::Rect(r) => (r.fill.a() >= 200, None),
        Shape::Mesh(m) => (m.vertices.iter().filter(|v| v.color.a() >= 200).count() * 2 > m.vertices.len(), None),
        _ => (false, None),
    };
    out.push(Painted { rect, solid, words, layer });
}

/// Call before the toolbar paints anything: what there is to pick at `at`, the smallest first, each with what it says.
pub(crate) fn at(ctx: &Context, at: Pos2) -> Vec<(Rect, String)> {
    let mut layers = vec![LayerId::background()];
    ctx.memory(|m| layers.extend(m.layer_ids().filter(|l| *l != LayerId::background())));
    // menus and sheets are above the page, as they are painted
    layers.sort_by_key(|l| l.order);
    let mut all = Vec::new();
    let screen = ctx.content_rect();
    // An area's own bounds count too: glass drawn by one full-screen shader leaves no shape for its bar.
    let areas: Vec<Option<Rect>> = ctx.memory(|m| layers.iter().map(|l| m.area_rect(l.id).filter(|r| r.area() < screen.area() * 0.5)).collect());
    ctx.graphics(|g| for (layer, l) in layers.iter().enumerate() {
        let Some(list) = g.get(*l) else { continue };
        if list.all_entries().len() == 0 { continue; }
        if let Some(rect) = areas[layer] { all.push(Painted { rect, solid: false, words: None, layer }); }
        for c in list.all_entries() { add(&c.shape, c.clip_rect, layer, &mut all); }
    });
    let mut found: Vec<usize> = (0..all.len()).filter(|&i| {
        let r = all[i].rect;
        let fits = r.contains(at) && r.width() >= 16.0 && r.height() >= 12.0 && r.area() < screen.area() * 0.9;
        let hidden = all[i + 1..].iter().any(|above| above.solid && above.rect.expand(0.5).contains_rect(r) && above.rect.area() > r.area() * 1.5);
        fits && !hidden
    }).collect();
    // what is on a layer above comes before anything behind it, however small; within a layer, the smallest first
    found.sort_by(|&a, &b| all[b].layer.cmp(&all[a].layer).then(all[a].rect.area().total_cmp(&all[b].rect.area())));
    // a click on a button's words means the button
    let button = |t: usize| found.iter().any(|&b| all[b].words.is_none() && all[b].layer == all[t].layer && all[b].rect.height() <= 56.0 && all[b].rect.width() <= 240.0 && all[b].rect.expand(1.0).contains_rect(all[t].rect));
    let mut found: Vec<(Rect, usize)> = found.iter().filter(|&&i| all[i].words.is_none() || !button(i))
        // the box of bare words is that of their ink: give it room, so the outline does not run through them
        .map(|&i| (if all[i].words.is_some() { all[i].rect.expand(4.0) } else { all[i].rect }, all[i].layer)).collect();
    // a fill, its rim and its shadow are one thing
    found.dedup_by(|b, a| (b.0.min - a.0.min).abs().max_elem() < 4.0 && (b.0.size() - a.0.size()).abs().max_elem() < 8.0);
    found.into_iter().map(|(r, layer)| (r, describe(&all, r, layer))).collect()
}

fn describe(all: &[Painted], r: Rect, layer: usize) -> String {
    let mut words: Vec<&str> = Vec::new();
    for p in all.iter().filter(|p| p.layer == layer) { if let Some(w) = &p.words && !w.is_empty() && r.expand(2.0).contains(p.rect.center()) && !words.contains(&w.as_str()) { words.push(w); } }
    let mut said: String = words.join(" · ").chars().take(60).collect();
    said = if said.is_empty() { "no words".into() } else { format!("“{said}”") };
    let size = r.size() + vec2(0.5, 0.5);
    format!("{said}, {}x{}", size.x as i32, size.y as i32)
}

#[cfg(test)]
mod tests {
    use super::*;
    use egui::{Area, Color32, FontId, Id, Order, RawInput, pos2};

    fn pick(ctx: &Context, point: Pos2) -> Vec<(Rect, String)> {
        let mut got = Vec::new();
        for _ in 0..3 {
            let input = RawInput { screen_rect: Some(Rect::from_min_size(Pos2::ZERO, vec2(800.0, 600.0))), ..Default::default() };
            let mut out = ctx.run_ui(input, |ui| {
                let page = ui.ctx().layer_painter(LayerId::background());
                let white = Color32::WHITE;
                // a cover behind a bar whose ground leaves no shape of its own
                page.rect_filled(Rect::from_min_size(pos2(100.0, 450.0), vec2(168.0, 168.0)), 8.0, white);
                let bar = Rect::from_min_size(pos2(50.0, 500.0), vec2(600.0, 60.0));
                Area::new(Id::unique("bar")).order(Order::Middle).fixed_pos(bar.min).constrain(false).fade_in(false).show(ui.ctx(), |ui| {
                    ui.allocate_rect(bar, egui::Sense::hover());
                    ui.painter().text(pos2(150.0, 530.0), egui::Align2::CENTER_CENTER, "Library", FontId::proportional(14.0), white);
                    let button = Rect::from_min_size(pos2(500.0, 512.0), vec2(90.0, 36.0));
                    ui.painter().rect_filled(button, 18.0, Color32::from_white_alpha(40));
                    ui.painter().text(button.center(), egui::Align2::CENTER_CENTER, "Resume", FontId::proportional(14.0), white);
                });
                got = at(ui.ctx(), point);
            });
            out.textures_delta.clear(); // nothing draws here; a debug build stops if they are dropped as they are
        }
        got
    }

    #[test]
    fn a_bar_is_above_what_is_behind_it_and_its_bare_part_can_be_picked() {
        let ctx = Context::default();
        let first = &pick(&ctx, pos2(200.0, 540.0))[0];
        assert_eq!(first.0.size(), vec2(600.0, 60.0), "{first:?}");
        assert!(first.1.contains("Library"), "{first:?}");
    }

    #[test]
    fn a_click_on_a_buttons_words_picks_the_button() {
        let ctx = Context::default();
        let first = &pick(&ctx, pos2(545.0, 530.0))[0];
        assert_eq!(first.0.size(), vec2(90.0, 36.0), "{first:?}");
    }
}
