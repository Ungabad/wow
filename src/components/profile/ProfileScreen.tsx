import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { faithTraditions } from '../../data/faithTraditions';

export const ProfileScreen: React.FC = () => {
  const { user, logout } = useAuth();

  const userFaiths = faithTraditions.filter(f => 
    user?.faithTraditions.includes(f.id)
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-teal-500 to-blue-600 rounded-2xl shadow-xl p-8 text-white mb-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-teal-600 text-4xl font-bold">
              {user?.name[0]}
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-1">{user?.name}</h1>
              <p className="text-teal-100">{user?.email}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">My Faith Traditions</h2>
          <div className="space-y-3">
            {userFaiths.map(faith => (
              <div key={faith.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <div
                  className="w-12 h-12 rounded-full"
                  style={{ backgroundColor: faith.color }}
                />
                <div>
                  <div className="font-semibold text-gray-800">{faith.name}</div>
                  <div className="text-sm text-gray-600">{faith.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Settings</h2>
          <div className="space-y-2">
            <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg">
              Notification Preferences
            </button>
            <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg">
              Privacy Settings
            </button>
            <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg">
              Language & Region
            </button>
            <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg">
              Connected Devices
            </button>
          </div>
        </div>

        <button
          onClick={logout}
          className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
};
