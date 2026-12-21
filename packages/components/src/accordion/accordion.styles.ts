// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import {
  bodyFont,
  neutralForegroundRest,
  neutralStrokeDividerRest,
  strokeWidth,
  typeRampMinus1FontSize,
  typeRampMinus1LineHeight
} from '../design-tokens.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Styles for Accordion
 * @public
 */
export const accordionStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: flex;
    box-sizing: border-box;
    flex-direction: column;
    font-family: ${t(bodyFont)};
    font-size: ${t(typeRampMinus1FontSize)};
    line-height: ${t(typeRampMinus1LineHeight)};
    color: ${t(neutralForegroundRest)};
    border-top: calc(${t(strokeWidth)} * 1px) solid
      ${t(neutralStrokeDividerRest)};
  }
`;
