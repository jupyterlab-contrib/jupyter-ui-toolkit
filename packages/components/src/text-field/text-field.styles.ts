// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import { BaseFieldStyles } from '../styles-lit/index.js';

/**
 * Styles for Text Field
 * @public
 */
export const textFieldStyles = css`
  ${BaseFieldStyles}

  .start,
  .end {
    display: flex;
  }
`;
