//! The toolbar over a stand-in page, without a window: `try --steps "click 1,1; wait 0.5" --shot a.png`.
//! `--dump DIR` writes the files "Send now" would have sent, and sends nothing.
//! Built for wasm32 it is a page: `#repo=owner/name&token=…` sends there (after `#`, so no server sees it), and without both nothing is sent.

use turbo_egui::{Page, kit};

struct Stand {
    k: kit::Kit,
    fb: turbo_feedback::Feedback,
    #[cfg(not(target_arch = "wasm32"))]
    dump: Option<String>,
    #[cfg(target_arch = "wasm32")]
    back: std::rc::Rc<std::cell::RefCell<Option<Result<(), String>>>>,
}

impl Page for Stand {
    fn draw(&mut self, ui: &mut egui::Ui) -> kit::Glass {
        let p = ui.painter();
        let all = ui.max_rect();
        p.rect_filled(all, 0.0, self.k.p.bg);
        kit::text(p, all.min + egui::vec2(20.0, 30.0), egui::Align2::LEFT_CENTER, "Stand-in page", 28.0, 700.0, self.k.p.fg, 400.0);
        for i in 0..5 {
            let r = egui::Rect::from_min_size(all.min + egui::vec2(20.0, 70.0 + 64.0 * i as f32), egui::vec2(all.width() - 40.0, 54.0));
            kit::fill(p, r, 12.0, self.k.p.surface);
            kit::text(p, r.left_center() + egui::vec2(16.0, 0.0), egui::Align2::LEFT_CENTER, &format!("Row {}", i + 1), 16.0, 500.0, self.k.p.fg, 300.0);
        }
        self.fb.draw(ui.ctx(), &self.k, "Home");
        #[cfg(target_arch = "wasm32")]
        {
            if let Some(how) = self.back.borrow_mut().take() { self.fb.sent(how); }
            if let Some(out) = self.fb.take_outbox() {
                let query = web_sys::window().and_then(|w| w.location().hash().ok()).unwrap_or_default();
                let arg = |n: &str| query.trim_start_matches('#').split('&').find_map(|p| p.strip_prefix(n)).map(str::to_string);
                match (arg("repo="), arg("token=")) {
                    (Some(repo), Some(token)) => {
                        let (back, ctx) = (self.back.clone(), ui.ctx().clone());
                        wasm_bindgen_futures::spawn_local(async move { *back.borrow_mut() = Some(out.send(&repo, &token).await); ctx.request_repaint(); });
                    }
                    _ => self.fb.sent(Err("No repository and token were given".into())),
                }
            }
        }
        #[cfg(not(target_arch = "wasm32"))]
        if let (Some(out), Some(dir)) = (self.fb.take_outbox(), &self.dump) {
            for (name, bytes) in &out.files { std::fs::write(format!("{dir}/{name}"), bytes).expect("dump"); }
            self.fb.sent(Ok(()));
        }
        Default::default()
    }
    fn palette(&self) -> &kit::Palette { &self.k.p }
    fn wants_shot(&mut self) -> bool { self.fb.wants_shot() }
    fn shot(&mut self, rgba: Vec<u8>, size: [u32; 2]) { self.fb.shot(rgba, size) }
}

#[cfg(target_arch = "wasm32")]
fn main() {
    turbo_egui::window::run("Feedback toolbar", |ctx| {
        kit::fonts(ctx);
        Stand { k: kit::Kit::of("expressive", "purple-dark"), fb: turbo_feedback::Feedback::new("TurboMusic", Some("feedback-try.json".into())), back: Default::default() }
    });
}

#[cfg(not(target_arch = "wasm32"))]
fn main() {
    let args: Vec<String> = std::env::args().collect();
    let arg = |n: &str| args.iter().position(|a| a == n).and_then(|i| args.get(i + 1)).cloned();
    let dump = arg("--dump");
    let mut shot = turbo_egui::shot::Shot::new([420.0, 700.0], 2.0, |ctx| {
        kit::fonts(ctx);
        Stand { k: kit::Kit::of("expressive", "purple-dark"), fb: turbo_feedback::Feedback::new("TurboMusic", None), dump }
    });
    shot.run(0.5);
    shot.steps(&arg("--steps").unwrap_or_default());
    shot.run(0.5);
    if let Some(f) = arg("--shot") { shot.png(&f); }
}
