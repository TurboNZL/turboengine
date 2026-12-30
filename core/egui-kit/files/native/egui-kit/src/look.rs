//! The engine's six UI styles, read from `looks.json`: the same data the Compose kit reads, and the same meaning for every name in it (Look.kt, Ex.kt).

use crate::kit::{Palette, blend, see, hex};
use egui::Color32;
use serde_json::Value;

/// How the dock shows the open place.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Tabs { Pill, Text, Underline }

#[derive(Clone, Debug)]
pub struct Look {
    pub id: String, pub label: String,
    /// a file of the kit's, a family the phone has, or "" for Roboto
    pub font: String,
    pub glass: bool, /** rows of a card are shapes of their own, joined */ pub grouped: bool, /** things spring */ pub lively: bool, pub tab: Tabs,
    pub card: f32, pub control: f32, pub bar: f32, pub tick: f32, pub gap: f32, pub menu: f32, pub field: f32, pub title: f32, pub title_weight: f32,
    pub card_fill: Color32, pub card_line: Option<Color32>, pub tonal: Color32, pub tonal_line: Option<Color32>, pub strong: Color32, pub strong_ink: Color32, pub strong_line: Option<Color32>,
    /// words on a button that is not the main one; what lies sunk in a card (a field, a choice that is off)
    pub tonal_ink: Color32, pub inset: Color32,
    pub menu_fill: Color32, pub menu_line: Option<Color32>, pub bar_fill: Color32, pub tab_ink: Color32, pub tick_fill: Color32, pub tick_ink: Color32,
}
impl Look { pub fn expressive(&self) -> bool { self.id == "expressive" } }

/// The tonal families Expressive works out from the accent. pc, sc, tc: primary, secondary and tertiary containers; s0 to s3: surfaces, low to high.
#[derive(Clone, Copy, Debug)]
pub struct Ex { pub pc: Color32, pub on_pc: Color32, pub sc: Color32, pub on_sc: Color32, pub tc: Color32, pub on_tc: Color32, pub s0: Color32, pub s1: Color32, pub s2: Color32, pub s3: Color32 }

fn linear(v: u8) -> f32 { let v = v as f32 / 255.0; if v <= 0.04045 { v / 12.92 } else { ((v + 0.055) / 1.055).powf(2.4) } }
fn srgb(v: f32) -> u8 { let v = v.clamp(0.0, 1.0); ((if v <= 0.0031308 { v * 12.92 } else { 1.055 * v.powf(1.0 / 2.4) - 0.055 }) * 255.0).round() as u8 }
/// which way round the wheel a colour lies, in Oklab
fn hue(c: Color32) -> f32 {
    let (r, g, b) = (linear(c.r()), linear(c.g()), linear(c.b()));
    let l = (0.412_221_46 * r + 0.536_332_55 * g + 0.051_445_995 * b).cbrt();
    let m = (0.211_903_5 * r + 0.680_699_5 * g + 0.107_396_96 * b).cbrt();
    let s = (0.088_302_46 * r + 0.281_718_85 * g + 0.629_978_7 * b).cbrt();
    let a = 1.977_998_5 * l - 2.428_592_2 * m + 0.450_593_7 * s;
    let b = 0.025_904_037 * l + 0.782_771_77 * m - 0.808_675_77 * s;
    b.atan2(a)
}
fn oklab(light: f32, a: f32, b: f32) -> Color32 {
    let l = (light + 0.396_337_78 * a + 0.215_803_76 * b).powi(3);
    let m = (light - 0.105_561_346 * a - 0.063_854_17 * b).powi(3);
    let s = (light - 0.089_484_18 * a - 1.291_485_5 * b).powi(3);
    Color32::from_rgb(srgb(4.076_741_7 * l - 3.307_711_6 * m + 0.230_969_93 * s), srgb(-1.268_438 * l + 2.609_757_4 * m - 0.341_319_4 * s), srgb(-0.004_196_086 * l - 0.703_418_6 * m + 1.707_614_7 * s))
}
impl Ex {
    pub fn of(accent: Color32, dark: bool) -> Ex {
        let h = hue(accent);
        let c = |d: (f32, f32), light: (f32, f32), turn: f32| { let (l, chroma) = if dark { d } else { light }; let a = h + turn.to_radians(); oklab(l, chroma * a.cos(), chroma * a.sin()) };
        Ex {
            pc: c((0.40, 0.10), (0.90, 0.06), 0.0), on_pc: c((0.93, 0.05), (0.26, 0.10), 0.0),
            sc: c((0.38, 0.035), (0.91, 0.025), -25.0), on_sc: c((0.93, 0.05), (0.28, 0.08), -25.0),
            tc: c((0.39, 0.04), (0.92, 0.03), 30.0), on_tc: c((0.94, 0.05), (0.28, 0.08), 30.0),
            s0: c((0.18, 0.008), (0.975, 0.004), 0.0), s1: c((0.225, 0.011), (0.95, 0.007), 0.0), s2: c((0.27, 0.014), (0.925, 0.011), 0.0), s3: c((0.32, 0.018), (0.90, 0.015), 0.0),
        }
    }
}

