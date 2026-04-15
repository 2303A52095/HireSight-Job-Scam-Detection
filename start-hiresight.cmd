@echo off
set "APP_DIR=%~dp0"
start "HireSight Server" cmd /k "cd /d ""%APP_DIR%"" && node server.js"
timeout /t 3 /nobreak >nul
start "" http://127.0.0.1:5000
