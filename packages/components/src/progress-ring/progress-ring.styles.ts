// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { css } from 'lit';
import {
  accentForegroundRest,
  neutralFillRest,
  neutralForegroundHint
} from '../design-tokens.js';
import { heightNumber } from '../styles-lit/index.js';
import { cssToken as t } from '../utilities/lit/index.js';

/**
 * Styles for Progress Ring
 * @public
 */
export const progressRingStyles = css`
  :host([hidden]) {
    display: none !important;
  }

  :host {
    display: flex;
    align-items: center;
    outline: none;
    height: calc(${heightNumber} * 1px);
    width: calc(${heightNumber} * 1px);
    margin: calc(${heightNumber} * 1px) 0;
  }

  .progress {
    height: 100%;
    width: 100%;
  }

  .background {
    stroke: ${t(neutralFillRest)};
    fill: none;
    stroke-width: 2px;
  }

  .determinate {
    stroke: ${t(accentForegroundRest)};
    fill: none;
    stroke-width: 2px;
    stroke-linecap: round;
    transform-origin: 50% 50%;
    transform: rotate(-90deg);
    transition: all 0.2s ease-in-out;
  }

  .indeterminate-indicator-1 {
    stroke: ${t(accentForegroundRest)};
    fill: none;
    stroke-width: 2px;
    stroke-linecap: round;
    transform-origin: 50% 50%;
    transform: rotate(-90deg);
    transition: all 0.2s ease-in-out;
    animation: spin-infinite 2s linear infinite;
  }

  :host([paused]) .indeterminate-indicator-1 {
    animation-play-state: paused;
    stroke: ${t(neutralFillRest)};
  }

  :host([paused]) .determinate {
    stroke: ${t(neutralForegroundHint)};
  }

  @keyframes spin-infinite {
    0% {
      stroke-dasharray: 0.01px 43.97px;
      transform: rotate(0deg);
    }
    50% {
      stroke-dasharray: 21.99px 21.99px;
      transform: rotate(450deg);
    }
    100% {
      stroke-dasharray: 0.01px 43.97px;
      transform: rotate(1080deg);
    }
  }

  @media (forced-colors: active) {
    .indeterminate-indicator-1,
    .determinate {
      stroke: FieldText;
    }
    .background {
      stroke: Field;
    }
    :host([paused]) .indeterminate-indicator-1 {
      stroke: Field;
    }
    :host([paused]) .determinate {
      stroke: GrayText;
    }
  }
`;
