//! Lucide's icons (ISC, assets/Lucide-LICENSE.txt) as lines. One string each: the drawing's paths, `|` between them; `*` in front fills it.

use egui::{Color32, Painter, Pos2, Rect, Shape, Stroke, pos2};

pub const REFRESH_CW: &str = "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8|M21 3v5h-5|M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16|M8 16H3v5";
pub const PLAY: &str = "*M6 3 20 12 6 21z";
pub const PAUSE: &str = "*M15 4h2a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z|*M7 4h2a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z";
pub const NEXT: &str = "*M5 4 15 12 5 20z|M19 5V19";
pub const BACK: &str = "*M19 20 9 12 19 4z|M5 19V5";
pub const QUIET: &str = "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z|M16 9a5 5 0 0 1 0 6";
/// Lucide's sliders, lying
pub const SETTINGS: &str = "M20 7h-9|M14 17H5|M20 17a3 3 0 1 1-6 0a3 3 0 1 1 6 0z|M10 7a3 3 0 1 1-6 0a3 3 0 1 1 6 0z";
pub const VOLUME: &str = "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z|M16 9a5 5 0 0 1 0 6|M19.364 18.364a9 9 0 0 0 0-12.728";
pub const MUTED: &str = "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z|M22 9 16 15|M16 9 22 15";
pub const QUEUE: &str = "M10 12h11|M10 18h11|M10 6h11|M4 10h2|M4 6h1v4|M6 18H4c0-1 2-2 2-3s-1-1.5-2-1";
pub const SOUND: &str = "M4 21V14|M4 10V3|M12 21V12|M12 8V3|M20 21V16|M20 12V3|M2 14H6|M10 8H14|M18 16H22";
pub const SEARCH: &str = "M19 11a8 8 0 1 1-16 0a8 8 0 1 1 16 0z|m21 21-4.3-4.3";
pub const CLOSE: &str = "M18 6 6 18|m6 6 12 12";
pub const LEFT: &str = "m12 19-7-7 7-7|M19 12H5";
pub const RIGHT: &str = "m12 5 7 7-7 7|M5 12h14";
pub const SHUFFLE: &str = "m18 14 4 4-4 4|m18 2 4 4-4 4|M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22|M2 6h1.972a4 4 0 0 1 3.6 2.2|M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45";
pub const MORE: &str = "*M13.2 12a1.2 1.2 0 1 1-2.4 0a1.2 1.2 0 1 1 2.4 0z|*M20.2 12a1.2 1.2 0 1 1-2.4 0a1.2 1.2 0 1 1 2.4 0z|*M6.2 12a1.2 1.2 0 1 1-2.4 0a1.2 1.2 0 1 1 2.4 0z";
pub const SORT: &str = "m21 16-4 4-4-4|M17 20V4|m3 8 4-4 4 4|M7 4v16";
pub const OUT: &str = "M15 3h6v6|M10 14 21 3|M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6";
pub const CHECK: &str = "M20 6 9 17l-5-5";
pub const GRIP: &str = "*M10 12a1 1 0 1 1-2 0a1 1 0 1 1 2 0z|*M10 5a1 1 0 1 1-2 0a1 1 0 1 1 2 0z|*M10 19a1 1 0 1 1-2 0a1 1 0 1 1 2 0z|*M16 12a1 1 0 1 1-2 0a1 1 0 1 1 2 0z|*M16 5a1 1 0 1 1-2 0a1 1 0 1 1 2 0z|*M16 19a1 1 0 1 1-2 0a1 1 0 1 1 2 0z";
pub const PLAY_NEXT: &str = "M16 12H3|M16 18H3|M10 6H3|M21 18V8a2 2 0 0 0-2-2h-5|m16 8-2-2 2-2";
pub const PLAY_LAST: &str = "M16 12H3|M16 6H3|M10 18H3|M21 6v10a2 2 0 0 1-2 2h-5|m16 16-2 2 2 2";
pub const REMOVE: &str = "M3 6h18|M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6|M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2|M10 11V17|M14 11V17";
pub const SONGS: &str = "M9 18V5l12-2v13|M9 18a3 3 0 1 1-6 0a3 3 0 1 1 6 0z|M21 16a3 3 0 1 1-6 0a3 3 0 1 1 6 0z";
pub const LYRICS: &str = "m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12|M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5|M11 7a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z";
pub const THUMB_UP: &str = "M7 10v12|M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z";
pub const THUMB_UP_ON: &str = "#M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z";
pub const THUMB_DOWN: &str = "M17 14V2|M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z";
pub const THUMB_DOWN_ON: &str = "#M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z";
pub const PLUS: &str = "M5 12h14|M12 5v14";
pub const BRAIN: &str = "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z|M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z|M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4|M17.599 6.5a3 3 0 0 0 .399-1.375|M6.003 5.125A3 3 0 0 0 6.401 6.5|M3.477 10.896a4 4 0 0 1 .585-.396|M19.938 10.5a4 4 0 0 1 .585.396|M6 18a4 4 0 0 1-1.967-.516|M19.967 17.484A4 4 0 0 1 18 18";
pub const BESIDE: &str = "m9 18 6-6-6-6";
pub const MINUS: &str = "M5 12h14";
pub const LIBRARY: &str = "m16 6 4 14|M12 6v14|M8 8v12|M4 4v16";
pub const DISC: &str = "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0z|M14 12a2 2 0 1 1-4 0a2 2 0 1 1 4 0z";
pub const HOUSE: &str = "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8|M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z";
pub const DISC_3: &str = "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0z|M6 12c0-1.7.7-3.2 1.8-4.2|M14 12a2 2 0 1 1-4 0a2 2 0 1 1 4 0z|M18 12c0 1.7-.7 3.2-1.8 4.2";
pub const USER: &str = "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2|M16 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0z";
pub const CLOCK: &str = "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0z|M12 6 12 12 16 14";
pub const LIST_MUSIC: &str = "M21 15V6|M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z|M12 12H3|M16 6H3|M12 18H3";
pub const ARROW_DOWN_TO_LINE: &str = "M12 17V3|m6 11 6 6 6-6|M19 21H5";
pub const INFO: &str = "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0z|M12 16v-4|M12 8h.01";
pub const TIMER: &str = "M10 2L14 2|M12 14L15 11|M20 14a8 8 0 1 1-16 0a8 8 0 1 1 16 0z";

