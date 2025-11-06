import React from 'react';

interface DailyJourneyCardProps {
  onStartWorkout: () => void;
  onStartReflection: () => void;
}

export const DailyJourneyCard: React.FC<DailyJourneyCardProps> = ({ onStartWorkout, onStartReflection }) => {
  return (
    <div className="bg-gradient-to-br from-teal-500 to-blue-600 rounded-2xl shadow-xl p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold mb-1">Today's Journey</h2>
          <p className="text-teal-100">Thursday, November 6</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold">7</div>
          <div className="text-sm text-teal-100">Day Streak</div>
        </div>
      </div>
      
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-4">
        <div className="flex items-center gap-4 mb-3">
          <img
            src="https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458781676_01c911c3.webp"
            alt="Workout"
            className="w-20 h-20 rounded-lg object-cover"
          />
          <div className="flex-1">
            <h3 className="font-semibold mb-1">Morning Yoga Flow</h3>
            <p className="text-sm text-teal-100">20 min • Beginner</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <img
            src="https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458786234_a2c94442.webp"
            alt="Reflection"
            className="w-20 h-20 rounded-lg object-cover"
          />
          <div className="flex-1">
            <h3 className="font-semibold mb-1">Morning Meditation</h3>
            <p className="text-sm text-teal-100">10 min • Guided</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={onStartWorkout}
          className="bg-white text-teal-600 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-colors"
        >
          Start Workout
        </button>
        <button
          onClick={onStartReflection}
          className="bg-teal-700 text-white py-3 rounded-lg font-semibold hover:bg-teal-800 transition-colors"
        >
          Reflect
        </button>
      </div>
    </div>
  );
};
