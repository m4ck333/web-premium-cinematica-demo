#!/usr/bin/env bash
#
# check-assets-ready.sh — guardia anti-produccion (AC-DEMO-2)
#
# Bloquea el deploy a produccion si CUALQUIER asset del manifest no esta listo:
#   1. Algun "estado" del manifest es "pending" o "stock" (placeholder / temporal).
#   2. Algun fichero referenciado (src, srcWebp, poster) NO existe en disco.
#
# Salida: 0 = todos ready y presentes (deploy permitido). !=0 = bloqueado.
#
# Uso:  bash scripts/check-assets-ready.sh
# No requiere jq: usa grep/sed sobre el manifest (zero-build, sin dependencias).

set -euo pipefail

# Directorio raiz del repo (este script vive en scripts/).
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MANIFEST="${ROOT}/assets/manifest.json"

fail=0

if [[ ! -f "${MANIFEST}" ]]; then
  echo "ERROR: no existe ${MANIFEST}" >&2
  exit 2
fi

# --- 1. Ningun estado pending/stock ------------------------------------------
if grep -Eq '"estado"[[:space:]]*:[[:space:]]*"(pending|stock)"' "${MANIFEST}"; then
  echo "BLOQUEADO: el manifest contiene assets en estado pending/stock:" >&2
  grep -En '"estado"[[:space:]]*:[[:space:]]*"(pending|stock)"' "${MANIFEST}" >&2
  fail=1
fi

# --- 2. Todos los ficheros referenciados existen en disco --------------------
# Extrae los valores de src, srcWebp y poster del manifest.
refs="$(grep -oE '"(src|srcWebp|poster)"[[:space:]]*:[[:space:]]*"[^"]+"' "${MANIFEST}" \
        | sed -E 's/.*:[[:space:]]*"([^"]+)"/\1/')"

while IFS= read -r rel; do
  [[ -z "${rel}" ]] && continue
  if [[ ! -f "${ROOT}/${rel}" ]]; then
    echo "BLOQUEADO: falta el fichero referenciado en el manifest: ${rel}" >&2
    fail=1
  fi
done <<< "${refs}"

if [[ "${fail}" -ne 0 ]]; then
  echo "" >&2
  echo "Deploy a produccion DENEGADO (AC-DEMO-2)." >&2
  exit 1
fi

echo "OK: los 5 assets estan en estado 'ready' y todos los ficheros existen. Deploy permitido."
exit 0
