// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import { DesignToken } from '@microsoft/fast-foundation';
import { Swatch } from '../color/swatch.js';
import {
  bodyFont,
  controlCornerRadius,
  density,
  designUnit,
  neutralFillRecipe,
  neutralFillStealthActive,
  neutralFillStealthHover,
  neutralFillStealthRecipe,
  neutralForegroundRest,
  typeRampBaseFontSize,
  typeRampBaseLineHeight
} from '../design-tokens.js';
import { BaseFieldStyles, heightNumber } from '../styles-lit/index.js';
import { cssToken as t } from '../utilities/lit/index.js';

const clearButtonHover = DesignToken.create<Swatch>(
  'clear-button-hover'
).withDefault((target: HTMLElement) => {
  const buttonRecipe = neutralFillStealthRecipe.getValueFor(target);
  const inputRecipe = neutralFillRecipe.getValueFor(target);
  return buttonRecipe.evaluate(target, inputRecipe.evaluate(target).hover)
    .hover;
});

const clearButtonActive = DesignToken.create<Swatch>(
  'clear-button-active'
).withDefault((target: HTMLElement) => {
  const buttonRecipe = neutralFillStealthRecipe.getValueFor(target);
  const inputRecipe = neutralFillRecipe.getValueFor(target);
  return buttonRecipe.evaluate(target, inputRecipe.evaluate(target).hover)
    .active;
});

/**
 * Styles for Search
 * @public
 */
export const searchStyles = css`
  ${BaseFieldStyles}

  .control::-webkit-search-cancel-button {
    -webkit-appearance: none;
  }

  .control:hover,
  .control:focus-visible,
  .control:disabled,
  .control:active {
    outline: none;
  }

  .clear-button {
    height: calc(100% - 2px);
    opacity: 0;
    margin: 1px;
    background: transparent;
    color: ${t(neutralForegroundRest)};
    fill: currentcolor;
    border: none;
    border-radius: calc(${t(controlCornerRadius)} * 1px);
    min-width: calc(${heightNumber} * 1px);
    font-size: ${t(typeRampBaseFontSize)};
    line-height: ${t(typeRampBaseLineHeight)};
    outline: none;
    font-family: ${t(bodyFont)};
    padding: 0 calc((10 + (${t(designUnit)} * 2 * ${t(density)})) * 1px);
  }

  .clear-button:hover {
    background: ${t(neutralFillStealthHover)};
  }

  .clear-button:active {
    background: ${t(neutralFillStealthActive)};
  }

  :host([appearance='filled']) .clear-button:hover {
    background: ${t(clearButtonHover)};
  }

  :host([appearance='filled']) .clear-button:active {
    background: ${t(clearButtonActive)};
  }

  .input-wrapper {
    display: flex;
    position: relative;
    width: 100%;
  }

  .start,
  .end {
    display: flex;
    margin: 1px;
    fill: currentcolor;
  }

  ::slotted([slot='end']) {
    height: 100%;
  }

  .end {
    margin-inline-end: 1px;
    height: calc(100% - 2px);
  }

  ::slotted(svg),
  ::slotted(jp-icon) {
    /* TODO: adaptive typography https://github.com/microsoft/fast/issues/2432 */
    width: 16px;
    height: 16px;
    margin-inline-end: 11px;
    margin-inline-start: 11px;
    margin-top: auto;
    margin-bottom: auto;
  }

  .clear-button__hidden {
    opacity: 0;
  }

  :host(:hover:not([disabled], [readonly])) .clear-button,
  :host(:active:not([disabled], [readonly])) .clear-button,
  :host(:focus-within:not([disabled], [readonly])) .clear-button {
    opacity: 1;
  }

  :host(:hover:not([disabled], [readonly])) .clear-button__hidden,
  :host(:active:not([disabled], [readonly])) .clear-button__hidden,
  :host(:focus-within:not([disabled], [readonly])) .clear-button__hidden {
    opacity: 0;
  }
`;
