import React, { useState } from 'react';
import { AuthProvider, useAuth } from '../contexts/AuthContext';
import { LoginScreen } from './auth/LoginScreen';
import { SignupScreen } from './auth/SignupScreen';
import { OnboardingFlow } from './onboarding/OnboardingFlow';
import { HomeScreen } from './home/HomeScreen';
import { ContentLibrary } from './content/ContentLibrary';
import { EventsScreen } from './events/EventsScreen';
import { ProfileScreen } from './profile/ProfileScreen';
import { BottomNav } from './navigation/BottomNav';
import { SessionPlayer } from './session/SessionPlayer';

const AppContent: React.FC = () => {
  const { user } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [activeTab, setActiveTab] = useState('home');
  const [selectedContent, setSelectedContent] = useState<string | null>(null);

  if (!user) {
    return authMode === 'login' ? (
      <LoginScreen onSwitchToSignup={() => setAuthMode('signup')} />
    ) : (
      <SignupScreen onSwitchToLogin={() => setAuthMode('login')} />
    );
  }

  if (!user.onboarded) {
    return <OnboardingFlow />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {selectedContent && (
        <SessionPlayer contentId={selectedContent} onClose={() => setSelectedContent(null)} />
      )}
      {activeTab === 'home' && <HomeScreen onNavigate={setActiveTab} />}
      {activeTab === 'library' && <ContentLibrary onSelectContent={setSelectedContent} />}
      {activeTab === 'events' && <EventsScreen />}
      {activeTab === 'profile' && <ProfileScreen />}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

const AppLayout: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default AppLayout;
