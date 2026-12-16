// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import {
  AccentButtonStyles,
  BaseButtonStyles,
  HypertextStyles,
  LightweightButtonStyles,
  OutlineButtonStyles,
  StealthButtonStyles
} from '../styles-lit/index.js';

/**
 * Styles for Anchor
 *
 * The order of the stylesheets follows the FAST implementation.
 *
 * @public
 */
export const anchorStyles = [
  BaseButtonStyles,
  AccentButtonStyles,
  HypertextStyles,
  LightweightButtonStyles,
  OutlineButtonStyles,
  StealthButtonStyles
];
