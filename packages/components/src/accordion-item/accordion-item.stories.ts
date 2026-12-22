// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.
import type { StoryFn, Meta, StoryObj } from '@storybook/html-vite';
import { jpAccordionItem } from './index.js';

export default {
  title: 'Components/Accordion Item',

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
  return `<jp-accordion-item>
      Accordion one content<div slot="heading">Accordion one</div>
    </jp-accordion-item>`;
};

export const Default: StoryObj = { render: Template.bind({}) };
Default.args = {};

/**
 * The icons can be customized when registering the element, here with the
 * `custom` prefix:
 *
 * ```ts
 * provideJupyterDesignSystem()
 *   .withPrefix('custom')
 *   .register(jpAccordionItem({ collapsedIcon: '+', expandedIcon: '−' }));
 * ```
 */
export const WithCustomIcons: StoryObj = {
  render: (): string => {
    jpAccordionItem({ collapsedIcon: '+', expandedIcon: '−' }).register(
      undefined,
      { elementPrefix: 'custom' }
    );
    return `<custom-accordion-item>
      Accordion one content<div slot="heading">Accordion one</div>
    </custom-accordion-item>`;
  }
};
