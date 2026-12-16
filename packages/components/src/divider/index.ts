// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { LitElement, PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import { dividerStyles as styles } from './divider.styles.js';
import { litRegistry } from '../utilities/lit/index.js';

/**
 * Divider roles
 * @public
 */
export type DividerRole =
  /**
   * The divider semantically separates content
   */
  | 'separator'
  /**
   * The divider has no semantic value and is for visual presentation only.
   */
  | 'presentation';

/**
 * Divider orientations
 * @public
 */
export type DividerOrientation = 'horizontal' | 'vertical';

/**
 * Divider class
 *
 * Implements the {@link https://www.w3.org/TR/wai-aria-1.1/#separator | ARIA separator } or {@link https://www.w3.org/TR/wai-aria-1.1/#presentation | ARIA presentation}.
 *
 * @public
 * @tagname jp-divider
 */
class JupyterDivider extends LitElement {
  static styles = styles;

  /**
   * The role of the element.
   *
   * @public
   * @remarks
   * HTML Attribute: role
   */
  @property({ reflect: true })
  role: DividerRole = 'separator';

  /**
   * The orientation of the divider.
   *
   * @public
   * @remarks
   * HTML Attribute: orientation
   */
  @property({ reflect: true })
  orientation: DividerOrientation = 'horizontal';

  protected render(): unknown {
    return null;
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (changedProperties.has('orientation')) {
      this.setAttribute('aria-orientation', this.orientation);
    }
  }
}

/**
 * A function that returns a {@link Divider} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-divider>`
 */
export const jpDivider = litRegistry('divider', JupyterDivider);

export { JupyterDivider as Divider, styles as dividerStyles };
