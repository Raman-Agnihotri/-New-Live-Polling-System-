import React, { useState } from 'react';

const PollQuestion = ({ poll, timeRemaining, onAnswerSubmit }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
  };

  const handleSubmit = () => {
    if (selectedOption && !isSubmitting) {
      setIsSubmitting(true);
      onAnswerSubmit(selectedOption);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-figma-bgSecondary rounded-lg shadow-sm border border-figma-borderLight p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-figma-textPrimary">Question</h2>
        <div className="flex items-center space-x-2">
          <svg className="w-6 h-6 text-figma-textSecondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-figma-error font-bold text-lg">{formatTime(timeRemaining)}</span>
        </div>
      </div>

      {/* Question Box */}
      <div className="bg-figma-bgDark rounded-lg p-4 mb-8">
        <p className="text-figma-textWhite text-lg leading-relaxed">{poll.question}</p>
      </div>

      {/* Options */}
      <div className="space-y-4 mb-8">
        {poll.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleOptionSelect(option)}
            className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
              selectedOption === option
                ? 'border-figma-buttonPrimary bg-figma-buttonPrimary bg-opacity-10'
                : 'border-figma-borderLight bg-figma-bgSecondary hover:border-figma-borderMedium hover:bg-figma-bgPrimary'
            }`}
          >
            <div className="flex items-center space-x-4">
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                selectedOption === option
                  ? 'border-figma-buttonPrimary bg-figma-buttonPrimary'
                  : 'border-figma-borderLight bg-figma-bgPrimary'
              }`}>
                <span className={`text-sm font-medium ${
                  selectedOption === option ? 'text-figma-textWhite' : 'text-figma-textPrimary'
                }`}>
                  {index + 1}
                </span>
              </div>
              <span className={`text-lg font-medium text-figma-textPrimary`}>
                {option}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Submit Button */}
      <div className="text-right">
        <button
          onClick={handleSubmit}
          disabled={!selectedOption || isSubmitting || timeRemaining <= 0}
          className={`px-8 py-4 rounded-lg text-lg font-medium transition-all duration-200 ${
            selectedOption && !isSubmitting && timeRemaining > 0
              ? 'bg-figma-buttonPrimary hover:bg-figma-buttonHover text-figma-textWhite'
              : 'bg-figma-borderLight text-figma-textLight cursor-not-allowed'
          }`}
        >
          {isSubmitting ? (
            <div className="flex items-center space-x-2">
              <div className="spinner"></div>
              <span>Submitting...</span>
            </div>
          ) : timeRemaining <= 0 ? (
            'Time is up'
          ) : (
            'Submit answer'
          )}
        </button>
      </div>

      {/* Instructions */}
      <div className="mt-8 text-center">
        <p className="text-figma-textSecondary">
          {timeRemaining > 0 
            ? 'Choose an option and submit your response'
            : 'This question has ended. Results will appear soon.'
          }
        </p>
      </div>
    </div>
  );
};

export default PollQuestion;

