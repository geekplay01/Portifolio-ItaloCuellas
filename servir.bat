@echo off
cd /d "%~dp0"
echo Portfolio em http://localhost:8090  (Ctrl+C para parar)
python -m http.server 8090
