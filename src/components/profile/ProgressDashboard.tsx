import React from 'react';

export const ProgressDashboard: React.FC = () => {
  const stats = [
    { label: 'Workouts Completed', value: '42', color: 'bg-orange-500' },
    { label: 'Reflection Sessions', value: '38', color: 'bg-purple-500' },
    { label: 'Current Streak', value: '7 days', color: 'bg-teal-500' },
    { label: 'Total Minutes', value: '1,240', color: 'bg-blue-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Your Progress</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6">
              <div className={`w-12 h-12 ${stat.color} rounded-lg mb-4`}></div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Weekly Activity</h2>
          <div className="grid grid-cols-7 gap-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
              <div key={day} className="text-center">
                <div className="text-xs text-gray-500 mb-2">{day}</div>
                <div className={`h-20 rounded-lg ${index < 4 ? 'bg-teal-500' : 'bg-gray-200'}`}></div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Achievements</h2>
          <div className="space-y-3">
            {[
              { title: '7-Day Streak', date: 'Today', icon: '🔥' },
              { title: 'First Meditation', date: 'Nov 1', icon: '🧘' },
              { title: 'Joined Community', date: 'Oct 28', icon: '👥' },
            ].map((achievement, index) => (
              <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <span className="text-3xl">{achievement.icon}</span>
                <div className="flex-1">
                  <div className="font-semibold text-gray-800">{achievement.title}</div>
                  <div className="text-sm text-gray-500">{achievement.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
