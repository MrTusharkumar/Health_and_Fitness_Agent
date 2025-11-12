import { useState } from 'react';

const Message = ({ message, index, copiedIndex, setCopiedIndex, avatarUrl }) => {
  return (
    <div className={`flex items-end gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
      {message.role !== 'user' && (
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
          onError={() => console.log('Assistant avatar failed to load in chat')}
        />
      )}
      <div className="max-w-[280px] sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '16px',
            boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
            backgroundColor: message.role === 'user' ? '#2563eb' : (message.content.toLowerCase().includes('error') || message.content.toLowerCase().includes('sorry') ? '#fef2f2' : '#dcfce7'),
            color: message.role === 'user' ? '#ffffff' : (message.content.toLowerCase().includes('error') || message.content.toLowerCase().includes('sorry') ? '#dc2626' : '#1f2937'),
            border: message.role === 'user' ? 'none' : (message.content.toLowerCase().includes('error') || message.content.toLowerCase().includes('sorry') ? '1px solid #fca5a5' : '1px solid #bbf7d0'),
            borderBottomRightRadius: message.role === 'user' ? '4px' : '16px',
            borderBottomLeftRadius: message.role === 'user' ? '16px' : '4px',
            position: 'relative',
            cursor: message.role === 'user' ? 'default' : 'pointer',
            transition: 'all 0.2s ease'
          }}
          className="hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          onClick={() => {
            navigator.clipboard.writeText(message.content);
            setCopiedIndex(index);
            setTimeout(() => setCopiedIndex(null), 2000);
            console.log('Message copied to clipboard');
          }}
          title="Click to copy message"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              navigator.clipboard.writeText(message.content);
            }
          }}
        >
          {message.image && (
            <img
              src={URL.createObjectURL(message.image)}
              alt="Uploaded"
              className="max-w-full h-auto rounded mb-2"
            />
          )}
          <p style={{
            whiteSpace: 'pre-wrap',
            fontSize: '14px',
            lineHeight: '1.5',
            margin: 0
          }}>{message.content}</p>
          {copiedIndex === index && (
            <div className="text-xs text-green-600 mt-1 flex items-center gap-1">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Copied!
            </div>
          )}
        </div>
        <div style={{
          fontSize: '12px',
          color: '#6b7280',
          marginTop: '4px',
          padding: '0 4px',
          textAlign: message.role === 'user' ? 'right' : 'left'
        }}>
          {message.timestamp}
        </div>
      </div>
      {message.role === 'user' && (
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          backgroundColor: '#3b82f6',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '14px',
          fontWeight: '500',
          flexShrink: 0
        }}>
          You
        </div>
      )}
    </div>
  );
};

export default Message;