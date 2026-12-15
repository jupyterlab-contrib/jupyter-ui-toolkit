// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import { controlCornerRadius, fillColor } from '../design-tokens.js';
import { elevation } from '../styles-lit/index.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Styles for Card
 * @public
 */
export const cardStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    --elevation: 4;
    display: block;
    contain: content;
    height: var(--card-height, 100%);
    width: var(--card-width, 100%);
    box-sizing: border-box;
    background: ${t(fillColor)};
    border-radius: calc(${t(controlCornerRadius)} * 1px);
    ${elevation}
  }

  @media (forced-colors: active) {
    :host {
      forced-color-adjust: none;
      background: Canvas;
      box-shadow: 0 0 0 1px CanvasText;
    }
  }
`;
