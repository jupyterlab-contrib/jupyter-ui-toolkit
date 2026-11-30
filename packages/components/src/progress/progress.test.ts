// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test, expect } from '../utilities/storybook/playwright.js';

test('With value', async ({ browserName, page }) => {
  // FIXME
  test.skip(browserName === 'webkit', 'Progress bar animation unstable.');

  await page.goto('/iframe.html?id=components-progress--with-value');

  // Ensure the progress animation is finished
  await page.waitForTimeout(200);

  expect(await page.locator('jp-progress').screenshot()).toMatchSnapshot(
    'progress-with-value.png'
  );
});
