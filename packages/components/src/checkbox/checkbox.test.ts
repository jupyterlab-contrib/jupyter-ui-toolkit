// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import type { Checkbox as jpCheckboxType } from './index.js';
import { test, expect } from '../utilities/storybook/playwright.js';

type jpCheckbox = HTMLElement & jpCheckboxType;

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-checkbox--default');

  expect(await page.locator('jp-checkbox').screenshot()).toMatchSnapshot(
    'checkbox-default.png'
  );
});

test('Checked', async ({ page }) => {
  await page.goto('/iframe.html?id=components-checkbox--with-checked');

  expect(await page.locator('jp-checkbox').screenshot()).toMatchSnapshot(
    'checkbox-with-checked.png'
  );
});

test('Disabled', async ({ page }) => {
  await page.goto('/iframe.html?id=components-checkbox--with-disabled');

  expect(await page.locator('jp-checkbox').screenshot()).toMatchSnapshot(
    'checkbox-disabled.png'
  );
});

test('Indeterminate', async ({ page }) => {
  await page.goto('/iframe.html?id=components-checkbox--with-indeterminate');

  expect(await page.locator('jp-checkbox').screenshot()).toMatchSnapshot(
    'checkbox-indeterminate.png'
  );
});

test('Error', async ({ page }) => {
  await page.goto('/iframe.html?id=components-checkbox--with-error');

  expect(await page.locator('jp-checkbox').screenshot()).toMatchSnapshot(
    'checkbox-error.png'
  );
});

test.describe('jpCheckbox', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/iframe.html?id=components-checkbox--default');

    await page.evaluate(() => {
      document.body.innerHTML = `<form>
        <jp-checkbox name="agree" checked>Label</jp-checkbox>
      </form>`;
    });
  });

  test('should have the checkbox role and ARIA state', async ({ page }) => {
    const element = page.locator('jp-checkbox');
    await expect(element).toHaveAttribute('role', 'checkbox');
    await expect(element).toHaveAttribute('aria-checked', 'true');
    await expect(element).toHaveAttribute('aria-required', 'false');
    await expect(element).toHaveAttribute('tabindex', '0');
  });

  test('should toggle on click and emit change', async ({ page }) => {
    const element = page.locator('jp-checkbox');
    await page.evaluate(() => {
      (window as any).changes = 0;
      (document.querySelector('form') as HTMLFormElement).addEventListener(
        'change',
        () => (window as any).changes++
      );
    });
    await element.click();
    await expect(element).toHaveAttribute('aria-checked', 'false');
    expect(
      await element.evaluate(node => (node as jpCheckbox).checked)
    ).toEqual(false);
    expect(await page.evaluate(() => (window as any).changes)).toEqual(1);
  });

  test('should toggle with the space key only', async ({ page }) => {
    const element = page.locator('jp-checkbox');
    await element.focus();
    await page.keyboard.press('Space');
    await expect(element).toHaveAttribute('aria-checked', 'false');
    await page.keyboard.press('Enter');
    await expect(element).toHaveAttribute('aria-checked', 'false');
  });

  test('should clear the indeterminate state on toggle', async ({ page }) => {
    const element = page.locator('jp-checkbox');
    await element.evaluate(node => {
      (node as jpCheckbox).indeterminate = true;
    });
    await expect(element).toHaveClass(/indeterminate/);
    await element.click();
    await expect(element).not.toHaveClass(/indeterminate/);
    expect(
      await element.evaluate(node => (node as jpCheckbox).indeterminate)
    ).toEqual(false);
  });

  test('should not toggle when readonly or disabled', async ({ page }) => {
    const element = page.locator('jp-checkbox');
    await element.evaluate(node => node.setAttribute('readonly', ''));
    await element.click();
    await expect(element).toHaveAttribute('aria-checked', 'true');
    await element.evaluate(node => {
      node.removeAttribute('readonly');
      node.setAttribute('disabled', '');
    });
    await element.click({ force: true });
    await expect(element).toHaveAttribute('aria-checked', 'true');
    await expect(element).not.toHaveAttribute('tabindex');
  });

  test('should submit its value when checked', async ({ page }) => {
    const element = page.locator('jp-checkbox');
    const formValue = () =>
      page.evaluate(() =>
        new FormData(document.querySelector('form') as HTMLFormElement).get(
          'agree'
        )
      );
    expect(await formValue()).toEqual('on');
    await element.click();
    expect(await formValue()).toBeNull();
  });

  test('should reset to the checked attribute', async ({ page }) => {
    const element = page.locator('jp-checkbox');
    await element.click();
    await expect(element).toHaveAttribute('aria-checked', 'false');
    await page.evaluate(() =>
      (document.querySelector('form') as HTMLFormElement).reset()
    );
    await expect(element).toHaveAttribute('aria-checked', 'true');
  });

  test('should be invalid when required and unchecked', async ({ page }) => {
    const element = page.locator('jp-checkbox');
    await element.evaluate(node => node.setAttribute('required', ''));
    await expect(element).toHaveAttribute('aria-required', 'true');
    expect(
      await element.evaluate(node => (node as jpCheckbox).checkValidity())
    ).toEqual(true);
    await element.click();
    expect(
      await element.evaluate(node => (node as jpCheckbox).validity.valueMissing)
    ).toEqual(true);
  });
});

test.describe('jpCheckbox options', () => {
  test('should render the custom indicators', async ({ page }) => {
    await page.goto(
      '/iframe.html?id=components-checkbox--with-custom-indicators'
    );

    const element = page.locator('custom-checkbox');
    await expect(element).toHaveAttribute('aria-checked', 'true');
    await expect(element.locator('.custom-indicator')).toHaveText(['✓', '–']);
  });

  test('should keep the default indicators of the default element', async ({
    page
  }) => {
    await page.goto(
      '/iframe.html?id=components-checkbox--with-custom-indicators'
    );

    await page.evaluate(() => {
      document.body.insertAdjacentHTML(
        'beforeend',
        '<jp-checkbox checked>Label</jp-checkbox>'
      );
    });

    const element = page.locator('jp-checkbox');
    await expect(element.locator('svg.checked-indicator')).toHaveCount(1);
    await expect(element.locator('.custom-indicator')).toHaveCount(0);
  });
});
