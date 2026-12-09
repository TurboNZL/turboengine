/**
 * Differential updates: electron-updater asks for `<installer url>.blockmap` next to the installer on the numbered release. The build keeps those
 * small files off the numbered release (it lists only downloads) and on the rolling `updates` release instead (.github/workflows/build.yml), so the
 * request for one is redirected there. A version that has no blockmap on `updates` simply gets a full download.
 * From TurboMusic (`apps/electron/src/blockmapUrl.ts`), used by TurboConfig Loader.
 */
export function blockmapRedirect(url: string, owner: string, repo: string): string | null {
  const m = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/releases\/download\/v[^/]+\/([^/?#]+\.blockmap)$/i.exec(url)
  if (!m || m[1].toLowerCase() !== owner.toLowerCase() || m[2].toLowerCase() !== repo.toLowerCase()) return null
  return `https://github.com/${m[1]}/${m[2]}/releases/download/updates/${m[3]}`
}
