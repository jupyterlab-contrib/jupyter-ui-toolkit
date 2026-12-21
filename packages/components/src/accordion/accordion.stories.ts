// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.
import type { Meta, StoryObj, StoryFn } from '@storybook/html-vite';

export default {
  title: 'Components/Accordion',

  parameters: {
    controls: {
      disabled: true
    },
    actions: {
      disabled: true
    }
  }
} as Meta;

const Template: StoryFn = (args, context): string => {
  return `
  <jp-accordion ${args.expandMode ? `expand-mode="${args.expandMode}"` : ''}>
      <jp-accordion-item expanded>
          <span slot="heading">Panel one</span>
          Panel one content
      </jp-accordion-item>
      <jp-accordion-item>
          <span slot="heading">Panel two</span>
          Panel two content
      </jp-accordion-item>
      <jp-accordion-item expanded>
          <span slot="heading">Panel three</span>
          Panel three content
      </jp-accordion-item>
  </jp-accordion>`;
};

export const Default: StoryObj = { render: Template.bind({}) };
Default.args = {};

export const SingleExpandMode: StoryObj = { render: Template.bind({}) };
SingleExpandMode.args = {
  expandMode: 'single'
};
