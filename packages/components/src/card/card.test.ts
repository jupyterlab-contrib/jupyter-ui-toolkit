// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test, expect } from '../utilities/storybook/playwright.js';

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-card--default');

  expect(await page.locator('jp-card').screenshot()).toMatchSnapshot(
    'card-default.png'
  );
});

test('should update the fill color when reattached to another parent', async ({
  page
}) => {
  await page.goto('/iframe.html?id=components-card--default');
  const card = page.locator('jp-card');
  await card.waitFor();
  await card.evaluate(node => {
    node.id = 'card';
    const parent = node.parentElement as HTMLElement;
    parent.insertAdjacentHTML(
      'beforeend',
      `<jp-card id="outer">
        <jp-card id="inner"><jp-card id="reference">Nested</jp-card></jp-card>
      </jp-card>`
    );
  });

  const background = (selector: string) =>
    page
      .locator(selector)
      .evaluate(node => getComputedStyle(node).backgroundColor);
  const initial = await background('#card');
  // The fill color of a nested card depends on the one of its parent.
  await expect.poll(() => background('#reference')).not.toEqual(initial);
  const nested = await background('#reference');

  await page.evaluate(() => {
    const node = document.querySelector('#card') as HTMLElement;
    node.remove();
    document.querySelector('#inner')?.appendChild(node);
  });
  await expect.poll(() => background('#card')).toEqual(nested);

  await page.evaluate(() => {
    const node = document.querySelector('#card') as HTMLElement;
    const outer = document.querySelector('#outer') as HTMLElement;
    node.remove();
    outer.parentElement?.appendChild(node);
  });
  await expect.poll(() => background('#card')).toEqual(initial);
});
