import React from 'react';

const SpaceHuggers = () => {
  return (
    <div style={{ width: '100%', height: '100vh', background: '#000', position: 'relative' }}>
      <iframe
        title="Space Huggers"
        src="/game/index.html"
        style={{ width: '100%', height: '100%', border: 'none' }}
      />
      <div style={{ position: 'absolute', top: '20px', left: '20px', color: 'white', fontFamily: 'Arial, sans-serif', backgroundColor: 'rgba(0,0,0,0.7)', padding: '10px', borderRadius: '5px', fontSize: '14px' }}>
        <h3 style={{ margin: '0 0 10px 0' }}>Controles:</h3>
        <p style={{ margin: '5px 0' }}>← → Mover</p>
        <p style={{ margin: '5px 0' }}>Z Saltar</p>
        <p style={{ margin: '5px 0' }}>X Disparar</p>
        <p style={{ margin: '5px 0' }}>R Reiniciar</p>
      </div>
    </div>
  );
};

export default SpaceHuggers;
