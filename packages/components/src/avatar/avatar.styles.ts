// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import {
  accentFillRest,
  baseHeightMultiplier,
  controlCornerRadius,
  density,
  designUnit,
  neutralForegroundRest,
  typeRampBaseFontSize
} from '../design-tokens.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Styles for Avatar
 * @public
 */
export const avatarStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: flex;
    position: relative;
    height: var(--avatar-size, var(--avatar-size-default));
    width: var(--avatar-size, var(--avatar-size-default));
    --avatar-size-default: calc(
      (
          (${t(baseHeightMultiplier)} + ${t(density)}) * ${t(designUnit)} +
            ((${t(designUnit)} * 8) - 40)
        ) * 1px
    );
    --avatar-text-size: ${t(typeRampBaseFontSize)};
    --avatar-text-ratio: ${t(designUnit)};
  }

  .link {
    text-decoration: none;
    color: ${t(neutralForegroundRest)};
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    min-width: 100%;
  }

  .square {
    border-radius: calc(${t(controlCornerRadius)} * 1px);
    min-width: 100%;
    overflow: hidden;
  }

  .circle {
    border-radius: 100%;
    min-width: 100%;
    overflow: hidden;
  }

  .backplate {
    position: relative;
    display: flex;
    background-color: ${t(accentFillRest)};
  }

  .media,
  ::slotted(img) {
    max-width: 100%;
    position: absolute;
    display: block;
  }

  .content {
    font-size: calc(
      (var(--avatar-text-size) + var(--avatar-size, var(--avatar-size-default))) /
        var(--avatar-text-ratio)
    );
    line-height: var(--avatar-size, var(--avatar-size-default));
    display: block;
    min-height: var(--avatar-size, var(--avatar-size-default));
  }

  /* Right in LTR, left in RTL */
  ::slotted([slot='badge']) {
    position: absolute;
    display: block;
    inset-inline-end: 0;
  }
`;
