// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import type { TemplateResult } from 'lit';

/**
 * Content that can be provided as a definition option of an element.
 *
 * A string is rendered as text (contrary to the FAST definition options, it
 * is not parsed as HTML); use a Lit template (`html` or `svg`) to provide
 * markup.
 *
 * @public
 */
export type DefinitionContent = string | TemplateResult;

/**
 * Registry compatible with `DesignSystem.register` of
 * `@microsoft/fast-foundation`.
 *
 * @public
 */
export interface LitElementRegistry {
  /**
   * Define the custom element.
   *
   * @param container - The design system DI container (unused)
   * @param context - The design system context providing the element prefix
   */
  register(container?: unknown, context?: { elementPrefix?: string }): void;
}

/**
 * A custom element class supporting definition options.
 *
 * The default options are set on the class; they are overridden on a
 * subclass when the element is registered with options.
 *
 * @internal
 */
export type CustomElementClassWithOptions<TOptions extends object> =
  CustomElementConstructor & {
    definitionOptions?: TOptions;
  };

/**
 * Get the definition options of an element.
 *
 * @param element - The custom element
 * @returns The options of the element definition
 *
 * @internal
 */
export function getDefinitionOptions<TOptions extends object>(
  element: HTMLElement
): TOptions {
  return (
    (element.constructor as CustomElementClassWithOptions<TOptions>)
      .definitionOptions ?? ({} as TOptions)
  );
}

/**
 * Create a function returning a registry for a Lit custom element.
 *
 * The registry is compatible with the FAST design system API, so that the
 * Lit components can still be registered with
 * `provideJupyterDesignSystem().register(jpXxx())`.
 *
 * As with FAST, element specific options can be provided to customize the
 * definition, e.g. `jpBreadcrumbItem({ separator: '>' })`. The options are
 * merged with the default ones (the `definitionOptions` static property of the
 * element class), and set on a subclass defining the element, so that each
 * definition has its own options. The element reads them with
 * {@link getDefinitionOptions}.
 *
 * Contrary to the FAST registries, the element is defined directly (FAST
 * declares it to the design system that defines it afterwards). If an element
 * with the same name is already defined, nothing happens.
 *
 * @param baseName - The element base name; the tag name will be `<prefix>-<baseName>`
 * @param elementClass - The custom element class
 * @returns A function returning the element registry, given optional definition options
 *
 * @internal
 */
export function litRegistry<TOptions extends object = Record<string, never>>(
  baseName: string,
  elementClass: CustomElementClassWithOptions<TOptions>
): (options?: Partial<TOptions>) => LitElementRegistry {
  return (options?: Partial<TOptions>) => ({
    register(container?: unknown, context?: { elementPrefix?: string }): void {
      const name = `${context?.elementPrefix ?? 'jp'}-${baseName}`;
      if (customElements.get(name)) {
        return;
      }

      // Ignore the undefined options, to keep the default values.
      const overrides = Object.fromEntries(
        Object.entries(options ?? {}).filter(([, value]) => value !== undefined)
      ) as Partial<TOptions>;

      let type: CustomElementConstructor;
      if (Object.keys(overrides).length) {
        const definitionOptions = {
          ...elementClass.definitionOptions,
          ...overrides
        } as TOptions;
        type = class extends elementClass {
          static definitionOptions = definitionOptions;
        };
      } else if (definedClasses.has(elementClass)) {
        // A class can only be defined once in a registry; use a subclass
        // to define it with another prefix.
        type = class extends elementClass {};
      } else {
        type = elementClass;
        definedClasses.add(elementClass);
      }
      customElements.define(name, type);
    }
  });
}

const definedClasses = new WeakSet<CustomElementConstructor>();
