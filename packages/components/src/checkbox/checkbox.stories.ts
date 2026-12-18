// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.
import type { Meta, StoryFn, StoryObj } from '@storybook/html-vite';
import { html } from 'lit';
import { action } from 'storybook/actions';
import { Checkbox, jpCheckbox } from './index.js';

export default {
  title: 'Components/Checkbox',
  argTypes: {
    label: { control: 'text' },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    ariaInvalid: { control: 'boolean' },
    onChange: {
      action: 'changed',
      table: {
        disable: true
      }
    },
    onInvalid: {
      action: 'invalid',
      table: {
        disable: true
      }
    }
  },
  decorators: []
} as Meta;

const Template: StoryFn = (args): HTMLElement => {
  const container = document.createElement('div');
  container.insertAdjacentHTML(
    'afterbegin',
    `<jp-checkbox 
      ${args.checked ? 'checked' : ''}
      ${args.disabled ? 'disabled' : ''}
      ${args.ariaInvalid ? `aria-invalid="${args.ariaInvalid}"` : ''}
    >
      ${args.label}
    </jp-checkbox>`
  );

  const checkbox = container.firstChild as Checkbox;

  if (args.indeterminate) {
    checkbox.indeterminate = true;
  }

  if (args.onChange) {
    checkbox.addEventListener('change', args.onChange);
  }
  if (args.onInvalid) {
    checkbox.addEventListener('invalid', args.onInvalid);
  }

  return checkbox;
};

export const Default: StoryObj = { render: Template.bind({}) };
Default.args = {
  label: 'Checkbox',
  checked: false,
  disabled: false,
  indeterminate: false,
  ariaInvalid: false,
  onChange: action('change'),
  onInvalid: action('invalid')
};

export const WithChecked: StoryObj = { render: Template.bind({}) };
WithChecked.args = {
  ...Default.args,
  checked: true
};

export const WithDisabled: StoryObj = { render: Template.bind({}) };
WithDisabled.args = {
  ...Default.args,
  disabled: true
};

export const WithIndeterminate: StoryObj = { render: Template.bind({}) };
WithIndeterminate.args = {
  ...Default.args,
  indeterminate: true
};

export const WithError: StoryObj = { render: Template.bind({}) };
WithError.args = {
  ...Default.args,
  ariaInvalid: true
};

/**
 * The indicators can be customized when registering the element, here with
 * the `custom` prefix:
 *
 * ```ts
 * provideJupyterDesignSystem()
 *   .withPrefix('custom')
 *   .register(
 *     jpCheckbox({
 *       checkedIndicator: html`<span class="checked-indicator">✓</span>`,
 *       indeterminateIndicator: html`<span class="indeterminate">–</span>`
 *     })
 *   );
 * ```
 */
export const WithCustomIndicators: StoryObj = {
  render: (args): HTMLElement => {
    jpCheckbox({
      checkedIndicator: html`<span
        part="checked-indicator"
        class="checked-indicator custom-indicator"
        >✓</span
      >`,
      indeterminateIndicator: html`<span
        part="indeterminate-indicator"
        class="custom-indicator"
        >–</span
      >`
    }).register(undefined, { elementPrefix: 'custom' });

    const container = document.createElement('div');
    container.insertAdjacentHTML(
      'afterbegin',
      `<custom-checkbox ${args.checked ? 'checked' : ''}>
        ${args.label}
      </custom-checkbox>`
    );
    return container.firstElementChild as HTMLElement;
  }
};
WithCustomIndicators.args = {
  ...Default.args,
  checked: true
};
