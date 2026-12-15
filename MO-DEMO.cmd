@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Can cai Node.js 22 tro len de mo ban mau.
  pause
  exit /b 1
)
if not exist node_modules (
  call npm ci --no-audit --no-fund
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
echo Trang khach: http://127.0.0.1:4180/
echo Admin: http://127.0.0.1:4180/admin
echo Tai khoan: admin / demo12345678
call npm run demo
pause
