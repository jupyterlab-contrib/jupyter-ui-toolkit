// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';

/**
 * Styles for Tree View
 * @public
 */
export const treeViewStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    min-width: fit-content;
    font-size: 0;
  }

  :host(:focus-visible) {
    outline: none;
  }
`;
