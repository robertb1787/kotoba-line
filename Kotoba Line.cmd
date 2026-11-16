@echo off
rem Starts the local server (if not already running) and opens the app in its own window.
cd /d "%~dp0"
set URL=http://localhost:4321/
powershell -NoProfile -Command "try{(New-Object Net.Sockets.TcpClient('127.0.0.1',4321)).Close();exit 0}catch{exit 1}"
if errorlevel 1 start "Kotoba Line server" /min node server.js
timeout /t 1 /nobreak >nul
set EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe
set CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe
if exist "%EDGE%" ( start "" "%EDGE%" --app=%URL% ) else if exist "%CHROME%" ( start "" "%CHROME%" --app=%URL% ) else ( start "" %URL% )
