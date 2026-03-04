import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/actions';
import { RootState } from '../redux/store';

const HomePage: React.FC = () => {
  const dispatch = useDispatch();
  const name = useSelector((state: RootState) => state.personalProfile.name);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🎉 Welcome{name ? `, ${name}` : ''}!</h1>
        <p style={styles.message}>
          You have successfully completed the onboarding process.
        </p>
        <p style={styles.sub}>You can now start using the app.</p>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f0f2f5',
  },
  card: {
    backgroundColor: '#fff',
    padding: '48px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
    maxWidth: '480px',
    width: '100%',
  },
  title: { fontSize: '28px', marginBottom: '12px' },
  message: { fontSize: '16px', color: '#333', marginBottom: '8px' },
  sub: { fontSize: '14px', color: '#888', marginBottom: '32px' },
  logoutBtn: {
    padding: '10px 28px',
    backgroundColor: '#e74c3c',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '15px',
    cursor: 'pointer',
  },
};

export default HomePage;
