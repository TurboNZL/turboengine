//! Everything a painter says that belongs to no single page, for a screen reader above all. The core fills it once at the start; a painter has no words of its own.
use serde::Serialize;

macro_rules! words { ($($(#[$m:meta])* $f:ident = $d:expr;)*) => {
    /// `{}` is where the painter puts what it is about.
    #[derive(Clone, Debug, PartialEq, Serialize)]
    pub struct Words { $($(#[$m])* pub $f: String,)* /** Three short steps to the code, under "Where do I find it?" */ pub how: Vec<String> }
    impl Words {
        /// In English, for an app by this name. An app changes what does not fit it: `Words { r#use: …, ..Words::of("TurboPantry") }`.
        pub fn of(app: &str) -> Words { Words { $($f: $d.replace("{app}", app),)* how: ["Open {app} on your computer.", "Go to Settings and choose Pair a device.", "Point this phone at the code it shows."].map(|s| s.replace("{app}", app)).into() } }
        /// The names, in the order they stand here.
        pub const NAMES: &'static [&'static str] = &[$(stringify!($f)),*];
    }
} }
words! {
    back = "Back"; cancel = "Cancel"; close = "Close"; undo = "Undo"; clear = "Clear"; menu = "More"; loading = "Loading";
    less = "Less: {}"; more = "More: {}"; ticked = "ticked"; not_ticked = "not ticked"; chosen = "Chosen"; settings = "Settings"; playing = "Playing"; paused = "Paused"; on = "On"; off = "Off";
    step_finished = "Step {}, finished"; change = "Change {}"; move_it = "Move {}"; move_up = "Move up"; move_down = "Move down"; up_to = "up to {}"; most = "Most: {}"; show_more = "More"; show_less = "Less"; preview = "Preview of the look";
    /// The panel that changes the look.
    look = "Look"; look_note = "The shape, type and motion of everything."; colours = "Colours"; colours_note = "Any colour works with any look."; dark = "Dark"; light = "Light"; follow = "Follow my phone's light or dark";
    /// The first screen.
    welcome = "Welcome to {app}"; line = "Open {app} on your computer and choose Pair a device."; scan = "Scan the code"; type_code = "Type the code instead"; find_code = "Where do I find it?";
    code = "The code"; use_code = "Connect"; other = "Other ways to connect"; looking = "Just a moment"; connecting = "Connecting…"; found = "Found it. Connecting…";
    done = "You're in"; ready = "{} is ready."; failed = "That didn't work"; details = "Details"; copy = "Copy";
}
