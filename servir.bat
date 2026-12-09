@echo off
cd /d "%~dp0"
echo Portfolio em http://localhost:8090  (feche esta janela ou Ctrl+C para parar)
start "" http://localhost:8090/index.html
python -m http.server 8090 --bind 127.0.0.1
