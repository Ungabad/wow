import React, { useState } from 'react';

interface Post {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
}

const samplePosts: Post[] = [
  { id: '1', author: 'Sarah M.', content: 'Just completed my 30-day streak! Feeling blessed and strong.', timestamp: '2h ago', likes: 24, comments: 5 },
  { id: '2', author: 'David L.', content: 'The morning meditation really helped me find peace today. Grateful for this community.', timestamp: '4h ago', likes: 18, comments: 3 },
  { id: '3', author: 'Aisha K.', content: 'Anyone want to join a virtual yoga challenge this weekend?', timestamp: '6h ago', likes: 32, comments: 12 },
];

export const CommunityFeed: React.FC = () => {
  const [posts, setPosts] = useState(samplePosts);
  const [newPost, setNewPost] = useState('');

  const handlePost = () => {
    if (newPost.trim()) {
      const post: Post = {
        id: Date.now().toString(),
        author: 'You',
        content: newPost,
        timestamp: 'Just now',
        likes: 0,
        comments: 0,
      };
      setPosts([post, ...posts]);
      setNewPost('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Community</h1>
        
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="Share your journey..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
            rows={3}
          />
          <button
            onClick={handlePost}
            className="mt-2 bg-teal-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-teal-700"
          >
            Post
          </button>
        </div>

        <div className="space-y-4">
          {posts.map(post => (
            <div key={post.id} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {post.author[0]}
                </div>
                <div>
                  <div className="font-semibold text-gray-800">{post.author}</div>
                  <div className="text-sm text-gray-500">{post.timestamp}</div>
                </div>
              </div>
              <p className="text-gray-700 mb-4">{post.content}</p>
              <div className="flex gap-6 text-sm text-gray-500">
                <button className="hover:text-teal-600">{post.likes} Likes</button>
                <button className="hover:text-teal-600">{post.comments} Comments</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
