import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-amber-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-2xl text-center">
        <img
          src="https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458792055_ac3562f5.webp"
          alt="Unity Symbol"
          className="w-32 h-32 mx-auto mb-8 rounded-full shadow-lg"
        />
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Welcome to Your Wellness Journey
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Unite fitness, faith, and community in one inclusive space.
          Honor your traditions while connecting with others on their path.
        </p>
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl mb-2">🏃</div>
              <h3 className="font-semibold text-gray-800 mb-1">Guided Workouts</h3>
              <p className="text-sm text-gray-600">Physical wellness for every level</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🙏</div>
              <h3 className="font-semibold text-gray-800 mb-1">Multi-Faith Content</h3>
              <p className="text-sm text-gray-600">Spiritual practices from all traditions</p>
            </div>
            <div>
              <div className="text-3xl mb-2">👥</div>
              <h3 className="font-semibold text-gray-800 mb-1">Supportive Community</h3>
              <p className="text-sm text-gray-600">Connect with like-minded souls</p>
            </div>
          </div>
        </div>
        <button
          onClick={onStart}
          className="bg-teal-600 text-white px-12 py-4 rounded-lg text-lg font-semibold hover:bg-teal-700 shadow-lg hover:shadow-xl transition-all"
        >
          Begin Your Journey
        </button>
      </div>
    </div>
  );
};
