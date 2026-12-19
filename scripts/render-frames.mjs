import { chromium } from 'playwright';

const BASE = 'http://localhost:5183/renderer.html';
const SCENES = [
  { name: 'h1', frames: 48 },
  { name: 'geo', frames: 48 },
];

async function run() {
  const browser = await chromium.launch({ args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: 1600, height: 1500 } });
  page.on('console', m => { if (m.type() === 'error') console.log('console error:', m.text()); });
  page.on('pageerror', e => console.log('pageerror:', String(e)));
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForFunction('window.ready instanceof Promise');
  await page.evaluate('window.ready');
  console.log('models loaded');

  for (const aspect of ['d', 'm']) {
    await page.evaluate((a) => (window).setAspect(a), aspect);
    for (const { name, frames } of SCENES) {
      await page.evaluate((n) => (window).setScene(n), name);
      for (let i = 0; i < frames; i++) {
        const t = i / (frames - 1);
        await page.evaluate(([n, t]) => (window).setT(n, t), [name, t]);
        const buf = await page.locator('#c').screenshot({ type: 'png' });
        const fs = await import('fs');
        fs.writeFileSync(`/tmp/claude-0/-home-claude/124c431b-7762-556e-ae6a-0b400d97e380/scratchpad/janus-site/public/frames/${aspect}/${name}/f${String(i).padStart(3, '0')}.png`, buf);
      }
      console.log(aspect, name, 'done');
    }
  }
  await browser.close();
}
run().catch(e => { console.error(e); process.exit(1); });
