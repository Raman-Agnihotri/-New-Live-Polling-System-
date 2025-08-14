import React, { useState, useEffect, useRef } from 'react';

const ChatPopup = ({ messages, onSendMessage, onClose, isTeacher, studentName, students = [] }) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);
  const [activeTab, setActiveTab] = useState('chat');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim());
      setNewMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-figma-bgSecondary rounded-lg shadow-lg w-full max-w-2xl h-[600px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-figma-borderLight">
          <div className="flex items-center space-x-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              isTeacher ? 'bg-figma-buttonPrimary' : 'bg-figma-buttonSecondary'
            }`}>
              <svg className="w-5 h-5 text-figma-textWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-figma-textPrimary">Chat</h3>
              <p className="text-sm text-figma-textSecondary">
                {isTeacher ? 'Host' : `You: ${studentName}`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-figma-textSecondary hover:text-figma-textPrimary hover:bg-figma-bgPrimary rounded-lg transition-colors duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-figma-borderLight">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors duration-200 ${
              activeTab === 'chat'
                ? 'text-figma-textPrimary border-b-2 border-figma-buttonPrimary'
                : 'text-figma-textSecondary hover:text-figma-textPrimary'
            }`}
          >
            Chat
          </button>
          <button
            onClick={() => setActiveTab('participants')}
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors duration-200 ${
              activeTab === 'participants'
                ? 'text-figma-textPrimary border-b-2 border-figma-buttonPrimary'
                : 'text-figma-textSecondary hover:text-figma-textPrimary'
            }`}
          >
            Participants ({students.length})
          </button>
        </div>

        {/* Content */}
        {activeTab === 'chat' ? (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-figma-bgPrimary rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-figma-textLight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <p className="text-figma-textSecondary">No messages yet</p>
                  <p className="text-sm text-figma-textLight mt-1">Say hello to start the conversation</p>
                </div>
              ) : (
                messages.map((message) => {
                  const isCurrentUser = (isTeacher && message.isTeacher) || 
                                      (!isTeacher && message.senderId !== 'teacher' && message.sender === studentName);
                  
                  return (
                    <div
                      key={message.id}
                      className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        isCurrentUser
                          ? 'bg-figma-buttonPrimary text-figma-textWhite'
                          : 'bg-figma-bgPrimary text-figma-textPrimary'
                      }`}>
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-sm font-medium">
                            {message.isTeacher ? 'Host' : message.sender}
                          </span>
                          <span className={`text-xs ${
                            isCurrentUser ? 'text-figma-textWhite text-opacity-80' : 'text-figma-textSecondary'
                          }`}>
                            {formatTime(message.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed">{message.message}</p>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-figma-borderLight">
              <form onSubmit={handleSubmit} className="flex space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type a message"
                  className="flex-1 px-3 py-2 border border-figma-borderLight rounded-lg focus:ring-2 focus:ring-figma-buttonPrimary focus:border-transparent resize-none"
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="px-4 py-2 bg-figma-buttonPrimary hover:bg-figma-buttonHover text-figma-textWhite rounded-lg font-medium transition-colors duration-200 disabled:bg-figma-borderLight disabled:text-figma-textLight disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>
          </>
        ) : (
          /* Participants Tab */
          <div className="flex-1 p-4">
            {students.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-figma-bgPrimary rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-figma-textLight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <p className="text-figma-textSecondary">No participants yet</p>
                <p className="text-sm text-figma-textLight mt-1">People appear here once they join</p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="text-center mb-4">
                  <h4 className="font-semibold text-figma-textPrimary">Active participants</h4>
                  <p className="text-sm text-figma-textSecondary">{students.length} connected</p>
                </div>
                {students.map((student) => (
                  <div key={student.id} className="flex items-center space-x-3 p-3 bg-figma-bgPrimary rounded-lg">
                    <div className="w-8 h-8 bg-figma-buttonPrimary rounded-full flex items-center justify-center">
                      <span className="text-figma-textWhite text-sm font-medium">
                        {student.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-figma-textPrimary">{student.name}</p>
                      <p className="text-xs text-figma-textSecondary">
                        Joined {new Date(student.joinedAt).toLocaleTimeString()}
                      </p>
                    </div>
                    <div className="w-2 h-2 bg-figma-success rounded-full"></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPopup;

