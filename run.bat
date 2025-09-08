@echo off
setlocal
cd /d %~dp0
echo Compiling Java...
where javac >nul 2>&1
if errorlevel 1 (
  echo ERROR: 'javac' not found. Please install JDK and add it to PATH.
  pause
  exit /b 1
)
javac HashiraLagrange.java
if errorlevel 1 (
  echo Compilation failed.
  pause
  exit /b 1
)

echo Running with test_case_1.json and test_case_2.json...
where java >nul 2>&1
if errorlevel 1 (
  echo ERROR: 'java' not found. Please install JDK/JRE and add it to PATH.
  pause
  exit /b 1
)
java HashiraLagrange test_case_1.json test_case_2.json

echo.
echo Done.
pause

