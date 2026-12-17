// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import {
  accentForegroundActive,
  accentForegroundFocus,
  accentForegroundHover,
  accentForegroundRest,
  bodyFont,
  focusStrokeWidth,
  neutralForegroundRest,
  strokeWidth,
  typeRampBaseFontSize,
  typeRampBaseLineHeight
} from '../design-tokens.js';
import { heightNumber } from '../styles-lit/index.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Styles for Breadcrumb item
 * @public
 */
export const breadcrumbItemStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: inline-flex;
    background: transparent;
    box-sizing: border-box;
    font-family: ${t(bodyFont)};
    font-size: ${t(typeRampBaseFontSize)};
    fill: currentColor;
    line-height: ${t(typeRampBaseLineHeight)};
    min-width: calc(${heightNumber} * 1px);
    outline: none;
    color: ${t(neutralForegroundRest)};
  }

  .listitem {
    display: flex;
    align-items: center;
    width: max-content;
  }

  .separator {
    margin: 0 6px;
    display: flex;
  }

  .control {
    align-items: center;
    box-sizing: border-box;
    color: ${t(accentForegroundRest)};
    cursor: pointer;
    display: flex;
    fill: inherit;
    outline: none;
    text-decoration: none;
    white-space: nowrap;
  }

  .control:hover {
    color: ${t(accentForegroundHover)};
  }

  .control:active {
    color: ${t(accentForegroundActive)};
  }

  .control .content {
    position: relative;
  }

  .control .content::before {
    content: '';
    display: block;
    height: calc(${t(strokeWidth)} * 1px);
    left: 0;
    position: absolute;
    right: 0;
    top: calc(1em + 4px);
    width: 100%;
  }

  .control:hover .content::before {
    background: ${t(accentForegroundHover)};
  }

  .control:active .content::before {
    background: ${t(accentForegroundActive)};
  }

  .control:focus-visible .content::before {
    background: ${t(accentForegroundFocus)};
    height: calc(${t(focusStrokeWidth)} * 1px);
  }

  .control:not([href]) {
    color: ${t(neutralForegroundRest)};
    cursor: default;
  }

  .control:not([href]) .content::before {
    background: none;
  }

  .start,
  .end {
    display: flex;
  }

  ::slotted(svg),
  ::slotted(jp-icon) {
    /* TODO: adaptive typography https://github.com/microsoft/fast/issues/2432 */
    width: 16px;
    height: 16px;
  }

  .start {
    margin-inline-end: 6px;
  }

  .end {
    margin-inline-start: 6px;
  }

  @media (forced-colors: active) {
    .control:hover .content::before,
    .control:focus-visible .content::before {
      background: LinkText;
    }

    .start,
    .end {
      fill: ButtonText;
    }
  }
`;
