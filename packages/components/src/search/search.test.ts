// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import type { Search as jpSearchType } from './index.js';
import { test, expect } from '../utilities/storybook/playwright.js';

type jpSearch = HTMLElement & jpSearchType;

test('Default', async ({ page }) => {
  await page.goto('/iframe.html?id=components-search--default');

  expect(await page.locator('jp-search').screenshot()).toMatchSnapshot(
    'search-default.png'
  );
});

test('With Placeholder', async ({ page }) => {
  await page.goto('/iframe.html?id=components-search--with-placeholder');

  expect(await page.locator('jp-search').screenshot()).toMatchSnapshot(
    'search-with-placeholder.png'
  );
});

test('With Autofocus', async ({ page }) => {
  await page.goto('/iframe.html?id=components-search--with-autofocus');

  expect(await page.locator('jp-search').screenshot()).toMatchSnapshot(
    'search-with-autofocus.png'
  );
});

test('With Disabled', async ({ page }) => {
  await page.goto('/iframe.html?id=components-search--with-disabled');

  expect(await page.locator('jp-search').screenshot()).toMatchSnapshot(
    'search-with-disabled.png'
  );
});

test('With Size', async ({ page }) => {
  await page.goto('/iframe.html?id=components-search--with-size');

  expect(await page.locator('jp-search').screenshot()).toMatchSnapshot(
    'search-with-size.png'
  );
});

test('With Maxlength', async ({ page }) => {
  await page.goto('/iframe.html?id=components-search--with-max-length');

  expect(await page.locator('jp-search').screenshot()).toMatchSnapshot(
    'search-with-maxlength.png'
  );
});

test('With Search Icon', async ({ page }) => {
  await page.goto('/iframe.html?id=components-search--with-search-icon');

  expect(await page.locator('jp-search').screenshot()).toMatchSnapshot(
    'search-with-search-icon.png'
  );
});

test('Error', async ({ page }) => {
  await page.goto('/iframe.html?id=components-search--with-error');

  expect(await page.locator('jp-search').screenshot()).toMatchSnapshot(
    'search-error.png'
  );
});

test.describe('jpSearch', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/iframe.html?id=components-search--default');

    await page.evaluate(() => {
      document.body.innerHTML = `<form>
        <jp-search name="query" value="initial" aria-label="Search">Label</jp-search>
      </form>`;
    });
  });

  test('should forward the attributes to the input', async ({ page }) => {
    const element = page.locator('jp-search');
    await element.evaluate(node => {
      node.setAttribute('placeholder', 'Type here');
      node.setAttribute('maxlength', '4');
    });
    const input = page.locator('jp-search input');
    await expect(input).toHaveAttribute('type', 'search');
    await expect(input).toHaveAttribute('placeholder', 'Type here');
    await expect(input).toHaveAttribute('maxlength', '4');
    await expect(input).toHaveAttribute('aria-label', 'Search');
    await expect(input).toHaveValue('initial');
  });

  test('should update the value and emit input and change', async ({
    page
  }) => {
    const element = page.locator('jp-search');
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
    await page.locator('jp-search input').fill('hello');
    await page.locator('jp-search input').blur();
    expect(await element.evaluate(node => (node as jpSearch).value)).toEqual(
      'hello'
    );
    expect(await page.evaluate(() => (window as any).events)).toEqual([
      'input',
      'change'
    ]);
    expect(
      await page.evaluate(() =>
        new FormData(document.querySelector('form') as HTMLFormElement).get(
          'query'
        )
      )
    ).toEqual('hello');
  });

  test('should clear the value with the clear button', async ({ page }) => {
    const element = page.locator('jp-search');
    await element.evaluate(node => {
      (window as any).events = [];
      node.addEventListener('change', () =>
        (window as any).events.push('change')
      );
    });
    await page.locator('jp-search .clear-button').click();
    expect(await element.evaluate(node => (node as jpSearch).value)).toEqual(
      ''
    );
    await expect(page.locator('jp-search input')).toHaveValue('');
    expect(await page.evaluate(() => (window as any).events)).toEqual([
      'change'
    ]);
    expect(
      await page.evaluate(
        () => document.activeElement?.shadowRoot?.activeElement?.tagName
      )
    ).toEqual('INPUT');
  });

  test('should hide the clear button when empty', async ({ page }) => {
    const button = page.locator('jp-search .clear-button');
    await expect(button).not.toHaveClass(/clear-button__hidden/);
    await page.locator('jp-search input').fill('');
    await expect(button).toHaveClass(/clear-button__hidden/);
  });

  test('should reset the value with the form', async ({ page }) => {
    await page.locator('jp-search input').fill('typed');
    await page.evaluate(() =>
      (document.querySelector('form') as HTMLFormElement).reset()
    );
    await expect(page.locator('jp-search input')).toHaveValue('initial');
  });

  test('should focus the input when focused', async ({ page }) => {
    await page.locator('jp-search').focus();
    expect(
      await page.evaluate(
        () => document.activeElement?.shadowRoot?.activeElement?.tagName
      )
    ).toEqual('INPUT');
  });
});
