import React, { useState, useEffect } from 'react';
import background from '../assets/background.png';

const CastleEntrance = () => {
  // LÓGICA DE MOVIMIENTO
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalizamos las coordenadas de -1 a 1 basado en el centro de la pantalla
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / (innerWidth / 2);
      const y = (e.clientY - innerHeight / 2) / (innerHeight / 2);
      
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // CÁLCULOS PARA EL EFECTO 3D
  // Limitamos el ángulo para que no se gire demasiado dentro del marco
  const rotateX = mousePos.y * -5; 
  const rotateY = mousePos.x * 5;  

  return (
    <div className="scene-animation" style={styles.container}>
      
      {/* CONTENEDOR 3D */}
      <div style={{
        ...styles.card3D,
        transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      }}>
        
        {/* 1. LA IMAGEN DEL CASTILLO */}
        <img src={background} alt="Entrada del Castillo" style={styles.image} />

        {/* 2. LA CAPA DE ILUMINACIÓN (Antorcha) */}
        {/* El gradiente se mueve ligeramente con el mouse para simular la luz de una antorcha en tu mano */}
        <div style={{
          ...styles.lightingOverlay,
          background: `radial-gradient(circle at ${50 + (mousePos.x * 10)}% ${50 + (mousePos.y * 10)}%, transparent 20%, rgba(0,0,0,0.7) 90%)`
        }} />

      </div>
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    perspective: '1000px', // Profundidad 3D
  },
  card3D: {
    position: 'relative',
    width: '100%',
    height: '100%', 
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'transform 0.1s ease-out',
    transformStyle: 'preserve-3d',
  },
  image: {
    // La imagen se ajusta para cubrir el marco manteniendo proporción
    width: '100%',
    height: '100%',
    objectFit: 'cover', 
    imageRendering: 'pixelated', // Mantiene los píxeles nítidos
  },
  lightingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none', // Permite que los clicks pasen a través de la sombra
    zIndex: 2,
    mixBlendMode: 'multiply', // Fusión de capas para oscurecer
  }
};

export default CastleEntrance;