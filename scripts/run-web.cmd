@echo off
cd /d "%~dp0.."
npm --workspace apps/web run start
