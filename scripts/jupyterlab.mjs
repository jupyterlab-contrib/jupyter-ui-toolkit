// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

/*
 * Use the toolkit of this repository in a JupyterLab checkout.
 *
 *   node scripts/jupyterlab.mjs pack [<directory>]
 *   node scripts/jupyterlab.mjs use <jupyterlab> [<directory>]
 *
 * `pack` packs the built toolkit packages in the directory. `use` makes the
 * JupyterLab checkout resolve the toolkit packages to the tarballs of the
 * directory, and packs them first when there is no directory.
 */

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_DIRECTORY = path.join(ROOT, '.jupyterlab');
const PACKAGES = {
  '@jupyter/web-components': 'web-components',
  '@jupyter/react-components': 'react-components'
};

/**
 * Print a message and stop with an error.
 */
function fail(message) {
  console.error(message);
  process.exit(1);
}

/**
 * List the tarballs of a package in a directory.
 */
function tarballs(directory, prefix) {
  if (!fs.existsSync(directory)) {
    return [];
  }
  return fs
    .readdirSync(directory)
    .filter(file => file.startsWith(`${prefix}-`) && file.endsWith('.tgz'))
    .map(file => path.join(directory, file));
}

/**
 * Pack the toolkit packages in a directory.
 */
function pack(directory) {
  if (!fs.existsSync(path.join(ROOT, 'packages/components/dist/esm'))) {
    fail('The toolkit is not built. Run `jlpm build` first.');
  }
  fs.mkdirSync(directory, { recursive: true });
  for (const [name, prefix] of Object.entries(PACKAGES)) {
    tarballs(directory, prefix).forEach(file => fs.rmSync(file));
    const tarball = path.join(directory, `${prefix}.tgz`);
    const { error, status, stdout, stderr } = spawnSync(
      'jlpm',
      ['workspace', name, 'pack', '--out', tarball],
      { cwd: ROOT, encoding: 'utf8', shell: process.platform === 'win32' }
    );
    if (status !== 0) {
      fail(`Failed to pack ${name}.\n${error ?? `${stdout}${stderr}`}`);
    }
    // Yarn caches a `file:` tarball by its path: without the hash in the
    // name, an install can silently reuse the content of an earlier tarball.
    const hash = createHash('sha256')
      .update(fs.readFileSync(tarball))
      .digest('hex')
      .slice(0, 12);
    fs.renameSync(tarball, path.join(directory, `${prefix}-${hash}.tgz`));
  }
}

/**
 * Resolve the toolkit packages of a JupyterLab checkout to the tarballs.
 *
 * Yarn resolutions apply to all the packages of JupyterLab, and to
 * `@jupyter/react-components` that depends on `@jupyter/web-components`.
 */
function use(jupyterlab, directory) {
  const file = path.join(jupyterlab, 'package.json');
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  data.resolutions = data.resolutions ?? {};
  for (const [name, prefix] of Object.entries(PACKAGES)) {
    const found = tarballs(directory, prefix);
    if (found.length !== 1) {
      fail(`Expected one ${prefix} tarball in ${directory}.`);
    }
    data.resolutions[name] = `file:${found[0]}`;
    console.log(`${name} -> ${found[0]}`);
  }
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
}

const [command, ...args] = process.argv.slice(2);
if (command === 'pack' && args.length <= 1) {
  pack(path.resolve(args[0] ?? DEFAULT_DIRECTORY));
} else if (command === 'use' && args.length >= 1 && args.length <= 2) {
  const jupyterlab = path.resolve(args[0]);
  if (!fs.existsSync(path.join(jupyterlab, 'package.json'))) {
    fail(`${jupyterlab} has no package.json.`);
  }
  const directory = path.resolve(args[1] ?? DEFAULT_DIRECTORY);
  if (args.length === 1) {
    pack(directory);
  }
  use(jupyterlab, directory);
} else {
  fail(
    'Usage: node scripts/jupyterlab.mjs pack [<directory>]\n' +
      '       node scripts/jupyterlab.mjs use <jupyterlab> [<directory>]'
  );
}
