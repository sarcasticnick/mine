@echo off
setlocal

cd /d "%~dp0"

if "%1"=="" (
  set PORT=3000
) else (
  set PORT=%1
)

rem Build and serve the production bundle
call npm run build

rem Use Vite preview for a “browser too” static build.
npx vite preview --host 0.0.0.0 --port %PORT%

