// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html } from 'lit';
import { litRegistry } from '../utilities/lit/index.js';
import { BaseProgress } from '../progress/base-progress.js';
import { progressRingStyles as styles } from './progress-ring.styles.js';

/**
 * Length of the circle perimeter (2 * PI * 7px).
 */
const progressSegments = 44;

/**
 * Progress ring class
 *
 * @slot indeterminate - The slot for a custom indeterminate indicator
 * @csspart progress - Represents the progress element
 * @csspart background - The background circle
 * @csspart determinate - The determinate indicator
 * @csspart indeterminate-indicator-1 - The indeterminate indicator
 *
 * @public
 * @tagname jp-progress-ring
 */
class JupyterProgressRing extends BaseProgress {
  static styles = styles;

  protected render(): unknown {
    return this.isDeterminate
      ? html`<svg
          class="progress"
          part="progress"
          viewBox="0 0 16 16"
          slot="determinate"
        >
          <circle
            class="background"
            part="background"
            cx="8px"
            cy="8px"
            r="7px"
          ></circle>
          <circle
            class="determinate"
            part="determinate"
            style="stroke-dasharray: ${(progressSegments *
              this.percentComplete) /
            100}px ${progressSegments}px"
            cx="8px"
            cy="8px"
            r="7px"
          ></circle>
        </svg>`
      : html`<slot name="indeterminate" slot="indeterminate">
          <svg class="progress" part="progress" viewBox="0 0 16 16">
            <circle
              class="background"
              part="background"
              cx="8px"
              cy="8px"
              r="7px"
            ></circle>
            <circle
              class="indeterminate-indicator-1"
              part="indeterminate-indicator-1"
              cx="8px"
              cy="8px"
              r="7px"
            ></circle>
          </svg>
        </slot>`;
  }
}

/**
 * A function that returns a {@link ProgressRing} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-progress-ring>`
 */
export const jpProgressRing = litRegistry('progress-ring', JupyterProgressRing);

export { JupyterProgressRing as ProgressRing, styles as progressRingStyles };
