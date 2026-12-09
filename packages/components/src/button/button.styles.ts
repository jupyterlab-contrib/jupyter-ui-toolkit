// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import {
  accentFillRest,
  accentForegroundRest,
  disabledOpacity,
  errorFillRest,
  neutralFillRest
} from '../design-tokens.js';
import {
  AccentButtonStyles,
  BaseButtonStyles,
  ErrorButtonStyles,
  LightweightButtonStyles,
  OutlineButtonStyles,
  StealthButtonStyles
} from '../styles-lit/index.js';
import { cssToken as t } from '../utilities/lit/index.js';

// The shared button patterns are in `styles-lit/patterns/button.ts`; this file
// only contains the rules specific to the button (disabled state).
// The order of the stylesheets follows the FAST implementation.

const disabledStyles = css`
  :host([disabled]),
  :host([disabled]:hover),
  :host([disabled]:active) {
    opacity: ${t(disabledOpacity)};
    background-color: ${t(neutralFillRest)};
    cursor: not-allowed;
  }

  @media (forced-colors: active) {
    :host([disabled]),
    :host([disabled]) .control,
    :host([disabled]:hover),
    :host([disabled]:active) {
      forced-color-adjust: none;
      background-color: ButtonFace;
      outline-color: GrayText;
      color: GrayText;
      cursor: not-allowed;
      opacity: 1;
    }
  }
`;

const accentDisabledStyles = css`
  :host([appearance='accent'][disabled]),
  :host([appearance='accent'][disabled]:hover),
  :host([appearance='accent'][disabled]:active) {
    background: ${t(accentFillRest)};
  }

  @media (forced-colors: active) {
    :host([appearance='accent'][disabled]) .control,
    :host([appearance='accent'][disabled]) .control:hover {
      background: ButtonFace;
      border-color: GrayText;
      color: GrayText;
    }
  }
`;

const errorDisabledStyles = css`
  :host([appearance='error'][disabled]),
  :host([appearance='error'][disabled]:hover),
  :host([appearance='error'][disabled]:active) {
    background: ${t(errorFillRest)};
  }

  @media (forced-colors: active) {
    :host([appearance='error'][disabled]) .control,
    :host([appearance='error'][disabled]) .control:hover {
      background: ButtonFace;
      border-color: GrayText;
      color: GrayText;
    }
  }
`;

const lightweightDisabledStyles = css`
  :host([appearance='lightweight'][disabled]:hover),
  :host([appearance='lightweight'][disabled]:active) {
    background-color: transparent;
    color: ${t(accentForegroundRest)};
  }

  :host([appearance='lightweight'][disabled]) .content::before,
  :host([appearance='lightweight'][disabled]:hover) .content::before,
  :host([appearance='lightweight'][disabled]:active) .content::before {
    background: transparent;
  }

  @media (forced-colors: active) {
    :host([appearance='lightweight'][disabled]) .control {
      forced-color-adjust: none;
      color: GrayText;
    }

    :host([appearance='lightweight'][disabled])
      .control:hover
      .content::before {
      background: none;
    }
  }
`;

const outlineDisabledStyles = css`
  :host([appearance='outline'][disabled]),
  :host([appearance='outline'][disabled]:hover),
  :host([appearance='outline'][disabled]:active) {
    background: transparent;
    border-color: ${t(accentFillRest)};
  }

  @media (forced-colors: active) {
    :host([appearance='outline'][disabled]) .control {
      border-color: GrayText;
    }
  }
`;

const stealthDisabledStyles = css`
  @media (forced-colors: active) {
    :host([appearance='stealth'][disabled]) {
      background: ButtonFace;
    }

    :host([appearance='stealth'][disabled]) .control {
      background: ButtonFace;
      border-color: transparent;
      color: GrayText;
    }
  }
`;

/**
 * Styles for Button
 * @public
 */
export const buttonStyles = [
  disabledStyles,
  BaseButtonStyles,
  accentDisabledStyles,
  AccentButtonStyles,
  errorDisabledStyles,
  ErrorButtonStyles,
  lightweightDisabledStyles,
  LightweightButtonStyles,
  outlineDisabledStyles,
  OutlineButtonStyles,
  StealthButtonStyles,
  stealthDisabledStyles
];
