/**
 * Production-build smoke test for the unified boredom app.
 * Usage: pnpm e2e (builds dist/ first).
 */

import { chromium } from 'playwright';
import { serveDist } from './dist-server.mjs';

const MODES = [
  { id: 'build', nav: 'Build', title: 'Build Products', roll: 'Roll product' },
  { id: 'develop', nav: 'Develop', title: 'Develop Skills', roll: 'Roll skill' },
  { id: 'weird-search', nav: 'Weird Search', title: 'Weird Search', roll: 'Roll query' },
  { id: 'research', nav: 'Research', title: 'Deep Research', roll: 'Roll topic' },
];

const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

const assertNoPageErrors = (errors) => {
  assert(errors.length === 0, `browser errors:\n${errors.join('\n')}`);
};

const { server, baseUrl } = await serveDist();
const errors = [];
let browser;

try {
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  const response = await page.goto(baseUrl, { waitUntil: 'networkidle' });
  assert(response?.ok(), `expected HTTP 200, got ${response?.status()}`);
  await page.getByRole('heading', { name: 'Build Products', exact: true }).waitFor();
  assert(await page.getByRole('button', { name: 'Record spin', exact: true }).isVisible());

  await page
    .getByRole('button', { name: /All Products/ })
    .first()
    .click();
  await page.getByPlaceholder('Search products…').fill('neural network');
  await page.getByRole('button', { name: 'Neural Network', exact: true }).last().click();
  await page
    .getByRole('button', { name: /Neural Network/ })
    .first()
    .waitFor();

  await page.getByRole('button', { name: 'Build It with AI', exact: true }).click();
  await page
    .getByRole('heading', { name: 'How to Build Products with AI', exact: true })
    .first()
    .waitFor();
  await page.getByRole('button', { name: 'Close', exact: true }).click();

  for (const mode of MODES) {
    await page.getByRole('button', { name: mode.nav, exact: true }).click();
    await page.getByRole('heading', { name: mode.title, exact: true }).waitFor();
    assert(page.url().endsWith(`/#${mode.id}`), `expected hash #${mode.id}, got ${page.url()}`);
    await page.getByRole('button', { name: mode.roll, exact: true }).click();
    await page.getByText('Your Topic', { exact: false }).first().waitFor({ timeout: 5000 });
    const topicLinks = await page
      .locator('main a[href^="https://www.google.com/search?q="]')
      .count();
    assert(topicLinks > 0, `${mode.id}: rolled topic is not linked to Google search`);
  }

  assertNoPageErrors(errors);
  console.log(`e2e smoke passed (${baseUrl})`);
} finally {
  await browser?.close();
  server.close();
}
