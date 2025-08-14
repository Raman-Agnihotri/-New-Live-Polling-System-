import React from 'react';

const StudentList = ({ students, onRemoveStudent }) => {
  if (students.length === 0) {
    return (
      <div className="bg-figma-bgSecondary rounded-lg shadow-sm border border-figma-borderLight p-6 w-full">
        <h2 className="text-xl font-bold text-figma-textPrimary mb-4">Connected Students</h2>
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-figma-bgPrimary rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-figma-textLight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <p className="text-figma-textSecondary">No students connected yet</p>
          <p className="text-sm text-figma-textLight mt-1">Students will appear here when they join</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-figma-bgSecondary rounded-lg shadow-sm border border-figma-borderLight p-6 w-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-figma-textPrimary">Connected Students</h2>
        <span className="px-3 py-1 bg-figma-buttonPrimary bg-opacity-10 text-figma-buttonPrimary text-sm font-medium rounded-full">
          {students.length}
        </span>
      </div>

      {/* Student List */}
      <div className="space-y-3 max-h-64 overflow-y-auto">
        {students.map((student) => (
          <div 
            key={student.id}
            className="flex items-center justify-between p-3 bg-figma-bgPrimary rounded-lg hover:bg-figma-borderLight transition-colors duration-200"
          >
            <div className="flex items-center space-x-3 min-w-0 flex-1">
              <div className="w-8 h-8 bg-figma-buttonPrimary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-figma-textWhite text-sm font-medium">
                  {student.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-figma-textPrimary truncate">{student.name}</p>
                <p className="text-xs text-figma-textLight">
                  Joined {new Date(student.joinedAt).toLocaleTimeString()}
                </p>
              </div>
            </div>
            <button
              onClick={() => onRemoveStudent(student.id)}
              className="text-figma-error hover:text-red-700 text-sm font-medium transition-colors duration-200 flex-shrink-0 ml-2"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-4 pt-4 border-t border-figma-borderLight">
        <div className="text-center">
          <p className="text-sm text-figma-textSecondary">
            {students.length} student{students.length !== 1 ? 's' : ''} connected
          </p>
          <p className="text-xs text-figma-textLight mt-1">
            Students can join by opening the student dashboard
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentList;

