import { useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import Message from './Message';
import WelcomeMessage from './WelcomeMessage';
import InputArea from './InputArea';

// Chat interface with messages
const ChatInterface = ({ messages, input, setInput, handleKeyPress, sendMessage, isLoading, messagesEndRef, messagesContainerRef, showScrollButton, scrollToBottom, setDrawerOpen, drawerOpen, selectedImage, setSelectedImage, showEmojiPicker, setShowEmojiPicker }) => {
  // Use a fitness-related image for the avatar
  const avatarUrl = "images.jpg";
  const [copiedIndex, setCopiedIndex] = useState(null);

  return (
    <div  className="flex flex-col h-full bg-sky-200">
      {/* Header with menu button */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <button
          onClick={() => setDrawerOpen(!drawerOpen)}
          className="p-2 rounded-md hover:bg-gray-100 transition-colors"
          aria-label="Toggle chat history"
          aria-expanded={drawerOpen}
        >
          <MenuIcon />
        </button>
        <h1 className="text-lg font-semibold text-gray-900">AI Health Assistant</h1>
        <div className="w-10"></div> {/* Spacer for centering */}
      </div>
      <div
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto p-2 sm:p-4 bg-gray-50 relative"
        role="log"
        aria-live="polite"
        aria-label="Chat messages"
      >
        <div className="max-w-4xl mx-auto space-y-3 sm:space-y-4 px-2 sm:px-0">
          {messages.length === 0 && !isLoading && (
            <WelcomeMessage avatarUrl={avatarUrl} />
          )}
          {messages.map((message, index) => (
            <Message
              key={index}
              message={message}
              index={index}
              copiedIndex={copiedIndex}
              setCopiedIndex={setCopiedIndex}
              avatarUrl={avatarUrl}
            />
          ))}
          {isLoading && (
            <div className="flex items-end gap-3 justify-start">
              <img
                src={avatarUrl}
                alt="Assistant"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  flexShrink: 0
                }}
                onError={() => console.log('Loading avatar failed to load')}
              />
              {console.log('Loading indicator displayed')}
              <div className="max-w-xs lg:max-w-md xl:max-w-lg">
                <div className="px-4 py-3 rounded-2xl rounded-bl-md shadow-sm bg-green-100 text-gray-800 border border-green-200">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Typing</span>
                    <div className="flex gap-1">
                      <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></div>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-gray-500 mt-1 px-1 text-left">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Scroll to bottom button */}
        {showScrollButton && (
          <button
            onClick={scrollToBottom}
            style={{
              position: 'absolute',
              bottom: '20px',
              right: '20px',
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              zIndex: 10
            }}
            aria-label="Scroll to bottom"
            title="Scroll to latest message"
          >
           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M12 5V19M5 12L12 19L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
           </svg>
         </button>
        )}
      </div>
      <InputArea
        input={input}
        setInput={setInput}
        handleKeyPress={handleKeyPress}
        sendMessage={sendMessage}
        selectedImage={selectedImage}
        setSelectedImage={setSelectedImage}
        showEmojiPicker={showEmojiPicker}
        setShowEmojiPicker={setShowEmojiPicker}
      />
    </div>
  );
};

export default ChatInterface;