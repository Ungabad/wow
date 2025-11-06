import React, { useState } from 'react';

interface GoalsSelectorProps {
  onNext: (goals: string[]) => void;
  onBack: () => void;
}

const goalOptions = [
  { id: 'fitness', label: 'Improve Physical Fitness', icon: '💪' },
  { id: 'spiritual', label: 'Deepen Spiritual Practice', icon: '🙏' },
  { id: 'mental', label: 'Enhance Mental Wellness', icon: '🧠' },
  { id: 'community', label: 'Connect with Community', icon: '👥' },
  { id: 'mindfulness', label: 'Practice Mindfulness', icon: '🧘' },
  { id: 'values', label: 'Live My Values', icon: '⭐' },
];

export const GoalsSelector: React.FC<GoalsSelectorProps> = ({ onNext, onBack }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleGoal = (id: string) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-amber-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Set Your Intentions</h1>
          <p className="text-gray-600">What do you hope to achieve? (Select all that apply)</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {goalOptions.map(goal => (
            <button
              key={goal.id}
              onClick={() => toggleGoal(goal.id)}
              className={`p-6 rounded-xl border-2 text-left transition-all ${
                selected.includes(goal.id)
                  ? 'border-amber-600 bg-amber-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-amber-300'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl">{goal.icon}</span>
                <h3 className="font-semibold text-lg text-gray-800">{goal.label}</h3>
              </div>
            </button>
          ))}
        </div>
        <div className="flex gap-4">
          <button
            onClick={onBack}
            className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300"
          >
            Back
          </button>
          <button
            onClick={() => onNext(selected)}
            disabled={selected.length === 0}
            className="flex-1 bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 disabled:opacity-50"
          >
            Complete Setup
          </button>
        </div>
      </div>
    </div>
  );
};
