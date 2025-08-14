import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import PollQuestion from './PollQuestion';
import PollResults from './PollResults';
import ChatPopup from './ChatPopup';

const StudentDashboard = () => {
  const [socket, setSocket] = useState(null);
  const [studentName, setStudentName] = useState('');
  const [isNameRegistered, setIsNameRegistered] = useState(false);
  const [activePoll, setActivePoll] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [error, setError] = useState('');
  const [students, setStudents] = useState([]);
  const [isKickedOut, setIsKickedOut] = useState(false);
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
      });

      newSocket.on('connected', (data) => {
        console.log('✅ Server confirmed connection:', data.message);
        setIsConnected(true);
        setError('');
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

      newSocket.on('nameRegistered', (data) => {
        setIsNameRegistered(true);
        setStudentName(data.name);
        setError('');
        console.log('Name registered successfully:', data.name);
      });

      newSocket.on('pollCreated', (poll) => {
        setActivePoll(poll);
        setHasAnswered(false);
        setTimeRemaining(poll.timeLimit);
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

      newSocket.on('studentRemoved', (data) => {
        if (data.studentId === newSocket.id) {
          setIsKickedOut(true);
        }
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

  useEffect(() => {
    let interval;
    if (activePoll && activePoll.isActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [activePoll, timeRemaining]);

  const handleNameSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!studentName.trim()) {
      setError('Please enter your name');
      return;
    }

    if (socket && socket.connected) {
      socket.emit('enterName', studentName.trim());
    } else {
      setError('Not connected to server. Please refresh the page.');
    }
  };

  const handleAnswerSubmit = (answer) => {
    if (socket && activePoll && !hasAnswered) {
      socket.emit('submitAnswer', { answer });
      setHasAnswered(true);
      setError('');
    }
  };

  const handleSendChatMessage = (message) => {
    if (socket) {
      socket.emit('chatMessage', message);
    }
  };

  const handleTryAgain = () => {
    setIsKickedOut(false);
    setIsNameRegistered(false);
    setStudentName('');
    setActivePoll(null);
    setHasAnswered(false);
    setError('');
    if (socket) {
      socket.connect();
    }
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

  if (isKickedOut) {
    return (
      <div className="min-h-screen bg-figma-bgPrimary flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="bg-figma-bgSecondary rounded-lg shadow-sm border border-figma-borderLight p-8 text-center">
            <div className="inline-flex items-center px-4 py-2 bg-figma-buttonPrimary rounded-full mb-6">
              <svg className="w-4 h-4 text-figma-textWhite mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
              <span className="text-figma-textWhite font-medium">PulseVote</span>
            </div>
            
            <h1 className="text-3xl font-bold text-figma-textPrimary mb-4">You have been removed</h1>
            <p className="text-figma-textSecondary mb-6">
              The host removed you from this session. You can try to join again later.
            </p>
            
            <button
              onClick={handleTryAgain}
              className="px-6 py-3 bg-figma-buttonPrimary hover:bg-figma-buttonHover text-figma-textWhite rounded-lg font-medium transition-colors duration-200"
            >
              Try again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isNameRegistered) {
    return (
      <div className="min-h-screen bg-figma-bgPrimary flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="bg-figma-bgSecondary rounded-lg shadow-sm border border-figma-borderLight p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-figma-textPrimary mb-4">Welcome to PulseVote</h1>
              <p className="text-figma-textSecondary">
                Enter your name to join the live session
              </p>
            </div>

            <div className={`mb-6 p-3 rounded-lg text-center ${
              isConnected ? 'bg-figma-success bg-opacity-10 text-figma-success' : 'bg-figma-error bg-opacity-10 text-figma-error'
            }`}>
              {isConnected ? 'Connected to server' : 'Not connected to server'}
            </div>

            {error && (
              <div className="mb-6 p-3 bg-figma-error bg-opacity-10 border border-figma-error text-figma-error rounded-lg">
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

            <form onSubmit={handleNameSubmit} className="space-y-6">
              <div>
                <label htmlFor="studentName" className="block text-sm font-medium text-figma-textPrimary mb-2">
                  Your name
                </label>
                <input
                  type="text"
                  id="studentName"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 bg-figma-bgSecondary border border-figma-borderLight rounded-lg focus:ring-2 focus:ring-figma-buttonPrimary focus:border-transparent text-lg"
                  required
                  autoFocus
                  disabled={!isConnected}
                />
              </div>

              <button
                type="submit"
                disabled={!isConnected || !studentName.trim()}
                className={`w-full py-3 px-4 rounded-lg font-medium text-lg transition-all duration-200 ${
                  isConnected && studentName.trim()
                    ? 'bg-figma-buttonPrimary hover:bg-figma-buttonHover text-figma-textWhite'
                    : 'bg-figma-borderLight text-figma-textLight cursor-not-allowed'
                }`}
              >
                {isConnected ? 'Continue' : 'Connecting...'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => window.location.href = '/'}
                className="text-figma-buttonPrimary hover:text-figma-buttonHover text-sm font-medium transition-colors duration-200"
              >
                ← Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-figma-bgPrimary">
      {/* Header */}
      <div className="bg-figma-bgSecondary shadow-sm border-b border-figma-borderLight">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-figma-textPrimary">Participant</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                isConnected ? 'bg-figma-success bg-opacity-10 text-figma-success' : 'bg-figma-error bg-opacity-10 text-figma-error'
              }`}>
                {isConnected ? `Connected as ${studentName}` : 'Disconnected'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

        <div className="bg-figma-bgSecondary rounded-lg shadow-sm border border-figma-borderLight p-8">
          {!activePoll ? (
            <div className="text-center">
              <div className="w-24 h-24 border-4 border-figma-buttonPrimary border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
              
              <h2 className="text-2xl font-bold text-figma-textPrimary mb-2">Waiting for a question</h2>
              <p className="text-figma-textSecondary">
                Hang tight—your host will post a question shortly.
              </p>
            </div>
          ) : activePoll.isActive && !hasAnswered ? (
            <PollQuestion 
              poll={activePoll}
              timeRemaining={timeRemaining}
              onAnswerSubmit={handleAnswerSubmit}
            />
          ) : (
            <PollResults 
              poll={activePoll}
              hasAnswered={hasAnswered}
              studentAnswer={activePoll.studentAnswers ? activePoll.studentAnswers[socket?.id] : null}
            />
          )}
        </div>
      </div>

      {/* Chat Button - Fixed Position Bottom Right */}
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
          isTeacher={false}
          studentName={studentName}
          students={students}
        />
      )}
    </div>
  );
};

export default StudentDashboard;

