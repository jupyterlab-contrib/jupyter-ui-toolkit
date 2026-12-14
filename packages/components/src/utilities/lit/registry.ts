// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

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
 * Create a function returning a registry for a Lit custom element.
 *
 * The registry is compatible with the FAST design system API, so that the
 * Lit components can still be registered with
 * `provideJupyterDesignSystem().register(jpXxx())`.
 *
 * Contrary to the FAST registries, the element is defined directly (FAST
 * declares it to the design system that defines it afterwards). If an element
 * with the same name is already defined, nothing happens.
 *
 * @param baseName - The element base name; the tag name will be `<prefix>-<baseName>`
 * @param elementClass - The custom element class
 * @returns A function returning the element registry
 *
 * @internal
 */
export function litRegistry(
  baseName: string,
  elementClass: CustomElementConstructor
): () => LitElementRegistry {
  return () => ({
    register(container?: unknown, context?: { elementPrefix?: string }): void {
      const name = `${context?.elementPrefix ?? 'jp'}-${baseName}`;
      if (customElements.get(name)) {
        return;
      }
      // A class can only be defined once in a registry; use a subclass
      // to define it with another prefix.
      const type: CustomElementConstructor = definedClasses.has(elementClass)
        ? class extends elementClass {}
        : elementClass;
      definedClasses.add(elementClass);
      customElements.define(name, type);
    }
  });
}

const definedClasses = new WeakSet<CustomElementConstructor>();
