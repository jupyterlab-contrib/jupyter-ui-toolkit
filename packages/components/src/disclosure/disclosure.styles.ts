// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import {
  accentFillActive,
  accentFillHover,
  accentFillRest,
  accentForegroundActive,
  accentForegroundHover,
  accentForegroundRest,
  bodyFont,
  controlCornerRadius,
  foregroundOnAccentActive,
  foregroundOnAccentHover,
  foregroundOnAccentRest,
  strokeWidth,
  typeRampBaseFontSize
} from '../design-tokens.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Styles for Disclosure
 * @public
 */
export const disclosureStyles = css`
  .disclosure {
    transition: height 0.35s;
  }

  .disclosure .invoker::-webkit-details-marker {
    display: none;
  }

  .disclosure .invoker {
    list-style-type: none;
  }

  :host([appearance='accent']) .invoker {
    background: ${t(accentFillRest)};
    color: ${t(foregroundOnAccentRest)};
    font-family: ${t(bodyFont)};
    font-size: ${t(typeRampBaseFontSize)};
    border-radius: calc(${t(controlCornerRadius)} * 1px);
    outline: none;
    cursor: pointer;
    margin: 16px 0;
    padding: 12px;
    max-width: max-content;
  }

  :host([appearance='accent']) .invoker:active {
    background: ${t(accentFillActive)};
    color: ${t(foregroundOnAccentActive)};
  }

  :host([appearance='accent']) .invoker:hover {
    background: ${t(accentFillHover)};
    color: ${t(foregroundOnAccentHover)};
  }

  :host([appearance='lightweight']) .invoker {
    background: transparent;
    color: ${t(accentForegroundRest)};
    border-bottom: calc(${t(strokeWidth)} * 1px) solid
      ${t(accentForegroundRest)};
    cursor: pointer;
    width: max-content;
    margin: 16px 0;
  }

  :host([appearance='lightweight']) .invoker:active {
    border-bottom-color: ${t(accentForegroundActive)};
  }

  :host([appearance='lightweight']) .invoker:hover {
    border-bottom-color: ${t(accentForegroundHover)};
  }

  .disclosure[open] .invoker ~ * {
    animation: fadeIn 0.5s ease-in-out;
  }

  @keyframes fadeIn {
    0% {
      opacity: 0;
    }
    100% {
      opacity: 1;
    }
  }
`;
