// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

import { html } from 'lit';
import { litRegistry } from '../utilities/lit/index.js';
import { BaseProgress } from './base-progress.js';
import { progressStyles as styles } from './progress.styles.js';

/**
 * Progress bar class
 *
 * @slot indeterminate - The slot for a custom indeterminate indicator
 * @csspart progress - Represents the progress element
 * @csspart determinate - The determinate indicator
 * @csspart indeterminate-indicator-1 - The first indeterminate indicator
 * @csspart indeterminate-indicator-2 - The second indeterminate indicator
 *
 * @public
 * @tagname jp-progress
 */
class JupyterProgress extends BaseProgress {
  static styles = styles;

  protected render(): unknown {
    return this.isDeterminate
      ? html`<div class="progress" part="progress" slot="determinate">
          <div
            class="determinate"
            part="determinate"
            style="width: ${this.percentComplete}%"
          ></div>
        </div>`
      : html`<div class="progress" part="progress" slot="indeterminate">
          <slot class="indeterminate" name="indeterminate">
            <span
              class="indeterminate-indicator-1"
              part="indeterminate-indicator-1"
            ></span>
            <span
              class="indeterminate-indicator-2"
              part="indeterminate-indicator-2"
            ></span>
          </slot>
        </div>`;
  }
}

/**
 * A function that returns a {@link Progress} registration for configuring the component with a DesignSystem.
 *
 * @public
 * @remarks
 * Generates HTML Element: `<jp-progress>`
 */
export const jpProgress = litRegistry('progress', JupyterProgress);

export { JupyterProgress as Progress, styles as progressStyles };