/// The words `looks.json` uses for colours: a name of the palette (or of Expressive's family), #rrggbb or none, `@0.5` see-through, `/surface` over another, `a|b` dark or light.
fn word(p: &Palette, ex: &Ex, s: &str) -> Color32 {
    if let Some((dark, light)) = s.split_once('|') { return word(p, ex, if p.dark { dark } else { light }); }
    if let Some((front, behind)) = s.split_once('/') {
        let under = word(p, ex, behind);
        let (name, a) = front.split_once('@').map_or((front, 1.0), |(n, a)| (n, a.parse().unwrap_or(1.0)));
        return blend(under, word(p, ex, name), a);
    }
    if let Some((name, a)) = s.split_once('@') { return see(word(p, ex, name), a.parse().unwrap_or(1.0)); }
    match s {
        "bg" => p.bg, "surface" => p.surface, "raised" => p.raised, "line" => p.line, "fg" => p.fg, "muted" => p.muted, "accent" => p.accent, "accentInk" => p.accent_ink,
        "ex.pc" => ex.pc, "ex.onPc" => ex.on_pc, "ex.sc" => ex.sc, "ex.onSc" => ex.on_sc, "ex.tc" => ex.tc, "ex.onTc" => ex.on_tc,
        "ex.s0" => ex.s0, "ex.s1" => ex.s1, "ex.s2" => ex.s2, "ex.s3" => ex.s3,
        _ => hex(s).unwrap_or(Color32::TRANSPARENT),
    }
}

fn file() -> Vec<Value> { serde_json::from_str::<Value>(include_str!("../assets/looks.json")).expect("looks.json")["looks"].as_array().expect("looks.json").clone() }
/// Every look, by id and name, Liquid Glass first.
pub fn all() -> Vec<(String, String)> { file().iter().filter_map(|l| Some((l["id"].as_str()?.into(), l["label"].as_str()?.into()))).collect() }

/// The look of this id (the first where there is none) worn in these colours, and the colours as it has them: Expressive colours every surface from the accent.
pub fn read(id: &str, mut p: Palette) -> (Look, Palette) {
    let all = file();
    let l = all.iter().find(|l| l["id"] == id).unwrap_or(&all[0]);
    let ex = Ex::of(p.accent, p.dark);
    if l["id"] == "expressive" { p.bg = ex.s0; p.surface = ex.s1; p.raised = ex.s3; }
    let text = |k: &str| l[k].as_str().unwrap_or("").to_owned();
    let n = |k: &str| l[k].as_f64().unwrap_or(0.0) as f32;
    let c = |k: &str, or: &str| word(&p, &ex, l[k].as_str().unwrap_or(or));
    let line = |k: &str| l[k].as_str().map(|w| word(&p, &ex, w));
    let expressive = l["id"] == "expressive";
    let look = Look {
        tonal_ink: if expressive { ex.on_sc } else { p.fg }, inset: if expressive { ex.s2 } else { see(p.raised, if l["glass"] == true { 0.5 } else { 0.7 }) },
        id: text("id"), label: text("label"), font: text("font"), glass: l["glass"] == true, grouped: l["grouped"] == true, lively: l["motion"] == "expressive",
        tab: match l["tab"].as_str() { Some("text") => Tabs::Text, Some("underline") => Tabs::Underline, _ => Tabs::Pill },
        card: n("card"), control: n("control"), bar: n("bar"), tick: n("tick"), gap: n("gap"), menu: n("menu"), field: l["field"].as_f64().map_or(n("card").min(16.0), |v| v as f32), title: n("titleSize"), title_weight: n("titleWeight"),
        card_fill: c("cardFill", "surface"), card_line: line("cardLine"), tonal: c("tonal", "raised"), tonal_line: line("tonalLine"), strong: c("strong", "accent"), strong_ink: c("strongInk", "accentInk"), strong_line: line("strongLine"),
        menu_fill: c("menuFill", "surface"), menu_line: line("menuLine"), bar_fill: c("barFill", "surface"), tab_ink: c("tabInk", "fg"), tick_fill: c("tickFill", "accent"), tick_ink: c("tickInk", "accentInk"),
    };
    (look, p)
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test] fn every_look_reads_in_every_palette() {
        assert_eq!(all().len(), 6);
        for (id, _) in all() { for (name, p) in Palette::all() {
            let (l, p) = read(&id, p);
            assert_eq!(l.id, id);
            assert!(l.strong != Color32::TRANSPARENT && l.menu_fill != Color32::TRANSPARENT && l.title > 20.0, "{id} {name}");
            assert!(p.bg != p.fg, "{id} {name}");
        } }
    }
    #[test] fn the_way_round_the_wheel_comes_back() {
        for c in [Color32::from_rgb(255, 0, 0), Color32::from_rgb(60, 120, 230)] { let h = hue(c); assert!((hue(oklab(0.6, 0.1 * h.cos(), 0.1 * h.sin())) - h).abs() < 0.05); }
    }
}
