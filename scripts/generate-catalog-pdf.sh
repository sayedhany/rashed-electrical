#!/usr/bin/env bash
# Regenerates public/catalog/rashed-product-catalog.pdf
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VENV_PY="$ROOT/.venv-catalog/bin/python"

if [[ ! -x "$VENV_PY" ]]; then
  echo "Creating catalog venv…"
  python3 -m venv "$ROOT/.venv-catalog"
  "$ROOT/.venv-catalog/bin/pip" install -r "$ROOT/scripts/requirements-catalog.txt"
fi

exec "$VENV_PY" "$ROOT/scripts/generate_catalog_pdf.py"
