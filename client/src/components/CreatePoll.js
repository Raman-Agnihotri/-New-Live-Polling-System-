import React, { useState } from 'react';

const CreatePoll = ({ onCreatePoll, activePoll, onEndPoll }) => {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [timeLimit, setTimeLimit] = useState(60);
  const [showForm, setShowForm] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState({});

  const handleAddOption = () => {
    if (options.length < 6) {
      setOptions([...options, '']);
    }
  };

  const handleRemoveOption = (index) => {
    if (options.length > 2) {
      const newOptions = options.filter((_, i) => i !== index);
      setOptions(newOptions);
      
      const newCorrectAnswers = { ...correctAnswers };
      delete newCorrectAnswers[index];
      setCorrectAnswers(newCorrectAnswers);
    }
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleCorrectAnswerChange = (index, isCorrect) => {
    setCorrectAnswers(prev => ({
      ...prev,
      [index]: isCorrect
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!question.trim()) {
      alert('Please enter a question');
      return;
    }

    const validOptions = options.filter(option => option.trim() !== '');
    if (validOptions.length < 2) {
      alert('Please enter at least 2 options');
      return;
    }

    const hasCorrectAnswer = Object.values(correctAnswers).some(isCorrect => isCorrect === true);
    if (!hasCorrectAnswer) {
      alert('Please mark at least one option as correct');
      return;
    }

    const pollData = {
      question: question.trim(),
      options: validOptions,
      timeLimit: parseInt(timeLimit),
      correctAnswers: correctAnswers
    };

    onCreatePoll(pollData);
    
    setQuestion('');
    setOptions(['', '']);
    setTimeLimit(60);
    setShowForm(false);
    setCorrectAnswers({});
  };

  const canCreatePoll = !activePoll || activePoll.isComplete;

  return (
    <div className="bg-figma-bgSecondary rounded-lg shadow-sm border border-figma-borderLight p-6 w-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-figma-textPrimary">New Question</h2>
        {activePoll && !activePoll.isComplete && (
          <span className="px-3 py-1 bg-figma-success bg-opacity-10 text-figma-success text-sm font-medium rounded-full">
            Active
          </span>
        )}
      </div>

      {activePoll && !activePoll.isComplete ? (
        <div className="space-y-4">
          <div className="bg-figma-bgPrimary border border-figma-borderLight rounded-lg p-4">
            <h3 className="font-semibold text-figma-textPrimary mb-2">Current</h3>
            <p className="text-figma-textSecondary mb-3">{activePoll.question}</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-figma-textLight">
                Time remaining: {Math.max(0, Math.ceil((activePoll.startTime + activePoll.timeLimit * 1000 - Date.now()) / 1000))}s
              </span>
              <button
                onClick={onEndPoll}
                className="bg-figma-error hover:bg-red-700 text-figma-textWhite px-4 py-2 rounded-lg text-sm transition-colors duration-200"
              >
                End Poll
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              disabled={!canCreatePoll}
              className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                canCreatePoll
                  ? 'bg-figma-buttonPrimary hover:bg-figma-buttonHover text-figma-textWhite shadow-sm hover:shadow-md'
                  : 'bg-figma-borderLight text-figma-textLight cursor-not-allowed'
              }`}
            >
              {canCreatePoll ? 'Create New Question' : 'Wait for current question to end'}
            </button>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Header */}
              <div className="text-center">
                <h3 className="text-2xl font-bold text-figma-textPrimary mb-2">Build your question</h3>
                <p className="text-figma-textSecondary text-sm leading-relaxed">
                  Define the prompt, add options, set a timer, and choose the correct choices.
                </p>
              </div>

              {/* Question Input */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-figma-textPrimary">
                    Question
                  </label>
                  <select
                    value={timeLimit}
                    onChange={(e) => setTimeLimit(e.target.value)}
                    className="px-3 py-1 bg-figma-bgPrimary border border-figma-buttonPrimary rounded text-sm"
                  >
                    <option value={30}>30 seconds</option>
                    <option value={60}>60 seconds</option>
                    <option value={120}>2 minutes</option>
                    <option value={300}>5 minutes</option>
                  </select>
                </div>
                <textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Type your question here..."
                  className="w-full px-3 py-2 bg-figma-bgPrimary border border-figma-borderLight rounded-lg focus:ring-2 focus:ring-figma-buttonPrimary focus:border-transparent resize-none"
                  rows="3"
                  maxLength={100}
                  required
                />
                <div className="text-right text-sm text-figma-textLight mt-1">
                  {question.length}/100
                </div>
              </div>

              {/* Options */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-sm font-medium text-figma-textPrimary">
                    Options
                  </label>
                  <label className="block text-sm font-medium text-figma-textPrimary">
                    Correct?
                  </label>
                </div>
                
                <div className="space-y-3">
                  {options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      {/* Option Number */}
                      <div className="w-8 h-8 bg-figma-buttonPrimary rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-figma-textWhite text-sm font-medium">{index + 1}</span>
                      </div>
                      
                      {/* Option Input */}
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => handleOptionChange(index, e.target.value)}
                        placeholder="Enter option text"
                        className="flex-1 px-3 py-2 bg-figma-bgPrimary border border-figma-borderLight rounded-lg focus:ring-2 focus:ring-figma-buttonPrimary focus:border-transparent text-sm"
                        required
                      />
                      
                      {/* Correct Answer Radio Buttons */}
                      <div className="flex items-center space-x-2 flex-shrink-0">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name={`correct-${index}`}
                            checked={correctAnswers[index] === true}
                            onChange={() => handleCorrectAnswerChange(index, true)}
                            className="w-3 h-3 text-figma-buttonPrimary border-figma-borderLight focus:ring-figma-buttonPrimary"
                          />
                          <span className="ml-1 text-xs text-figma-textPrimary">Yes</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name={`correct-${index}`}
                            checked={correctAnswers[index] === false}
                            onChange={() => handleCorrectAnswerChange(index, false)}
                            className="w-3 h-3 text-figma-buttonPrimary border-figma-borderLight focus:ring-figma-buttonPrimary"
                          />
                          <span className="ml-1 text-xs text-figma-textPrimary">No</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
                
                {options.length < 6 && (
                  <button
                    type="button"
                    onClick={handleAddOption}
                    className="mt-4 px-4 py-2 bg-figma-buttonPrimary border border-figma-buttonPrimary text-figma-textWhite rounded-lg font-medium transition-colors duration-200 hover:bg-figma-buttonHover text-sm"
                  >
                    + Add option
                  </button>
                )}
              </div>

              {/* Submit Button */}
              <div className="text-right">
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-figma-buttonPrimary to-figma-buttonHover text-figma-textWhite font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
                >
                  Ask Question
                </button>
              </div>
            </form>
          )}
        </>
      )}
    </div>
  );
};

export default CreatePoll;

