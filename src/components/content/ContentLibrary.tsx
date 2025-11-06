import React, { useState } from 'react';
import { sampleContent } from '../../data/contentData';
import { ContentCard } from './ContentCard';

interface ContentLibraryProps {
  onSelectContent: (id: string) => void;
}

export const ContentLibrary: React.FC<ContentLibraryProps> = ({ onSelectContent }) => {
  const [filter, setFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredContent = sampleContent.filter(content => {
    const matchesFilter = filter === 'all' || content.type === filter;
    const matchesSearch = content.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Content Library</h1>
        
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search content..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['all', 'workout', 'devotional', 'meditation', 'reading'].map(type => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap ${
                filter === type
                  ? 'bg-teal-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContent.map(content => (
            <ContentCard
              key={content.id}
              content={content}
              onClick={() => onSelectContent(content.id)}
            />
          ))}
        </div>

        {filteredContent.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No content found. Try adjusting your filters.
          </div>
        )}
      </div>
    </div>
  );
};
