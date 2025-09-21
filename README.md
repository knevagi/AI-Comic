# 🎨 ComicCraft - AI-Powered Comic Creation for Kids

ComicCraft is an innovative web application that empowers children to create amazing comic stories using AI assistance. Built with Next.js frontend and Flask backend, it provides a safe, fun, and creative environment for young storytellers.

![ComicCraft Logo](https://img.shields.io/badge/ComicCraft-AI%20Comics-blue?style=for-the-badge&logo=comic)

## ✨ Features

### 🎯 **For Kids**
- **AI Story Assistant**: Get creative help with story ideas, characters, and plots
- **ChatGPT-like Interface**: Familiar chat experience with conversation history
- **Kid-Safe Content**: All AI responses are filtered for age-appropriate content
- **Easy to Use**: Intuitive interface designed specifically for young creators
- **Story Templates**: Quick-start prompts for different adventure types

### 👨‍👩‍👧‍👦 **For Parents**
- **Safe Environment**: Content moderation and kid-friendly AI responses
- **No Account Required**: Start creating immediately
- **Educational Value**: Encourages creativity, writing, and storytelling skills
- **Progress Tracking**: View conversation history and story development

### 🎨 **Creative Features**
- **Multiple Story Types**: Space adventures, princess tales, animal stories, superheroes
- **Interactive Chat**: Real-time AI assistance for story development
- **Conversation History**: Save and continue multiple comic projects
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 🏗️ Architecture

```
ComicCraft/
├── ai-comics/          # Next.js Frontend
│   ├── src/
│   │   ├── app/        # App Router pages
│   │   └── lib/        # API utilities
│   └── package.json
├── server/             # Flask Backend
│   ├── app.py         # Main Flask application
│   ├── requirements.txt
│   └── README.md
└── README.md          # This file
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ and npm
- **Python** 3.8+
- **OpenAI API Key** ([Get one here](https://platform.openai.com/api-keys))

### 1. Clone the Repository
```bash
git clone <repository-url>
cd AI-Comic
```

### 2. Setup Backend (Flask Server)
```bash
cd server

# Copy environment template
cp env.example .env

# Edit .env and add your OpenAI API key
# OPENAI_API_KEY=sk-your-actual-api-key-here

# Start the server (Windows)
start.bat

# Or start manually
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
python app.py
```

The Flask server will start on `http://localhost:5000`

### 3. Setup Frontend (Next.js)
```bash
cd ai-comics

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will start on `http://localhost:3000`

### 4. Start Creating!
1. Open `http://localhost:3000` in your browser
2. Click "Start Creating" or "Make a Comic"
3. Choose a story template or start typing your own idea
4. Chat with the AI to develop your comic story!

## 🔧 API Endpoints

### Chat API
- **POST** `/api/chat` - Main chat endpoint for AI conversation
- **POST** `/api/story-suggestions` - Get creative story suggestions
- **GET** `/api/health` - Health check endpoint

### Example API Usage
```javascript
// Send a message to the AI
const response = await fetch('http://localhost:5000/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: "I want to create a space adventure comic",
    conversation_history: []
  })
});
```

## 🛠️ Technology Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Custom Fonts** - Baloo 2, Fredoka, Nunito for kid-friendly design

### Backend
- **Flask** - Python web framework
- **OpenAI GPT-3.5-turbo** - AI language model
- **Flask-CORS** - Cross-origin resource sharing
- **python-dotenv** - Environment variable management

### Development
- **ESLint** - Code linting
- **TypeScript** - Static type checking
- **Git** - Version control

## 🎨 Design Philosophy

ComicCraft is designed with children in mind:

- **🌈 Colorful & Playful**: Bright gradients and friendly colors
- **📱 Mobile-First**: Responsive design for all devices
- **🎯 Intuitive**: Simple navigation and clear actions
- **🛡️ Safe**: Content filtering and age-appropriate responses
- **✨ Engaging**: Interactive elements and smooth animations

## 📁 Project Structure

```
ai-comics/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Landing page
│   │   ├── prompt/
│   │   │   └── page.tsx     # Chat interface
│   │   ├── layout.tsx        # Root layout
│   │   └── globals.css       # Global styles
│   └── lib/
│       └── api.ts           # API utilities
├── public/                   # Static assets
└── package.json

server/
├── app.py                   # Flask application
├── requirements.txt         # Python dependencies
├── env.example             # Environment template
├── start.sh                # Linux/Mac startup script
├── start.bat               # Windows startup script
└── README.md               # Server documentation
```

## 🔒 Security & Privacy

- **No Data Storage**: Conversations are not permanently stored
- **API Key Security**: Environment variables for sensitive data
- **CORS Protection**: Configured for secure cross-origin requests
- **Content Filtering**: AI responses are designed to be kid-safe
- **No User Accounts**: No personal data collection required

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd ai-comics
npm run build
# Deploy to Vercel or your preferred platform
```

### Backend (Railway/Heroku)
```bash
cd server
# Add Procfile for deployment platform
# Set environment variables in deployment dashboard
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenAI** for providing the GPT-3.5-turbo API
- **Next.js Team** for the amazing React framework
- **Flask Community** for the lightweight Python web framework
- **Tailwind CSS** for the utility-first CSS framework

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Review the server [README](server/README.md) for backend setup
3. Create a new issue with detailed information

---

**Made with ❤️ for young creators everywhere!** 🎨✨

*ComicCraft - Where imagination meets AI technology*