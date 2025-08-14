import React from 'react';

const PersonaSelection = ({ onSelect }) => {
  return (
    <div className="min-h-screen bg-figma-bgPrimary flex items-center justify-center px-4">
      <div className="w-full max-w-4xl">
        <div className="bg-figma-bgSecondary rounded-2xl shadow-lg p-8">
          {/* Header Section */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-figma-textPrimary mb-4">Welcome to PulseVote</h1>
            <p className="text-lg text-figma-textSecondary">
              Choose how you want to participate in live questions and instant results
            </p>
          </div>

          {/* Role Selection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Teacher Card */}
            <div 
              onClick={() => onSelect('teacher')}
              className="group cursor-pointer bg-figma-bgSecondary border-2 border-figma-borderLight rounded-xl p-8 hover:border-figma-buttonPrimary hover:shadow-lg transition-all duration-300"
            >
              <div className="text-center">
                {/* Teacher Icon */}
                <div className="w-20 h-20 bg-figma-buttonPrimary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-figma-textWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                
                <h2 className="text-2xl font-bold text-figma-textPrimary mb-3">Instructor</h2>
                <p className="text-figma-textSecondary leading-relaxed">
                  Launch questions, track engagement, and manage your session in real time
                </p>
              </div>
            </div>

            {/* Student Card */}
            <div 
              onClick={() => onSelect('student')}
              className="group cursor-pointer bg-figma-bgSecondary border-2 border-figma-borderLight rounded-xl p-8 hover:border-figma-buttonSecondary hover:shadow-lg transition-all duration-300"
            >
              <div className="text-center">
                {/* Student Icon */}
                <div className="w-20 h-20 bg-figma-buttonSecondary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-figma-textWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                
                <h2 className="text-2xl font-bold text-figma-textPrimary mb-3">Participant</h2>
                <p className="text-figma-textSecondary leading-relaxed">
                  Submit answers, see results move live, and join the discussion
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonaSelection;

