import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import StepIndicator from './StepIndicator';
import Step1Profile from '../pages/Step1Profile';
import Step2Songs from '../pages/Step2Songs';
import Step3Payment from '../pages/Step3Payment';
import Step4Success from '../pages/Step4Success';

const OnboardingLayout: React.FC = () => {
  const currentStep = useSelector((state: RootState) => state.currentStep);

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Profile />;
      case 2:
        return <Step2Songs />;
      case 3:
        return <Step3Payment />;
      case 4:
        return <Step4Success />;
      default:
        return <Step1Profile />;
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>User Onboarding</h1>
        <StepIndicator currentStep={currentStep} />
        {renderStep()}
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    minHeight: '100vh',
    backgroundColor: '#f0f2f5',
    padding: '40px 16px',
  },
  card: {
    backgroundColor: '#fff',
    padding: '40px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '560px',
  },
  heading: {
    textAlign: 'center',
    marginBottom: '24px',
    fontSize: '22px',
    color: '#333',
  },
};

export default OnboardingLayout;
