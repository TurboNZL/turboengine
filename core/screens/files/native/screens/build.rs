//! Reads the app's own list (../screens.json) and makes `Icon` and `OwnPart` of it, so that a picture nobody has, or a part nobody gave a reason for, does not compile.
use serde_json::Value;
use std::{env, fs, path::Path};

/// Icons the module's own examples use; every app has them.
const ALWAYS: [&str; 3] = ["Plus", "Trash2", "Check"];

fn main() {
    // a program that is not an app (a painter's try page) says where its list is; an app's stands beside the crate
    println!("cargo:rerun-if-env-changed=TURBO_SCREENS_LIST");
    let list = env::var_os("TURBO_SCREENS_LIST").map_or_else(|| Path::new(&env::var("CARGO_MANIFEST_DIR").unwrap()).join("../screens.json"), Into::into);
    println!("cargo:rerun-if-changed={}", list.display());
    // without a list (in the engine itself) there are only the icons every app has
    let app: Value = match fs::read_to_string(&list) { Ok(s) => serde_json::from_str(&s).unwrap_or_else(|e| panic!("native/screens.json: {e}")), Err(_) => Value::Null };
    let mut icons: Vec<String> = ALWAYS.map(String::from).to_vec();
    for i in app["icons"].as_array().into_iter().flatten() {
        let i = i.as_str().expect("native/screens.json: an icon is a name"); assert!(name(i), "native/screens.json: \"{i}\" is not a Lucide name written like Trash2");
        if !icons.iter().any(|x| x == i) { icons.push(i.into()); }
    }
    let (mut own, mut all) = (String::new(), vec![]);
    for (k, why) in app["own"].as_object().into_iter().flatten() {
        let why = why.as_str().unwrap_or("").trim(); assert!(name(k), "native/screens.json: own part \"{k}\" is not written like LookPicker"); assert!(!why.is_empty(), "native/screens.json: {k} has no reason. Why can the shared painter not draw it?");
        own += &format!("    #[doc = {why:?}] {k},\n"); all.push(format!("OwnPart::{k}"));
    }
    let head = "#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, VariantNames)]\n#[serde(rename_all = \"camelCase\")]\n#[strum(serialize_all = \"camelCase\")]\n";
    let out = format!("/// Lucide's names, from the app's native/screens.json.\n{head}pub enum Icon {{ {} }}\n/// What the platform draws by itself, each with the reason. From the app's native/screens.json.\n{head}pub enum OwnPart {{\n{own}}}\npub const OWN_PARTS: &[OwnPart] = &[{}];\n", icons.join(", "), all.join(", "));
    fs::write(Path::new(&env::var("OUT_DIR").unwrap()).join("names.rs"), out).unwrap();
}
fn name(s: &str) -> bool { s.starts_with(|c: char| c.is_ascii_uppercase()) && s.chars().all(|c| c.is_ascii_alphanumeric()) }
