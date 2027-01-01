@echo off
chcp 65001 >nul
title MySTEAM Education - HSG Tin hoc 12 OFFLINE (Themis 1.9)
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
    py -3 MO_UNG_DUNG_OFFLINE.py
) else (
    python MO_UNG_DUNG_OFFLINE.py
)
pause
