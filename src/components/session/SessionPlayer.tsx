import React, { useState } from 'react';

interface SessionPlayerProps {
  contentId: string;
  onClose: () => void;
}

export const SessionPlayer: React.FC<SessionPlayerProps> = ({ contentId, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 1;
        });
      }, 200);
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      <div className="flex-1 bg-gradient-to-br from-teal-900 to-blue-900 flex items-center justify-center p-8">
        <img
          src="https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458780894_f4593a19.webp"
          alt="Session"
          className="max-w-full max-h-full rounded-lg"
        />
      </div>

      <div className="bg-gray-900 text-white p-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-2">Morning Yoga Flow</h2>
          <p className="text-gray-400 mb-4">20 min • Beginner</p>

          <div className="mb-6">
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-sm text-gray-400 mt-2">
              <span>{Math.floor(progress / 5)}:00</span>
              <span>20:00</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-8">
            <button className="text-gray-400 hover:text-white">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
              </svg>
            </button>
            <button
              onClick={handlePlayPause}
              className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center hover:bg-teal-700"
            >
              {isPlaying ? (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                </svg>
              ) : (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              )}
            </button>
            <button className="text-gray-400 hover:text-white">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 18h2V6h-2zm-3.5-6L4 6v12z"/>
              </svg>
            </button>
          </div>

          <button
            onClick={onClose}
            className="w-full mt-6 bg-gray-800 text-white py-3 rounded-lg font-semibold hover:bg-gray-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
