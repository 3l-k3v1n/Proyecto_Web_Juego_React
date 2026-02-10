import { Link } from 'react-router-dom';
import SpaceHuggers from '../components/SpaceHuggers';

const GamePage = () => {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh' }}>
      <Link 
        to="/dashboard"
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          zIndex: 1000,
          padding: '10px 20px',
          backgroundColor: '#4F46E5',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '8px',
          fontWeight: 'bold',
          boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
          transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#4338CA';
          e.target.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = '#4F46E5';
          e.target.style.transform = 'translateY(0)';
        }}
      >
        ← Volver al Dashboard
      </Link>
      <SpaceHuggers />
    </div>
  );
};

export default GamePage;
