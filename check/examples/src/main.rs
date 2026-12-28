//! Prints every example of the screens module, for a painter to draw.
use serde_json::json;
use turbo_screens::{examples::*, *};
fn main() {
    let all: Vec<_> = examples(own).into_iter().map(|(name, window)| json!({ "name": name, "window": window })).collect();
    println!("{}", json!({ "words": Words::of("Example"), "examples": all, "said": message() }));
}
