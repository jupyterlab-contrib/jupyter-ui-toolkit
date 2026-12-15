// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import {
  designUnit,
  neutralStrokeDividerRest,
  strokeWidth
} from '../design-tokens.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Styles for Divider
 * @public
 */
export const dividerStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: block;
    box-sizing: content-box;
    height: 0;
    margin: calc(${t(designUnit)} * 1px) 0;
    border-top: calc(${t(strokeWidth)} * 1px) solid
      ${t(neutralStrokeDividerRest)};
    border-left: none;
  }

  :host([orientation='vertical']) {
    height: 100%;
    margin: 0 calc(${t(designUnit)} * 1px);
    border-top: none;
    border-left: calc(${t(strokeWidth)} * 1px) solid
      ${t(neutralStrokeDividerRest)};
  }
`;
