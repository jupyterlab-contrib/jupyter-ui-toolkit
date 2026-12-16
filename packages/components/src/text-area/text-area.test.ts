// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import type { TextArea as jpTextAreaType } from './index.js';
import { test, expect } from '../utilities/storybook/playwright.js';

type jpTextArea = HTMLElement & jpTextAreaType;

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-area--default');

  expect(await page.locator('jp-text-area').screenshot()).toMatchSnapshot(
    'text-area-default.png'
  );
});

test('With Placeholder', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-area--with-placeholder');

  expect(await page.locator('jp-text-area').screenshot()).toMatchSnapshot(
    'text-area-with-placeholder.png'
  );
});

test('With Autofocus', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-area--with-autofocus');

  expect(await page.locator('jp-text-area').screenshot()).toMatchSnapshot(
    'text-area-with-autofocus.png'
  );
});

test('With Disabled', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-area--with-disabled');

  expect(await page.locator('jp-text-area').screenshot()).toMatchSnapshot(
    'text-area-with-disabled.png'
  );
});

test('With Max Length', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-area--with-max-length');

  expect(await page.locator('jp-text-area').screenshot()).toMatchSnapshot(
    'text-area-with-max-length.png'
  );
});

test('With Readonly', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-area--with-readonly');

  expect(await page.locator('jp-text-area').screenshot()).toMatchSnapshot(
    'text-area-with-readonly.png'
  );
});

test('Error', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-area--with-error');

  expect(await page.locator('jp-text-area').screenshot()).toMatchSnapshot(
    'text-area-error.png'
  );
});

test.describe('jpTextArea', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/iframe.html?id=components-text-area--default');

    await page.evaluate(() => {
      document.body.innerHTML = `<form>
        <jp-text-area name="comment" value="Hello">Label</jp-text-area>
      </form>`;
    });
  });

  const formValue = (page: any) =>
    page.evaluate(() =>
      new FormData(document.querySelector('form') as HTMLFormElement).get(
        'comment'
      )
    );

  test('should initialize the value from the attribute', async ({ page }) => {
    const element = page.locator('jp-text-area');
    expect(await element.evaluate(node => (node as jpTextArea).value)).toEqual(
      'Hello'
    );
    await expect(element.locator('textarea')).toHaveValue('Hello');
    expect(await formValue(page)).toEqual('Hello');
  });

  test('should update the value on user input', async ({ page }) => {
    const element = page.locator('jp-text-area');
    await page.evaluate(() => {
      (window as any).events = [];
      const form = document.querySelector('form') as HTMLFormElement;
      form.addEventListener('input', () =>
        (window as any).events.push('input')
      );
      form.addEventListener('change', () =>
        (window as any).events.push('change')
      );
    });
    await element.locator('textarea').fill('World');
    await element.locator('textarea').blur();
    expect(await element.evaluate(node => (node as jpTextArea).value)).toEqual(
      'World'
    );
    expect(await formValue(page)).toEqual('World');
    expect(await page.evaluate(() => (window as any).events)).toEqual([
      'input',
      'change'
    ]);
  });

  test('should not submit the form on Enter', async ({ page }) => {
    const element = page.locator('jp-text-area');
    await page.evaluate(() => {
      (window as any).submitted = false;
      const form = document.querySelector('form') as HTMLFormElement;
      form.insertAdjacentHTML('beforeend', '<button type="submit"></button>');
      form.addEventListener('submit', event => {
        event.preventDefault();
        (window as any).submitted = true;
      });
    });
    await element.locator('textarea').focus();
    await page.keyboard.press('Enter');
    expect(await page.evaluate(() => (window as any).submitted)).toEqual(false);
    expect(await element.evaluate(node => (node as jpTextArea).value)).toEqual(
      'Hello\n'
    );
  });

  test('should reset to the value attribute', async ({ page }) => {
    const element = page.locator('jp-text-area');
    await element.locator('textarea').fill('World');
    await page.evaluate(() =>
      (document.querySelector('form') as HTMLFormElement).reset()
    );
    await expect(element.locator('textarea')).toHaveValue('Hello');
    expect(await formValue(page)).toEqual('Hello');
  });

  test('should be invalid when required and empty', async ({ page }) => {
    const element = page.locator('jp-text-area');
    await element.evaluate(node => node.setAttribute('required', ''));
    expect(
      await element.evaluate(node => (node as jpTextArea).checkValidity())
    ).toEqual(true);
    await element.locator('textarea').fill('');
    expect(
      await element.evaluate(node => (node as jpTextArea).validity.valueMissing)
    ).toEqual(true);
  });

  test('should forward the ARIA attributes to the textarea', async ({
    page
  }) => {
    const element = page.locator('jp-text-area');
    await element.evaluate(node => node.setAttribute('aria-label', 'Comment'));
    await expect(element.locator('textarea')).toHaveAttribute(
      'aria-label',
      'Comment'
    );
  });

  test('should emit select when selecting the text', async ({ page }) => {
    const element = page.locator('jp-text-area');
    await page.evaluate(() => {
      (window as any).selects = 0;
      document
        .querySelector('form')!
        .addEventListener('select', () => (window as any).selects++);
    });
    await element.evaluate(node => (node as jpTextArea).select());
    expect(await page.evaluate(() => (window as any).selects)).toEqual(1);
  });
});
