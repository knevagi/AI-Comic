# ComicCraft Server Setup Instructions

## Prerequisites
- Python 3.8 or higher
- OpenAI API key

## Setup Instructions

### 1. Install Dependencies
```bash
cd server
pip install -r requirements.txt
```

### 2. Environment Configuration
1. Copy `env.example` to `.env`:
   ```bash
   cp env.example .env
   ```

2. Edit `.env` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=sk-your-actual-openai-api-key-here
   ```

### 3. Run the Server
```bash
python app.py
```

The server will start on `http://localhost:5000`

## API Endpoints

### POST /api/chat
Main chat endpoint for AI conversation
- **Request Body:**
  ```json
  {
    "message": "I want to create a comic about space adventures",
    "conversation_history": [
      {
        "type": "user",
        "content": "Hello!",
        "timestamp": "2024-01-15T10:30:00Z"
      }
    ]
  }
  ```
- **Response:**
  ```json
  {
    "response": "That sounds amazing! Space adventures are so exciting...",
    "success": true
  }
  ```

### POST /api/story-suggestions
Get creative story suggestions
- **Request Body:**
  ```json
  {
    "preferences": {
      "theme": "adventure",
      "characters": "animals",
      "setting": "forest"
    }
  }
  ```

### GET /api/health
Health check endpoint
- **Response:**
  ```json
  {
    "status": "healthy",
    "service": "ComicCraft API",
    "version": "1.0.0"
  }
  ```

## Development Notes
- Server runs in debug mode by default
- CORS is enabled for frontend communication
- All responses include proper error handling
- Logging is configured for debugging
