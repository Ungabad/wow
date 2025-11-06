import React from 'react';
import { DailyJourneyCard } from './DailyJourneyCard';
import { QuickActions } from './QuickActions';

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-br from-teal-500 to-blue-600 pt-12 pb-24 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back!</h1>
          <p className="text-teal-100">Let's continue your wellness journey</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-16">
        <DailyJourneyCard
          onStartWorkout={() => onNavigate('library')}
          onStartReflection={() => onNavigate('library')}
        />

        <div className="mt-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h2>
          <QuickActions
            onWorkout={() => onNavigate('library')}
            onReflect={() => onNavigate('library')}
            onCommunity={() => onNavigate('community')}
          />
        </div>

        <div className="mt-8 bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Inspirational Quote</h2>
          <blockquote className="text-gray-700 italic border-l-4 border-teal-500 pl-4">
            "The body benefits from movement, and the mind benefits from stillness."
            <footer className="text-sm text-gray-500 mt-2 not-italic">- Sakyong Mipham</footer>
          </blockquote>
        </div>

        <div className="mt-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-md p-6 text-white">
          <h2 className="text-lg font-semibold mb-2">Join This Week's Challenge</h2>
          <p className="text-purple-100 mb-4">30 minutes of mindful movement daily</p>
          <button className="bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-purple-50">
            Join Now
          </button>
        </div>
      </div>
    </div>
  );
};