struct Reader<'a> { b: &'a [u8], i: usize }
impl Reader<'_> {
    fn skip(&mut self) { while self.i < self.b.len() && matches!(self.b[self.i], b' ' | b',') { self.i += 1; } }
    fn command(&mut self) -> Option<u8> { self.skip(); let c = *self.b.get(self.i)?; c.is_ascii_alphabetic().then(|| { self.i += 1; c }) }
    fn number(&mut self) -> f32 {
        self.skip();
        let (from, mut dot) = (self.i, false);
        while let Some(&c) = self.b.get(self.i) { if c.is_ascii_digit() || (c == b'-' && self.i == from) || (c == b'.' && !dot) { dot |= c == b'.'; self.i += 1; } else { break; } }
        std::str::from_utf8(&self.b[from..self.i]).ok().and_then(|x| x.parse().ok()).unwrap_or(0.0)
    }
    fn flag(&mut self) -> bool { self.skip(); self.i += 1; self.b.get(self.i - 1) == Some(&b'1') }
    fn point(&mut self, o: egui::Vec2) -> Pos2 { pos2(self.number(), self.number()) + o }
}

/// The points along a path; one list for each stretch without a jump, and whether it closes. No two that touch follow each other, nor the last and the
/// first of a closed one: between two such points a line has no direction, and its corner there shoots out as a long spike.
fn path(d: &str) -> Vec<(Vec<Pos2>, bool)> {
    const NEAR: f32 = 0.02;
    let mut out = trace(d);
    for (p, closed) in &mut out {
        p.dedup_by(|b, a| b.distance(*a) < NEAR);
        while *closed && p.len() > 2 && p[0].distance(p[p.len() - 1]) < NEAR { p.pop(); }
    }
    out
}
fn trace(d: &str) -> Vec<(Vec<Pos2>, bool)> {
    let mut r = Reader { b: d.as_bytes(), i: 0 };
    let mut out: Vec<(Vec<Pos2>, bool)> = Vec::new();
    let (mut at, mut start, mut cmd) = (Pos2::ZERO, Pos2::ZERO, b'M');
    loop {
        r.skip();
        if r.i >= r.b.len() { return out; }
        // without a letter the last command goes on
        if let Some(c) = r.command() { cmd = c; }
        let rel = cmd.is_ascii_lowercase();
        let o = if rel { at.to_vec2() } else { egui::Vec2::ZERO };
        if cmd.eq_ignore_ascii_case(&b'M') { at = r.point(o); start = at; out.push((vec![at], false)); cmd = if rel { b'l' } else { b'L' }; continue; }
        let Some(line) = out.last_mut() else { return out };
        match cmd.to_ascii_uppercase() {
            b'Z' => { line.1 = true; at = start; continue; }
            b'L' => at = r.point(o),
            b'H' => at.x = r.number() + o.x,
            b'V' => at.y = r.number() + o.y,
            b'C' => {
                let p = [at, r.point(o), r.point(o), r.point(o)].map(Pos2::to_vec2);
                for k in 1..8 { let t = k as f32 / 8.0; let u = 1.0 - t; line.0.push((p[0] * u * u * u + p[1] * 3.0 * u * u * t + p[2] * 3.0 * u * t * t + p[3] * t * t * t).to_pos2()); }
                at = p[3].to_pos2();
            }
            b'A' => {
                let (round, _, _, large, sweep) = (r.number(), r.number(), r.number(), r.flag(), r.flag());
                let to = r.point(o);
                arc(&mut line.0, at, to, round, large, sweep);
                at = to;
                continue;
            }
            _ => return out,
        }
        line.0.push(at);
    }
}

