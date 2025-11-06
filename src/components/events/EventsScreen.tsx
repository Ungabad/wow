import React, { useState } from 'react';

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  type: 'challenge' | 'celebration' | 'workshop';
  participants: number;
  imageUrl: string;
}

const sampleEvents: Event[] = [
  {
    id: '1',
    title: '30-Day Mindfulness Challenge',
    date: 'Nov 10 - Dec 10',
    time: 'All Day',
    type: 'challenge',
    participants: 234,
    imageUrl: 'https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458789040_20332e0c.webp',
  },
  {
    id: '2',
    title: 'Interfaith Unity Celebration',
    date: 'Nov 15',
    time: '7:00 PM',
    type: 'celebration',
    participants: 156,
    imageUrl: 'https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458792055_ac3562f5.webp',
  },
  {
    id: '3',
    title: 'Yoga & Meditation Workshop',
    date: 'Nov 20',
    time: '10:00 AM',
    type: 'workshop',
    participants: 89,
    imageUrl: 'https://d64gsuwffb70l.cloudfront.net/690cfc3afd2face7b53613b1_1762458783482_122291ea.webp',
  },
];

export const EventsScreen: React.FC = () => {
  const [events] = useState(sampleEvents);
  const [registered, setRegistered] = useState<string[]>([]);

  const handleRegister = (eventId: string) => {
    setRegistered(prev =>
      prev.includes(eventId) ? prev.filter(id => id !== eventId) : [...prev, eventId]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Events & Challenges</h1>
        
        <div className="space-y-4">
          {events.map(event => (
            <div key={event.id} className="bg-white rounded-xl shadow-md overflow-hidden">
              <img
                src={event.imageUrl}
                alt={event.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    event.type === 'challenge' ? 'bg-orange-100 text-orange-700' :
                    event.type === 'celebration' ? 'bg-purple-100 text-purple-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {event.type}
                  </span>
                  <span className="text-sm text-gray-500">{event.participants} participants</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <span>{event.date}</span>
                  <span>•</span>
                  <span>{event.time}</span>
                </div>
                <button
                  onClick={() => handleRegister(event.id)}
                  className={`w-full py-3 rounded-lg font-semibold ${
                    registered.includes(event.id)
                      ? 'bg-gray-200 text-gray-700'
                      : 'bg-teal-600 text-white hover:bg-teal-700'
                  }`}
                >
                  {registered.includes(event.id) ? 'Registered ✓' : 'Register Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
