// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test as base, expect } from '@playwright/test';

/**
 * Playwright test whose `page.goto` waits for the Storybook story to be
 * rendered.
 *
 * Storybook loads the story asynchronously after the page `load` event. And
 * the background (from the backgrounds global) is applied after the story
 * is rendered. So wait for both before handing the page over to the test.
 */
export const test = base.extend({
  page: async ({ page }, use) => {
    const goto = page.goto.bind(page);
    page.goto = async (url, options) => {
      const response = await goto(url, options);
      if (url.includes('iframe.html')) {
        await page.waitForFunction(
          () =>
            (document.body.classList.contains('sb-show-main') &&
              document.getElementById('addon-backgrounds-color') !== null) ||
            document.body.classList.contains('sb-show-errordisplay')
        );
      }
      return response;
    };
    await use(page);
  }
});

export { expect };
export default test;
