const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

// Enhanced CORS configuration for production
const io = socketIo(server, {
  cors: {
    origin: [
      "http://localhost:3000", 
      "http://127.0.0.1:3000",
      "https://live-polling-system-egt7.onrender.com", // Your Render backend URL
      "https://*.vercel.app", // Allow all Vercel domains
      "https://*.netlify.app"  // Allow all Netlify domains
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"]
  },
  transports: ['websocket', 'polling']
});

// Middleware
app.use(cors({
  origin: [
    "http://localhost:3000", 
    "http://127.0.0.1:3000",
    "https://live-polling-system-egt7.onrender.com", // Your Render backend URL
    "https://*.vercel.app", // Allow all Vercel domains
    "https://*.netlify.app"  // Allow all Netlify domains
  ],
  credentials: true
}));
app.use(express.json());

// Store active polls, completed polls, and students
let activePoll = null;
let completedPolls = [];
let students = new Map();
let pollTimer = null;

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // Send immediate connection confirmation
  socket.emit('connected', { message: 'Connected to server successfully' });

  // Teacher identification
  socket.on('setTeacher', () => {
    socket.teacherId = 'teacher';
    console.log('Teacher connected:', socket.id);
    socket.emit('teacherSet', { message: 'Teacher role set successfully' });
  });

  // Teacher creates a new poll
  socket.on('createPoll', (pollData) => {
    // End current active poll if exists
    if (activePoll && activePoll.isActive) {
      endPoll();
    }

    activePoll = {
      id: Date.now(),
      question: pollData.question,
      options: pollData.options,
      timeLimit: pollData.timeLimit || 60,
      isActive: true,
      isComplete: false,
      startTime: Date.now(),
      results: {},
      studentAnswers: {}, // Track individual student answers
      totalVotes: 0,
      correctAnswers: pollData.correctAnswers || {}
    };

    // Initialize results for each option
    pollData.options.forEach(option => {
      activePoll.results[option] = 0;
    });

    // Broadcast new poll to all clients
    io.emit('pollCreated', activePoll);

    // Start timer
    pollTimer = setTimeout(() => {
      endPoll();
    }, activePoll.timeLimit * 1000);

    console.log('New poll created:', activePoll);
  });

  // Student submits answer
  socket.on('submitAnswer', (data) => {
    if (!activePoll || !activePoll.isActive) {
      socket.emit('error', 'No active poll available.');
      return;
    }

    const studentId = socket.id;
    const studentName = students.get(studentId)?.name || 'Anonymous';

    // Check if student already answered
    if (activePoll.studentAnswers[studentId]) {
      socket.emit('error', 'You have already answered this poll.');
      return;
    }

    // Record the student's answer
    activePoll.studentAnswers[studentId] = data.answer;
    
    // Update option vote count
    activePoll.results[data.answer]++;
    activePoll.totalVotes++;

    // Broadcast updated results
    io.emit('pollResults', {
      pollId: activePoll.id,
      results: activePoll.results,
      studentAnswers: activePoll.studentAnswers,
      totalVotes: activePoll.totalVotes,
      options: activePoll.options
    });

    console.log(`Student ${studentName} answered: ${data.answer}`);
  });

  // Student enters name
  socket.on('enterName', (name) => {
    if (!name || !name.trim()) {
      socket.emit('error', 'Please enter a valid name.');
      return;
    }

    // Check if name is already taken
    const existingStudent = Array.from(students.values()).find(student => 
      student.name.toLowerCase() === name.trim().toLowerCase()
    );

    if (existingStudent) {
      socket.emit('error', 'A student with this name already exists. Please use a different name.');
      return;
    }

    students.set(socket.id, {
      id: socket.id,
      name: name.trim(),
      joinedAt: Date.now()
    });

    socket.emit('nameRegistered', { name: name.trim(), id: socket.id });
    io.emit('studentList', Array.from(students.values()));
    
    console.log(`Student ${name.trim()} joined`);
  });

  // Teacher removes student
  socket.on('removeStudent', (studentId) => {
    if (students.has(studentId)) {
      const studentName = students.get(studentId).name;
      students.delete(studentId);
      
      // Remove student's vote if they had answered
      if (activePoll && activePoll.studentAnswers[studentId]) {
        const answer = activePoll.studentAnswers[studentId];
        activePoll.results[answer]--;
        activePoll.totalVotes--;
        delete activePoll.studentAnswers[studentId];
        
        // Broadcast updated results
        io.emit('pollResults', {
          pollId: activePoll.id,
          results: activePoll.results,
          studentAnswers: activePoll.studentAnswers,
          totalVotes: activePoll.totalVotes,
          options: activePoll.options
        });
      }

      io.emit('studentList', Array.from(students.values()));
      io.emit('studentRemoved', { studentId, studentName });
      
      console.log(`Student ${studentName} removed`);
    }
  });

  // Teacher ends poll early
  socket.on('endPoll', () => {
    if (activePoll && activePoll.isActive) {
      endPoll();
    }
  });

  // Chat messages
  socket.on('chatMessage', (message) => {
    const studentName = students.get(socket.id)?.name || 'Anonymous';
    const isTeacher = socket.teacherId === 'teacher';
    
    const chatData = {
      id: Date.now(),
      sender: isTeacher ? 'Teacher' : studentName,
      senderId: socket.id,
      message: message,
      timestamp: new Date().toLocaleTimeString(),
      isTeacher: isTeacher
    };
    
    io.emit('chatMessage', chatData);
  });

  // Request poll history
  socket.on('getPollHistory', () => {
    socket.emit('pollHistory', completedPolls);
  });

  // Disconnect handling
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    
    if (students.has(socket.id)) {
      const studentName = students.get(socket.id).name;
      students.delete(socket.id);
      
      // Remove student's vote if they had answered
      if (activePoll && activePoll.studentAnswers[socket.id]) {
        const answer = activePoll.studentAnswers[socket.id];
        activePoll.results[answer]--;
        activePoll.totalVotes--;
        delete activePoll.studentAnswers[socket.id];
        
        // Broadcast updated results
        io.emit('pollResults', {
          pollId: activePoll.id,
          results: activePoll.results,
          studentAnswers: activePoll.studentAnswers,
          totalVotes: activePoll.totalVotes,
          options: activePoll.options
        });
      }

      io.emit('studentList', Array.from(students.values()));
      console.log(`Student ${studentName} disconnected`);
    }
  });

  // Error handling
  socket.on('error', (error) => {
    console.error('Socket error:', error);
    socket.emit('error', 'An error occurred. Please try again.');
  });
});

// Function to end poll
function endPoll() {
  if (activePoll && activePoll.isActive) {
    activePoll.isActive = false;
    activePoll.isComplete = true;
    activePoll.endTime = Date.now();
    
    if (pollTimer) {
      clearTimeout(pollTimer);
      pollTimer = null;
    }

    // Add to completed polls history
    completedPolls.push({ ...activePoll });
    
    // Keep only last 10 polls in history
    if (completedPolls.length > 10) {
      completedPolls = completedPolls.slice(-10);
    }

    io.emit('pollEnded', activePoll);
    console.log('Poll ended:', activePoll);
  }
}

// API Routes
app.get('/api/status', (req, res) => {
  res.json({
    status: 'Server is running',
    activePoll: activePoll,
    connectedStudents: students.size,
    totalPolls: completedPolls.length + (activePoll ? 1 : 0)
  });
});

app.get('/api/poll', (req, res) => {
  res.json(activePoll);
});

app.get('/api/students', (req, res) => {
  res.json(Array.from(students.values()));
});

app.get('/api/poll-history', (req, res) => {
  res.json(completedPolls);
});

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'PulseVote Backend Server',
    status: 'running',
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Socket.IO server ready for connections`);
  console.log(`🌐 CORS enabled for production domains`);
});

