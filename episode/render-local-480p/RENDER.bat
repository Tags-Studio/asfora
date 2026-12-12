@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion
cd /d "%~dp0"
rem --- Which episode web folder to render (episode\<EP>-web). RENDER.bat = loop14 (hybrid cast); RENDER-loop13.bat = loop13. ---
if not defined EP set "EP=loop14"
set "WEB=%~dp0..\%EP%-web"
set "AUDIO=%~dp0..\mix.mp3"
set "CAPS=%~dp0..\captions.ass"
if not exist "%WEB%\index.html" goto :no_web
if not exist "%AUDIO%" goto :no_audio
title Sparrow %EP% Render
echo ============================================
echo  Sparrow %EP% Render
echo  480x854 (480p) / 30fps full render
echo ============================================
echo.
rem --- Find Node.js: PATH first, then common install folders ---
call :try_dir "C:\Program Files\nodejs" node
call :try_dir "C:\Program Files (x86)\nodejs" node
call :try_dir "%LOCALAPPDATA%\Programs\nodejs" node
if defined NVM_SYMLINK call :try_dir "%NVM_SYMLINK%" node
call :try_dir "%APPDATA%\nvm" node
for /d %%D in ("%APPDATA%\nvm\*") do call :try_dir "%%~D" node
if defined NVM_HOME for /d %%D in ("%NVM_HOME%\*") do call :try_dir "%%~D" node
if defined VOLTA_HOME call :try_dir "%VOLTA_HOME%\bin" node
call :try_dir "%LOCALAPPDATA%\Volta\bin" node
call :try_dir "%USERPROFILE%\.volta\bin" node
where node >nul 2>nul
if not errorlevel 1 goto :node_ok
echo [ERROR] Node.js was not found in PATH or in common install folders.
echo If Node.js is installed, add its folder to PATH manually:
echo   1. Press Win+R, type sysdm.cpl and press Enter.
echo   2. Advanced tab, then Environment Variables.
echo   3. Under User variables select Path, then Edit, then New.
echo   4. Paste the folder containing node.exe, e.g. C:\Program Files\nodejs
echo   5. Click OK, close this window and run this file again.
echo Or install Node.js LTS from https://nodejs.org/
echo ^(keep the "Add to PATH" option checked during setup^).
pause
exit /b 1
:node_ok
rem --- Find ffmpeg: this folder first, then common install folders ---
call :try_dir "%~dp0" ffmpeg
call :try_dir "C:\ffmpeg\bin" ffmpeg
call :try_dir "%LOCALAPPDATA%\Microsoft\WinGet\Links" ffmpeg
call :try_dir "C:\Program Files\ffmpeg\bin" ffmpeg
call :try_dir "C:\Program Files (x86)\ffmpeg\bin" ffmpeg
where ffmpeg >nul 2>nul
if not errorlevel 1 goto :ffmpeg_ok
echo [ERROR] ffmpeg was not found in PATH or in common install folders.
echo Easiest fix: put ffmpeg.exe ^(and ffprobe.exe^) in this same folder
echo as this file, then run this file again.
echo Or add the ffmpeg bin folder to PATH manually:
echo   1. Press Win+R, type sysdm.cpl and press Enter.
echo   2. Advanced tab, then Environment Variables.
echo   3. Under User variables select Path, then Edit, then New.
echo   4. Paste the bin folder containing ffmpeg.exe, e.g. C:\ffmpeg\bin
echo   5. Click OK, close this window and run this file again.
echo Download ffmpeg from: https://www.gyan.dev/ffmpeg/builds/
echo ^(ffmpeg-release-essentials.zip^)
pause
exit /b 1
:ffmpeg_ok
for /f "delims=" %%v in ('node --version') do echo Node %%v
for /f "delims=" %%v in ('ffmpeg -version 2^>nul ^| findstr /b "ffmpeg version"') do echo %%v
echo.
rem --- Workers = ~70%% of CPU threads (auto-detected) ---
for /f %%n in ('powershell -NoProfile -Command "[math]::Max(1,[math]::Floor([Environment]::ProcessorCount*0.7))"') do set "WORKERS=%%n"
if not defined WORKERS set "WORKERS=4"
echo CPU threads detected - using WORKERS=%WORKERS% ^(~70%% of threads^), GPU d3d11 first.
echo.
echo [1/5] Installing dependencies (npm install)...
call npm install --no-audit --no-fund
if errorlevel 1 goto :fail
echo.
echo [2/5] Installing Playwright Chromium (first run only, may download ~150MB)...
call npx playwright-core install chromium-headless-shell
if errorlevel 1 call npx playwright install chromium-headless-shell
echo.
set "CHROME="
for /f "delims=" %%p in ('powershell -NoProfile -Command "Get-ChildItem -Path \"$env:USERPROFILE\AppData\Local\ms-playwright\" -Recurse -Filter chrome-headless-shell.exe -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty FullName"') do set "CHROME=%%p"
if not defined CHROME (
  echo [ERROR] Chromium not found after install.
  echo Try running manually: npx playwright-core install chromium-headless-shell
  pause
  exit /b 1
)
echo Chromium: %CHROME%
echo Episode: %WEB%
echo.
echo [3/5] Smoke test with pixel check (d3d11 first, swiftshader fallback)...
set "W=480"
set "CHECK=1"
set "ANGLE=d3d11"
set "WORKERS=1"
call node render.mjs smoke-GPU 60,600,1500,3300,5100 1 0.92
if not errorlevel 1 goto :smoke_ok
echo d3d11 smoke failed or frames are BLACK, trying swiftshader ^(software^)...
set "ANGLE=swiftshader"
call node render.mjs smoke-SW 60,600,1500,3300,5100 1 0.92
if not errorlevel 1 goto :smoke_ok
echo [ERROR] Smoke frames are BLACK in both d3d11 and swiftshader modes.
echo Stopping before the full render. Screenshot this window and send it back.
pause
exit /b 1
:smoke_ok
set "CHECK="
for /f %%n in ('powershell -NoProfile -Command "[math]::Max(1,[math]::Floor([Environment]::ProcessorCount*0.7))"') do set "WORKERS=%%n"
echo Smoke OK. ANGLE=%ANGLE%
echo.
set "EXPECT_W=480"
echo Checking any old frames from a previous attempt...
call node check_black.mjs frames
if errorlevel 2 (
  echo Old frames are BLACK or wrong size - deleting them so RESUME does not reuse them.
  del /q frames\f*.jpg 2>nul
  echo Old black frames deleted. Full render will start from frame 0.
)
echo.
echo [4/5] Rendering 5310 frames 480x854 with %WORKERS% parallel workers. This takes a while.
echo Already-rendered frames are kept (RESUME), so you can stop and rerun.
set "RESUME=1"
start /wait /abovenormal cmd /c node render.mjs frames 0-5309 1 0.92
if errorlevel 1 goto :fail
set /a COUNT=0
for %%f in (frames\f*.jpg) do set /a COUNT+=1
echo Frames rendered: %COUNT% / 5310
if not "%COUNT%"=="5310" (
  echo [ERROR] Frame count is not 5310. Run this file again to resume missing frames.
  pause
  exit /b 1
)
echo.
echo [5/5] Encoding film-%EP%-480p.mp4 (captions + audio -14 LUFS + faststart)...
ffmpeg -y -framerate 30 -i frames/f%%04d.jpg -i "%AUDIO%" -vf "scale=480:854:flags=lanczos,ass='../captions.ass':fontsdir='fonts'" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 44100 -ac 2 -af "loudnorm=I=-14:TP=-1:LRA=11" -shortest -movflags +faststart film-%EP%-480p.mp4
if errorlevel 1 goto :fail
ffmpeg -y -v error -i film-%EP%-480p.mp4 -vf "fps=1/6,scale=160:284,tile=6x5" -frames:v 1 film-%EP%-480p-contact.jpg
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate,sample_rate,channels -of default=noprint_wrappers=1 film-%EP%-480p.mp4
echo.
echo ============================================
echo  DONE: film-%EP%-480p.mp4 + film-%EP%-480p-contact.jpg
echo  in this folder: %CD%
echo ============================================
pause
exit /b 0
:no_web
echo [ERROR] Episode folder not found: %WEB%
echo Run this file from its place inside the repo: episode\render-local-480p
pause
exit /b 1
:no_audio
echo [ERROR] mix.mp3 not found: %AUDIO%
pause
exit /b 1
:fail
echo.
echo [ERROR] A step failed. Read the message above, fix it, and run this file again.
echo Rendered frames are kept, so rerunning resumes instead of starting over.
pause
exit /b 1

rem --- Subroutine: add folder %~1 to session PATH if %~2.exe is there ---
:try_dir
where %~2 >nul 2>nul
if not errorlevel 1 exit /b 0
if not exist "%~1\%~2.exe" exit /b 0
set "PATH=%~1;%PATH%"
echo Found %~2 in %~1 - added to PATH for this session.
exit /b 0
