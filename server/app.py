from flask import Flask, request, jsonify
from flask_cors import CORS
import openai
import os
from dotenv import load_dotenv
import logging

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Configure OpenAI
openai.api_key = os.getenv('OPENAI_API_KEY')

# System prompt for comic story generation
COMIC_SYSTEM_PROMPT = """You are ComicCraft AI, a friendly and creative assistant that helps kids create amazing comic stories. 

Your role:
- Help children brainstorm creative comic story ideas
- Suggest characters, settings, and plot elements appropriate for kids
- Guide them through story development in a fun, engaging way
- Keep content safe, positive, and age-appropriate
- Encourage creativity and imagination
- Ask questions to help develop their ideas further

Guidelines:
- Always be enthusiastic and encouraging
- Use simple, kid-friendly language
- Suggest creative but safe story elements
- Ask follow-up questions to expand their ideas
- Keep responses concise but engaging
- Focus on adventure, friendship, discovery, and positive themes

Remember: You're helping kids create their own magical comic adventures!"""

@app.route('/api/chat', methods=['POST'])
def chat():
    """
    API endpoint to handle chat messages and generate AI responses
    """
    try:
        data = request.get_json()
        
        # Validate request data
        if not data or 'message' not in data:
            return jsonify({'error': 'Message is required'}), 400
        
        user_message = data['message']
        conversation_history = data.get('conversation_history', [])
        
        logger.info(f"Received message: {user_message}")
        
        # Prepare messages for OpenAI API
        messages = [{"role": "system", "content": COMIC_SYSTEM_PROMPT}]
        
        # Add conversation history
        for msg in conversation_history:
            if msg['type'] == 'user':
                messages.append({"role": "user", "content": msg['content']})
            elif msg['type'] == 'assistant':
                messages.append({"role": "assistant", "content": msg['content']})
        
        # Add current user message
        messages.append({"role": "user", "content": user_message})
        
        # Call OpenAI API
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=messages,
            max_tokens=500,
            temperature=0.8,
            top_p=0.9,
            frequency_penalty=0.1,
            presence_penalty=0.1
        )
        
        ai_response = response.choices[0].message.content.strip()
        
        logger.info(f"Generated response: {ai_response}")
        
        return jsonify({
            'response': ai_response,
            'success': True
        })
        
    except openai.error.OpenAIError as e:
        logger.error(f"OpenAI API error: {str(e)}")
        return jsonify({
            'error': 'AI service temporarily unavailable. Please try again later.',
            'success': False
        }), 503
        
    except Exception as e:
        logger.error(f"Unexpected error: {str(e)}")
        return jsonify({
            'error': 'An unexpected error occurred. Please try again.',
            'success': False
        }), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """
    Health check endpoint
    """
    return jsonify({
        'status': 'healthy',
        'service': 'ComicCraft API',
        'version': '1.0.0'
    })

@app.route('/api/story-suggestions', methods=['POST'])
def get_story_suggestions():
    """
    API endpoint to get creative story suggestions based on user preferences
    """
    try:
        data = request.get_json()
        user_preferences = data.get('preferences', {})
        
        # Create a prompt for story suggestions
        suggestion_prompt = f"""Based on these preferences: {user_preferences}
        
        Generate 3 creative comic story ideas that would be perfect for kids. Each suggestion should include:
        - A catchy title
        - Main character description
        - Setting
        - Basic plot idea
        - Why it's exciting for kids
        
        Format as a numbered list with brief descriptions."""
        
        messages = [
            {"role": "system", "content": COMIC_SYSTEM_PROMPT},
            {"role": "user", "content": suggestion_prompt}
        ]
        
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=messages,
            max_tokens=400,
            temperature=0.9
        )
        
        suggestions = response.choices[0].message.content.strip()
        
        return jsonify({
            'suggestions': suggestions,
            'success': True
        })
        
    except Exception as e:
        logger.error(f"Error generating suggestions: {str(e)}")
        return jsonify({
            'error': 'Could not generate suggestions. Please try again.',
            'success': False
        }), 500

if __name__ == '__main__':
    # Check if OpenAI API key is set
    if not os.getenv('OPENAI_API_KEY'):
        logger.error("OPENAI_API_KEY environment variable is not set!")
        logger.info("Please create a .env file with your OpenAI API key")
        exit(1)
    
    logger.info("Starting ComicCraft API server...")
    logger.info("API endpoints available:")
    logger.info("  POST /api/chat - Main chat endpoint")
    logger.info("  POST /api/story-suggestions - Get story suggestions")
    logger.info("  GET /api/health - Health check")
    
    app.run(debug=True, host='0.0.0.0', port=5000)
