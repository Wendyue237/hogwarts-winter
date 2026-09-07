import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const git = (args, cwd = root) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
const remote = git(['remote', 'get-url', 'origin']);
const name = git(['config', 'user.name']);
const email = git(['config', 'user.email']);
const credentialHelper = git(['config', '--default', '', '--get', 'credential.https://github.com.helper']);
const folder = mkdtempSync(join(tmpdir(), 'hogwarts-pages-'));
try {
  git(['init', '-b', 'gh-pages'], folder);
  git(['config', 'user.name', name], folder);
  git(['config', 'user.email', email], folder);
  if (credentialHelper) git(['config', 'credential.https://github.com.helper', credentialHelper], folder);
  git(['remote', 'add', 'origin', remote], folder);
  if (git(['ls-remote', '--heads', 'origin', 'gh-pages'], folder)) {
    git(['fetch', '--depth=1', 'origin', 'gh-pages'], folder);
    git(['reset', '--soft', 'FETCH_HEAD'], folder);
    git(['rm', '-r', '--cached', '.'], folder);
  }
  cpSync(join(root, 'dist'), folder, { recursive: true });
  writeFileSync(join(folder, '.nojekyll'), '');
  git(['add', '.'], folder);
  if (git(['status', '--porcelain'], folder)) {
    git(['commit', '-m', `Deploy ${git(['rev-parse', '--short', 'HEAD'])}`], folder);
    git(['push', 'origin', 'gh-pages'], folder);
    console.log('Published gh-pages. GitHub Pages will deploy this revision.');
  } else console.log('The published build is already up to date.');
} finally {
  rmSync(folder, { recursive: true, force: true });
}
