#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT="${SCRIPT_DIR}/search-sidepanel-bug-poc.zip"

cd "${SCRIPT_DIR}/dist"
zip -r "${OUT}" .
echo "Created: ${OUT}"
