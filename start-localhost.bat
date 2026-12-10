@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Get it from https://nodejs.org then run this again. & pause & exit /b)
if not exist node_modules (
  echo Installing packages, first run only...
  call npm install || (pause & exit /b)
)
echo.
echo Nuo Labs is starting at http://localhost:3000  -  keep this window open.
start "" /min cmd /c "timeout /t 8 >nul & start http://localhost:3000"
call npm run dev -- -H 0.0.0.0
pause
