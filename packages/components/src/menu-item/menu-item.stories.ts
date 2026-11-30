// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import type { StoryFn, Meta, StoryObj } from '@storybook/html-vite';
import { getFaIcon } from '../utilities/storybook/index.js';

export default {
  title: 'Components/Menu Item',
  argTypes: {
    role: {
      control: 'radio',
      options: ['menuitem', 'menuitemcheckbox', 'menuitemradio']
    },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    startIcon: { control: 'boolean' },
    endIcon: { control: 'boolean' }
  },
  parameters: {
    actions: {
      disabled: true
    }
  }
} as Meta;

const Template: StoryFn = (args, context): string => {
  return `<jp-menu-item
      ${args.role !== 'menuitem' ? `role="${args.role}"` : ''}
      ${args.checked && args.role !== 'menuitem' ? 'checked' : ''}
      ${args.disabled ? 'disabled' : ''}
    >
      ${args.startIcon ? getFaIcon('folder', 'start') : ''}
      Menu item
      ${args.endIcon ? getFaIcon('robot', 'end') : ''}
    </jp-menu-item>`;
};

export const Default: StoryObj = { render: Template.bind({}) };
Default.args = {
  role: 'menuitem',
  checked: false,
  disabled: false,
  startIcon: false,
  endIcon: false
};

export const Disabled: StoryObj = { render: Template.bind({}) };
Disabled.args = {
  ...Default.args,
  disabled: true
};

export const Checkbox: StoryObj = { render: Template.bind({}) };
Checkbox.args = {
  ...Default.args,
  role: 'menuitemcheckbox'
};

export const Radio: StoryObj = { render: Template.bind({}) };
Radio.args = {
  ...Default.args,
  role: 'menuitemradio'
};
