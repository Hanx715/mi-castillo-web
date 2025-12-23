import React, { useState, useEffect } from 'react';
import background from '../assets/crossroads.png'; // Asegúrese que el nombre coincida

// Recibimos 'onNext' aunque aún no lo usemos en esta sala específica
const PathSelection = ({ onNext }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / (innerWidth / 2);
      const y = (e.clientY - innerHeight / 2) / (innerHeight / 2);
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const rotateX = mousePos.y * -5; 
  const rotateY = mousePos.x * 5;  

  return (
    <div className="scene-animation" style={styles.container}>
      <div style={{
        ...styles.card3D,
        transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      }}>
        <img src={background} alt="Cruce de Caminos" style={styles.image} />
        
        {/* Sombra de atmósfera */}
        <div style={{
          ...styles.lightingOverlay,
          background: `radial-gradient(circle at ${50 + (mousePos.x * 10)}% ${50 + (mousePos.y * 10)}%, transparent 20%, rgba(0,0,0,0.6) 90%)`
        }} />
      </div>
    </div>
  );
};

// Reutilizamos los mismos estilos
const styles = {
  container: { width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', perspective: '1000px' },
  card3D: { position: 'relative', width: '100%', height: '100%', transition: 'transform 0.1s ease-out', transformStyle: 'preserve-3d' },
  image: { width: '100%', height: '100%', objectFit: 'cover', imageRendering: 'pixelated' },
  lightingOverlay: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 2, mixBlendMode: 'multiply' }
};

export default PathSelection;