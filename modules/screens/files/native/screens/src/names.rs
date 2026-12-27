//! The names for the painters in their own language, so that a painter which does not know one of them does not compile.
use crate::Words;

const KOTLIN: [&str; 27] = ["as", "break", "class", "continue", "do", "else", "false", "for", "fun", "if", "in", "interface", "is", "null", "object", "open", "package", "return", "super", "this", "throw", "true", "try", "typealias", "val", "var", "when"];

/// A Kotlin enum: a `when` over it without an else has to name every one.
pub fn kotlin(name: &str, names: &[&str]) -> String { let safe = |n: &&str| if KOTLIN.contains(n) || *n == "while" || *n == "typeof" { format!("`{n}`") } else { n.to_string() }; format!("enum class {name} {{ {} }}\n", names.iter().map(safe).collect::<Vec<_>>().join(", ")) }
/// A TypeScript union: a `Record` over it has to have every one.
pub fn typescript(name: &str, names: &[&str]) -> String { format!("export type {name} = {};\n", if names.is_empty() { "never".into() } else { names.iter().map(|n| format!("'{n}'")).collect::<Vec<_>>().join(" | ") }) }

fn camel(s: &str) -> String { let mut out = String::new(); let mut up = false; for c in s.chars() { if c == '_' { up = true } else if up { out.push(c.to_ascii_uppercase()); up = false } else { out.push(c) } } out }
/// Which words have something put into them.
fn filled(name: &str) -> bool { serde_json::to_value(Words::of("App")).unwrap()[name].as_str().unwrap().contains("{}") }
/// `Words` read from the core's JSON: a word is a property, one with something in it a function.
pub fn kotlin_words() -> String {
    let all: String = Words::NAMES.iter().map(|n| { let c = camel(n); if filled(n) { format!("    fun {c}(of: String): String = j.getString(\"{n}\").replace(\"{{}}\", of)\n") } else { format!("    val {c}: String = j.getString(\"{n}\")\n") } }).collect();
    format!("class Words(private val j: org.json.JSONObject) {{\n{all}    val how: List<String> = j.getJSONArray(\"how\").let {{ a -> List(a.length()) {{ a.getString(it) }} }}\n}}\n")
}
pub fn typescript_words() -> String { format!("export interface Words {{ {}how: string[] }}\n", Words::NAMES.iter().map(|n| format!("{n}: string; ")).collect::<String>()) }
