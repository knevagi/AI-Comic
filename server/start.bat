@echo off
REM ComicCraft Flask Server Startup Script for Windows

echo 🎨 Starting ComicCraft API Server...

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.8 or higher.
    pause
    exit /b 1
)

REM Check if virtual environment exists
if not exist "venv" (
    echo 📦 Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo 🔧 Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo 📚 Installing dependencies...
pip install -r requirements.txt

REM Check if .env file exists
if not exist ".env" (
    echo ⚠️  .env file not found. Creating from template...
    copy env.example .env
    echo 📝 Please edit .env file and add your OpenAI API key before running again.
    echo    You can get an API key from: https://platform.openai.com/api-keys
    pause
    exit /b 1
)

REM Check if OpenAI API key is set
findstr /C:"your_openai_api_key_here" .env >nul
if not errorlevel 1 (
    echo ⚠️  Please update your OpenAI API key in the .env file
    echo    You can get an API key from: https://platform.openai.com/api-keys
    pause
    exit /b 1
)

REM Start the server
echo 🚀 Starting Flask server on http://localhost:5000
echo 📡 API endpoints:
echo    POST /api/chat - Main chat endpoint
echo    POST /api/story-suggestions - Get story suggestions
echo    GET /api/health - Health check
echo.
echo Press Ctrl+C to stop the server

python app.py
