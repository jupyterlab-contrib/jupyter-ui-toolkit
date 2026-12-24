// Copyright (c) Jupyter Development Team.
// Copyright (c) Microsoft Corporation.
// Distributed under the terms of the Modified BSD License.

/**
 * Check if a node is a tree item, i.e. an HTML element with the role `treeitem`.
 *
 * @internal
 */
export function isTreeItemElement(node: unknown): node is HTMLElement {
  return (
    node instanceof HTMLElement && node.getAttribute('role') === 'treeitem'
  );
}
