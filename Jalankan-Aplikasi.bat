@echo off
title InventaApp - Menjalankan Aplikasi...
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js belum terpasang di komputer ini.
  echo Silakan unduh dan pasang Node.js LTS dari https://nodejs.org/
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Menginstal dependensi pertama kali... Mohon tunggu sebentar.
  call npm install --legacy-peer-deps --no-audit --no-fund
  if errorlevel 1 (
    echo [ERROR] Gagal menginstal dependensi.
    pause
    exit /b 1
  )
)

echo Membuka InventaApp di browser http://localhost:3000 ...
start "" "http://localhost:3000"
call npm run dev
pause
