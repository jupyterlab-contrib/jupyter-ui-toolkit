// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

// Lit version of `styles/patterns/button.ts`.

import { css } from 'lit';
import {
  accentFillActive,
  accentFillFocus,
  accentFillHover,
  accentFillRest,
  accentForegroundActive,
  accentForegroundHover,
  accentForegroundRest,
  bodyFont,
  controlCornerRadius,
  density,
  designUnit,
  elementScale,
  errorFillActive,
  errorFillFocus,
  errorFillHover,
  errorFillRest,
  errorForegroundActive,
  focusStrokeOuter,
  focusStrokeWidth,
  foregroundOnAccentActive,
  foregroundOnAccentHover,
  foregroundOnAccentRest,
  neutralFillActive,
  neutralFillHover,
  neutralFillRest,
  neutralFillStealthActive,
  neutralFillStealthHover,
  neutralFillStrongActive,
  neutralFillStrongFocus,
  neutralForegroundRest,
  strokeWidth,
  typeRampBaseFontSize,
  typeRampBaseLineHeight
} from '../../design-tokens.js';
import { cssToken as t } from '../../utilities/lit/index.js';
import { heightNumber } from '../size.js';

/**
 * @internal
 */
export const BaseButtonStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: inline-flex;
    font-family: ${t(bodyFont)};
    outline: none;
    font-size: ${t(typeRampBaseFontSize)};
    line-height: ${t(typeRampBaseLineHeight)};
    height: calc(${heightNumber} * 1px);
    min-width: calc(${heightNumber} * 1px);
    background-color: ${t(neutralFillRest)};
    color: ${t(neutralForegroundRest)};
    border-radius: calc(${t(controlCornerRadius)} * 1px);
    fill: currentcolor;
    cursor: pointer;
    margin: calc((${t(focusStrokeWidth)} + 2) * 1px);
  }

  .control {
    background: transparent;
    height: inherit;
    flex-grow: 1;
    box-sizing: border-box;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    padding: 0
      max(
        1px,
        calc((14 + (${t(designUnit)} * (${t(density)} + ${t(elementScale)})))) *
          1px
      );
    white-space: nowrap;
    outline: none;
    text-decoration: none;
    border: calc(${t(strokeWidth)} * 1px) solid transparent;
    color: inherit;
    border-radius: inherit;
    fill: inherit;
    cursor: inherit;
    font-family: inherit;
    font-size: inherit;
    line-height: inherit;
  }

  :host(:hover) {
    background-color: ${t(neutralFillHover)};
  }

  :host(:active) {
    background-color: ${t(neutralFillActive)};
  }

  :host([aria-pressed='true']) {
    box-shadow: inset 0px 0px 2px 2px ${t(neutralFillStrongActive)};
  }

  :host([minimal]),
  :host([scale='xsmall']) {
    --element-scale: -4;
  }

  :host([scale='small']) {
    --element-scale: -2;
  }

  :host([scale='medium']) {
    --element-scale: 0;
  }

  :host([scale='large']) {
    --element-scale: 2;
  }

  :host([scale='xlarge']) {
    --element-scale: 4;
  }

  .control:focus-visible {
    outline: calc(${t(focusStrokeWidth)} * 1px) solid
      ${t(neutralFillStrongFocus)};
    outline-offset: 2px;
    -moz-outline-radius: 0px;
  }

  .control::-moz-focus-inner {
    border: 0;
  }

  .start,
  .end {
    display: flex;
  }

  .control.icon-only {
    padding: 0;
    line-height: 0;
  }

  ::slotted(svg),
  ::slotted(jp-icon) {
    width: 16px;
    height: 16px;
    pointer-events: none;
  }

  .start {
    margin-inline-end: 11px;
  }

  .end {
    margin-inline-start: 11px;
  }

  @media (forced-colors: active) {
    :host .control {
      background-color: ButtonFace;
      border-color: ButtonText;
      color: ButtonText;
      fill: currentColor;
    }

    :host(:hover) .control {
      forced-color-adjust: none;
      background-color: Highlight;
      color: HighlightText;
    }

    .control:focus-visible {
      forced-color-adjust: none;
      background-color: Highlight;
      outline-color: ButtonText;
      color: HighlightText;
    }

    .control:hover,
    :host([appearance='outline']) .control:hover {
      border-color: ButtonText;
    }

    :host([href]) .control {
      border-color: LinkText;
      color: LinkText;
    }

    :host([href]) .control:hover,
    :host([href]) .control:focus-visible {
      forced-color-adjust: none;
      background: ButtonFace;
      outline-color: LinkText;
      color: LinkText;
      fill: currentColor;
    }
  }
