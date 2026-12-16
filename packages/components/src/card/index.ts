// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html, LitElement } from 'lit';
import { composedParent, DesignToken } from '@microsoft/fast-foundation';
import { Swatch } from '../color/swatch.js';
import { fillColor, neutralFillLayerRecipe } from '../design-tokens.js';
import { cardStyles as styles } from './card.styles.js';
import { litRegistry } from '../utilities/lit/index.js';

/**
 * Card class
 *
 * The fill color of the card is computed from the fill color of its parent,
 * using the neutral fill layer recipe.
 *
 * @slot - The default slot for the card content
 *
 * @public
 * @tagname jp-card
 */
class JupyterCard extends LitElement {
  static styles = styles;

  connectedCallback(): void {
    super.connectedCallback();

    // The design token system manages the connection of the FAST elements
    // only; it must be notified for other elements. This does nothing on the
    // first connection, as no token value is set yet for the card.
    DesignToken.notifyConnection(this);

    const parent = composedParent(this);

    if (parent) {
      fillColor.setValueFor(
        this,
        (target: HTMLElement): Swatch =>
          neutralFillLayerRecipe
            .getValueFor(target)
            .evaluate(target, fillColor.getValueFor(parent))
      );
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    DesignToken.notifyDisconnection(this);
  }

  protected render(): unknown {
    return html`<slot></slot>`;
  }
}

/**
 * A function that returns a {@link Card} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-card>`
 */
export const jpCard = litRegistry('card', JupyterCard);

export { JupyterCard as Card, styles as cardStyles };
