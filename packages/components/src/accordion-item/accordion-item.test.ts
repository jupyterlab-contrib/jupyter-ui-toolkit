// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { test, expect } from '../utilities/storybook/playwright.js';

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-accordion-item--default');

  expect(await page.locator('jp-accordion-item').screenshot()).toMatchSnapshot(
    'accordion-item-default.png'
  );
});

test.describe('Accordion item behavior', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/iframe.html?id=components-accordion-item--default');
    await page.locator('jp-accordion-item').waitFor();
  });

  test('should toggle and emit a change event on click', async ({ page }) => {
    const item = page.locator('jp-accordion-item');
    const button = item.locator('button');
    await item.evaluate(node => {
      (window as any).changeCount = 0;
      node.addEventListener('change', () => (window as any).changeCount++);
    });
    await expect(item.locator('.region')).toBeHidden();
    await expect(button).toHaveAttribute('aria-expanded', 'false');

    await button.click();
    await expect(item).toHaveAttribute('expanded', '');
    await expect(item).toHaveClass('expanded');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(item.locator('.region')).toBeVisible();

    await button.click();
    await expect(item).not.toHaveAttribute('expanded');
    await expect(item.locator('.region')).toBeHidden();
    expect(await page.evaluate(() => (window as any).changeCount)).toBe(2);
  });

  test('should link the button and the region with the id', async ({
    page
  }) => {
    const item = page.locator('jp-accordion-item');
    await item.evaluate(node => node.setAttribute('id', 'item'));

    await expect(item.locator('button')).toHaveAttribute('id', 'item');
    await expect(item.locator('button')).toHaveAttribute(
      'aria-controls',
      'item-panel'
    );
    await expect(item.locator('.region')).toHaveAttribute('id', 'item-panel');
    await expect(item.locator('.region')).toHaveAttribute(
      'aria-labelledby',
      'item'
    );
  });

  test('should set the heading level', async ({ page }) => {
    const item = page.locator('jp-accordion-item');
    const heading = item.locator('[role="heading"]');
    await expect(heading).toHaveAttribute('aria-level', '2');

    await item.evaluate(node => node.setAttribute('heading-level', '3'));
    await expect(heading).toHaveAttribute('aria-level', '3');
  });

  test('should display the icon matching the state', async ({ page }) => {
    const item = page.locator('jp-accordion-item');
    await expect(item.locator('slot[name="collapsed-icon"] svg')).toBeVisible();
    await expect(item.locator('slot[name="expanded-icon"] svg')).toBeHidden();

    await item.evaluate(node => node.setAttribute('expanded', ''));
    await expect(item.locator('slot[name="collapsed-icon"] svg')).toBeHidden();
    await expect(item.locator('slot[name="expanded-icon"] svg')).toBeVisible();
  });
});

test.describe('jpAccordionItem options', () => {
  test('should render the custom icons', async ({ page }) => {
    await page.goto(
      '/iframe.html?id=components-accordion-item--with-custom-icons'
    );

    const item = page.locator('custom-accordion-item');
    await expect(item.locator('slot[name="collapsed-icon"]')).toHaveText('+');
    await expect(item.locator('slot[name="expanded-icon"]')).toHaveText('−');
    await expect(item.locator('svg')).toHaveCount(0);
  });

  test('should keep the default icons of the default element', async ({
    page
  }) => {
    await page.goto(
      '/iframe.html?id=components-accordion-item--with-custom-icons'
    );

    await page.evaluate(() => {
      document.body.insertAdjacentHTML(
        'beforeend',
        '<jp-accordion-item><div slot="heading">Heading</div></jp-accordion-item>'
      );
    });

    const item = page.locator('jp-accordion-item');
    await expect(item.locator('.icon svg')).toHaveCount(2);
  });
});
