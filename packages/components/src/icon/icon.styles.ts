// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import { heightNumber } from '../styles-lit/index.js';

/**
 * Styles for Icon
 * @public
 */
export const iconStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: inline-block;
    inline-size: ${heightNumber};
    block-size: ${heightNumber};
  }

  :host svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`;
