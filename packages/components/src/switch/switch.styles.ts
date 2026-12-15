// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import {
  accentFillActive,
  accentFillFocus,
  accentFillHover,
  accentFillRest,
  bodyFont,
  controlCornerRadius,
  designUnit,
  disabledOpacity,
  errorFillActive,
  errorFillFocus,
  errorFillHover,
  errorFillRest,
  focusStrokeWidth,
  foregroundOnAccentActive,
  foregroundOnAccentHover,
  foregroundOnAccentRest,
  neutralFillInputActive,
  neutralFillInputHover,
  neutralFillInputRest,
  neutralForegroundRest,
  neutralStrokeActive,
  neutralStrokeHover,
  neutralStrokeRest,
  strokeWidth,
  typeRampBaseFontSize,
  typeRampBaseLineHeight
} from '../design-tokens.js';
import { heightNumber } from '../styles-lit/index.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Styles for Switch
 * @public
 */
export const switchStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: inline-flex;
    align-items: center;
    outline: none;
    font-family: ${t(bodyFont)};
    margin: calc(${t(designUnit)} * 1px) 0;
    /*
       * Chromium likes to select label text or the default slot when
       * the checkbox is clicked. Maybe there is a better solution here?
       */
    user-select: none;
  }

  :host([disabled]) {
    opacity: ${t(disabledOpacity)};
  }

  :host([disabled]) .label,
  :host([readonly]) .label,
  :host([readonly]) .switch,
  :host([disabled]) .switch {
    cursor: not-allowed;
  }

  .switch {
    position: relative;
    outline: none;
    box-sizing: border-box;
    width: calc(${heightNumber} * 1px);
    height: calc((${heightNumber} / 2 + ${t(designUnit)}) * 1px);
    background: ${t(neutralFillInputRest)};
    border-radius: calc(${t(controlCornerRadius)} * 1px);
    border: calc(${t(strokeWidth)} * 1px) solid ${t(neutralStrokeRest)};
  }

  :host([aria-invalid='true']) .switch {
    border-color: ${t(errorFillRest)};
  }

  .switch:hover {
    background: ${t(neutralFillInputHover)};
    border-color: ${t(neutralStrokeHover)};
    cursor: pointer;
  }

  :host([disabled]) .switch:hover,
  :host([readonly]) .switch:hover {
    background: ${t(neutralFillInputHover)};
    border-color: ${t(neutralStrokeHover)};
    cursor: not-allowed;
  }

  :host([aria-invalid='true'][disabled]) .switch:hover,
  :host([aria-invalid='true'][readonly]) .switch:hover {
    border-color: ${t(errorFillHover)};
  }

  :host(:not([disabled])) .switch:active {
    background: ${t(neutralFillInputActive)};
    border-color: ${t(neutralStrokeActive)};
  }

  :host([aria-invalid='true']:not([disabled])) .switch:active {
    border-color: ${t(errorFillActive)};
  }

  :host(:focus-visible) .switch {
    outline-offset: 2px;
    outline: solid calc(${t(focusStrokeWidth)} * 1px) ${t(accentFillFocus)};
  }

  :host([aria-invalid='true']:focus-visible) .switch {
    outline-color: ${t(errorFillFocus)};
  }

  .checked-indicator {
    position: absolute;
    top: 5px;
    bottom: 5px;
    background: ${t(neutralForegroundRest)};
    border-radius: calc(${t(controlCornerRadius)} * 1px);
    transition: all 0.2s ease-in-out;
  }

  .status-message {
    color: ${t(neutralForegroundRest)};
    cursor: pointer;
    font-size: ${t(typeRampBaseFontSize)};
    line-height: ${t(typeRampBaseLineHeight)};
  }

  :host([disabled]) .status-message,
  :host([readonly]) .status-message {
    cursor: not-allowed;
  }

  .label {
    color: ${t(neutralForegroundRest)};
    margin-inline-end: calc(${t(designUnit)} * 2px + 2px);
    font-size: ${t(typeRampBaseFontSize)};
    line-height: ${t(typeRampBaseLineHeight)};
    cursor: pointer;
  }

  .label__hidden {
    display: none;
    visibility: hidden;
  }

  ::slotted([slot='checked-message']),
  ::slotted([slot='unchecked-message']) {
    margin-inline-start: calc(${t(designUnit)} * 2px + 2px);
  }

  :host([aria-checked='true']) .checked-indicator {
    background: ${t(foregroundOnAccentRest)};
  }

  :host([aria-checked='true']) .switch {
    background: ${t(accentFillRest)};
    border-color: ${t(accentFillRest)};
  }

  :host([aria-checked='true']:not([disabled])) .switch:hover {
    background: ${t(accentFillHover)};
    border-color: ${t(accentFillHover)};
  }

  :host([aria-invalid='true'][aria-checked='true']) .switch {
    background-color: ${t(errorFillRest)};
    border-color: ${t(errorFillRest)};
  }

  :host([aria-invalid='true'][aria-checked='true']:not([disabled]))
    .switch:hover {
    background-color: ${t(errorFillHover)};
    border-color: ${t(errorFillHover)};
  }

  :host([aria-checked='true']:not([disabled]))
    .switch:hover
    .checked-indicator {
    background: ${t(foregroundOnAccentHover)};
  }

  :host([aria-checked='true']:not([disabled])) .switch:active {
    background: ${t(accentFillActive)};
    border-color: ${t(accentFillActive)};
  }

  :host([aria-invalid='true'][aria-checked='true']:not([disabled]))
    .switch:active {
    background-color: ${t(errorFillActive)};
    border-color: ${t(errorFillActive)};
  }

  :host([aria-checked='true']:not([disabled]))
    .switch:active
    .checked-indicator {
    background: ${t(foregroundOnAccentActive)};
  }

  :host([aria-checked='true']:focus-visible:not([disabled])) .switch {
    outline: solid calc(${t(focusStrokeWidth)} * 1px) ${t(accentFillFocus)};
  }

  :host(
      [aria-invalid='true'][aria-checked='true']:focus-visible:not([disabled])
    )
    .switch {
    outline-color: ${t(errorFillFocus)};
  }

  .unchecked-message {
    display: block;
  }

  .checked-message {
    display: none;
  }

  :host([aria-checked='true']) .unchecked-message {
    display: none;
  }

  :host([aria-checked='true']) .checked-message {
    display: block;
  }

  .checked-indicator {
    inset-inline-start: 5px;
    inset-inline-end: calc(((${heightNumber} / 2) + 1) * 1px);
  }

  :host([aria-checked='true']) .checked-indicator {
    inset-inline-start: calc(((${heightNumber} / 2) + 1) * 1px);
    inset-inline-end: 5px;
  }

  @media (forced-colors: active) {
    .checked-indicator,
    :host(:not([disabled])) .switch:active .checked-indicator {
      forced-color-adjust: none;
      background: FieldText;
    }
    .switch {
      forced-color-adjust: none;
      background: Field;
      border-color: FieldText;
    }
    :host([aria-invalid='true']) .switch {
      border-style: dashed;
    }
    :host(:not([disabled])) .switch:hover {
      background: HighlightText;
      border-color: Highlight;
    }
    :host([aria-checked='true']) .switch {
      background: Highlight;
      border-color: Highlight;
    }
    :host([aria-checked='true']:not([disabled])) .switch:hover,
    :host(:not([disabled])) .switch:active {
      background: HighlightText;
      border-color: Highlight;
    }
    :host([aria-checked='true']) .checked-indicator {
      background: HighlightText;
    }
    :host([aria-checked='true']:not([disabled]))
      .switch:hover
      .checked-indicator {
      background: Highlight;
    }
    :host([disabled]) {
      opacity: 1;
    }
    :host(:focus-visible) .switch {
      border-color: Highlight;
      outline-offset: 2px;
      outline: solid calc(${t(focusStrokeWidth)} * 1px) FieldText;
    }
    :host([aria-checked='true']:focus-visible:not([disabled])) .switch {
      outline: solid calc(${t(focusStrokeWidth)} * 1px) FieldText;
    }
    :host([disabled]) .checked-indicator {
      background: GrayText;
    }
    :host([disabled]) .switch {
      background: Field;
      border-color: GrayText;
    }
  }
`;
