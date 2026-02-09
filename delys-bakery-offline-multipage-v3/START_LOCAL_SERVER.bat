@echo off
title Delys Bakery - Servidor local (opcional)
cd /d "%~dp0"
echo Iniciando servidor local en http://localhost:8000 ...
echo (Cierra esta ventana para detenerlo.)
python -m http.server 8000 >nul 2>&1
if errorlevel 1 (
  echo.
  echo No se pudo ejecutar "python". Si no tienes Python instalado, abre index.html directo.
  pause
)
