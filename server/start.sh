#!/bin/bash

# ComicCraft Flask Server Startup Script

echo "🎨 Starting ComicCraft API Server..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8 or higher."
    exit 1
fi

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "📚 Installing dependencies..."
pip install -r requirements.txt

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found. Creating from template..."
    cp env.example .env
    echo "📝 Please edit .env file and add your OpenAI API key before running again."
    echo "   You can get an API key from: https://platform.openai.com/api-keys"
    exit 1
fi

# Check if OpenAI API key is set
if grep -q "your_openai_api_key_here" .env; then
    echo "⚠️  Please update your OpenAI API key in the .env file"
    echo "   You can get an API key from: https://platform.openai.com/api-keys"
    exit 1
fi

# Start the server
echo "🚀 Starting Flask server on http://localhost:5000"
echo "📡 API endpoints:"
echo "   POST /api/chat - Main chat endpoint"
echo "   POST /api/story-suggestions - Get story suggestions"
echo "   GET /api/health - Health check"
echo ""
echo "Press Ctrl+C to stop the server"

python app.py
