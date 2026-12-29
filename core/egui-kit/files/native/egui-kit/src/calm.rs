//! What the desktop says about movement and contrast: its settings portal, and KDE's own animation speed where the portal does not say.

use std::sync::Arc;
use std::sync::atomic::{AtomicBool, Ordering::Relaxed};

/// less movement is wanted; more contrast is wanted
pub static STILL: AtomicBool = AtomicBool::new(false);
pub static CONTRAST: AtomicBool = AtomicBool::new(false);

/// KDE's animation speed at "Instant" is written as a factor of 0.
fn kde(file: &str) -> bool {
    let mut here = false;
    for l in file.lines().map(str::trim) {
        if l.starts_with('[') { here = l == "[KDE]"; } else if here && let Some(v) = l.strip_prefix("AnimationDurationFactor").and_then(|r| r.trim_start().strip_prefix('=')) { return v.trim().parse::<f64>() == Ok(0.0); }
    }
    false
}
fn kde_still() -> bool {
    let base = std::env::var_os("XDG_CONFIG_HOME").map(std::path::PathBuf::from).filter(|p| p.is_absolute()).unwrap_or_else(|| std::path::PathBuf::from(std::env::var_os("HOME").unwrap_or_default()).join(".config"));
    std::fs::read_to_string(base.join("kdeglobals")).is_ok_and(|s| kde(&s))
}

const SPACE: &str = "org.freedesktop.appearance";
/// 1 is yes for both; portals wrap the value once or twice
fn yes(v: &zbus::zvariant::Value) -> bool { match v { zbus::zvariant::Value::Value(v) => yes(v), zbus::zvariant::Value::U32(n) => *n == 1, _ => false } }

/// Asks once and goes on listening, on a thread of its own.
pub fn follow(wake: Arc<dyn Fn() + Send + Sync>) {
    let _ = std::thread::Builder::new().name("desktop settings".into()).spawn(move || {
        STILL.store(kde_still(), Relaxed);
        wake();
        let listen = || -> zbus::Result<()> {
            let c = zbus::blocking::Connection::session()?;
            let p = zbus::blocking::Proxy::new(&c, "org.freedesktop.portal.Desktop", "/org/freedesktop/portal/desktop", "org.freedesktop.portal.Settings")?;
            let news = p.receive_signal("SettingChanged")?;
            let ask = |key: &str| p.call_method("Read", &(SPACE, key)).ok().and_then(|m| m.body().deserialize::<zbus::zvariant::OwnedValue>().ok()).is_some_and(|v| yes(&v));
            if ask("reduced-motion") { STILL.store(true, Relaxed); }
            CONTRAST.store(ask("contrast"), Relaxed);
            wake();
            for m in news {
                let body = m.body();
                let Ok((space, key, v)) = body.deserialize::<(String, String, zbus::zvariant::Value)>() else { continue };
                if space == SPACE && key == "contrast" { CONTRAST.store(yes(&v), Relaxed); }
                else if space == SPACE && key == "reduced-motion" { STILL.store(yes(&v) || kde_still(), Relaxed); }
                else if key == "AnimationDurationFactor" { STILL.store(kde_still(), Relaxed); }
                else { continue; }
                wake();
            }
            Ok(())
        };
        // a desktop without a portal says nothing: then things move
        let _ = listen();
    });
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test] fn what_kde_writes() {
        assert!(kde("[General]\nx=1\n[KDE]\nAnimationDurationFactor=0\n"));
        assert!(!kde("[KDE]\nAnimationDurationFactor=0.5\n"));
        assert!(!kde("[Other]\nAnimationDurationFactor=0\n[KDE]\nSingleClick=true"));
    }
}
