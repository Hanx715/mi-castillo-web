import React, { useEffect, useRef } from 'react';
// Importamos el archivo MP3 como si fuera una imagen
import musicFile from '../assets/music.mp3';

const BackgroundMusic = () => {
  // Creamos una referencia para poder controlar el elemento de audio
  const audioRef = useRef(null);

  useEffect(() => {
    // Cuando el componente se monta, ajustamos el volumen
    if (audioRef.current) {
      audioRef.current.volume = 0.3; // Volumen al 30% (ajuste este número entre 0.0 y 1.0)
      
      // Intentamos reproducir automáticamente
      const playPromise = audioRef.current.play();

      // ESTO ES IMPORTANTE: Los navegadores bloquean el audio automático.
      // Si falla, esperamos al primer clic del usuario para iniciar la música.
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          console.log("Esperando interacción del usuario para reproducir música...");
          
          const startAudio = () => {
            audioRef.current.play();
            // Una vez que arranca, quitamos el "escucha" para no saturar
            document.removeEventListener('click', startAudio);
          };
          
          // Escuchamos cualquier click en la página
          document.addEventListener('click', startAudio);
        });
      }
    }
  }, []);

  return (
    // La etiqueta invisible de audio
    <audio 
      ref={audioRef} 
      src={musicFile} 
      loop={true} // Se repite infinitamente
    />
  );
};

export default BackgroundMusic;