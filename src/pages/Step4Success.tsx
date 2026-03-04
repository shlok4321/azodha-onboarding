import React from 'react';
import { useDispatch } from 'react-redux';
import { completeOnboarding, setStep } from '../redux/actions';

const Step4Success: React.FC = () => {
  const dispatch = useDispatch();

  const handleFinish = () => {
    dispatch(completeOnboarding());
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.icon}>✅</div>
      <h2 style={styles.title}>You're all set!</h2>
      <p style={styles.message}>
        Your onboarding is complete. Welcome aboard!
      </p>
      <div style={styles.navButtons}>
        <button
          type="button"
          onClick={() => dispatch(setStep(3))}
          style={styles.backButton}
        >
          Back
        </button>
        <button onClick={handleFinish} style={styles.button}>
          Go to Home
        </button>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  wrapper: { padding: '40px 0', textAlign: 'center' },
  icon: { fontSize: '64px', marginBottom: '16px' },
  title: { fontSize: '26px', marginBottom: '12px' },
  message: { fontSize: '16px', color: '#555', marginBottom: '32px' },
  navButtons: { display: 'flex', gap: '12px', justifyContent: 'center' },
  backButton: {
    padding: '10px 24px',
    backgroundColor: '#999',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '15px',
    cursor: 'pointer',
  },
  button: {
    padding: '10px 24px',
    backgroundColor: '#4a90e2',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    cursor: 'pointer',
  },
};

export default Step4Success;
