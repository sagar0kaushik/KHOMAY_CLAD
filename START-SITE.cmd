@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Install Node.js LTS, then run this file again.
  pause
  exit /b 1
)
if not exist node_modules (
  call npm ci
  if errorlevel 1 (
    echo Dependency installation failed. Check the error above and your internet connection.
    pause
    exit /b 1
  )
)
echo Keep this window open while using the website.
call npm run dev -- --host 127.0.0.1 --open
pause
