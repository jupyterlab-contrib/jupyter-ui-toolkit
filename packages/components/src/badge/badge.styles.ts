// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import {
  bodyFont,
  controlCornerRadius,
  designUnit,
  neutralFillRest,
  neutralForegroundRest,
  strokeWidth,
  typeRampMinus1FontSize,
  typeRampMinus1LineHeight
} from '../design-tokens.js';
import { heightNumber } from '../styles-lit/index.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Styles for Badge
 * @public
 */
export const badgeStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: inline-block;
    box-sizing: border-box;
    font-family: ${t(bodyFont)};
    font-size: ${t(typeRampMinus1FontSize)};
    line-height: ${t(typeRampMinus1LineHeight)};
  }

  .control {
    border-radius: calc(${t(controlCornerRadius)} * 1px);
    padding: calc(((${t(designUnit)} * 0.5) - ${t(strokeWidth)}) * 1px)
      calc((${t(designUnit)} - ${t(strokeWidth)}) * 1px);
    color: ${t(neutralForegroundRest)};
    font-weight: 600;
    border: calc(${t(strokeWidth)} * 1px) solid transparent;
    background-color: ${t(neutralFillRest)};
  }

  .control[style] {
    font-weight: 400;
  }

  :host([circular]) .control {
    border-radius: 100px;
    padding: 0 calc(${t(designUnit)} * 1px);
    height: calc((${heightNumber} - (${t(designUnit)} * 3)) * 1px);
    min-width: calc((${heightNumber} - (${t(designUnit)} * 3)) * 1px);
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }
`;
