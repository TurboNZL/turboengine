//! A page without a window, for pictures and for tries that repeat. Time runs in steps of 1/60 s.
//!
//! Steps: wait S, move X,Y, click X,Y, right X,Y, down X,Y, up X,Y, wheel NOTCHES (down is below 0), type TEXT, key [mod+]NAME, png FILE.

use crate::{Page, glass::Painter, gpu};
use egui::{Event, Key, Modifiers, MouseWheelUnit, PointerButton, Pos2, RawInput, pos2, vec2};

pub struct Shot<P> { pub ctx: egui::Context, pub page: P, paint: Painter, tex: wgpu::Texture, size: [u32; 2], scale: f32, time: f64, events: Vec<Event>, at: Pos2, mods: Modifiers, /** what was copied last */ pub copied: String }

impl<P: Page> Shot<P> {
    pub fn new(size: [f32; 2], scale: f32, make: impl FnOnce(&egui::Context) -> P) -> Shot<P> {
        let (_, device, queue) = gpu::device(&gpu::instance(), None);
        let format = wgpu::TextureFormat::Rgba8Unorm;
        let px = size.map(|x| (x * scale).round() as u32);
        let tex = device.create_texture(&wgpu::TextureDescriptor { label: None, size: wgpu::Extent3d { width: px[0], height: px[1], depth_or_array_layers: 1 }, mip_level_count: 1, sample_count: 1, dimension: wgpu::TextureDimension::D2, format, usage: wgpu::TextureUsages::RENDER_ATTACHMENT | wgpu::TextureUsages::COPY_SRC, view_formats: &[] });
        let ctx = egui::Context::default();
        let page = make(&ctx);
        Shot { ctx, page, paint: Painter::new(device, queue, format), tex, size: px, scale, time: 0.0, events: Vec::new(), at: pos2(-10.0, -10.0), mods: Modifiers::NONE, copied: String::new() }
    }
    pub fn frame(&mut self) {
        self.time += 1.0 / 60.0;
        let mut input = RawInput { time: Some(self.time), predicted_dt: 1.0 / 60.0, screen_rect: Some(egui::Rect::from_min_size(Pos2::ZERO, vec2(self.size[0] as f32, self.size[1] as f32) / self.scale)), events: std::mem::take(&mut self.events), focused: true, max_texture_side: Some(8192), ..Default::default() };
        input.viewports.entry(egui::ViewportId::ROOT).or_default().native_pixels_per_point = Some(self.scale);
        let mut glass = Default::default();
        let page = &mut self.page;
        let mut out = self.ctx.run_ui(input, |ui| glass = page.draw(ui));
        for c in &out.platform_output.commands { if let egui::OutputCommand::CopyText(t) = c { self.copied = t.clone(); } }
        self.paint.paint(&self.tex.create_view(&Default::default()), self.size, &self.ctx, out.shapes, &out.textures_delta, self.page.palette(), &glass);
        out.textures_delta.clear(); // the painter has taken them; egui stops a debug build that drops them as they are
        if self.page.wants_shot() { let p = gpu::read(&self.paint.device, &self.paint.queue, &self.tex, self.size); self.page.shot(p, self.size); }
    }
    pub fn run(&mut self, s: f64) { for _ in 0..(s * 60.0).round().max(1.0) as usize { self.frame(); } }
    pub fn png(&self, file: &str) {
        let p = gpu::read(&self.paint.device, &self.paint.queue, &self.tex, self.size);
        image::save_buffer(file, &p, self.size[0], self.size[1], image::ColorType::Rgba8).expect("png");
    }
    fn button(&mut self, b: PointerButton, pressed: bool) { self.events.push(Event::PointerButton { pos: self.at, button: b, pressed, modifiers: self.mods }); self.frame(); }
    fn go(&mut self, to: Pos2) { self.at = to; self.events.push(Event::PointerMoved(to)); self.frame(); }
    /// Several steps, `;` between them.
    pub fn steps(&mut self, all: &str) { for s in all.split(';') { self.step(s); } }
    pub fn step(&mut self, s: &str) {
        let (word, rest) = s.trim().split_once(' ').unwrap_or((s.trim(), ""));
        let n = || rest.trim().parse::<f64>().unwrap_or(0.0);
        let p = || rest.split_once(',').map_or(self.at, |(x, y)| pos2(x.trim().parse().unwrap_or(0.0), y.trim().parse().unwrap_or(0.0)));
        match word {
            "" => {}
            "wait" => self.run(n()),
            "move" => { let (a, b) = (self.at, p()); for i in 1..=12 { self.go(a + (b - a) * i as f32 / 12.0); } }
            "click" | "right" => { let to = p(); self.go(to); let b = if word == "click" { PointerButton::Primary } else { PointerButton::Secondary }; self.button(b, true); self.frame(); self.button(b, false); }
            "down" => { let to = p(); self.go(to); self.button(PointerButton::Primary, true); }
            "up" => { let to = p(); self.go(to); self.button(PointerButton::Primary, false); }
            "wheel" => { self.events.push(Event::MouseWheel { unit: MouseWheelUnit::Line, delta: vec2(0.0, n() as f32), phase: egui::TouchPhase::Move, source: egui::MouseWheelSource::Wheel, modifiers: self.mods }); self.frame(); }
            "type" => { self.events.push(Event::Text(rest.into())); self.frame(); }
            "key" => {
                let mut mods = Modifiers::NONE;
                let mut name = rest.trim();
                while let Some((m, r)) = name.split_once('+') { match m { "ctrl" => mods |= Modifiers::COMMAND | Modifiers::CTRL, "shift" => mods |= Modifiers::SHIFT, "alt" => mods |= Modifiers::ALT, _ => {} } name = r; }
                let Some(key) = Key::from_name(name) else { panic!("no key {name}") };
                self.mods = mods;
                self.events.push(Event::ModifiersChanged(mods));
                // a desktop's window turns these into what they mean
                if mods.command && key == Key::C { self.events.push(Event::Copy); }
                for pressed in [true, false] { self.events.push(Event::Key { key, physical_key: None, pressed, repeat: false, modifiers: mods }); self.frame(); }
                self.mods = Modifiers::NONE;
                self.events.push(Event::ModifiersChanged(self.mods));
            }
            "png" => self.png(rest),
            _ => panic!("no step called {word}"),
        }
    }
}
