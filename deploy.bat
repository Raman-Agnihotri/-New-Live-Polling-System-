@echo off
echo 🚀 Deploying Live Polling System...

REM Install backend dependencies
echo 📦 Installing backend dependencies...
npm install

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd client
npm install

REM Build frontend
echo 🔨 Building frontend...
npm run build
cd ..

REM Start the application
echo 🚀 Starting the application...
echo Frontend will be available at: http://localhost:3000
echo Backend will be available at: http://localhost:5000
echo.
echo Press Ctrl+C to stop the application
echo.

REM Start both servers
npm run dev

