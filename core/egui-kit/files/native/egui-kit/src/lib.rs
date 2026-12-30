//! The kit's look for egui: what the Compose kit is for the phone. The same program draws on the desktop and, built for wasm32, in a browser.
//!
//! A program gives a [`Page`]: it draws with `kit`, `dock` and `goo`, leaves a `glass::mark` after each layer and answers with the glass of this picture.
//! `window::run` opens it; `shot::Shot` draws it without a window.
#[cfg(target_os = "linux")]
pub mod calm;
pub mod dock;
pub mod glass;
pub mod goo;
#[cfg(not(target_arch = "wasm32"))]
pub mod gpu;
pub mod icons;
pub mod kit;
pub mod look;
#[cfg(not(target_arch = "wasm32"))]
pub mod shot;
pub mod window;

/// What a window or a picture is drawn from.
pub trait Page {
    /// One picture. The answer says where the glass goes (see `glass.rs`).
    fn draw(&mut self, ui: &mut egui::Ui) -> kit::Glass;
    fn palette(&self) -> &kit::Palette;
    /// True when the page wants a picture of what `draw` just drew (desktop only).
    fn wants_shot(&mut self) -> bool { false }
    /// That picture: RGBA bytes, `size` in pixels.
    fn shot(&mut self, _rgba: Vec<u8>, _size: [u32; 2]) {}
}
