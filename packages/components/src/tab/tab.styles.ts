// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import {
  accentFillFocus,
  bodyFont,
  controlCornerRadius,
  designUnit,
  disabledOpacity,
  focusStrokeWidth,
  neutralFillActive,
  neutralFillHover,
  neutralFillRest,
  neutralFillStealthRest,
  neutralForegroundHint,
  neutralForegroundRest,
  strokeWidth,
  typeRampBaseFontSize,
  typeRampBaseLineHeight
} from '../design-tokens.js';
import { heightNumber } from '../styles-lit/index.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Styles for Tab
 * @public
 */
export const tabStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: inline-flex;
    box-sizing: border-box;
    font-family: ${t(bodyFont)};
    font-size: ${t(typeRampBaseFontSize)};
    line-height: ${t(typeRampBaseLineHeight)};
    height: calc(${heightNumber} * 1px);
    padding: calc(${t(designUnit)} * 5px) calc(${t(designUnit)} * 4px);
    color: ${t(neutralForegroundHint)};
    fill: currentcolor;
    border-radius: 0 0 calc(${t(controlCornerRadius)} * 1px)
      calc(${t(controlCornerRadius)} * 1px);
    border: calc(${t(strokeWidth)} * 1px) solid transparent;
    align-items: center;
    justify-content: center;
    grid-row: 2;
    cursor: pointer;
  }

  :host(:hover) {
    color: ${t(neutralForegroundRest)};
    fill: currentcolor;
  }

  :host(:active) {
    color: ${t(neutralForegroundRest)};
    fill: currentcolor;
  }

  :host([disabled]) {
    cursor: not-allowed;
    opacity: ${t(disabledOpacity)};
  }

  :host([disabled]:hover) {
    color: ${t(neutralForegroundHint)};
    background: ${t(neutralFillStealthRest)};
  }

  :host([aria-selected='true']) {
    background: ${t(neutralFillRest)};
    color: ${t(neutralForegroundRest)};
    fill: currentcolor;
  }

  :host([aria-selected='true']:hover) {
    background: ${t(neutralFillHover)};
    color: ${t(neutralForegroundRest)};
    fill: currentcolor;
  }

  :host([aria-selected='true']:active) {
    background: ${t(neutralFillActive)};
    color: ${t(neutralForegroundRest)};
    fill: currentcolor;
  }

  :host(:focus-visible) {
    outline: none;
    border-color: ${t(accentFillFocus)};
    box-shadow: 0 0 0 calc((${t(focusStrokeWidth)} - ${t(strokeWidth)}) * 1px)
      ${t(accentFillFocus)};
  }

  :host(:focus) {
    outline: none;
  }

  :host(.vertical) {
    justify-content: end;
    grid-column: 2;
    border-bottom-left-radius: 0;
    border-top-right-radius: calc(${t(controlCornerRadius)} * 1px);
  }

  :host(.vertical[aria-selected='true']) {
    z-index: 2;
  }

  :host(.vertical:hover) {
    color: ${t(neutralForegroundRest)};
  }

  :host(.vertical:active) {
    color: ${t(neutralForegroundRest)};
  }

  @media (forced-colors: active) {
    :host {
      forced-color-adjust: none;
      border-color: transparent;
      color: ButtonText;
      fill: currentcolor;
    }
    :host(:hover),
    :host(.vertical:hover),
    :host([aria-selected='true']:hover) {
      background: Highlight;
      color: HighlightText;
      fill: currentcolor;
    }
    :host([aria-selected='true']) {
      background: HighlightText;
      color: Highlight;
      fill: currentcolor;
    }
    :host(:focus-visible) {
      border-color: ButtonText;
      box-shadow: none;
    }
    :host([disabled]),
    :host([disabled]:hover) {
      opacity: 1;
      color: GrayText;
      background: ButtonFace;
    }
  }
`;
