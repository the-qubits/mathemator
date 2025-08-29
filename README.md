# Mathemator - AI-Powered Manim Animation Generator

A sophisticated tool that generates stunning mathematical animations from natural language prompts using Manim and AI. Built with a modern Gen Z aesthetic featuring neon colors and subtle animations.

## ✨ Features

- **AI-Powered Animation Generation**: Convert text descriptions into complex mathematical animations
- **Natural Language Understanding**: Advanced prompt processing to understand user intent
- **Real-time Preview**: See your animations come to life as they're generated
- **Export Options**: Save animations in multiple formats (MP4, GIF, SVG)
- **Deployment Ready**: Includes Docker configuration for easy deployment

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- Docker (for deployment)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd mathemator
   ```

2. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Install Node.js dependencies**
   ```bash
   cd frontend
   npm install
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your API keys
   ```

5. **Run the backend**
   ```bash
   python app.py
   ```

6. **Run the frontend**
   ```bash
   cd frontend
   npm run dev
   ```

7. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎨 UI Features

- **Neon Color Scheme**: Inspired by Cursor's homepage with subtle neon accents
- **Smooth Animations**: CSS transitions and micro-interactions
- **Responsive Design**: Works perfectly on all devices
- **Dark Mode**: Easy on the eyes with beautiful contrast
- **Interactive Elements**: Hover effects and smooth transitions

## 🔧 Configuration

### Environment Variables
- `OPENAI_API_KEY`: Your OpenAI API key for AI processing
- `MANIM_QUALITY`: Animation quality (production, medium_quality, low_quality)
- `MAX_ANIMATION_DURATION`: Maximum animation length in seconds

### Manim Settings
- Customizable animation parameters
- Quality presets for different use cases
- Export format options

## 🚀 Deployment

### Docker Deployment
```bash
docker-compose up -d
```

### Cloud Deployment
The project includes configurations for:
- Heroku
- AWS
- Google Cloud Platform
- DigitalOcean

## 📁 Project Structure

```
mathemator/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── frontend/             # React frontend
│   ├── src/
│   ├── package.json
│   └── public/
├── backend/              # Backend logic
│   ├── animation/
│   ├── ai/
│   └── utils/
├── docker-compose.yml    # Docker configuration
├── Dockerfile           # Docker image
└── README.md            # This file
```

## 🎯 Usage Examples

### Simple Animation
```
"Create a bouncing ball with a trail effect"
```

### Mathematical Animation
```
"Show the derivative of x² as the slope of the tangent line changes"
```

### Complex Scene
```
"Create a 3D scene with rotating cubes and particle effects"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Manim community for the amazing animation library


---

**Made with ❤️**
