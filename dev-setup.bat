@echo off
REM Development startup script for AI Resume Analyzer (Windows)
REM This batch file sets up both backend and frontend for development

setlocal enabledelayedexpansion

echo =====================================
echo AI Resume Analyzer - Dev Setup
echo =====================================
echo.

REM Check Python
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python 3 is not installed
    echo Please install Python 3.9+ from https://www.python.org
    pause
    exit /b 1
) else (
    echo ✅ Python found
    python --version
)

echo.

REM Check Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed
    echo Please install Node.js 16+ from https://nodejs.org
    pause
    exit /b 1
) else (
    echo ✅ Node.js found
    node --version
)

echo.
echo Setting up Backend...

REM Backend setup
cd backend

REM Create virtual environment if it doesn't exist
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Create .env if it doesn't exist
if not exist ".env" (
    echo Creating .env file...
    copy .env.example .env
    echo ⚠️  Please update .env with your settings
)

REM Install dependencies
echo Installing Python dependencies...
pip install -r requirements.txt >nul 2>&1
if errorlevel 1 (
    echo ❌ Failed to install backend dependencies
) else (
    echo ✅ Backend dependencies installed
)

cd ..

echo.
echo Setting up Frontend...

REM Frontend setup
cd frontend

REM Create .env if it doesn't exist
if not exist ".env" (
    echo Creating .env file...
    copy .env.example .env
)

REM Install dependencies
if not exist "node_modules" (
    echo Installing Node dependencies...
    call npm install >nul 2>&1
    if errorlevel 1 (
        echo ❌ Failed to install frontend dependencies
    ) else (
        echo ✅ Frontend dependencies installed
    )
) else (
    echo ✅ Frontend dependencies already installed
)

cd ..

echo.
echo =====================================
echo Setup Complete!
echo =====================================
echo.
echo To start development:
echo.
echo Terminal 1 (Backend):
echo   cd backend
echo   venv\Scripts\activate
echo   uvicorn app.main:app --reload
echo.
echo Terminal 2 (Frontend):
echo   cd frontend
echo   npm start
echo.
echo Then open:
echo   Frontend: http://localhost:3000
echo   Backend: http://localhost:8000
echo   API Docs: http://localhost:8000/api/docs
echo.
pause
