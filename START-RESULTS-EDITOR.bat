@echo off
title LFCL Results Editor
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   Node.js is needed once to run the LFCL results helper.
  echo   1. Download the "LTS" version from https://nodejs.org
  echo   2. Install it ^(keep the default options^)
  echo   3. Double-click this file again
  echo.
  start "" https://nodejs.org/en/download
  pause
  exit /b 1
)
node results-server.js
echo.
echo   The results helper has stopped.
pause
