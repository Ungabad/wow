import React, { useState } from 'react';
import { WelcomeScreen } from './WelcomeScreen';
import { FaithSelector } from './FaithSelector';
import { GoalsSelector } from './GoalsSelector';
import { useAuth } from '../../contexts/AuthContext';

export const OnboardingFlow: React.FC = () => {
  const [step, setStep] = useState(0);
  const [faithTraditions, setFaithTraditions] = useState<string[]>([]);
  const { updateUser } = useAuth();

  const handleFaithNext = (selected: string[]) => {
    setFaithTraditions(selected);
    setStep(2);
  };

  const handleGoalsNext = (goals: string[]) => {
    updateUser({ faithTraditions, goals, onboarded: true });
  };

  if (step === 0) {
    return <WelcomeScreen onStart={() => setStep(1)} />;
  }

  if (step === 1) {
    return <FaithSelector onNext={handleFaithNext} onBack={() => setStep(0)} />;
  }

  return <GoalsSelector onNext={handleGoalsNext} onBack={() => setStep(1)} />;
};
