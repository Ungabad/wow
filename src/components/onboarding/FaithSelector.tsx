import React, { useState } from 'react';
import { faithTraditions } from '../../data/faithTraditions';

interface FaithSelectorProps {
  onNext: (selected: string[]) => void;
  onBack: () => void;
}

export const FaithSelector: React.FC<FaithSelectorProps> = ({ onNext, onBack }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleFaith = (id: string) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-amber-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Choose Your Path</h1>
          <p className="text-gray-600">Select one or more spiritual traditions (you can change this later)</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {faithTraditions.map(faith => (
            <button
              key={faith.id}
              onClick={() => toggleFaith(faith.id)}
              className={`p-6 rounded-xl border-2 text-left transition-all ${
                selected.includes(faith.id)
                  ? 'border-teal-600 bg-teal-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-teal-300'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex-shrink-0"
                  style={{ backgroundColor: faith.color }}
                />
                <div>
                  <h3 className="font-semibold text-lg text-gray-800">{faith.name}</h3>
                  <p className="text-sm text-gray-600">{faith.description}</p>
                </div>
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
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};
