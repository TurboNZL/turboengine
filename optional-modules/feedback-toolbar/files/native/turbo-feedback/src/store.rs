//! Where the unsent session is kept: a file on the desktop, the page's local storage in a browser (the path is the key).

use std::path::Path;

#[cfg(not(target_arch = "wasm32"))]
pub fn read(p: &Path) -> Option<Vec<u8>> { std::fs::read(p).ok() }
#[cfg(not(target_arch = "wasm32"))]
pub fn write(p: &Path, bytes: &[u8]) { let _ = std::fs::write(p, bytes); }
#[cfg(not(target_arch = "wasm32"))]
pub fn remove(p: &Path) { let _ = std::fs::remove_file(p); }

#[cfg(target_arch = "wasm32")]
fn local() -> Option<web_sys::Storage> { web_sys::window()?.local_storage().ok()? }
#[cfg(target_arch = "wasm32")]
pub fn read(p: &Path) -> Option<Vec<u8>> {
    use base64::Engine;
    base64::engine::general_purpose::STANDARD.decode(local()?.get_item(p.to_str()?).ok()??).ok()
}
/// A browser gives a site a few megabytes: a picture that does not fit is not kept over a reload, and is still sent from memory.
#[cfg(target_arch = "wasm32")]
pub fn write(p: &Path, bytes: &[u8]) {
    use base64::Engine;
    if let (Some(s), Some(key)) = (local(), p.to_str()) { let _ = s.set_item(key, &base64::engine::general_purpose::STANDARD.encode(bytes)); }
}
#[cfg(target_arch = "wasm32")]
pub fn remove(p: &Path) { if let (Some(s), Some(key)) = (local(), p.to_str()) { let _ = s.remove_item(key); } }