`;

/**
 * @internal
 */
export const AccentButtonStyles = css`
  :host([appearance='accent']) {
    background: ${t(accentFillRest)};
    color: ${t(foregroundOnAccentRest)};
  }

  :host([appearance='accent']:hover) {
    background: ${t(accentFillHover)};
    color: ${t(foregroundOnAccentHover)};
  }

  :host([appearance='accent'][aria-pressed='true']) {
    box-shadow: inset 0px 0px 2px 2px ${t(accentForegroundActive)};
  }

  :host([appearance='accent']:active) .control:active {
    background: ${t(accentFillActive)};
    color: ${t(foregroundOnAccentActive)};
  }

  :host([appearance='accent']) .control:focus-visible {
    outline-color: ${t(accentFillFocus)};
  }

  @media (forced-colors: active) {
    :host([appearance='accent']) .control {
      forced-color-adjust: none;
      background: Highlight;
      color: HighlightText;
    }

    :host([appearance='accent']) .control:hover,
    :host([appearance='accent']:active) .control:active {
      background: HighlightText;
      border-color: Highlight;
      color: Highlight;
    }

    :host([appearance='accent']) .control:focus-visible {
      outline-color: Highlight;
    }

    :host([appearance='accent'][href]) .control {
      background: LinkText;
      color: HighlightText;
    }

    :host([appearance='accent'][href]) .control:hover {
      background: ButtonFace;
      border-color: LinkText;
      box-shadow: none;
      color: LinkText;
      fill: currentColor;
    }

    :host([appearance='accent'][href]) .control:focus-visible {
      outline-color: HighlightText;
    }
  }
`;

/**
 * @internal
 */
export const ErrorButtonStyles = css`
  :host([appearance='error']) {
    background: ${t(errorFillRest)};
    color: ${t(foregroundOnAccentRest)};
  }

  :host([appearance='error']:hover) {
    background: ${t(errorFillHover)};
    color: ${t(foregroundOnAccentHover)};
  }

  :host([appearance='error'][aria-pressed='true']) {
    box-shadow: inset 0px 0px 2px 2px ${t(errorForegroundActive)};
  }

  :host([appearance='error']:active) .control:active {
    background: ${t(errorFillActive)};
    color: ${t(foregroundOnAccentActive)};
  }

  :host([appearance='error']) .control:focus-visible {
    outline-color: ${t(errorFillFocus)};
  }

  @media (forced-colors: active) {
    :host([appearance='error']) .control {
      forced-color-adjust: none;
      background: Highlight;
      color: HighlightText;
    }

    :host([appearance='error']) .control:hover,
    :host([appearance='error']:active) .control:active {
      background: HighlightText;
      border-color: Highlight;
      color: Highlight;
    }

    :host([appearance='error']) .control:focus-visible {
      outline-color: Highlight;
    }

    :host([appearance='error'][href]) .control {
      background: LinkText;
      color: HighlightText;
    }

    :host([appearance='error'][href]) .control:hover {
      background: ButtonFace;
      border-color: LinkText;
      box-shadow: none;
      color: LinkText;
      fill: currentColor;
    }

    :host([appearance='error'][href]) .control:focus-visible {
      outline-color: HighlightText;
    }
  }
`;

/**
 * @internal
 */
export const HypertextStyles = css`
  :host([appearance='hypertext']) {
    font-size: inherit;
    line-height: inherit;
    height: auto;
    min-width: 0;
    background: transparent;
  }

  :host([appearance='hypertext']) .control {
    display: inline;
    padding: 0;
    border: none;
    box-shadow: none;
    border-radius: 0;
    line-height: 1;
  }

  :host a.control:not(:link) {
    background-color: transparent;
    cursor: default;
  }
  :host([appearance='hypertext']) .control:link,
  :host([appearance='hypertext']) .control:visited {
    background: transparent;
    color: ${t(accentForegroundRest)};
    border-bottom: calc(${t(strokeWidth)} * 1px) solid
      ${t(accentForegroundRest)};
  }

  :host([appearance='hypertext']:hover),
  :host([appearance='hypertext']) .control:hover {
    background: transparent;
    border-bottom-color: ${t(accentForegroundHover)};
  }

  :host([appearance='hypertext']:active),
  :host([appearance='hypertext']) .control:active {
    background: transparent;
    border-bottom-color: ${t(accentForegroundActive)};
  }

  :host([appearance='hypertext']) .control:focus-visible {
    outline-color: transparent;
    border-bottom: calc(${t(focusStrokeWidth)} * 1px) solid
      ${t(focusStrokeOuter)};
    margin-bottom: calc(calc(${t(strokeWidth)} - ${t(focusStrokeWidth)}) * 1px);
  }

  @media (forced-colors: active) {
    :host([appearance='hypertext']:hover) {
      background-color: ButtonFace;
      color: ButtonText;
    }
    :host([appearance='hypertext'][href]) .control:hover,
    :host([appearance='hypertext'][href]) .control:active,
    :host([appearance='hypertext'][href]) .control:focus-visible {
      color: LinkText;
      border-bottom-color: LinkText;
      box-shadow: none;
    }
  }
