import { useState, useRef, useEffect } from "react";

// Volumen (RMS) que consideramos un aplauso muy fuerte
const RMS_MAXIMO = 0.3;

function media(valores) {
  if (valores.length === 0) return 0;
  return valores.reduce((suma, v) => suma + v, 0) / valores.length;
}

function mensajeError(error) {
  if (error?.name === "NotAllowedError") return "No hay permiso para usar el micrófono.";
  if (error?.name === "NotFoundError") return "No se ha encontrado ningún micrófono.";
  return "No se pudo acceder al micrófono.";
}

// Hook: escucha el micrófono con la Web Audio API
export function useAplausometro() {
  const [nivel, setNivel] = useState(0); // 0–100, para la aguja
  const [error, setError] = useState(null);

  // useRef: datos que cambian 60 veces por segundo sin redibujar la pantalla
  const audio = useRef(null);
  const animacion = useRef(null);

  // Abre el micrófono una sola vez
  async function abrir() {
    if (audio.current) return;

    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    });
    const contexto = new AudioContext();
    const analizador = contexto.createAnalyser();
    analizador.fftSize = 2048;
    contexto.createMediaStreamSource(stream).connect(analizador);

    audio.current = { stream, contexto, analizador, datos: new Float32Array(analizador.fftSize) };
  }

  // Volumen actual de la onda de sonido (RMS)
  function leerRms() {
    const { analizador, datos } = audio.current;
    analizador.getFloatTimeDomainData(datos);
    let suma = 0;
    for (const valor of datos) suma += valor * valor;
    return Math.sqrt(suma / datos.length);
  }

  // Escucha durante unos segundos y devuelve todas las lecturas
  function escuchar(segundos, alLeer) {
    return new Promise((resolver) => {
      const lecturas = [];
      const inicio = performance.now();
      let ultimoAviso = 0;

      function paso(ahora) {
        const rms = leerRms();
        lecturas.push(rms);

        // Avisamos unas 12 veces por segundo, no 60
        if (alLeer && ahora - ultimoAviso > 80) {
          alLeer(rms, (ahora - inicio) / 1000);
          ultimoAviso = ahora;
        }

        if (ahora - inicio < segundos * 1000) {
          animacion.current = requestAnimationFrame(paso);
        } else {
          resolver(lecturas);
        }
      }

      animacion.current = requestAnimationFrame(paso);
    });
  }

  // Mide el ruido de fondo de la sala. Devuelve su RMS medio
  async function calibrar(segundos = 3) {
    setError(null);
    try {
      await abrir();
      return media(await escuchar(segundos));
    } catch (err) {
      setError(mensajeError(err));
      return null;
    }
  }

  // Mide un aplauso. Devuelve { puntos (0–100), rms }
  async function medir({ segundos, ruidoBase, margen, alAvanzar }) {
    setError(null);
    try {
      await abrir();

      // Solo cuenta lo que supera el ruido de la sala multiplicado por el margen
      const umbral = ruidoBase * margen;
      const techo = Math.max(RMS_MAXIMO, umbral * 2);
      const aNivel = (rms) => Math.min(100, Math.max(0, ((rms - umbral) / (techo - umbral)) * 100));

      const lecturas = await escuchar(segundos, (rms, tiempo) => {
        setNivel(aNivel(rms));
        alAvanzar?.(tiempo);
      });
      setNivel(0);

      // Promedio, no pico: gana el aplauso fuerte y largo
      return { puntos: Math.round(media(lecturas.map(aNivel))), rms: media(lecturas) };
    } catch (err) {
      setError(mensajeError(err));
      return null;
    }
  }

  // Limpieza: al salir de la pantalla se apaga el micrófono
  useEffect(() => {
    return () => {
      cancelAnimationFrame(animacion.current);
      const actual = audio.current;
      if (actual) {
        actual.stream.getTracks().forEach((pista) => pista.stop());
        actual.contexto.close();
        audio.current = null;
      }
    };
  }, []);

  return { nivel, error, calibrar, medir };
}
