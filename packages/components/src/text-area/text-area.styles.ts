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
  errorFillActive,
  errorFillFocus,
  errorFillHover,
  errorFillRest,
  focusStrokeWidth,
  neutralFillHover,
  neutralFillInputActive,
  neutralFillInputHover,
  neutralFillInputRest,
  neutralFillRest,
  neutralFillStrongActive,
  neutralFillStrongHover,
  neutralFillStrongRest,
  neutralForegroundRest,
  neutralStrokeRest,
  strokeWidth,
  typeRampBaseFontSize,
  typeRampBaseLineHeight
} from '../design-tokens.js';
import { heightNumber } from '../styles-lit/index.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Styles for Text Area
 * @public
 */
export const textAreaStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: inline-block;
    font-family: ${t(bodyFont)};
    outline: none;
    user-select: none;
  }

  .control {
    box-sizing: border-box;
    position: relative;
    color: ${t(neutralForegroundRest)};
    background: ${t(neutralFillInputRest)};
    border-radius: calc(${t(controlCornerRadius)} * 1px);
    border: calc(${t(strokeWidth)} * 1px) solid ${t(neutralFillStrongRest)};
    height: calc(${heightNumber} * 2px);
    font: inherit;
    font-size: ${t(typeRampBaseFontSize)};
    line-height: ${t(typeRampBaseLineHeight)};
    padding: calc(${t(designUnit)} * 2px + 1px);
    width: 100%;
    resize: none;
  }

  :host([aria-invalid='true']) .control {
    border-color: ${t(errorFillRest)};
  }

  .control:hover:enabled {
    background: ${t(neutralFillInputHover)};
    border-color: ${t(neutralFillStrongHover)};
  }

  :host([aria-invalid='true']) .control:hover:enabled {
    border-color: ${t(errorFillHover)};
  }

  .control:active:enabled {
    background: ${t(neutralFillInputActive)};
    border-color: ${t(neutralFillStrongActive)};
  }

  :host([aria-invalid='true']) .control:active:enabled {
    border-color: ${t(errorFillActive)};
  }

  .control:hover,
  .control:focus-visible,
  .control:disabled,
  .control:active {
    outline: none;
  }

  :host(:focus-within) .control {
    border-color: ${t(accentFillFocus)};
    box-shadow: 0 0 0 calc((${t(focusStrokeWidth)} - ${t(strokeWidth)}) * 1px)
      ${t(accentFillFocus)};
  }

  :host([aria-invalid='true']:focus-within) .control {
    border-color: ${t(errorFillFocus)};
    box-shadow: 0 0 0 calc((${t(focusStrokeWidth)} - ${t(strokeWidth)}) * 1px)
      ${t(errorFillFocus)};
  }

  :host([appearance='filled']) .control {
    background: ${t(neutralFillRest)};
  }

  :host([appearance='filled']:hover:not([disabled])) .control {
    background: ${t(neutralFillHover)};
  }

  :host([resize='both']) .control {
    resize: both;
  }

  :host([resize='horizontal']) .control {
    resize: horizontal;
  }

  :host([resize='vertical']) .control {
    resize: vertical;
  }

  .label {
    display: block;
    color: ${t(neutralForegroundRest)};
    cursor: pointer;
    font-size: ${t(typeRampBaseFontSize)};
    line-height: ${t(typeRampBaseLineHeight)};
    margin-bottom: 4px;
  }

  .label__hidden {
    display: none;
    visibility: hidden;
  }

  :host([disabled]) .label,
  :host([readonly]) .label,
  :host([readonly]) .control,
  :host([disabled]) .control {
    cursor: not-allowed;
  }
  :host([disabled]) {
    opacity: ${t(disabledOpacity)};
  }
  :host([disabled]) .control {
    border-color: ${t(neutralStrokeRest)};
  }

  :host([cols]) {
    width: initial;
  }

  :host([rows]) .control {
    height: initial;
  }

  @media (forced-colors: active) {
    :host([disabled]) {
      opacity: 1;
    }

    :host([aria-invalid='true']) .control {
      border-style: dashed;
    }
  }
`;
