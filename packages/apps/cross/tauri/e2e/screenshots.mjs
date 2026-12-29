/**
 * E2E screenshot capture — renders the production build in headless Chromium
 * and saves 16:9 PNGs for all four modes plus key interaction states.
 * Usage: pnpm e2e:screenshots (builds dist/ first).
 */

import { mkdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { ROOT, serveDist } from './dist-server.mjs';

const SHOTS_DIR = join(ROOT, 'screenshots');
const VIEWPORT = { width: 1600, height: 900 };
const MODES = [
  { nav: 'Build', title: 'Build Products', name: 'build' },
  { nav: 'Develop', title: 'Develop Skills', name: 'develop' },
  { nav: 'Weird Search', title: 'Weird Search', name: 'weird-search' },
  { nav: 'Research', title: 'Deep Research', name: 'research' },
];

const screenshot = async (page, index, name) => {
  const file = `${String(index).padStart(2, '0')}-${name}.png`;
  await page.screenshot({ path: join(SHOTS_DIR, file) });
  console.log(`saved screenshots/${file}`);
};

const { server, baseUrl } = await serveDist();
let browser;

try {
  await rm(SHOTS_DIR, { recursive: true, force: true });
  await mkdir(SHOTS_DIR, { recursive: true });

  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: VIEWPORT, deviceScaleFactor: 2 });
  await page.addInitScript(() => {
    Math.random = () => 0.42;
  });
  const response = await page.goto(baseUrl, { waitUntil: 'networkidle' });
  if (!response?.ok()) throw new Error(`${baseUrl} → HTTP ${response?.status()}`);

  for (const [index, mode] of MODES.entries()) {
    if (index > 0) await page.getByRole('button', { name: mode.nav, exact: true }).click();
    await page.getByRole('heading', { name: mode.title, exact: true }).waitFor();
    await page.waitForTimeout(350);
    await screenshot(page, index, mode.name);
  }

  await page.getByRole('button', { name: 'Build', exact: true }).click();
  await page.getByRole('heading', { name: 'Build Products', exact: true }).waitFor();
  await page
    .getByRole('button', { name: /All Products/ })
    .first()
    .click();
  await page.getByPlaceholder('Search products…').waitFor();
  await page.waitForTimeout(250);
  await screenshot(page, 4, 'build-picker');

  await page.mouse.click(24, 500);
  await page.getByPlaceholder('Search products…').waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'Roll product', exact: true }).click();
  await page.getByText('Your Topic', { exact: false }).first().waitFor({ timeout: 5000 });
  await page.waitForTimeout(250);
  await screenshot(page, 5, 'build-rolled');

  await page.getByRole('button', { name: 'Build It with AI', exact: true }).click();
  await page
    .getByRole('heading', { name: 'How to Build Products with AI', exact: true })
    .first()
    .waitFor();
  await page.waitForTimeout(250);
  await screenshot(page, 6, 'build-how-to');
} finally {
  await browser?.close();
  server.close();
}
