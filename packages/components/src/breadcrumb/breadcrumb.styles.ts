// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import {
  bodyFont,
  typeRampBaseFontSize,
  typeRampBaseLineHeight
} from '../design-tokens.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Styles for Breadcrumb
 * @public
 */
export const breadcrumbStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: inline-block;
    box-sizing: border-box;
    font-family: ${t(bodyFont)};
    font-size: ${t(typeRampBaseFontSize)};
    line-height: ${t(typeRampBaseLineHeight)};
  }

  .list {
    display: flex;
    flex-wrap: wrap;
  }
`;
