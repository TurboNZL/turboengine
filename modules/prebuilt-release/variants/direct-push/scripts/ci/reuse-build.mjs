// Decides whether a push to main can publish the build an earlier push of the same commit already made.
// Direct-push flow (no pull requests): a branch push builds and keeps its files; pushing that same commit to main then
// publishes those files instead of building again. Reused only when ALL hold, else "build again":
//   1. a successful build.yml run exists for exactly this commit (event push, another run than the current one);
//   2. the version stamped into that build (the `release-meta` artifact) is still the next free version.
// Usage: node scripts/ci/reuse-build.mjs --sha $GITHUB_SHA --version 2026.11.3 --current-run $GITHUB_RUN_ID   (prints run=<id> or run=)
import { execFileSync } from 'node:child_process';

export function findReusableRun({ sha, version, repo, workflow = 'build.yml', currentRun, sh, readMeta }) {
  try {
    const runs = JSON.parse(sh('gh', ['run', 'list', '--repo', repo, '--workflow', workflow, '--commit', sha, '--event', 'push', '--status', 'success', '--json', 'databaseId', '--limit', '10']));
    const run = runs.find((r) => String(r.databaseId) !== String(currentRun));
    if (!run) return { run: null, why: `no earlier successful build of ${sha.slice(0, 7)}` };
    const id = String(run.databaseId);
    const meta = readMeta(id);
    if (!meta || meta.version !== version) return { run: null, why: `that build is version ${meta?.version ?? '?'}, the next release is ${version}` };
    return { run: id, why: `reusing run ${id}, built from the same commit` };
  } catch (e) {
    return { run: null, why: `lookup failed: ${e instanceof Error ? e.message.split('\n')[0] : e}` };
  }
}

const arg = (n) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : undefined; };

if (import.meta.url === `file://${process.argv[1]}`) {
  const sh = (cmd, args) => execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const repo = process.env.GITHUB_REPOSITORY;
  const out = findReusableRun({
    sha: arg('sha'), version: arg('version'), currentRun: arg('current-run'), repo, sh,
    readMeta: (id) => {
      try {
        const dir = execFileSync('mktemp', ['-d'], { encoding: 'utf8' }).trim();
        sh('gh', ['run', 'download', id, '--repo', repo, '-n', 'release-meta', '-D', dir]);
        return JSON.parse(sh('cat', [`${dir}/meta.json`]));
      } catch { return null; }
    },
  });
  console.error(out.why);
  console.log(`run=${out.run ?? ''}`);
}
