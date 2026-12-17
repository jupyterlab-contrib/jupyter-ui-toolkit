// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.
import type { StoryFn, Meta, StoryObj } from '@storybook/html-vite';
import { getFaIcon } from '../utilities/storybook/index.js';
import { jpBreadcrumbItem } from './index.js';

export default {
  title: 'Components/Breadcrumb Item',
  argTypes: {
    href: { control: 'boolean' },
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
  return `<jp-breadcrumb-item 
    ${args.href ? 'href="#"' : ''}
    >
      ${args.startIcon ? getFaIcon('folder', 'start') : ''}
      Breadcrumb item
      ${args.endIcon ? getFaIcon('robot', 'end') : ''}
    </jp-breadcrumb-item>`;
};

export const Default: StoryObj = { render: Template.bind({}) };
Default.args = {
  href: true,
  startIcon: false,
  endIcon: false
};

export const WithoutHref: StoryObj = { render: Template.bind({}) };
WithoutHref.args = {
  ...Default.args,
  href: false
};

export const WithStartIcon: StoryObj = { render: Template.bind({}) };
WithStartIcon.args = {
  ...Default.args,
  startIcon: true
};

export const WithEndIcon: StoryObj = { render: Template.bind({}) };
WithEndIcon.args = {
  ...Default.args,
  endIcon: true
};

/**
 * The separator can be customized when registering the element, here with
 * the `custom` prefix:
 *
 * ```ts
 * provideJupyterDesignSystem()
 *   .withPrefix('custom')
 *   .register(jpBreadcrumbItem({ separator: '>' }));
 * ```
 */
export const WithCustomSeparator: StoryObj = {
  render: (args): string => {
    jpBreadcrumbItem({ separator: '>' }).register(undefined, {
      elementPrefix: 'custom'
    });
    return `<custom-breadcrumb-item ${args.href ? 'href="#"' : ''}>
      Breadcrumb item
    </custom-breadcrumb-item>`;
  }
};
WithCustomSeparator.args = {
  ...Default.args
};
