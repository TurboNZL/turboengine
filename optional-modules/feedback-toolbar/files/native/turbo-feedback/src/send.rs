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
    /// Where each file goes and what is put there.
    fn requests(&self, repo: &str) -> Result<Vec<(&str, String, String)>, String> {
        let (owner, name) = parse_repo(repo).ok_or("The repository is owner/name")?;
        Ok(self.files.iter().map(|(file, bytes)| {
            let body = serde_json::json!({ "message": format!("feedback: {}", self.dir), "content": base64::engine::general_purpose::STANDARD.encode(bytes) });
            (file.as_str(), format!("https://api.github.com/repos/{owner}/{name}/contents/{}/{file}", self.dir), body.to_string())
        }).collect())
    }

    /// Blocks until every file is there, so give it a thread. The token goes to api.github.com and nowhere else.
    #[cfg(not(target_arch = "wasm32"))]
    pub fn send(&self, repo: &str, token: &str) -> Result<(), String> {
        for (file, url, body) in self.requests(repo)? {
            ureq::put(url)
                .header("Authorization", format!("Bearer {token}")).header("Accept", "application/vnd.github+json").header("Content-Type", "application/json").header("User-Agent", "turbo-feedback")
                .send(body).map_err(|e| format!("{file}: {e}"))?;
        }
        Ok(())
    }

    /// The same in a browser, which has no threads to block: await it in `wasm_bindgen_futures::spawn_local`.
    #[cfg(target_arch = "wasm32")]
    pub async fn send(&self, repo: &str, token: &str) -> Result<(), String> {
        use wasm_bindgen::{JsCast, JsValue};
        let window = web_sys::window().ok_or("There is no page to send from")?;
        for (file, url, body) in self.requests(repo)? {
            let failed = |e: JsValue| format!("{file}: {}", e.dyn_ref::<js_sys::Error>().map(|e| String::from(e.message())).unwrap_or_else(|| "it could not be sent".into()));
            let asked = web_sys::RequestInit::new();
            asked.set_method("PUT");
            asked.set_body(&JsValue::from_str(&body));
            let request = web_sys::Request::new_with_str_and_init(&url, &asked).map_err(failed)?;
            for (header, value) in [("Authorization", format!("Bearer {token}").as_str()), ("Accept", "application/vnd.github+json"), ("Content-Type", "application/json")] {
                request.headers().set(header, value).map_err(failed)?;
            }
            let answer: web_sys::Response = wasm_bindgen_futures::JsFuture::from(window.fetch_with_request(&request)).await.map_err(failed)?.dyn_into().map_err(failed)?;
            if !answer.ok() { return Err(format!("{file}: GitHub answered {}", answer.status())); }
        }
        Ok(())
    }
}
