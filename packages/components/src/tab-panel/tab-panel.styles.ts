// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import {
  density,
  designUnit,
  typeRampBaseFontSize,
  typeRampBaseLineHeight
} from '../design-tokens.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Styles for Tab Panel
 * @public
 */
export const tabPanelStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: block;
    box-sizing: border-box;
    font-size: ${t(typeRampBaseFontSize)};
    line-height: ${t(typeRampBaseLineHeight)};
    padding: 0 calc((6 + (${t(designUnit)} * 2 * ${t(density)})) * 1px);
  }
`;
