//! A session of feedback and the files it becomes: the same shape as the web toolbar's (src/feedbackPure.ts).

use serde_json::{Value, json};

#[derive(Clone, Debug, PartialEq)]
pub enum Kind { Pen(Vec<[f32; 2]>), Pin([f32; 2]), /** x, y, width, height */ Element([f32; 4]) }
#[derive(Clone, Debug, PartialEq)]
pub struct Mark { pub page: String, pub kind: Kind, pub note: String, /** what was under it */ pub element: String }
#[derive(Default, Clone)]
pub struct Session { pub app: String, pub started: String, pub general: String, pub marks: Vec<Mark> }

/// A name that is safe in a repo path.
pub fn slug(s: &str) -> String {
    let parts: Vec<&str> = s.split(|c: char| !c.is_ascii_alphanumeric()).filter(|p| !p.is_empty()).collect();
    let out: String = parts.join("-").to_lowercase().chars().take(60).collect();
    if out.is_empty() { "home".into() } else { out }
}

impl Session {
    pub fn pages(&self) -> Vec<&str> {
        let mut pages: Vec<&str> = Vec::new();
        for m in &self.marks { if !pages.contains(&m.page.as_str()) { pages.push(&m.page); } }
        pages
    }

    /// `pictured`: the pages there is a picture of.
    pub fn notes(&self, pictured: &[&str]) -> String {
        let mut out = format!("# Feedback for {}\n\nStarted {}\n\n", self.app, self.started);
        if !self.general.trim().is_empty() { out += &format!("{}\n\n", self.general.trim()); }
        for page in self.pages() {
            out += &format!("## {page}\n\n");
            if pictured.contains(&page) { out += &format!("![{page}]({}.png)\n\n", slug(page)); }
            for (i, m) in self.marks.iter().filter(|m| m.page == page).enumerate() {
                let line = match (&m.kind, m.note.trim()) { (Kind::Pen(_), _) => "Drawn mark", (Kind::Pin(_), "") => "(pin, no text)", (Kind::Element(_), "") => "(element, no text)", (_, note) => note };
                let on = if m.element.is_empty() { String::new() } else { format!(" (on {})", m.element) };
                out += &format!("{}. {line}{on}\n", i + 1);
            }
            out.push('\n');
        }
        out
    }

    pub fn to_json(&self) -> Value {
        let marks: Vec<Value> = self.marks.iter().map(|m| match &m.kind {
            Kind::Pen(points) => json!({ "kind": "pen", "page": m.page, "points": points }),
            Kind::Pin([x, y]) => json!({ "kind": "pin", "page": m.page, "x": x, "y": y, "note": m.note, "element": m.element }),
            Kind::Element(r) => json!({ "kind": "element", "page": m.page, "x": r[0].max(11.0), "y": r[1].max(11.0), "rect": r, "note": m.note, "element": m.element }),
        }).collect();
        json!({ "app": self.app, "startedAt": self.started, "general": self.general, "marks": marks })
    }

    pub fn from_json(v: &Value) -> Option<Session> {
        let text = |v: &Value| v.as_str().unwrap_or_default().to_string();
        let spot = |x: &Value, y: &Value| Some([x.as_f64()? as f32, y.as_f64()? as f32]);
        let marks = v["marks"].as_array()?.iter().filter_map(|m| {
            let kind = match m["kind"].as_str()? {
                "pen" => Kind::Pen(m["points"].as_array()?.iter().filter_map(|p| spot(&p[0], &p[1])).collect()),
                "element" => { let (a, b) = (spot(&m["rect"][0], &m["rect"][1])?, spot(&m["rect"][2], &m["rect"][3])?); Kind::Element([a[0], a[1], b[0], b[1]]) }
                _ => Kind::Pin(spot(&m["x"], &m["y"])?),
            };
            Some(Mark { page: text(&m["page"]), kind, note: text(&m["note"]), element: text(&m["element"]) })
        }).collect();
        Some(Session { app: text(&v["app"]), started: text(&v["startedAt"]), general: text(&v["general"]), marks })
    }
}
