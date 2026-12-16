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
 * Styles for Radio
 * @public
 */
export const radioStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: inline-flex;
    --input-size: calc((${heightNumber} / 2) + ${t(designUnit)});
    align-items: center;
    outline: none;
    margin: calc(${t(designUnit)} * 1px) 0;
    /* Chromium likes to select label text or the default slot when
                the radio is clicked. Maybe there is a better solution here? */
    user-select: none;
    position: relative;
    flex-direction: row;
    transition: all 0.2s ease-in-out;
  }

  .control {
    position: relative;
    width: calc((${heightNumber} / 2 + ${t(designUnit)}) * 1px);
    height: calc((${heightNumber} / 2 + ${t(designUnit)}) * 1px);
    box-sizing: border-box;
    border-radius: 999px;
    border: calc(${t(strokeWidth)} * 1px) solid ${t(neutralStrokeRest)};
    background: ${t(neutralFillInputRest)};
    outline: none;
    cursor: pointer;
  }

  :host([aria-invalid='true']) .control {
    border-color: ${t(errorFillRest)};
  }

  .label {
    font-family: ${t(bodyFont)};
    color: ${t(neutralForegroundRest)};
    padding-inline-start: calc(${t(designUnit)} * 2px + 2px);
    margin-inline-end: calc(${t(designUnit)} * 2px + 2px);
    cursor: pointer;
    font-size: ${t(typeRampBaseFontSize)};
    line-height: ${t(typeRampBaseLineHeight)};
  }

  .label__hidden {
    display: none;
    visibility: hidden;
  }

  .control,
  .checked-indicator {
    flex-shrink: 0;
  }

  .checked-indicator {
    position: absolute;
    top: 5px;
    left: 5px;
    right: 5px;
    bottom: 5px;
    border-radius: 999px;
    display: inline-block;
    background: ${t(foregroundOnAccentRest)};
    fill: ${t(foregroundOnAccentRest)};
    opacity: 0;
    pointer-events: none;
  }

  :host(:not([disabled])) .control:hover {
    background: ${t(neutralFillInputHover)};
    border-color: ${t(neutralStrokeHover)};
  }

  :host([aria-invalid='true']:not([disabled])) .control:hover {
    border-color: ${t(errorFillHover)};
  }

  :host(:not([disabled])) .control:active {
    background: ${t(neutralFillInputActive)};
    border-color: ${t(neutralStrokeActive)};
  }

  :host([aria-invalid='true']:not([disabled])) .control:active {
    border-color: ${t(errorFillActive)};
  }

  :host(:focus-visible) .control {
    outline: solid calc(${t(focusStrokeWidth)} * 1px) ${t(accentFillFocus)};
  }

  :host([aria-invalid='true']:focus-visible) .control {
    outline-color: ${t(errorFillFocus)};
  }

  :host([aria-checked='true']) .control {
    background: ${t(accentFillRest)};
    border: calc(${t(strokeWidth)} * 1px) solid ${t(accentFillRest)};
  }

  :host([aria-invalid='true'][aria-checked='true']) .control {
    background-color: ${t(errorFillRest)};
    border-color: ${t(errorFillRest)};
  }

  :host([aria-checked='true']:not([disabled])) .control:hover {
    background: ${t(accentFillHover)};
    border: calc(${t(strokeWidth)} * 1px) solid ${t(accentFillHover)};
  }

  :host([aria-invalid='true'][aria-checked='true']:not([disabled]))
    .control:hover {
    background-color: ${t(errorFillHover)};
    border-color: ${t(errorFillHover)};
  }

  :host([aria-checked='true']:not([disabled]))
    .control:hover
    .checked-indicator {
    background: ${t(foregroundOnAccentHover)};
    fill: ${t(foregroundOnAccentHover)};
  }

  :host([aria-checked='true']:not([disabled])) .control:active {
    background: ${t(accentFillActive)};
    border: calc(${t(strokeWidth)} * 1px) solid ${t(accentFillActive)};
  }

  :host([aria-invalid='true'][aria-checked='true']:not([disabled]))
    .control:active {
    background-color: ${t(errorFillActive)};
    border-color: ${t(errorFillActive)};
  }

  :host([aria-checked='true']:not([disabled]))
    .control:active
    .checked-indicator {
    background: ${t(foregroundOnAccentActive)};
    fill: ${t(foregroundOnAccentActive)};
  }

  :host([aria-checked='true']:focus-visible:not([disabled])) .control {
    outline-offset: 2px;
    outline: solid calc(${t(focusStrokeWidth)} * 1px) ${t(accentFillFocus)};
  }

  :host(
      [aria-invalid='true'][aria-checked='true']:focus-visible:not([disabled])
    )
    .control {
    outline-color: ${t(errorFillFocus)};
  }

  :host([disabled]) .label,
  :host([readonly]) .label,
  :host([readonly]) .control,
  :host([disabled]) .control {
    cursor: not-allowed;
  }

  :host([aria-checked='true']) .checked-indicator {
    opacity: 1;
  }

  :host([disabled]) {
    opacity: ${t(disabledOpacity)};
  }

  @media (forced-colors: active) {
    .control,
    :host([aria-checked='true']:not([disabled])) .control {
      forced-color-adjust: none;
      border-color: FieldText;
      background: Field;
    }
    :host([aria-invalid='true']) {
      border-style: dashed;
    }
    :host(:not([disabled])) .control:hover {
      border-color: Highlight;
      background: Field;
    }
    :host([aria-checked='true']:not([disabled])) .control:hover,
    :host([aria-checked='true']:not([disabled])) .control:active {
      border-color: Highlight;
      background: Highlight;
    }
    :host([aria-checked='true']) .checked-indicator {
      background: Highlight;
      fill: Highlight;
    }
    :host([aria-checked='true']:not([disabled]))
      .control:hover
      .checked-indicator,
    :host([aria-checked='true']:not([disabled]))
      .control:active
      .checked-indicator {
      background: HighlightText;
      fill: HighlightText;
    }
    :host(:focus-visible) .control {
      border-color: Highlight;
      outline-offset: 2px;
      outline: solid calc(${t(focusStrokeWidth)} * 1px) FieldText;
    }
    :host([aria-checked='true']:focus-visible:not([disabled])) .control {
      border-color: Highlight;
      outline: solid calc(${t(focusStrokeWidth)} * 1px) FieldText;
    }
    :host([disabled]) {
      forced-color-adjust: none;
      opacity: 1;
    }
    :host([disabled]) .label {
      color: GrayText;
    }
    :host([disabled]) .control,
    :host([aria-checked='true'][disabled]) .control:hover,
    .control:active {
      background: Field;
      border-color: GrayText;
    }
    :host([disabled]) .checked-indicator,
    :host([aria-checked='true'][disabled]) .control:hover .checked-indicator {
      fill: GrayText;
      background: GrayText;
    }
  }
`;