fn arc(out: &mut Vec<Pos2>, a: Pos2, b: Pos2, r: f32, large: bool, sweep: bool) {
    let half = (a - b) / 2.0;
    let r = r.max(half.length());
    let k = ((r * r - half.length_sq()).max(0.0) / half.length_sq().max(1e-6)).sqrt() * if large == sweep { -1.0 } else { 1.0 };
    let c = a.lerp(b, 0.5) + egui::vec2(half.y, -half.x) * k;
    let (f, t) = ((a - c).angle(), (b - c).angle());
    let mut turn = t - f;
    if sweep && turn < 0.0 { turn += std::f32::consts::TAU; }
    if !sweep && turn > 0.0 { turn -= std::f32::consts::TAU; }
    let n = ((turn.abs() * r.sqrt() * 2.2) as usize).max(3);
    for i in 1..=n { out.push(c + r * egui::Vec2::angled(f + turn * i as f32 / n as f32)); }
}

/// The inside of a closed line that may bend inwards, cut up into triangles.
fn area(points: &[Pos2], ink: Color32) -> egui::Mesh {
    let mut m = egui::Mesh::default();
    for q in points { m.colored_vertex(*q, ink); }
    let turn = |a: usize, b: usize, c: usize| (points[b] - points[a]).rot90().dot(points[c] - points[a]);
    let mut left: Vec<usize> = (0..points.len()).collect();
    if (1..points.len().saturating_sub(1)).map(|i| turn(0, i, i + 1)).sum::<f32>() < 0.0 { left.reverse(); }
    while left.len() > 2 {
        let n = left.len();
        let ear = (0..n).find(|&i| { let (a, b, c) = (left[(i + n - 1) % n], left[i], left[(i + 1) % n]); turn(a, b, c) >= 0.0 && left.iter().all(|&q| q == a || q == b || q == c || turn(a, b, q) < 0.0 || turn(b, c, q) < 0.0 || turn(c, a, q) < 0.0) });
        let Some(i) = ear else { break };
        m.add_triangle(left[(i + n - 1) % n] as u32, left[i] as u32, left[(i + 1) % n] as u32);
        left.remove(i);
    }
    m
}

