import { useRef } from 'react';
import EmojiPicker from 'emoji-picker-react';

const InputArea = ({ input, setInput, handleKeyPress, sendMessage, selectedImage, setSelectedImage, showEmojiPicker, setShowEmojiPicker }) => {
  const fileInputRef = useRef(null);

  return (
    <div className="p-6  border-t border-gray-100">
      <div className="relative max-w-2xl mx-auto">
        <div className="rainbow-border">
          <div className="input-container flex items-center">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="text-gray-400 mr-2"
              aria-label="Upload image"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5V19M5 12H19" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>

            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  if (!file.type.startsWith('image/')) {
                    alert('Please select an image file');
                    return;
                  }
                  if (file.size > 5 * 1024 * 1024) { // 5MB
                    alert('Image size must be less than 5MB');
                    return;
                  }
                  setSelectedImage(file);
                }
              }}
              accept="image/*"
              style={{ display: 'none' }}
            />
            {selectedImage && (
              <div className="mr-2 relative">
                <img
                  src={URL.createObjectURL(selectedImage)}
                  alt="Selected"
                  className="w-10 h-10 rounded object-cover"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 text-xs flex items-center justify-center"
                  aria-label="Remove image"
                >
                  ×
                </button>
              </div>
            )}
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything..."
              className="flex-1 h-12 p-0 bg-transparent border-none focus:ring-0 text-gray-800 text-base"
            />
            <button
              onClick={() => {
                console.log('Emoji button clicked, toggling picker');
                setShowEmojiPicker(!showEmojiPicker);
              }}
              className="text-gray-400 mr-2"
              aria-label="Toggle emoji picker"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="#6B7280" strokeWidth="1.5"/>
                <circle cx="8" cy="10" r="1.5" fill="#6B7280"/>
                <circle cx="16" cy="10" r="1.5" fill="#6B7280"/>
                <path d="M8 15C8 15 9.5 17 12 17C14.5 17 16 15 16 15" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
        {showEmojiPicker && (
          <div className="absolute top-0 -mt-[410px] right-0 z-[9999]">
            <EmojiPicker
              onEmojiClick={(emojiData) => {
                setInput(prev => prev + emojiData.emoji);
                setShowEmojiPicker(false);
              }}
              theme="light"
              width={350}
              height={400}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default InputArea;