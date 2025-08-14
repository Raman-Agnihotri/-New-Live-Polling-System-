# Live Polling System

A real-time polling system built with React, Node.js, and Socket.IO that allows teachers to create polls and students to participate in real-time.

## Features

### ✅ Fixed Issues
- **Multiple Polls**: Teachers can now create multiple polls sequentially
- **Chat Message Positioning**: Messages are properly positioned (right side for sender, left side for others)
- **Total Participants Display**: Shows accurate count of connected students
- **Poll History**: Complete history of all completed polls with detailed results
- **Ask More Questions**: Teachers can create new polls after current one ends

### 🚀 Core Features
- **Real-time Polling**: Live updates of poll results as students vote
- **Student Management**: Add/remove students, track participation
- **Live Chat**: Real-time communication between teacher and students
- **Timer Support**: Configurable time limits for polls
- **Correct Answer Marking**: Teachers can mark correct answers for educational purposes
- **Responsive Design**: Modern UI built with Tailwind CSS

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup
1. Clone the repository
2. Install server dependencies:
   ```bash
   cd server
   npm install
   ```

3. Install client dependencies:
   ```bash
   cd client
   npm install
   ```

4. Start the server:
   ```bash
   cd server
   npm start
   ```

5. Start the client:
   ```bash
   cd client
   npm start
   ```

## Usage

### Teacher Dashboard
- Create new polls with custom questions and options
- Set time limits for polls
- View live results in real-time
- Access complete poll history
- Manage student participants
- Chat with students

### Student Dashboard
- Join sessions with a unique name
- Participate in live polls
- View real-time results
- Chat with teacher and other students

## Technical Details

### Backend (Server)
- **Express.js**: Web server framework
- **Socket.IO**: Real-time bidirectional communication
- **Poll Management**: Supports multiple polls with history
- **Student Tracking**: Manages connected students and their responses

### Frontend (Client)
- **React**: User interface framework
- **Tailwind CSS**: Utility-first CSS framework
- **Socket.IO Client**: Real-time communication
- **Responsive Design**: Mobile-friendly interface

### Key Fixes Implemented

1. **Multiple Poll Support**
   - Server now ends current poll when creating a new one
   - Poll history is maintained for completed polls
   - Teachers can create new polls immediately after current one ends

2. **Chat Message Positioning**
   - Teacher messages appear on the right side
   - Student messages appear on the left side
   - Proper sender identification using socket IDs

3. **Total Participants Display**
   - Real-time count of connected students
   - Participant list in chat with join timestamps
   - Accurate participation rate calculations

4. **Poll History**
   - Complete record of all completed polls
   - Detailed results including correct answers
   - Easy navigation between live results and history

5. **Enhanced User Experience**
   - Better error handling and validation
   - Improved UI feedback and animations
   - Streamlined poll creation workflow

## API Endpoints

- `GET /api/status` - Server status and current state
- `GET /api/poll` - Current active poll
- `GET /api/students` - List of connected students
- `GET /api/poll-history` - History of completed polls

## Socket Events

### Teacher Events
- `createPoll` - Create a new poll
- `endPoll` - End current active poll
- `removeStudent` - Remove a student from session
- `chatMessage` - Send chat message

### Student Events
- `enterName` - Register student name
- `submitAnswer` - Submit poll answer
- `chatMessage` - Send chat message

### Broadcast Events
- `pollCreated` - New poll created
- `pollResults` - Updated poll results
- `pollEnded` - Poll completed
- `studentList` - Updated student list
- `chatMessage` - New chat message
- `pollHistory` - Poll history data

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License.

