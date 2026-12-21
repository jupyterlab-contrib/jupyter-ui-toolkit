// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import { designUnit } from '../design-tokens.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Styles for Radio Group
 * @public
 */
export const radioGroupStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: flex;
    align-items: flex-start;
    margin: calc(${t(designUnit)} * 1px) 0;
    flex-direction: column;
  }
  .positioning-region {
    display: flex;
    flex-wrap: wrap;
  }
  :host([orientation='vertical']) .positioning-region {
    flex-direction: column;
  }
  :host([orientation='horizontal']) .positioning-region {
    flex-direction: row;
  }
`;
