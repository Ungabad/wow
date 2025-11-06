import React from 'react';
import { Content } from '../../data/contentData';

interface ContentCardProps {
  content: Content;
  onClick: () => void;
}

export const ContentCard: React.FC<ContentCardProps> = ({ content, onClick }) => {
  const typeColors = {
    workout: 'bg-orange-100 text-orange-700',
    devotional: 'bg-purple-100 text-purple-700',
    meditation: 'bg-blue-100 text-blue-700',
    reading: 'bg-green-100 text-green-700',
  };

  return (
    <button
      onClick={onClick}
      className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all overflow-hidden text-left w-full"
    >
      <img
        src={content.imageUrl}
        alt={content.title}
        className="w-full h-40 object-cover"
      />
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${typeColors[content.type]}`}>
            {content.type}
          </span>
          <span className="text-xs text-gray-500">{content.duration} min</span>
        </div>
        <h3 className="font-semibold text-gray-800 mb-1">{content.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{content.description}</p>
        {content.difficulty && (
          <div className="mt-2 text-xs text-gray-500 capitalize">{content.difficulty}</div>
        )}
      </div>
    </button>
  );
};