`;

/**
 * @internal
 */
export const LightweightButtonStyles = css`
  :host([appearance='lightweight']) {
    background: transparent;
    color: ${t(accentForegroundRest)};
  }

  :host([appearance='lightweight']) .control {
    padding: 0;
    height: initial;
    border: none;
    box-shadow: none;
    border-radius: 0;
  }

  :host([appearance='lightweight']:hover) {
    background: transparent;
    color: ${t(accentForegroundHover)};
  }

  :host([appearance='lightweight']:active) {
    background: transparent;
    color: ${t(accentForegroundActive)};
  }

  :host([appearance='lightweight']) .content {
    position: relative;
  }

  :host([appearance='lightweight']) .content::before {
    content: '';
    display: block;
    height: calc(${t(strokeWidth)} * 1px);
    position: absolute;
    top: calc(1em + 4px);
    width: 100%;
  }

  :host([appearance='lightweight']:hover) .content::before {
    background: ${t(accentForegroundHover)};
  }

  :host([appearance='lightweight']:active) .content::before {
    background: ${t(accentForegroundActive)};
  }

  :host([appearance='lightweight']) .control:focus-visible {
    outline-color: transparent;
  }

  :host([appearance='lightweight']) .control:focus-visible .content::before {
    background: ${t(neutralForegroundRest)};
    height: calc(${t(focusStrokeWidth)} * 1px);
  }

  @media (forced-colors: active) {
    :host([appearance='lightweight']) .control:hover,
    :host([appearance='lightweight']) .control:focus-visible {
      forced-color-adjust: none;
      background: ButtonFace;
      color: Highlight;
    }

    :host([appearance='lightweight']) .control:hover .content::before,
    :host([appearance='lightweight']) .control:focus-visible .content::before {
      background: Highlight;
    }

    :host([appearance='lightweight'][href]) .control:hover,
    :host([appearance='lightweight'][href]) .control:focus-visible {
      background: ButtonFace;
      box-shadow: none;
      color: LinkText;
    }

    :host([appearance='lightweight'][href]) .control:hover .content::before,
    :host([appearance='lightweight'][href])
      .control:focus-visible
      .content::before {
      background: LinkText;
    }
  }
`;

/**
 * @internal
 */
export const OutlineButtonStyles = css`
  :host([appearance='outline']) {
    background: transparent;
    border-color: ${t(accentFillRest)};
  }

  :host([appearance='outline']:hover) {
    border-color: ${t(accentFillHover)};
  }

  :host([appearance='outline']:active) {
    border-color: ${t(accentFillActive)};
  }

  :host([appearance='outline']) .control {
    border-color: inherit;
  }

  :host([appearance='outline']) .control:focus-visible {
    outline-color: ${t(accentFillFocus)};
  }

  @media (forced-colors: active) {
    :host([appearance='outline']) .control {
      border-color: ButtonText;
    }

    :host([appearance='outline']) .control:focus-visible {
      forced-color-adjust: none;
      background-color: Highlight;
      outline-color: ButtonText;
      color: HighlightText;
      fill: currentColor;
    }

    :host([appearance='outline'][href]) .control {
      background: ButtonFace;
      border-color: LinkText;
      color: LinkText;
      fill: currentColor;
    }

    :host([appearance='outline'][href]) .control:hover,
    :host([appearance='outline'][href]) .control:focus-visible {
      forced-color-adjust: none;
      outline-color: LinkText;
    }
  }
`;

/**
 * @internal
 */
export const StealthButtonStyles = css`
  :host([appearance='stealth']),
  :host([appearance='stealth'][disabled]:active),
  :host([appearance='stealth'][disabled]:hover) {
    background: transparent;
  }

  :host([appearance='stealth']:hover) {
    background: ${t(neutralFillStealthHover)};
  }

  :host([appearance='stealth']:active) {
    background: ${t(neutralFillStealthActive)};
  }

  :host([appearance='stealth']) .control:focus-visible {
    outline-color: ${t(accentFillFocus)};
  }

  /* Make the focus outline displayed within the button if
     it is in a start or end slot; e.g. in a tree item
     This will make the focus outline bounded within the container.
   */
  :host([appearance='stealth'][slot='end']) .control:focus-visible,
  :host([appearance='stealth'][slot='start']) .control:focus-visible {
    outline-offset: -2px;
  }

  @media (forced-colors: active) {
    :host([appearance='stealth']),
    :host([appearance='stealth']) .control {
      forced-color-adjust: none;
      background: ButtonFace;
      border-color: transparent;
      color: ButtonText;
      fill: currentColor;
    }

    :host([appearance='stealth']:hover) .control {
      background: Highlight;
      border-color: Highlight;
      color: HighlightText;
      fill: currentColor;
    }

    :host([appearance='stealth']:focus-visible) .control {
      outline-color: Highlight;
      color: HighlightText;
      fill: currentColor;
    }

    :host([appearance='stealth'][href]) .control {
      color: LinkText;
    }

    :host([appearance='stealth'][href]:hover) .control,
    :host([appearance='stealth'][href]:focus-visible) .control {
      background: LinkText;
      border-color: LinkText;
      color: HighlightText;
      fill: currentColor;
    }

    :host([appearance='stealth'][href]:focus-visible) .control {
      forced-color-adjust: none;
      box-shadow: 0 0 0 1px LinkText;
    }
  }
`;
