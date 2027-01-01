//! The settings page, in the one order every app has it (owner, 2027-01-01): the look, what is the app's own, the server and devices, what is stored, and the app itself.
//! An app says what stands in each; it does not choose the order or the titles of the shared ones. In settings a yes or no is a `Part::Switch` and one of several is a
//! `Part::Pick`, which opens a menu: never a switch whose words explain what "off" does, and never a row of chips.
use crate::{Part, Section, Set};

#[derive(Clone, Debug, Default)]
pub struct Settings {
    /// `Part::Appearance` and what else changes how it looks.
    pub look: Vec<Part>,
    /// The app's own groups, each under its own title (playback, library, ...).
    pub own: Vec<Section>,
    /// The server, pairing, accounts.
    pub connection: Vec<Part>,
    /// Space, downloads, backup.
    pub storage: Vec<Part>,
    /// The name of this device, updates, guides, what version this is.
    pub this_app: Vec<Part>,
}
impl Settings {
    /// The page's sections. A group with nothing in it is not there.
    pub fn sections(self) -> Vec<Section> {
        let group = |id: &str, title: &str, parts: Vec<Part>| (!parts.is_empty()).then(|| Section { id: id.into(), title: title.into(), set: Set::Card, parts, ..Section::default() });
        let mut all: Vec<Section> = group("settings-look", "Appearance", self.look).into_iter().collect();
        all.extend(self.own.into_iter().filter(|s| !s.parts.is_empty()));
        all.extend(group("settings-connection", "Server and devices", self.connection));
        all.extend(group("settings-storage", "Storage and backup", self.storage));
        all.extend(group("settings-app", "This app", self.this_app));
        all
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::Tone;

    #[test]
    fn the_order_is_the_same_and_empty_groups_are_left_out() {
        let some = || vec![Part::Text { text: "x".into(), tone: Tone::Plain }];
        let own = Section { id: "playback".into(), parts: some(), ..Section::default() };
        let page = Settings { look: some(), own: vec![own, Section::default()], this_app: some(), ..Settings::default() };
        assert_eq!(page.sections().iter().map(|s| s.id.as_str()).collect::<Vec<_>>(), ["settings-look", "playback", "settings-app"]);
    }
}
