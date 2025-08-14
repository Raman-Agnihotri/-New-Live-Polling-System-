import React, { useState, useEffect } from 'react';

const LiveResults = ({ activePoll, students, onViewHistory, pollHistory, showHistory, onCreateNewPoll }) => {
  const [timeRemaining, setTimeRemaining] = useState(0);

  useEffect(() => {
    let interval;
    if (activePoll && activePoll.isActive) {
      interval = setInterval(() => {
        const remaining = Math.max(0, Math.ceil((activePoll.startTime + activePoll.timeLimit * 1000 - Date.now()) / 1000));
        setTimeRemaining(remaining);
        
        if (remaining <= 0) {
          clearInterval(interval);
        }
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [activePoll]);

  if (!activePoll && !showHistory) {
    return (
      <div className="bg-figma-bgSecondary rounded-lg shadow-sm border border-figma-borderLight p-6">
        <div className="text-center">
          <div className="w-20 h-20 bg-figma-bgPrimary rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-figma-textLight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-figma-textPrimary mb-2">No Active Poll</h2>
          <p className="text-figma-textSecondary">Create a new poll to see live results here.</p>
        </div>
      </div>
    );
  }

  if (showHistory) {
    return (
      <div className="bg-figma-bgSecondary rounded-lg shadow-sm border border-figma-borderLight p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
          <h2 className="text-2xl font-bold text-figma-textPrimary">Poll History</h2>
          <button
            onClick={onViewHistory}
            className="w-full lg:w-auto px-4 py-2 bg-figma-buttonPrimary text-figma-textWhite rounded-lg font-medium hover:bg-figma-buttonHover transition-colors duration-200"
          >
            Back to Live Results
          </button>
        </div>

        {pollHistory.length === 0 ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-figma-bgPrimary rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-figma-textLight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <p className="text-figma-textSecondary">No completed polls yet</p>
            <p className="text-sm text-figma-textLight mt-1">Complete your first poll to see history here</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pollHistory.map((poll, index) => (
              <div key={poll.id} className="bg-figma-bgPrimary rounded-lg p-4 border border-figma-borderLight">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-figma-textPrimary">{poll.question}</h3>
                  <span className="text-sm text-figma-textLight">
                    {new Date(poll.endTime).toLocaleDateString()}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-figma-buttonPrimary">{poll.totalVotes}</div>
                    <div className="text-sm text-figma-textSecondary">Total Votes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-figma-buttonSecondary">
                      {poll.totalVotes > 0 ? Math.round((poll.totalVotes / students.length) * 100) : 0}%
                    </div>
                    <div className="text-sm text-figma-textSecondary">Participation Rate</div>
                  </div>
                </div>

                <div className="space-y-2">
                  {poll.options.map((option, optIndex) => {
                    const votes = poll.results[option] || 0;
                    const percentage = poll.totalVotes > 0 ? (votes / poll.totalVotes) * 100 : 0;
                    const isCorrect = poll.correctAnswers[optIndex];
                    
                    return (
                      <div key={optIndex} className="flex items-center space-x-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          isCorrect ? 'bg-figma-success' : 'bg-figma-borderLight'
                        }`}>
                          {isCorrect && (
                            <svg className="w-4 h-4 text-figma-textWhite" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className="flex-1 text-figma-textPrimary">{option}</span>
                        <span className="text-figma-textSecondary min-w-[3rem] text-right">
                          {votes} ({percentage.toFixed(0)}%)
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const totalVotes = activePoll.totalVotes || 0;
  const maxVotes = Math.max(...activePoll.options.map(option => activePoll.results[option] || 0), 1);

  return (
    <div className="bg-figma-bgSecondary rounded-lg shadow-sm border border-figma-borderLight p-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
        <h2 className="text-2xl font-bold text-figma-textPrimary">Question</h2>
        {activePoll.isActive && (
          <div className="flex items-center space-x-3">
            <span className="text-sm text-figma-textSecondary">Time remaining:</span>
            <div className={`px-3 py-1 rounded-full text-sm font-bold ${
              timeRemaining <= 10 ? 'bg-figma-error bg-opacity-10 text-figma-error' : 
              timeRemaining <= 30 ? 'bg-figma-warning bg-opacity-10 text-figma-warning' : 
              'bg-figma-success bg-opacity-10 text-figma-success'
            }`}>
              {timeRemaining}s
            </div>
          </div>
        )}
      </div>

      {/* Question Box */}
      <div className="bg-figma-bgDark rounded-lg p-4 mb-6">
        <h3 className="font-semibold text-figma-textWhite mb-2">Question:</h3>
        <p className="text-figma-textWhite text-lg">{activePoll.question}</p>
      </div>

      {/* Results */}
      <div className="space-y-4">
        {activePoll.options.map((option, index) => {
          const votes = activePoll.results[option] || 0;
          const percentage = totalVotes > 0 ? (votes / totalVotes) * 100 : 0;
          const barWidth = maxVotes > 0 ? (votes / maxVotes) * 100 : 0;
          const isCorrect = activePoll.correctAnswers && activePoll.correctAnswers[index];

          return (
            <div key={index} className="bg-figma-bgPrimary rounded-lg p-4">
              <div className="flex items-center space-x-4">
                {/* Option Number */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center relative ${
                  isCorrect ? 'bg-figma-success' : 'bg-figma-buttonPrimary'
                }`}>
                  <span className="text-figma-textWhite text-sm font-medium">{index + 1}</span>
                  {isCorrect && (
                    <svg className="w-4 h-4 text-figma-textWhite absolute -top-1 -right-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                
                {/* Option Text */}
                <span className="font-medium text-figma-textPrimary flex-1">{option}</span>
                
                {/* Progress Bar */}
                <div className="flex-1 bg-figma-bgSecondary rounded-full h-3 overflow-hidden">
                  <div 
                    className="h-full bg-figma-buttonPrimary rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${barWidth}%` }}
                  ></div>
                </div>
                
                {/* Percentage */}
                <span className="text-figma-textPrimary font-semibold min-w-[3rem] text-right">
                  {percentage.toFixed(0)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
        <button 
          onClick={onViewHistory}
          className="w-full lg:w-auto px-6 py-3 bg-figma-bgPrimary border border-figma-borderLight text-figma-textPrimary rounded-lg font-medium flex items-center justify-center space-x-2 hover:bg-figma-borderLight transition-colors duration-200"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          <span>View Poll History</span>
        </button>
        
        <button 
          onClick={onCreateNewPoll}
          className="w-full lg:w-auto px-6 py-3 bg-figma-buttonPrimary text-figma-textWhite rounded-lg font-medium flex items-center justify-center space-x-2 hover:bg-figma-buttonHover transition-colors duration-200"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span>+ Ask a new question</span>
        </button>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 pt-4 border-t border-figma-borderLight">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <div className="text-center">
            <div className="text-2xl lg:text-3xl font-bold text-figma-buttonPrimary">{totalVotes}</div>
            <div className="text-xs lg:text-sm text-figma-textSecondary">Total Votes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl lg:text-3xl font-bold text-figma-buttonSecondary">{students.length}</div>
            <div className="text-xs lg:text-sm text-figma-textSecondary">Total Participants</div>
          </div>
          <div className="text-center">
            <div className="text-2xl lg:text-3xl font-bold text-figma-buttonHover">
              {totalVotes > 0 ? Math.round((totalVotes / students.length) * 100) : 0}%
            </div>
            <div className="text-xs lg:text-sm text-figma-textSecondary">Participation Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl lg:text-3xl font-bold text-figma-success">
              {activePoll.correctAnswers ? Object.values(activePoll.correctAnswers).filter(Boolean).length : 0}
            </div>
            <div className="text-xs lg:text-sm text-figma-textSecondary">Correct Answers</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveResults;

