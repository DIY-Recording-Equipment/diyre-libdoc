// Screenshot parts of a guide on the running dev server, to check layout.
// Usage: node readme/scripts/screenshot.cjs <url> <outdir> <heading-id> <name> [<heading-id> <name> ...]
//   e.g. node readme/scripts/screenshot.cjs http://localhost:8080/gbus/ /tmp/shots sort-resistors a
// Heading ids are the slugged step titles (grep 'id="' in the built page).
// Uses playwright-core from ~/Sites/diyre-openedit and the cached chrome-headless-shell;
// a plain headless screenshot comes out blank, so this scrolls and waits for lazy images.
const os = require('os');
const { chromium } = require(os.homedir() + '/Sites/diyre-openedit/node_modules/playwright-core');
const exe = os.homedir() + '/Library/Caches/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-mac-arm64/chrome-headless-shell';
(async () => {
  const [url, out, ...pairs] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: exe });
  const p = await b.newPage({ viewport: { width: 1400, height: 1000 } });
  await p.goto(url, { waitUntil: 'networkidle' });
  for (let i = 0; i < pairs.length; i += 2) {
    const h = p.locator(`#${pairs[i]}`);
    await h.scrollIntoViewIfNeeded();
    await p.waitForTimeout(3000);
    const box = await h.boundingBox();
    await p.screenshot({ path: `${out}/${pairs[i + 1]}.png`, clip: { x: 0, y: Math.max(0, box.y - 350), width: 1400, height: 900 } });
  }
  await b.close();
})();
