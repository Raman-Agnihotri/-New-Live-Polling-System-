import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import TeacherDashboard from './components/TeacherDashboard';
import StudentDashboard from './components/StudentDashboard';
import PersonaSelection from './components/PersonaSelection';

function App() {
  const [selectedPersona, setSelectedPersona] = useState(null);

  const handlePersonaSelect = (persona) => {
    setSelectedPersona(persona);
  };

  return (
    <Router>
      <div className="min-h-screen w-full h-full bg-figma-bgPrimary">
        <Routes>
          <Route 
            path="/" 
            element={
              selectedPersona ? (
                <Navigate to={`/${selectedPersona}`} replace />
              ) : (
                <PersonaSelection onSelect={handlePersonaSelect} />
              )
            } 
          />
          <Route 
            path="/teacher" 
            element={
              selectedPersona === 'teacher' ? (
                <TeacherDashboard />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
          <Route 
            path="/student" 
            element={
              selectedPersona === 'student' ? (
                <StudentDashboard />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

