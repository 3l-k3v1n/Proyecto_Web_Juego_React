import { Link } from 'react-router-dom';

const JugarAhoraButton = () => {
  return (
    <Link 
      to="/jugar"
      style={{
        display: 'inline-block',
        padding: '16px 32px',
        backgroundColor: '#10B981',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '12px',
        fontWeight: 'bold',
        fontSize: '18px',
        boxShadow: '0 4px 6px rgba(16, 185, 129, 0.3)',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        border: 'none',
        textAlign: 'center'
      }}
      onMouseEnter={(e) => {
        e.target.style.backgroundColor = '#059669';
        e.target.style.transform = 'translateY(-2px)';
        e.target.style.boxShadow = '0 6px 12px rgba(16, 185, 129, 0.4)';
      }}
      onMouseLeave={(e) => {
        e.target.style.backgroundColor = '#10B981';
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = '0 4px 6px rgba(16, 185, 129, 0.3)';
      }}
    >
      🎮 Jugar Ahora - Space Huggers
    </Link>
  );
};

export default JugarAhoraButton;
