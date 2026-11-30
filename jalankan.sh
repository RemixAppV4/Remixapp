#!/usr/bin/env bash
set -e

cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1; then
  echo "[ERROR] Node.js belum terpasang. Silakan pasang Node.js LTS dari https://nodejs.org/"
  exit 1
fi

if [ ! -d "node_modules" ]; then
  echo "Menginstal dependensi pertama kali..."
  npm install --legacy-peer-deps --no-audit --no-fund
fi

echo "Menjalankan InventaApp di http://localhost:3000 ..."
(
  sleep 2
  if command -v xdg-open >/dev/null 2>&1; then
    xdg-open "http://localhost:3000" >/dev/null 2>&1 || true
  elif command -v open >/dev/null 2>&1; then
    open "http://localhost:3000" >/dev/null 2>&1 || true
  fi
) &

npm run dev
