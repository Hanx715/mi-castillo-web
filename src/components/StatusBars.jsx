import React from 'react';

const StatusBars = ({ currentHp, maxHp, currentMana, maxMana }) => {
  const hpPercentage = (currentHp / maxHp) * 100;
  const manaPercentage = (currentMana / maxMana) * 100;

  return (
    <div style={styles.container}>
      {/* Marco decorativo del sistema */}
      <div style={styles.systemHeader}>SYSTEM STATUS_</div>

      {/* BARRA DE VIDA (Neon Rojo) */}
      <div style={styles.barRow}>
        <span style={{...styles.label, color: '#ff3333', textShadow: '0 0 5px #ff0000'}}>HP</span>
        <div style={styles.barBackground}>
          <div style={{ 
            ...styles.barFill, 
            width: `${hpPercentage}%`, 
            backgroundColor: '#ff3333',
            boxShadow: '0 0 10px #ff0000' 
          }}></div>
        </div>
        <span style={styles.numbers}>{currentHp}</span>
      </div>

      {/* BARRA DE MANÁ (Neon Cyan) */}
      <div style={styles.barRow}>
        <span style={{...styles.label, color: '#00f3ff', textShadow: '0 0 5px #00f3ff'}}>MP</span>
        <div style={styles.barBackground}>
          <div style={{ 
            ...styles.barFill, 
            width: `${manaPercentage}%`, 
            backgroundColor: '#00f3ff',
            boxShadow: '0 0 10px #00f3ff' 
          }}></div>
        </div>
        <span style={styles.numbers}>{currentMana}</span>
      </div>
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed', // Se queda pegado a la pantalla, no a la imagen
    top: '30px',
    left: '30px',
    width: '280px',
    padding: '15px',
    backgroundColor: 'rgba(10, 10, 16, 0.9)', // Fondo casi negro
    border: '1px solid #444',
    borderLeft: '4px solid #00f3ff', // Borde lateral neón
    boxShadow: '0 0 20px rgba(0, 243, 255, 0.2)', // Resplandor general
    fontFamily: '"Courier New", monospace',
    zIndex: 1000,
  },
  systemHeader: {
    color: '#666',
    fontSize: '10px',
    marginBottom: '10px',
    letterSpacing: '2px',
    borderBottom: '1px solid #333',
    paddingBottom: '5px',
  },
  barRow: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '12px',
    justifyContent: 'space-between',
  },
  label: {
    fontWeight: 'bold',
    width: '30px',
    fontSize: '14px',
  },
  barBackground: {
    flexGrow: 1,
    height: '8px',
    backgroundColor: '#111',
    border: '1px solid #333',
    marginRight: '10px',
    position: 'relative',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)', // Animación fluida
  },
  numbers: {
    color: '#888',
    fontSize: '12px',
    minWidth: '30px',
    textAlign: 'right',
  }
};

export default StatusBars;