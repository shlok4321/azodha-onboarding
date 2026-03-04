import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from './redux/store';
import LoginPage from './pages/LoginPage';
import OnboardingLayout from './components/OnboardingLayout';
import HomePage from './pages/HomePage';

const App: React.FC = () => {
  const isLoggedIn = useSelector((state: RootState) => state.isLoggedIn);
  const onboardingComplete = useSelector((state: RootState) => state.onboardingComplete);

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  if (onboardingComplete) {
    return <HomePage />;
  }

  return <OnboardingLayout />;
};

export default App;
