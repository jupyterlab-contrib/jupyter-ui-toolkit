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
 * Styles for Checkbox
 * @public
 */
export const checkboxStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: inline-flex;
    align-items: center;
    outline: none;
    margin: calc(${t(designUnit)} * 1px) 0;
    /* Chromium likes to select label text or the default slot when the checkbox is
            clicked. Maybe there is a better solution here? */
    user-select: none;
  }

  .control {
    position: relative;
    width: calc((${heightNumber} / 2 + ${t(designUnit)}) * 1px);
    height: calc((${heightNumber} / 2 + ${t(designUnit)}) * 1px);
    box-sizing: border-box;
    border-radius: calc(${t(controlCornerRadius)} * 1px);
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
    /* Need to discuss with Brian how HorizontalSpacingNumber can work.
            https://github.com/microsoft/fast/issues/2766 */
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

  .checked-indicator {
    width: 100%;
    height: 100%;
    display: block;
    fill: ${t(foregroundOnAccentRest)};
    opacity: 0;
    pointer-events: none;
  }

  .indeterminate-indicator {
    border-radius: calc(${t(controlCornerRadius)} * 1px);
    background: ${t(foregroundOnAccentRest)};
    position: absolute;
    top: 50%;
    left: 50%;
    width: 50%;
    height: 50%;
    transform: translate(-50%, -50%);
    opacity: 0;
  }

  :host(:not([disabled])) .control:hover {
    background: ${t(neutralFillInputHover)};
    border-color: ${t(neutralStrokeHover)};
  }

  :host(:not([disabled])) .control:active {
    background: ${t(neutralFillInputActive)};
    border-color: ${t(neutralStrokeActive)};
  }

  :host([aria-invalid='true']:not([disabled])) .control:hover {
    border-color: ${t(errorFillHover)};
  }

  :host([aria-invalid='true']:not([disabled])) .control:active {
    border-color: ${t(errorFillActive)};
  }

  :host(:focus-visible) .control {
    outline: calc(${t(focusStrokeWidth)} * 1px) solid ${t(accentFillFocus)};
    outline-offset: 2px;
  }

  :host([aria-invalid='true']:focus-visible) .control {
    outline-color: ${t(errorFillFocus)};
  }

  :host([aria-checked='true']) .control {
    background: ${t(accentFillRest)};
    border: calc(${t(strokeWidth)} * 1px) solid ${t(accentFillRest)};
  }

  :host([aria-checked='true']:not([disabled])) .control:hover {
    background: ${t(accentFillHover)};
    border: calc(${t(strokeWidth)} * 1px) solid ${t(accentFillHover)};
  }

  :host([aria-invalid='true'][aria-checked='true']) .control {
    background-color: ${t(errorFillRest)};
    border-color: ${t(errorFillRest)};
  }

  :host([aria-invalid='true'][aria-checked='true']:not([disabled]))
    .control:hover {
    background-color: ${t(errorFillHover)};
    border-color: ${t(errorFillHover)};
  }

  :host([aria-checked='true']:not([disabled]))
    .control:hover
    .checked-indicator {
    fill: ${t(foregroundOnAccentHover)};
  }

  :host([aria-checked='true']:not([disabled]))
    .control:hover
    .indeterminate-indicator {
    background: ${t(foregroundOnAccentHover)};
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
    fill: ${t(foregroundOnAccentActive)};
  }

  :host([aria-checked='true']:not([disabled]))
    .control:active
    .indeterminate-indicator {
    background: ${t(foregroundOnAccentActive)};
  }

  :host([aria-checked='true']:focus-visible:not([disabled])) .control {
    outline: calc(${t(focusStrokeWidth)} * 1px) solid ${t(accentFillFocus)};
    outline-offset: 2px;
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

  :host([aria-checked='true']:not(.indeterminate)) .checked-indicator,
  :host(.indeterminate) .indeterminate-indicator {
    opacity: 1;
  }

  :host([disabled]) {
    opacity: ${t(disabledOpacity)};
  }

  @media (forced-colors: active) {
    .control {
      forced-color-adjust: none;
      border-color: FieldText;
      background: Field;
    }
    :host([aria-invalid='true']) .control {
      border-style: dashed;
    }
    .checked-indicator {
      fill: FieldText;
    }
    .indeterminate-indicator {
      background: FieldText;
    }
    :host(:not([disabled])) .control:hover,
    .control:active {
      border-color: Highlight;
      background: Field;
    }
    :host(:focus-visible) .control {
      outline: calc(${t(focusStrokeWidth)} * 1px) solid FieldText;
      outline-offset: 2px;
    }
    :host([aria-checked='true']:focus-visible:not([disabled])) .control {
      outline: calc(${t(focusStrokeWidth)} * 1px) solid FieldText;
      outline-offset: 2px;
    }
    :host([aria-checked='true']) .control {
      background: Highlight;
      border-color: Highlight;
    }
    :host([aria-checked='true']:not([disabled])) .control:hover,
    .control:active {
      border-color: Highlight;
      background: HighlightText;
    }
    :host([aria-checked='true']) .checked-indicator {
      fill: HighlightText;
    }
    :host([aria-checked='true']:not([disabled]))
      .control:hover
      .checked-indicator {
      fill: Highlight;
    }
    :host([aria-checked='true']) .indeterminate-indicator {
      background: HighlightText;
    }
    :host([aria-checked='true']) .control:hover .indeterminate-indicator {
      background: Highlight;
    }
    :host([disabled]) {
      opacity: 1;
    }
    :host([disabled]) .control {
      forced-color-adjust: none;
      border-color: GrayText;
      background: Field;
    }
    :host([disabled]) .indeterminate-indicator,
    :host([aria-checked='true'][disabled])
      .control:hover
      .indeterminate-indicator {
      forced-color-adjust: none;
      background: GrayText;
    }
    :host([disabled]) .checked-indicator,
    :host([aria-checked='true'][disabled]) .control:hover .checked-indicator {
      forced-color-adjust: none;
      fill: GrayText;
    }
  }
`;
