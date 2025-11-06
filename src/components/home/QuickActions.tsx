import React from 'react';

interface QuickActionsProps {
  onWorkout: () => void;
  onReflect: () => void;
  onCommunity: () => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ onWorkout, onReflect, onCommunity }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      <button
        onClick={onWorkout}
        className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow"
      >
        <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
          <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div className="text-sm font-semibold text-gray-800">Workout</div>
      </button>

      <button
        onClick={onReflect}
        className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow"
      >
        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
          <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <div className="text-sm font-semibold text-gray-800">Reflect</div>
      </button>

      <button
        onClick={onCommunity}
        className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow"
      >
        <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-2">
          <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <div className="text-sm font-semibold text-gray-800">Community</div>
      </button>
    </div>
  );
};
