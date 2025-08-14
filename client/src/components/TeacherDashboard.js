import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import CreatePoll from './CreatePoll';
import LiveResults from './LiveResults';
import StudentList from './StudentList';
import ChatPopup from './ChatPopup';

const TeacherDashboard = () => {
  const [socket, setSocket] = useState(null);
  const [activePoll, setActivePoll] = useState(null);
  const [students, setStudents] = useState([]);
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState('');
  const [pollHistory, setPollHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [connectionAttempts, setConnectionAttempts] = useState(0);

  const connectToServer = () => {
    try {
      console.log('Attempting to connect to server...');
      const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';
      const newSocket = io(backendUrl, {
        transports: ['websocket', 'polling'],
        timeout: 10000,
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      });

      newSocket.on('connect', () => {
        console.log('✅ Connected to server successfully');
        setIsConnected(true);
        setError('');
        setConnectionAttempts(0);
        
        newSocket.emit('setTeacher');
      });

      newSocket.on('connected', (data) => {
        console.log('✅ Server confirmed connection:', data.message);
        setIsConnected(true);
        setError('');
      });

      newSocket.on('teacherSet', (data) => {
        console.log('✅ Teacher role set:', data.message);
      });

      newSocket.on('disconnect', (reason) => {
        console.log('❌ Disconnected from server:', reason);
        setIsConnected(false);
        if (reason === 'io server disconnect') {
          setTimeout(() => {
            console.log('🔄 Attempting to reconnect...');
            newSocket.connect();
          }, 1000);
        }
      });

      newSocket.on('connect_error', (error) => {
        console.error('❌ Connection error:', error);
        setIsConnected(false);
        setError(`Connection failed: ${error.message}. Please check if the server is running.`);
        setConnectionAttempts(prev => prev + 1);
      });

      newSocket.on('reconnect_attempt', (attemptNumber) => {
        console.log(`🔄 Reconnection attempt ${attemptNumber}`);
        setError(`Reconnecting... Attempt ${attemptNumber}/5`);
      });

      newSocket.on('reconnect_failed', () => {
        console.error('❌ Reconnection failed');
        setError('Failed to reconnect to server. Please refresh the page.');
      });

      newSocket.on('pollCreated', (poll) => {
        setActivePoll(poll);
        setError('');
        console.log('New poll created:', poll);
      });

      newSocket.on('pollResults', (results) => {
        setActivePoll(prev => prev ? { ...prev, ...results } : null);
        console.log('Poll results updated:', results);
      });

      newSocket.on('pollEnded', (poll) => {
        setActivePoll(poll);
        setError('');
        console.log('Poll ended:', poll);
      });

      newSocket.on('studentList', (studentList) => {
        setStudents(studentList);
        console.log('Student list updated:', studentList);
      });

      newSocket.on('chatMessage', (message) => {
        setChatMessages(prev => [...prev, message]);
      });

      newSocket.on('pollHistory', (history) => {
        setPollHistory(history);
        console.log('Poll history received:', history);
      });

      newSocket.on('error', (errorMessage) => {
        setError(errorMessage);
        console.error('Socket error:', errorMessage);
      });

      setSocket(newSocket);

      return () => {
        console.log('Cleaning up socket connection...');
        newSocket.close();
      };
    } catch (error) {
      console.error('Failed to create socket connection:', error);
      setError('Failed to connect to server. Please check your network connection.');
    }
  };

  useEffect(() => {
    const cleanup = connectToServer();
    return cleanup;
  }, []);

  const handleCreatePoll = (pollData) => {
    if (socket && socket.connected) {
      socket.emit('createPoll', pollData);
      setError('');
    } else {
      setError('Not connected to server. Please refresh the page.');
    }
  };

  const handleEndPoll = () => {
    if (socket && socket.connected) {
      socket.emit('endPoll');
      setError('');
    } else {
      setError('Not connected to server. Please refresh the page.');
    }
  };

  const handleRemoveStudent = (studentId) => {
    if (socket && socket.connected) {
      socket.emit('removeStudent', studentId);
      setError('');
    } else {
      setError('Not connected to server. Please refresh the page.');
    }
  };

  const handleSendChatMessage = (message) => {
    if (socket && socket.connected) {
      socket.emit('chatMessage', message);
    } else {
      setError('Not connected to server. Please refresh the page.');
    }
  };

  const handleGetPollHistory = () => {
    if (socket && socket.connected) {
      socket.emit('getPollHistory');
      setShowHistory(!showHistory);
    }
  };

  const handleCreateNewPoll = () => {
    setActivePoll(null);
  };

  const handleRetryConnection = () => {
    setError('');
    setConnectionAttempts(0);
    if (socket) {
      socket.close();
    }
    setTimeout(() => {
      connectToServer();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-figma-bgPrimary">
      {/* Header */}
      <div className="bg-figma-bgSecondary shadow-sm border-b border-figma-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-figma-textPrimary">Host Console</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                isConnected ? 'bg-figma-success bg-opacity-10 text-figma-success' : 'bg-figma-error bg-opacity-10 text-figma-error'
              }`}>
                {isConnected ? 'Connected' : 'Disconnected'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-figma-error bg-opacity-10 border border-figma-error text-figma-error rounded-lg">
            <div className="flex items-center justify-between">
              <span>{error}</span>
              {!isConnected && (
                <button
                  onClick={handleRetryConnection}
                  className="ml-4 px-3 py-1 bg-figma-error text-white rounded text-sm hover:bg-red-700 transition-colors"
                >
                  Retry
                </button>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column - Create Poll & Student List */}
          <div className="lg:col-span-5 space-y-6">
            <CreatePoll 
              onCreatePoll={handleCreatePoll}
              activePoll={activePoll}
              onEndPoll={handleEndPoll}
            />

            <StudentList 
              students={students}
              onRemoveStudent={handleRemoveStudent}
            />
          </div>

          {/* Right Column - Live Results */}
          <div className="lg:col-span-7">
            <LiveResults 
              activePoll={activePoll}
              students={students}
              onViewHistory={handleGetPollHistory}
              pollHistory={pollHistory}
              showHistory={showHistory}
              onCreateNewPoll={handleCreateNewPoll}
            />
          </div>
        </div>
      </div>

      {/* Chat Button */}
      <button
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-figma-buttonPrimary rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-200 z-50"
      >
        <svg className="w-6 h-6 text-figma-textWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>

      {showChat && (
        <ChatPopup
          messages={chatMessages}
          onSendMessage={handleSendChatMessage}
          onClose={() => setShowChat(false)}
          isTeacher={true}
          students={students}
        />
      )}
    </div>
  );
};

export default TeacherDashboard;

