//! The drawings for the names a description uses: the app's first, then the kit's.
use crate::Kitchen;
use turbo_egui::icons as i;
use turbo_screens::Icon;

/// The name as the description writes it.
pub fn name(icon: Icon) -> String { serde_json::to_value(icon).ok().and_then(|v| v.as_str().map(str::to_owned)).unwrap_or_default() }

pub fn of(k: &Kitchen, icon: Icon) -> Option<&'static str> {
    let n = name(icon);
    (k.icon)(&n).or_else(|| Some(match n.as_str() {
        "plus" => i::PLUS, "minus" => i::MINUS, "trash2" => i::REMOVE, "check" => i::CHECK, "x" => i::CLOSE, "search" => i::SEARCH, "settings" => i::SETTINGS,
        "house" => i::HOUSE, "library" => i::LIBRARY, "disc" => i::DISC, "disc3" => i::DISC_3, "user" => i::USER, "music" => i::SONGS, "clock" => i::CLOCK, "timer" => i::TIMER,
        "play" => i::PLAY, "pause" => i::PAUSE, "shuffle" => i::SHUFFLE, "info" => i::INFO, "externalLink" => i::OUT, "refreshCw" => i::REFRESH_CW, "ellipsis" => i::MORE,
        "listMusic" => i::LIST_MUSIC, "listOrdered" => i::QUEUE, "thumbsUp" => i::THUMB_UP, "thumbsDown" => i::THUMB_DOWN, "brain" => i::BRAIN, "volume2" => i::VOLUME,
        _ => return None,
    }))
}
