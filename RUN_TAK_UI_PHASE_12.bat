@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required to serve this UI at http://127.0.0.1:5180
  pause
  exit /b 1
)
start "TAK UI Phase 12 Server" /min cmd /c node "%~dp0serve-ui.mjs"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:5180/"
endlocal
