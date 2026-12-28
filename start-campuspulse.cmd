@echo off
title CampusPulse
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Get version 24 LTS from https://nodejs.org and run this again.
  pause
  exit /b 1
)
node scripts\start.mjs
pause
