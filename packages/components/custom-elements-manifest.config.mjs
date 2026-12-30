/* global process */
import { litPlugin } from '@custom-elements-manifest/analyzer/src/features/framework-plugins/lit/lit.js';
import { customElementReactWrapperPlugin } from 'custom-element-react-wrappers';

/**
 * Custom element manifest plugin to remove the
 * Jupyter prefix in the element class name to
 * get a better naming for the generated react components.
 */
function renameClassElement() {
  return {
    name: 'rename-class-element-plugin',
    packageLinkPhase({ customElementsManifest, context }) {
      customElementsManifest.modules.forEach(module => {
        module.declarations.forEach(declaration => {
          // Remove the prefix `Jupyter` for simpler naming
          if (declaration.tagName && declaration.name.startsWith('Jupyter')) {
            declaration.name = declaration.name.slice(7);
          }
        });
      });
    }
  };
}

/**
 * Custom element manifest plugin to convert to text the
 * `@deprecated` comments with an inline tag such as `{@link}`.
 * The analyzer keeps them as TypeScript nodes, which cannot be
 * written to the manifest.
 */
function stringifyDeprecated() {
  return {
    name: 'stringify-deprecated-plugin',
    moduleLinkPhase({ ts, moduleDoc }) {
      const visit = item => {
        if (Array.isArray(item.deprecated)) {
          item.deprecated = ts.getTextOfJSDocComment(item.deprecated);
        }
        item.members?.forEach(visit);
        item.attributes?.forEach(visit);
      };
      moduleDoc.declarations?.forEach(visit);
    }
  };
}

// The `litelement` option is ignored when `fast` is set, so add the Lit plugins here
const plugins = [...litPlugin(), renameClassElement(), stringifyDeprecated()];

if (process.env.BUILD_REACT) {
  plugins.push(
    customElementReactWrapperPlugin({
      outdir: '../react-components/lib',
      modulePath: (className, tagName) => '@jupyter/web-components'
    })
  );
}

export default {
  fast: true,
  outdir: 'dist',
  dependencies: true,
  globs: ['src/**/index.ts'],
  exclude: ['src/index.ts', 'src/styles', 'src/styles-lit', 'src/utilities'],
  plugins
};
