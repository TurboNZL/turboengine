//! A month to pick a day in (`Part::Calendar`), and a date in words. Dates go in and out as "2027-01-02"; weeks start on Monday.
//! The app holds the month that is shown, and today's date.
use crate::{Act, Day, Part};

const MONTHS: [&str; 12] = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS: [&str; 7] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/// Year, month and day of "2027-01-02"; the day may be left off.
fn parts(date: &str) -> Option<(i32, u32, u32)> {
    let mut n = date.split('-');
    let (y, m, d) = (n.next()?.parse().ok()?, n.next()?.parse().ok()?, n.next().map_or(Some(1), |d| d.parse().ok())?);
    ((1..=9999).contains(&y) && (1..=12).contains(&m) && d >= 1 && d <= long(y, m)).then_some((y, m, d))
}
fn long(y: i32, m: u32) -> u32 { match m { 2 if y % 4 == 0 && (y % 100 != 0 || y % 400 == 0) => 29, 2 => 28, 4 | 6 | 9 | 11 => 30, _ => 31 } }
/// 0 for a Monday.
fn weekday(y: i32, m: u32, d: u32) -> usize {
    let y = if m < 3 { y - 1 } else { y };
    let from_sunday = (y + y / 4 - y / 100 + y / 400 + [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4][m as usize - 1] + d as i32) % 7;
    (from_sunday as usize + 6) % 7
}

/// "Saturday 2 January 2027"; empty for what is no date.
pub fn date_words(date: &str) -> String {
    parts(date).map_or_else(String::new, |(y, m, d)| format!("{} {d} {} {y}", DAYS[weekday(y, m, d)], MONTHS[m as usize - 1]))
}

/// The month "2027-01" (today's, when that is no month), with `chosen` marked. Pressing a day sends `pick` with `of` = its date; an arrow sends `turn` with `of` = the
/// month to show.
pub fn calendar(month: &str, chosen: &str, today: &str, turn: &Act, pick: &Act) -> Part {
    let (y, m, _) = parts(month).or_else(|| parts(today)).unwrap_or((1970, 1, 1));
    let with = |act: &Act, of: String| { let mut act = act.clone(); act.of = of.into(); act };
    let next = |by: i32| { let n = y * 12 + m as i32 - 1 + by; (n / 12, (n % 12) as u32 + 1) };
    let name = |(y, m): (i32, u32)| format!("{} {y}", MONTHS[m as usize - 1]);
    let to = |(y, m): (i32, u32)| with(turn, format!("{y:04}-{m:02}"));
    let blanks = std::iter::repeat_n(Day::default(), weekday(y, m, 1));
    let days = (1..=long(y, m)).map(|d| {
        let date = format!("{y:04}-{m:02}-{d:02}");
        Day { label: d.to_string(), said: date_words(&date), on: date == chosen, today: date == today, act: Some(with(pick, date)) }
    });
    Part::Calendar { title: name((y, m)), heads: DAYS.iter().map(|d| d[..2].to_owned()).collect(), days: blanks.chain(days).collect(), earlier: to(next(-1)), before: name(next(-1)), later: to(next(1)), after: name(next(1)) }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn a_month_starts_on_its_weekday_and_turns_over_the_year() {
        let Part::Calendar { title, days, earlier, later, .. } = calendar("2027-01", "2027-01-02", "2027-01-03", &Act::default(), &Act::default()) else { panic!() };
        assert_eq!(title, "January 2027");
        assert_eq!(days.len(), 4 + 31, "1 January 2027 is a Friday");
        assert!(days[5].on && days[5].label == "2" && days[6].today);
        assert_eq!(serde_json::to_value((earlier, later)).unwrap().to_string().matches("2026-12").count(), 1);
        assert_eq!(date_words("2028-02-29"), "Tuesday 29 February 2028");
        assert_eq!(date_words("2027-02-29"), "");
    }
}
