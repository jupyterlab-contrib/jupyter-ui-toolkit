// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { badgeStyles as styles } from './badge.styles.js';
import { litRegistry } from '../utilities/lit/index.js';

/**
 * Badge class
 *
 * @slot - The default slot for the badge
 * @csspart control - The element representing the badge, which wraps the default slot
 *
 * @public
 * @tagname jp-badge
 */
class JupyterBadge extends LitElement {
  static styles = styles;

  /**
   * Name of the background color; the color is read from the CSS
   * variable `--badge-fill-<fill>`.
   *
   * @public
   * @remarks
   * HTML Attribute: fill
   */
  @property({ reflect: true })
  fill: string;

  /**
   * Name of the text color; the color is read from the CSS
   * variable `--badge-color-<color>`.
   *
   * @public
   * @remarks
   * HTML Attribute: color
   */
  @property({ reflect: true })
  color: string;

  /**
   * Whether the badge is circular or not.
   *
   * @public
   * @remarks
   * HTML Attribute: circular
   */
  @property({ type: Boolean, reflect: true })
  circular: boolean;

  /**
   * Generate the inline style of the badge from the fill and color.
   *
   * @public
   */
  generateBadgeStyle = (): string | undefined => {
    if (!this.fill && !this.color) {
      return;
    }
    const fill = `background-color: var(--badge-fill-${this.fill});`;
    const color = `color: var(--badge-color-${this.color});`;
    if (this.fill && !this.color) {
      return fill;
    } else if (this.color && !this.fill) {
      return color;
    } else {
      return `${color} ${fill}`;
    }
  };

  protected render(): unknown {
    return html`<div
      class="control"
      part="control"
      style=${ifDefined(this.generateBadgeStyle())}
    >
      <slot></slot>
    </div>`;
  }
}

/**
 * A function that returns a {@link Badge} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-badge>`
 */
export const jpBadge = litRegistry('badge', JupyterBadge);

export { JupyterBadge as Badge };

export { styles as badgeStyles };
