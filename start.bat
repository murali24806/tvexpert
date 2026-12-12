@echo off
echo Installing (first time only)...
if not exist node_modules call npm install
call npm run dev
pause
