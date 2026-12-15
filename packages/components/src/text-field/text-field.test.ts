// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import type { TextField as jpTextFieldType } from './index.js';
import { test, expect } from '../utilities/storybook/playwright.js';

type jpTextField = HTMLElement & jpTextFieldType;

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-field--default');

  expect(await page.locator('jp-text-field').screenshot()).toMatchSnapshot(
    'text-field-default.png'
  );
});

test('With Placeholder', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-field--with-placeholder');

  expect(await page.locator('jp-text-field').screenshot()).toMatchSnapshot(
    'text-field-with-placeholder.png'
  );
});

test('With Autofocus', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-field--with-autofocus');

  expect(await page.locator('jp-text-field').screenshot()).toMatchSnapshot(
    'text-field-with-autofocus.png'
  );
});

test('With Disabled', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-field--with-disabled');

  expect(await page.locator('jp-text-field').screenshot()).toMatchSnapshot(
    'text-field-with-disabled.png'
  );
});

test('With Size', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-field--with-size');

  expect(await page.locator('jp-text-field').screenshot()).toMatchSnapshot(
    'text-field-with-size.png'
  );
});

test('With Type', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-field--with-type');

  expect(await page.locator('jp-text-field').screenshot()).toMatchSnapshot(
    'text-field-with-type.png'
  );
});

test('With Max Length', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-field--with-max-length');

  expect(await page.locator('jp-text-field').screenshot()).toMatchSnapshot(
    'text-field-with-max-length.png'
  );
});

test('With Readonly', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-field--with-readonly');

  expect(await page.locator('jp-text-field').screenshot()).toMatchSnapshot(
    'text-field-with-readonly.png'
  );
});

test('With Start Icon', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-field--with-start-icon');

  expect(await page.locator('jp-text-field').screenshot()).toMatchSnapshot(
    'text-field-with-start-icon.png'
  );
});

test('Error', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text-field--with-error');

  expect(await page.locator('jp-text-field').screenshot()).toMatchSnapshot(
    'text-field-error.png'
  );
});

test.describe('jpTextField', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/iframe.html?id=components-text-field--default');

    await page.evaluate(() => {
      document.body.innerHTML = `<form>
        <jp-text-field name="text" value="initial" aria-label="Text">Label</jp-text-field>
      </form>`;
    });
  });

  test('should forward the attributes to the input', async ({ page }) => {
    const element = page.locator('jp-text-field');
    await element.evaluate(node => {
      node.setAttribute('placeholder', 'Type here');
      node.setAttribute('maxlength', '4');
    });
    const input = page.locator('jp-text-field input');
    await expect(input).toHaveAttribute('placeholder', 'Type here');
    await expect(input).toHaveAttribute('maxlength', '4');
    await expect(input).toHaveAttribute('aria-label', 'Text');
    await expect(input).toHaveValue('initial');
  });

  test('should update the value and emit input and change', async ({
    page
  }) => {
    const element = page.locator('jp-text-field');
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
    await page.locator('jp-text-field input').fill('hello');
    await page.locator('jp-text-field input').blur();
    expect(await element.evaluate(node => (node as jpTextField).value)).toEqual(
      'hello'
    );
    expect(await page.evaluate(() => (window as any).events)).toEqual([
      'input',
      'change'
    ]);
    expect(
      await page.evaluate(() =>
        new FormData(document.querySelector('form') as HTMLFormElement).get(
          'text'
        )
      )
    ).toEqual('hello');
  });

  test('should reflect a programmatic value in the input', async ({ page }) => {
    const element = page.locator('jp-text-field');
    await element.evaluate(node => ((node as jpTextField).value = 'set'));
    await expect(page.locator('jp-text-field input')).toHaveValue('set');
  });

  test('should follow the value attribute until changed', async ({ page }) => {
    const element = page.locator('jp-text-field');
    await element.evaluate(node => node.setAttribute('value', 'other'));
    await expect(page.locator('jp-text-field input')).toHaveValue('other');
    await page.locator('jp-text-field input').fill('typed');
    await element.evaluate(node => node.setAttribute('value', 'ignored'));
    await expect(page.locator('jp-text-field input')).toHaveValue('typed');
    await page.evaluate(() =>
      (document.querySelector('form') as HTMLFormElement).reset()
    );
    await expect(page.locator('jp-text-field input')).toHaveValue('ignored');
  });

  test('should be invalid when required and empty', async ({ page }) => {
    const element = page.locator('jp-text-field');
    await element.evaluate(node => node.setAttribute('required', ''));
    expect(
      await element.evaluate(node => (node as jpTextField).checkValidity())
    ).toEqual(true);
    await page.locator('jp-text-field input').fill('');
    expect(
      await element.evaluate(
        node => (node as jpTextField).validity.valueMissing
      )
    ).toEqual(true);
  });

  test('should focus the input when focused', async ({ page }) => {
    await page.locator('jp-text-field').focus();
    expect(
      await page.evaluate(
        () => document.activeElement?.shadowRoot?.activeElement?.tagName
      )
    ).toEqual('INPUT');
  });

  test('should emit select', async ({ page }) => {
    const element = page.locator('jp-text-field');
    const fired = await element.evaluate(node => {
      let fired = false;
      node.addEventListener('select', () => (fired = true));
      (node as jpTextField).select();
      return fired;
    });
    expect(fired).toEqual(true);
  });
});
