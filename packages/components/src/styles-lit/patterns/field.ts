// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

// Lit version of `styles/patterns/field.ts`.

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
} from '../../design-tokens.js';
import { cssToken as t } from '../../utilities/lit/index.js';
import { heightNumber } from '../size.js';

/**
 * @internal
 */
export const BaseFieldStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: inline-block;
    font-family: ${t(bodyFont)};
    outline: none;
    user-select: none;
    /* Ensure to display focus highlight */
    margin: calc((${t(focusStrokeWidth)} - ${t(strokeWidth)}) * 1px);
  }

  .root {
    box-sizing: border-box;
    position: relative;
    display: flex;
    flex-direction: row;
    color: ${t(neutralForegroundRest)};
    background: ${t(neutralFillInputRest)};
    border-radius: calc(${t(controlCornerRadius)} * 1px);
    border: calc(${t(strokeWidth)} * 1px) solid ${t(neutralFillStrongRest)};
    height: calc(${heightNumber} * 1px);
  }

  :host([aria-invalid='true']) .root {
    border-color: ${t(errorFillRest)};
  }

  .control {
    -webkit-appearance: none;
    font: inherit;
    background: transparent;
    border: 0;
    color: inherit;
    height: calc(100% - 4px);
    width: 100%;
    margin-top: auto;
    margin-bottom: auto;
    border: none;
    padding: 0 calc(${t(designUnit)} * 2px + 1px);
    font-size: ${t(typeRampBaseFontSize)};
    line-height: ${t(typeRampBaseLineHeight)};
  }

  .control:placeholder-shown {
    text-overflow: ellipsis;
  }

  .control:hover,
  .control:focus-visible,
  .control:disabled,
  .control:active {
    outline: none;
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

  .start,
  .end {
    margin: auto;
    fill: currentcolor;
  }

  ::slotted(svg),
  ::slotted(jp-icon) {
    /* TODO: adaptive typography https://github.com/microsoft/fast/issues/2432 */
    width: 16px;
    height: 16px;
  }

  .start {
    margin-inline-start: 11px;
  }

  .end {
    margin-inline-end: 11px;
  }

  :host(:hover:not([disabled])) .root {
    background: ${t(neutralFillInputHover)};
    border-color: ${t(neutralFillStrongHover)};
  }

  :host([aria-invalid='true']:hover:not([disabled])) .root {
    border-color: ${t(errorFillHover)};
  }

  :host(:active:not([disabled])) .root {
    background: ${t(neutralFillInputHover)};
    border-color: ${t(neutralFillStrongActive)};
  }

  :host([aria-invalid='true']:active:not([disabled])) .root {
    border-color: ${t(errorFillActive)};
  }

  :host(:focus-within:not([disabled])) .root {
    border-color: ${t(accentFillFocus)};
    box-shadow: 0 0 0 calc((${t(focusStrokeWidth)} - ${t(strokeWidth)}) * 1px)
      ${t(accentFillFocus)};
  }

  :host([aria-invalid='true']:focus-within:not([disabled])) .root {
    border-color: ${t(errorFillFocus)};
    box-shadow: 0 0 0 calc((${t(focusStrokeWidth)} - ${t(strokeWidth)}) * 1px)
      ${t(errorFillFocus)};
  }

  :host([appearance='filled']) .root {
    background: ${t(neutralFillRest)};
  }

  :host([appearance='filled']:hover:not([disabled])) .root {
    background: ${t(neutralFillHover)};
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

  @media (forced-colors: active) {
    .root,
    :host([appearance='filled']) .root {
      forced-color-adjust: none;
      background: Field;
      border-color: FieldText;
    }
    :host([aria-invalid='true']) .root {
      border-style: dashed;
    }
    :host(:hover:not([disabled])) .root,
    :host([appearance='filled']:hover:not([disabled])) .root,
    :host([appearance='filled']:hover) .root {
      background: Field;
      border-color: Highlight;
    }
    .start,
    .end {
      fill: currentcolor;
    }
    :host([disabled]) {
      opacity: 1;
    }
    :host([disabled]) .root,
    :host([appearance='filled']:hover[disabled]) .root {
      border-color: GrayText;
      background: Field;
    }
    :host(:focus-within:enabled) .root {
      border-color: Highlight;
      box-shadow: 0 0 0 calc((${t(focusStrokeWidth)} - ${t(strokeWidth)}) * 1px)
        Highlight;
    }
    input::placeholder {
      color: GrayText;
    }
  }
`;
