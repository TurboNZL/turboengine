//! Puts a session into a private repository through GitHub's contents API, one file at a time.

use base64::Engine;

/// Everything that is sent, taken out of the toolbar so it can go on a thread of its own.
pub struct Outbox { pub dir: String, pub files: Vec<(String, Vec<u8>)> }

/// `owner/name`, or the repository's address.
pub fn parse_repo(v: &str) -> Option<(&str, &str)> {
    let v = v.trim().trim_start_matches("https://github.com/").trim_end_matches(".git");
    let (owner, name) = v.split_once('/')?;
    let fine = |s: &str| !s.is_empty() && s.chars().all(|c| c.is_ascii_alphanumeric() || "-_.".contains(c)) && s != "." && s != "..";
    (fine(owner) && fine(name)).then_some((owner, name))
}

impl Outbox {
    /// Blocks until every file is there. The token goes to api.github.com and nowhere else.
    pub fn send(&self, repo: &str, token: &str) -> Result<(), String> {
        let (owner, name) = parse_repo(repo).ok_or("The repository is owner/name")?;
        for (file, bytes) in &self.files {
            let body = serde_json::json!({ "message": format!("feedback: {}", self.dir), "content": base64::engine::general_purpose::STANDARD.encode(bytes) });
            ureq::put(format!("https://api.github.com/repos/{owner}/{name}/contents/{}/{file}", self.dir))
                .header("Authorization", format!("Bearer {token}")).header("Accept", "application/vnd.github+json").header("Content-Type", "application/json").header("User-Agent", "turbo-feedback")
                .send(body.to_string()).map_err(|e| format!("{file}: {e}"))?;
        }
        Ok(())
    }
}
