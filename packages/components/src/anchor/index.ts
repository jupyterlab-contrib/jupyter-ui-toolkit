// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import type { ButtonAppearance } from '../button/index.js';
import { anchorStyles as styles } from './anchor.styles.js';
import { BaseAnchor } from './base-anchor.js';
import { litRegistry } from '../utilities/lit/index.js';

/**
 * Types of anchor appearance.
 * @public
 */
export type AnchorAppearance = ButtonAppearance | 'hypertext';

/**
 * Anchor class
 *
 * Based largely on the {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a | <a> element }.
 *
 * @slot start - Content which can be provided before the anchor content
 * @slot end - Content which can be provided after the anchor content
 * @slot - The default slot for anchor content
 * @csspart control - The anchor element
 * @csspart content - The element wrapping anchor content
 * @csspart start - The element wrapping the start content
 * @csspart end - The element wrapping the end content
 *
 * @public
 * @tagname jp-anchor
 */
class JupyterAnchor extends BaseAnchor {
  static styles = styles;

  /**
   * The appearance the anchor should have.
   *
   * @public
   * @remarks
   * HTML Attribute: appearance
   */
  @property({ reflect: true })
  appearance: AnchorAppearance = 'neutral';

  @state()
  private _iconOnly = false;

  protected render(): unknown {
    return this.renderAnchor(this._iconOnly ? 'icon-only' : '');
  }

  protected updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (changedProperties.has('defaultSlottedContent')) {
      this._iconOnly = this._isIconOnly();
    }
  }

  /**
   * Whether the default slot only contains an SVG element.
   */
  private _isIconOnly(): boolean {
    const slottedElements = this.defaultSlottedContent.filter(
      x => x.nodeType === Node.ELEMENT_NODE
    );
    return (
      slottedElements.length === 1 && slottedElements[0] instanceof SVGElement
    );
  }
}

/**
 * A function that returns a {@link Anchor} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-anchor>`
 *
 * {@link https://developer.mozilla.org/en-US/docs/Web/API/ShadowRoot/delegatesFocus | delegatesFocus}
 */
export const jpAnchor = litRegistry('anchor', JupyterAnchor);

export { JupyterAnchor as Anchor, styles as anchorStyles };