pub fn draw(p: &Painter, icon: &str, rect: Rect, ink: Color32) {
    let s = rect.width() / 24.0;
    for d in icon.split('|') {
        let (fill, d) = d.strip_prefix('*').map_or((false, d), |d| (true, d));
        // filled, whatever its shape
        let (any, d) = d.strip_prefix('#').map_or((false, d), |d| (true, d));
        for (points, closed) in path(d) {
            let points: Vec<Pos2> = points.iter().map(|q| rect.min + q.to_vec2() * s).collect();
            let line = Stroke::new(2.0 * s, ink);
            if fill { p.add(Shape::convex_polygon(points, ink, Stroke::new(s, ink))); }
            else if closed { if any { p.add(Shape::mesh(area(&points, ink))); } p.add(Shape::closed_line(points, line)); }
            else {
                // lines end round, as Lucide draws them
                for end in [points[0], points[points.len() - 1]] { p.circle_filled(end, s * 0.96, ink); }
                p.add(Shape::line(points, line));
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test] fn a_filled_thumb_is_whole() {
        for d in [THUMB_UP_ON, THUMB_DOWN_ON] {
            let points = path(&d[1..]).remove(0).0;
            let m = area(&points, Color32::WHITE);
            let size = |a: Pos2, b: Pos2, c: Pos2| ((b - a).rot90().dot(c - a) / 2.0).abs();
            let whole: f32 = (0..points.len()).map(|i| { let (a, b) = (points[i], points[(i + 1) % points.len()]); (a.x * b.y - b.x * a.y) / 2.0 }).sum::<f32>().abs();
            let parts: f32 = m.indices.chunks(3).map(|t| size(m.vertices[t[0] as usize].pos, m.vertices[t[1] as usize].pos, m.vertices[t[2] as usize].pos)).sum();
            assert!((whole - parts).abs() < 0.05 && whole > 100.0, "{whole} {parts}");
        }
    }
    const ALL: [&str; 30] = [THUMB_UP, THUMB_DOWN, PLUS, MINUS, LIBRARY, QUIET, SETTINGS, SONGS, LYRICS, LIST_MUSIC, PLAY, PAUSE, NEXT, BACK, VOLUME, MUTED, QUEUE, SOUND, SEARCH, CLOSE, LEFT, SHUFFLE, MORE, SORT, CHECK, GRIP, PLAY_NEXT, PLAY_LAST, REMOVE, DISC];
    /// How far what is drawn strays from the icon's own lines, beyond their thickness and soft edge, in points, at the worst of many places.
    fn strays(icon: &str, side: f32) -> (f32, String) {
        let ctx = egui::Context::default();
        let mut worst = (0f32, String::new());
        let lines: Vec<(Vec<Pos2>, bool)> = icon.split('|').flat_map(|d| path(d.trim_start_matches('*'))).collect();
        for i in 0..50 {
            // places as scrolling gives them: any fraction, near and far from the corner
            let at = pos2(37.0 + i as f32 * 29.37, 911.3 - i as f32 * 17.4813);
            let r = Rect::from_min_size(at, egui::Vec2::splat(side));
            let s = side / 24.0;
            let out = ctx.run_ui(egui::RawInput { screen_rect: Some(Rect::from_min_size(Pos2::ZERO, egui::vec2(1600.0, 1000.0))), ..Default::default() }, |ui| draw(ui.painter(), icon, r, Color32::WHITE));
            let shapes = out.shapes.clone();
            for scale in [1.0, 1.2, 1.5, 2.0] { for p in ctx.tessellate(shapes.clone(), scale) { if let egui::epaint::Primitive::Mesh(m) = p.primitive { for v in m.vertices {
                let near = lines.iter().flat_map(|(l, closed)| (0..(l.len() - usize::from(!closed)).max(1)).map(move |i| (l[i], l[(i + 1) % l.len()]))).map(|(a, b)| {
                    let (a, b) = (r.min + a.to_vec2() * s, r.min + b.to_vec2() * s);
                    let d = b - a; let t = ((v.pos - a).dot(d) / d.length_sq().max(1e-9)).clamp(0.0, 1.0);
                    v.pos.distance(a + d * t)
                }).fold(f32::MAX, f32::min);
                // a line's corner reaches further than the line: up to 1.5 times its half here
                let o = near - s * 1.5 - 1.5;
                if o > worst.0 { worst = (o, format!("{:?} at {at:?}, scale {scale}", (v.pos - r.min) / s)); }
            } } } }
            out.drop_without_applying_deltas();
        }
        worst
    }
    #[test] fn no_icon_has_spikes() {
        let mut bad = Vec::new();
        for icon in ALL { for n in 0..90 { let side = 10.0 + n as f32 * 0.2371; let o = strays(icon, side); if o.0 > side * 0.05 + 0.6 { bad.push((o.0, side, &icon[..icon.len().min(24)], o.1)); } } }
        bad.sort_by(|a, b| b.0.total_cmp(&a.0));
        assert!(bad.is_empty(), "{} cases, the worst: {:#?}", bad.len(), &bad[..bad.len().min(12)]);
    }
}
