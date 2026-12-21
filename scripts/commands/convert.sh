#!/usr/bin/env bash
set -euo pipefail

# Builds the whole site into docs/, the folder GitHub Pages serves.
REPO_ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
command -v quarto >/dev/null || { echo "quarto not found. Install it: https://quarto.org/docs/get-started/" >&2; exit 1; }
cd "$REPO_ROOT"
quarto render "$@"
