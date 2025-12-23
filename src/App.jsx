import React, { useState } from 'react';

// --- IMPORTACIÓN DE ESCENAS ---
import CastleEntrance from './scenes/CastleEntrance';
import PathSelection from './scenes/PathSelection'; 

// --- IMPORTACIÓN DE COMPONENTES ---
import StatusBars from './components/StatusBars';
import BackgroundMusic from './components/BackgroundMusic';

// --- IMPORTACIÓN DE ASSETS (IMÁGENES) ---
import characterPortrait from './assets/personaje.png'; 
import fogTexture from './assets/fog.png';

function App() {
  // --- ESTADOS DEL JUEGO (MEMORIA) ---
  const [hp, setHp] = useState(100);    
  const [mana, setMana] = useState(0); 
  const [currentScene, setCurrentScene] = useState('entrance');
  
  // Texto inicial
  const [dialogue, setDialogue] = useState(
    "* La entrada se alza ante ti. El aire es frío y huele a ceniza antigua. (Haz click en la imagen para avanzar)"
  );

  // --- LÓGICA PARA AVANZAR ESCENAS ---
  const handleNextScene = () => {
    if (currentScene === 'entrance') {
      // 1. Cambiar a la escena del cruce
      setCurrentScene('crossroads');
      
      // 2. Actualizar el diálogo narrativo
      setDialogue("* Llegas a una bifurcación sombría. A la IZQUIERDA, oyes el rugido de engranajes (Backend). A la DERECHA, ves luces hipnóticas (Frontend).");
      
      // 3. Recompensa por avanzar
      setMana(20);
    }
  };

  return (
    <div className="main-viewport">
      
      {/* 1. SISTEMA DE AUDIO (Invisible) */}
      <BackgroundMusic />

      {/* 2. CAPAS ATMOSFÉRICAS DE FONDO (Niebla) */}
      {/* Usamos inline styles para la imagen de fondo porque viene importada como variable */}
      <div className="fog-layer" style={{ backgroundImage: `url(${fogTexture})` }}></div>
      <div className="fog-layer fog-layer-2" style={{ backgroundImage: `url(${fogTexture})` }}></div>

      {/* 3. INTERFAZ DE USUARIO (HUD - Barras de Vida/Mana) */}
      <StatusBars 
        currentHp={hp} 
        maxHp={100} 
        currentMana={mana} 
        maxMana={80} 
      />

      {/* 4. ESCENARIO CENTRAL (Juego + Texto) */}
      <div className="rpg-stage">
        
        {/* MARCO DEL JUEGO (La "Ventana") */}
        {/* Agregamos onClick para permitir avanzar la historia al tocar la imagen */}
        <div className="game-frame glow-effect" onClick={handleNextScene}>
          
          {/* Renderizado Condicional: Muestra la escena según el estado actual */}
          {currentScene === 'entrance' && <CastleEntrance />}
          {currentScene === 'crossroads' && <PathSelection />}

        </div>

        {/* CAJA DE DIÁLOGO (Estilo Retro) */}
        <div className="dialogue-box">
          
          {/* Retrato del personaje */}
          <div className="portrait-container">
            <img src={characterPortrait} alt="Personaje" className="pixel-portrait" />
          </div>

          {/* Texto mecanografiado */}
          <div className="text-container">
            <p className="typing-text">{dialogue}</p>
          </div>
          
        </div>

      </div>

      {/* 5. OVERLAY FINAL (Viñeta oscura en las esquinas) */}
      <div className="vignette-overlay"></div>

    </div>
  );
}

export default App;