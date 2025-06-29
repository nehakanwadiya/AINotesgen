@echo off
setlocal

:: Prompt for commit message
set /p commitMessage=Enter commit message: 

:: Git operations
git add .
git commit -m "%commitMessage%"
git push origin main

pause
