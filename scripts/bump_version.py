# Copyright (c) Jupyter Development Team.
# Distributed under the terms of the Modified BSD License.

import argparse
import json
import os
from packaging.version import parse as parse_version
from pathlib import Path
from subprocess import run


ENC = dict(encoding="utf-8")
HATCH_VERSION = "hatch version"
ROOT = Path(__file__).parent.parent
DEPENDENCY_FIELDS = ("dependencies", "devDependencies", "peerDependencies", "optionalDependencies")


def get_version():
    cmd = run([HATCH_VERSION], capture_output=True, shell=True, check=True, cwd=ROOT)
    return cmd.stdout.decode("utf-8").strip().split("\n")[-1]


def next_version():
    v = parse_version(get_version())
    if v.is_prerelease:
        return f"{v.major}.{v.minor}.{v.micro}{v.pre[0]}{v.pre[1] + 1}"
    return f"{v.major}.{v.minor}.{v.micro + 1}"


def bump_workspaces(js_version):
    """Set the version of all workspace packages, and of their dependencies on each other."""
    paths = sorted(ROOT.glob("packages/*/package.json"))
    packages = {path: json.loads(path.read_text(**ENC)) for path in paths}
    names = {data["name"] for data in packages.values()}

    for path, data in packages.items():
        data["version"] = js_version
        for field in DEPENDENCY_FIELDS:
            dependencies = data.get(field, {})
            for name, spec in dependencies.items():
                if name in names and not spec.startswith("workspace:"):
                    # Keep the range prefix (e.g. "^" or "~")
                    prefix = spec[: len(spec) - len(spec.lstrip("^~"))]
                    dependencies[name] = f"{prefix}{js_version}"
        path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", **ENC)


def bump():
    parser = argparse.ArgumentParser()
    parser.add_argument("spec")
    # Kept for compatibility with the jupyter-releaser `version_cmd`; the bump
    # is not interactive anymore.
    parser.add_argument("--force", action='store_true')
    args = parser.parse_args()
    py_version = next_version() if args.spec == "next" else args.spec

    # bump the Python version (and the root package.json) with hatch
    run(f"{HATCH_VERSION} {py_version}", shell=True, check=True, cwd=ROOT)

    js_version = (
        get_version().replace("a", "-alpha.").replace("b", "-beta.").replace("rc", "-rc.")
    )

    # bump the JS packages version
    bump_workspaces(js_version)

    # update the lock file with the new dependency ranges.
    env = {**os.environ, "YARN_ENABLE_IMMUTABLE_INSTALLS": "false"}
    run("jlpm install", shell=True, check=True, cwd=ROOT, env=env)


if __name__ == "__main__":
    bump()
