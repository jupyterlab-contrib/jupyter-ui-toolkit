// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement } from 'lit';
import { tabPanelStyles as styles } from './tab-panel.styles.js';
import { litRegistry } from '../utilities/lit/index.js';

/**
 * Tab panel class
 *
 * The panel is assigned to the `tabpanel` slot of its parent tabs element.
 *
 * @slot - The default slot for the tab panel content
 *
 * @public
 * @tagname jp-tab-panel
 */
class JupyterTabPanel extends LitElement {
  static styles = styles;

  connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('slot', 'tabpanel');
    this.setAttribute('role', 'tabpanel');
  }

  protected render(): unknown {
    return html`<slot></slot>`;
  }
}

/**
 * A function that returns a {@link TabPanel} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-tab-panel>`
 */
export const jpTabPanel = litRegistry('tab-panel', JupyterTabPanel);

export { JupyterTabPanel as TabPanel, styles as tabPanelStyles };
