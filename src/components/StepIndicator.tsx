import React from 'react';

interface Props {
  currentStep: number;
}

const steps = ['Profile', 'Songs', 'Payment', 'Success'];

const StepIndicator: React.FC<Props> = ({ currentStep }) => {
  return (
    <div style={styles.container}>
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const isCompleted = currentStep > stepNumber;
        const isActive = currentStep === stepNumber;

        return (
          <div key={index} style={styles.stepWrapper}>
            <div
              style={{
                ...styles.circle,
                backgroundColor: isCompleted
                  ? '#27ae60'
                  : isActive
                  ? '#4a90e2'
                  : '#ccc',
                color: isCompleted || isActive ? '#fff' : '#666',
              }}
            >
              {isCompleted ? '✓' : stepNumber}
            </div>
            <span
              style={{
                ...styles.label,
                fontWeight: isActive ? 600 : 400,
                color: isActive ? '#4a90e2' : '#666',
              }}
            >
              {label}
            </span>
            {index < steps.length - 1 && <div style={styles.line} />}
          </div>
        );
      })}
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '32px',
  },
  stepWrapper: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column',
    position: 'relative',
  },
  circle: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: 600,
  },
  label: {
    fontSize: '12px',
    marginTop: '4px',
    whiteSpace: 'nowrap',
  },
  line: {
    width: '60px',
    height: '2px',
    backgroundColor: '#ccc',
    position: 'absolute',
    top: '16px',
    left: '32px',
  },
};

export default StepIndicator;
