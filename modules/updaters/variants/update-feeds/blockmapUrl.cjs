// CommonJS twin of blockmapUrl.ts for apps whose Electron main process is plain .cjs (TurboCut style). Same behaviour, same tests apply.
function blockmapRedirect(url, owner, repo) {
  const m = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/releases\/download\/v[^/]+\/([^/?#]+\.blockmap)$/i.exec(url);
  if (!m || m[1].toLowerCase() !== owner.toLowerCase() || m[2].toLowerCase() !== repo.toLowerCase()) return null;
  return `https://github.com/${m[1]}/${m[2]}/releases/download/updates/${m[3]}`;
}
module.exports = { blockmapRedirect };
