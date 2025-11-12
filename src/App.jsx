import { useState, useRef, useEffect } from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Toolbar from '@mui/material/Toolbar';
import ChatHistoryDrawer from './components/ChatHistoryDrawer';
import ChatInterface from './components/ChatInterface';

const drawerWidth = 240;

const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme }) => ({
    flexGrow: 1,
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`,
    variants: [
      {
        props: ({ open }) => open,
        style: {
          transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
          }),
          marginLeft: 0,
        },
      },
    ],
  }),
);






function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false); // Start closed for mobile
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const isLoadedRef = useRef(false);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScroll = () => {
    if (messagesContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
      const isNearBottom = scrollTop + clientHeight >= scrollHeight - 100;
      setShowScrollButton(!isNearBottom);
    }
  };

  useEffect(() => {
    // Load messages from localStorage on app initialization
    const savedMessages = localStorage.getItem('chatMessages');
    if (savedMessages) {
      try {
        const parsedMessages = JSON.parse(savedMessages);
        if (Array.isArray(parsedMessages)) {
          setMessages(parsedMessages);
        }
      } catch (error) {
        console.error('Error loading messages from localStorage:', error);
      }
    }
    isLoadedRef.current = true;
  }, []);

  useEffect(() => {
    if (messages.length) {
      scrollToBottom();
    }
  }, [messages]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  useEffect(() => {
    // Save messages to localStorage when messages change (after initial load)
    if (isLoadedRef.current && messages.length > 0) {
      try {
        localStorage.setItem('chatMessages', JSON.stringify(messages));
      } catch (error) {
        console.error('Error saving messages to localStorage:', error);
      }
    }
  }, [messages]);
  
  const sendMessage = async (image = null) => {
    if ((!input.trim() && !image) || isLoading) return;

    const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
    // API key validation (removed debug logs for production)

    const userMessage = {
      role: 'user',
      content: input.trim(),
      image: image,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setSelectedImage(null);
    setIsLoading(true);

    try {
      // System prompt for health and fitness agent
      const systemPrompt = "You are a helpful health and fitness agent. Your primary role is to assist users with advice on health, fitness, nutrition, exercise routines, wellness, and related topics. Provide accurate, evidence-based information, prioritize user safety, and always recommend consulting qualified healthcare professionals for personalized medical advice, diagnoses, or treatments. Encourage balanced lifestyles, sustainable habits, and avoid promoting extreme or unsafe practices. Respond empathetically and supportively to user queries. If a query involves potential health risks, advise seeking professional help immediately.";

      // Prepare conversation history for Gemini
      const conversationHistory = [
        {
          role: 'user',
          parts: [{ text: systemPrompt }]
        },
        {
          role: 'model',
          parts: [{ text: "I understand. I'm here to help with health and fitness advice in a safe, evidence-based way." }]
        }
      ];

      // Add previous messages
      messages.forEach(m => {
        conversationHistory.push({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }]
        });
      });

      // Add current user message
      const userParts = [];
      if (input.trim()) {
        userParts.push({ text: input.trim() });
      }
      if (image) {
        const base64 = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result.split(',')[1]);
          reader.readAsDataURL(image);
        });
        userParts.push({
          inlineData: {
            mimeType: image.type,
            data: base64
          }
        });
      }
      conversationHistory.push({
        role: 'user',
        parts: userParts
      });

      // Send request to Gemini API
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: conversationHistory
        }),
      });

      // Response validation

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Response error text:', errorText);
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const result = await response.json();

      const assistantContent = result.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I couldn't provide a response.";

      const assistantMessage = {
        role: 'assistant',
        content: assistantContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setInput('');
    setIsLoading(false);
    // Clear localStorage for new chat
    try {
      localStorage.removeItem('chatMessages');
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh', backgroundColor: 'white', fontFamily: 'sans-serif' }}>
      <CssBaseline />
      <ChatHistoryDrawer open={drawerOpen} onToggle={setDrawerOpen} messages={messages} onNewChat={handleNewChat} />
      <Main open={drawerOpen}>
        <ChatInterface
          messages={messages}
          input={input}
          setInput={setInput}
          handleKeyPress={handleKeyPress}
          sendMessage={sendMessage}
          isLoading={isLoading}
          messagesEndRef={messagesEndRef}
          messagesContainerRef={messagesContainerRef}
          showScrollButton={showScrollButton}
          scrollToBottom={scrollToBottom}
          setDrawerOpen={setDrawerOpen}
          drawerOpen={drawerOpen}
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
          showEmojiPicker={showEmojiPicker}
          setShowEmojiPicker={setShowEmojiPicker}
        />
      </Main>
    </Box>
  );
}

export default App;


