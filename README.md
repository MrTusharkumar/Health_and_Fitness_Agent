# AI Chatbot - Health & Fitness Agent

This is a React-Vite frontend application that integrates directly with a Python backend API hosted on Hugging Face Spaces to provide an AI-powered health and fitness chatbot.

## Features

- Modern React UI with TailwindCSS styling
- Real-time chat interface
- Direct HTTP API integration with Hugging Face Spaces backend
- Responsive design
- Health and fitness focused AI responses

## Demo Preview
```
https://mrtusharkumar.github.io/Health_and_Fitness_Agent/
```
## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. For development:
   ```bash
   npm run dev
   ```

3. For production build:
   ```bash
   npm run build
   ```

## Deployment to Hugging Face Spaces

This project is configured for static deployment on Hugging Face Spaces.

### Steps to Deploy:

1. Create a new Hugging Face Space with the "Static" SDK
2. Upload the built files from the `dist` folder
3. The Space will serve the static React app

### Backend Integration

The frontend makes direct HTTP requests to the Gradio API hosted on Hugging Face Spaces. Make sure your backend Space is running and accessible.

Update the URL in `src/App.jsx` to match your backend Space URL:
```javascript
const response = await fetch('https://your-username-your-space-name.hf.space/api/predict', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    data: [input.trim(), messages.map(m => ({ role: m.role, content: m.content }))],
    fn_index: 0
  }),
});
```

## Project Structure

```
AI-Chatbot/
├── public/
├── src/
│   ├── App.jsx          # Main chat component with direct API integration
│   ├── index.css        # Global styles with TailwindCSS
│   └── main.jsx         # React app entry point
├── package.json
├── vite.config.js
└── README.md
```

## Technologies Used

- React 19
- Vite
- TailwindCSS
- Direct HTTP API calls for backend integration

