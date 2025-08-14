import React from 'react';

const PollResults = ({ poll, hasAnswered, studentAnswer }) => {
  const totalVotes = poll.totalVotes || 0;
  const maxVotes = Math.max(...poll.options.map(option => poll.results[option] || 0), 1);

  return (
    <div className="bg-figma-bgSecondary rounded-lg shadow-sm border border-figma-borderLight p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-figma-textPrimary">Results</h2>
        <div className="flex items-center space-x-2">
          <svg className="w-6 h-6 text-figma-textSecondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-figma-textSecondary font-bold text-lg">00:00</span>
        </div>
      </div>

      {/* Question Box */}
      <div className="bg-figma-bgDark rounded-lg p-4 mb-8">
        <p className="text-figma-textWhite text-lg leading-relaxed">{poll.question}</p>
      </div>

      {/* Student's Answer Display */}
      {hasAnswered && studentAnswer && (
        <div className="mb-6 p-4 bg-figma-buttonPrimary bg-opacity-10 border border-figma-buttonPrimary rounded-lg">
          <p className="text-figma-textPrimary font-medium">
            Your choice: <span className="text-figma-buttonPrimary font-bold">{studentAnswer}</span>
          </p>
        </div>
      )}

      {/* Results */}
      <div className="space-y-4 mb-8">
        {poll.options.map((option, index) => {
          const votes = poll.results[option] || 0;
          const percentage = totalVotes > 0 ? (votes / totalVotes) * 100 : 0;
          const barWidth = maxVotes > 0 ? (votes / maxVotes) * 100 : 0;
          const isStudentAnswer = studentAnswer === option;

          return (
            <div key={index} className={`rounded-lg p-4 ${
              isStudentAnswer ? 'bg-figma-buttonPrimary bg-opacity-10 border-2 border-figma-buttonPrimary' : 'bg-figma-bgPrimary'
            }`}>
              <div className="flex items-center space-x-4">
                {/* Option Number */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center relative ${
                  isStudentAnswer ? 'bg-figma-buttonPrimary' : 'bg-figma-buttonSecondary'
                }`}>
                  <span className="text-figma-textWhite text-sm font-medium">{index + 1}</span>
                  {isStudentAnswer && (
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
                    className={`h-full rounded-full transition-all duration-500 ease-out ${
                      isStudentAnswer 
                        ? 'bg-figma-buttonPrimary' 
                        : 'bg-figma-buttonSecondary'
                    }`}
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

      {/* Message */}
      <div className="text-center">
        <p className="text-figma-textSecondary text-lg">
          The host may post another question soon.
        </p>
      </div>
    </div>
  );
};

export default PollResults;

