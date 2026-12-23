// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import {
  accentFillRest,
  bodyFont,
  controlCornerRadius,
  designUnit,
  neutralForegroundRest,
  typeRampBaseFontSize,
  typeRampBaseLineHeight
} from '../design-tokens.js';
import { heightNumber } from '../styles-lit/index.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Styles for Tabs
 * @public
 */
export const tabsStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: grid;
    box-sizing: border-box;
    font-family: ${t(bodyFont)};
    font-size: ${t(typeRampBaseFontSize)};
    line-height: ${t(typeRampBaseLineHeight)};
    color: ${t(neutralForegroundRest)};
    grid-template-columns: auto 1fr auto;
    grid-template-rows: auto 1fr;
  }

  .tablist {
    display: grid;
    grid-template-rows: auto auto;
    grid-template-columns: auto;
    position: relative;
    width: max-content;
    align-self: end;
    padding: calc(${t(designUnit)} * 4px) calc(${t(designUnit)} * 4px) 0;
    box-sizing: border-box;
  }

  .start,
  .end {
    align-self: center;
  }

  .activeIndicator {
    grid-row: 1;
    grid-column: 1;
    width: 100%;
    height: 4px;
    justify-self: center;
    background: ${t(accentFillRest)};
    margin-top: 0;
    border-radius: calc(${t(controlCornerRadius)} * 1px)
      calc(${t(controlCornerRadius)} * 1px) 0 0;
  }

  .tabpanel {
    grid-row: 2;
    grid-column-start: 1;
    grid-column-end: 4;
    position: relative;
  }

  :host([orientation='vertical']) {
    grid-template-rows: auto 1fr auto;
    grid-template-columns: auto 1fr;
  }

  :host([orientation='vertical']) .tablist {
    grid-row-start: 2;
    grid-row-end: 2;
    display: grid;
    grid-template-rows: auto;
    grid-template-columns: auto 1fr;
    position: relative;
    justify-self: end;
    align-self: flex-start;
    width: 100%;
    padding: 0 calc(${t(designUnit)} * 4px)
      calc((${heightNumber} - ${t(designUnit)}) * 1px) 0;
  }

  :host([orientation='vertical']) .tabpanel {
    grid-column: 2;
    grid-row-start: 1;
    grid-row-end: 4;
  }

  :host([orientation='vertical']) .end {
    grid-row: 3;
  }

  :host([orientation='vertical']) .activeIndicator {
    grid-column: 1;
    grid-row: 1;
    width: 4px;
    height: 100%;
    margin-inline-end: 0px;
    align-self: center;
    background: ${t(accentFillRest)};
    border-radius: calc(${t(controlCornerRadius)} * 1px) 0 0
      calc(${t(controlCornerRadius)} * 1px);
  }

  @media (forced-colors: active) {
    .activeIndicator,
    :host([orientation='vertical']) .activeIndicator {
      forced-color-adjust: none;
      background: Highlight;
    }
  }
`;
