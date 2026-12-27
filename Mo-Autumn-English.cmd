@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Khong tim thay Node.js. Mo ban HTML truc tiep.
  start "" "index.html"
  exit /b
)
start "" /b cmd /c "timeout /t 2 /nobreak >nul & start http://127.0.0.1:8080"
node start.mjs 8080
if errorlevel 1 pause
