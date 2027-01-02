//! The base says what a page has, a layout only where each of it stands on one platform. A layout is data: it cannot add a feature, a word or a rule, and what it does
//! not place it has to leave out with a reason, or `faults` finds it.
use crate::*;

/// The steady names of one page: what `pages!` makes.
pub trait PageName: Copy { const PAGE: &'static str; const NAMES: &'static [&'static str]; fn name(self) -> &'static str; }

/// Every section and tool a page can have, also those that show only sometimes: `pages! { Shop { Often, WhereToGo } }` makes `enum Shop`, for `section(…).named(Shop::Often)`.
#[macro_export]
macro_rules! pages { ($($(#[$m:meta])* $page:ident { $($name:ident),* $(,)? })*) => { $(
    $(#[$m])* #[derive(Clone, Copy, Debug, PartialEq, Eq)] pub enum $page { $($name),* }
    impl $crate::PageName for $page { const PAGE: &'static str = stringify!($page); const NAMES: &'static [&'static str] = &[$(stringify!($name)),*]; fn name(self) -> &'static str { match self { $($page::$name => stringify!($name)),* } } }
)* } }

/// Where a section or tool stands. Main, Side and Rail are for sections, Bar and Title for tools.
/// Rail: a narrow column at the start of a wide window, beside the page, for moving about (tags, folders). A narrow window does not show it at all, so give a phone
/// another way there (a key that opens a sheet). Rows there are not dragged.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Serialize, VariantNames)]
#[serde(rename_all = "camelCase")]
#[strum(serialize_all = "camelCase")]
pub enum Area { #[default] Main, Side, Rail, Bar, Title }
impl Area { pub(crate) fn is_main(&self) -> bool { *self == Area::Main } }

/// `put`: each area with its names in their order. `not`: what this platform leaves out, and why.
#[derive(Clone, Copy, Debug)]
pub struct Layout { pub page: &'static str, pub put: &'static [(Area, &'static [&'static str])], pub not: &'static [(&'static str, &'static str)] }

impl Layout {
    /// What is wrong with it, in words. Empty when every name is placed once or left out with a reason.
    pub fn faults<P: PageName>(&self) -> Vec<String> {
        let mut out = vec![]; let page = self.page; if page != P::PAGE { out.push(format!("the layout of {page} was given the names of {}", P::PAGE)); }
        let put = || self.put.iter().flat_map(|x| x.1).copied();
        for n in P::NAMES { match (put().filter(|x| x == n).count(), self.not.iter().filter(|x| x.0 == *n).count()) {
            (1, 0) | (0, 1) => {} (0, 0) => out.push(format!("{page}: {n} is neither placed nor left out with a reason")), _ => out.push(format!("{page}: {n} stands there more than once")) } }
        for n in put().chain(self.not.iter().map(|x| x.0)) { if !P::NAMES.contains(&n) { out.push(format!("{page}: there is no {n}")); } }
        for (n, why) in self.not { if why.trim().is_empty() { out.push(format!("{page}: {n} is left out without a reason")); } }
        out
    }
    fn at(&self, name: &str) -> Option<(usize, Area)> { self.put.iter().flat_map(|(a, all)| all.iter().map(move |n| (*a, *n))).enumerate().find(|x| x.1.1 == name).map(|(i, (a, _))| (i, a)) }
    /// Puts the page in this order. What has no place comes last, in sight, so that it is noticed. Sections with the same name keep the order the core gave them.
    pub fn arrange(&self, s: &mut Screen) {
        let gone = |n: &str| self.not.iter().any(|x| x.0 == n);
        s.sections.retain(|x| !gone(x.name)); s.sections.sort_by_key(|x| self.at(x.name).map_or(usize::MAX, |p| p.0));
        for x in &mut s.sections { if let Some((_, a)) = self.at(x.name) { x.area = a; } }
        let mut keys: Vec<(Area, Key)> = std::mem::take(&mut s.by_title).into_iter().map(|k| (Area::Title, k)).chain(std::mem::take(&mut s.tools).into_iter().map(|k| (Area::Bar, k))).collect();
        keys.retain(|x| !gone(x.1.name)); keys.sort_by_key(|x| self.at(x.1.name).map_or(usize::MAX, |p| p.0));
        for (was, k) in keys { if self.at(k.name).map_or(was, |p| p.1) == Area::Title { s.by_title.push(k) } else { s.tools.push(k) } }
    }
}

/// What on this screen is not in the list of its page: a name forgotten, or one of another page.
pub fn unnamed<P: PageName>(s: &Screen) -> Vec<String> {
    let ok = |n: &str| P::NAMES.contains(&n);
    s.sections.iter().filter(|x| !ok(x.name)).map(|x| format!("{}: section \"{}\" ({}) has no name of this page", P::PAGE, x.id, x.title)).chain(s.by_title.iter().chain(&s.tools).filter(|k| !ok(k.name)).map(|k| format!("{}: the tool \"{}\" has no name of this page", P::PAGE, k.label))).collect()
}

/// The names on this screen, for `unseen`.
pub fn names_on(s: &Screen) -> impl Iterator<Item = &'static str> + '_ { s.sections.iter().map(|x| x.name).chain(s.by_title.iter().chain(&s.tools).map(|k| k.name)) }
/// The names of a page that no test has seen on a screen: gone from the app, or in a state the tests do not reach. `seen`: `names_on` of every screen they do reach,
/// before it is arranged.
pub fn unseen<P: PageName>(seen: &std::collections::BTreeSet<&str>) -> Vec<String> { P::NAMES.iter().filter(|n| !seen.contains(*n)).map(|n| format!("{}: {n} was on no screen the tests came to", P::PAGE)).collect() }

/// One line of an app's list of features: described on a page, or missing with a reason.
#[derive(Clone, Copy, Debug)]
pub enum Where { On(&'static str, &'static str), Missing(&'static str) }
/// What is wrong with that list. `pages`: each page's name and names, `(Shop::PAGE, Shop::NAMES)`.
pub fn feature_faults(all: &[(&str, Where)], pages: &[(&str, &[&str])]) -> Vec<String> {
    let mut out = vec![];
    for (what, at) in all { match at {
        Where::Missing(why) => if why.trim().is_empty() { out.push(format!("{what}: missing without a reason")); },
        Where::On(p, n) => if !pages.iter().any(|x| x.0 == *p && x.1.contains(n)) { out.push(format!("{what}: there is no {n} on {p}")); },
    } }
    for (p, names) in pages { for n in *names { if !all.iter().any(|x| matches!(x.1, Where::On(a, b) if a == *p && b == *n)) { out.push(format!("{p}: {n} belongs to no feature in the list")); } } }
    out
}
