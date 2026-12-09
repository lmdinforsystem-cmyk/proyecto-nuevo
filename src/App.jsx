import { useState, useEffect } from "react";
import { useCandidatos } from "./hooks/useCandidatos";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useRuta, irA } from "./hooks/useRuta";
import { guardarResultado, obtenerRanking } from "./api/candidatos";
import { calcularReparto } from "./utils/reparto";

import Cabecera from "./components/Cabecera/Cabecera";
import Inicio from "./components/Inicio/Inicio";
import ListaCandidatos from "./components/ListaCandidatos/ListaCandidatos";
import Calibracion from "./components/Calibracion/Calibracion";
import Votacion from "./components/Votacion/Votacion";
import Resultados from "./components/Resultados/Resultados";
import Historial from "./components/Historial/Historial";

// Clase del <body> de cada pantalla (el CSS del prototipo depende de ella)
const CLASES_BODY = {
  inicio: "pagina-inicio",
  candidatos: "pagina-candidatos",
  preparacion: "pagina-preparacion",
  votacion: "pagina-votacion",
  resultados: "pagina-resultados-app",
  historial: "pagina-historial",
};

// Baraja una lista: orden aleatorio justo en cada votación
function barajar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export default function App() {
  // Datos de la API
  const { candidatos, cargando, error } = useCandidatos();

  // Pantalla actual, según la dirección (#inicio, #candidatos...)
  const { pantalla, parametro } = useRuta();

  // localStorage: ajustes, votación en curso y archivo de votaciones
  const [config, setConfig] = useLocalStorage("config", { duracion: 5, margen: 1.5, ruidoBase: null });
  const [partida, setPartida] = useLocalStorage("partida", null);
  const [historial, setHistorial] = useLocalStorage("historial", []);

  const [contando, setContando] = useState(false);

  // Cambia la clase del <body> al cambiar de pantalla
  useEffect(() => {
    document.body.className = CLASES_BODY[pantalla] || CLASES_BODY.inicio;
  }, [pantalla]);

  // Candidata o candidato que se vota ahora
  const actual = partida && candidatos.find((c) => c.id === partida.orden[partida.indiceActual]);

  // ---------- Acciones ----------

  // Crea la votación (si no hay una a medias) antes de ir a #votacion
  function empezarVotacion() {
    if (partida) return;
    setPartida({
      eleccionId: new Date().toISOString(),
      orden: barajar(candidatos.map((c) => c.id)),
      indiceActual: 0,
      puntuaciones: {},
    });
  }

  // La cabina llama a esta función con la puntuación (0–100)
  async function alTerminarAplauso(puntos) {
    const puntuaciones = { ...partida.puntuaciones, [actual.id]: puntos };

    // 1. Guardar en la API
    try {
      await guardarResultado({ eleccionId: partida.eleccionId, candidatoId: actual.id, puntos });
    } catch (err) {
      console.error("No se pudo guardar el resultado", err);
    }

    // 2. Si quedan candidaturas, pasamos a la siguiente
    const siguiente = partida.indiceActual + 1;
    if (siguiente < partida.orden.length) {
      setPartida({ ...partida, puntuaciones, indiceActual: siguiente });
      window.scrollTo(0, 0);
      return;
    }

    // 3. Era la última: ranking de la API (o con las puntuaciones locales si falla)
    setContando(true);
    let ranking;
    try {
      ranking = await obtenerRanking(partida.eleccionId);
    } catch {
      ranking = [];
    }
    if (ranking.length === 0) {
      ranking = Object.entries(puntuaciones).map(([id, p]) => ({ candidatoId: Number(id), puntos: p }));
    }

    // 4. Guardar la ronda en el historial (localStorage)
    const [primera] = calcularReparto(ranking);
    const ganadora = candidatos.find((c) => c.id === primera.candidatoId);
    setHistorial([
      ...historial,
      {
        eleccionId: partida.eleccionId,
        numero: historial.length + 1,
        fecha: new Date().toISOString(),
        candidatoId: primera.candidatoId,
        nombre: ganadora?.nombre,
        partido: ganadora?.partido,
        porcentaje: primera.porcentaje,
        escanos: primera.escanos,
        medidas: Object.keys(puntuaciones).length,
      },
    ]);

    // 5. Votación terminada: a los resultados
    const eleccionId = partida.eleccionId;
    setPartida(null);
    setContando(false);
    irA("resultados", eleccionId);
  }

  // ---------- Pantallas ----------

  function contenido() {
    if (cargando) return <p className="estado-app">Cargando candidaturas...</p>;
    if (error) return <p className="estado-app">{error}</p>;

    switch (pantalla) {
      case "candidatos":
        return <ListaCandidatos candidatos={candidatos} />;

      case "preparacion":
        return <Calibracion config={config} onCambiarConfig={setConfig} onEmpezar={empezarVotacion} />;

      case "votacion":
        if (contando) return <p className="estado-app">Contando los aplausos...</p>;
        if (!partida || !actual || config.ruidoBase === null) {
          return (
            <div className="estado-app">
              <p>Antes de votar hay que preparar y calibrar el micrófono.</p>
              <a href="#preparacion">Ir a la preparación →</a>
            </div>
          );
        }
        return (
          <Votacion
            candidato={actual}
            posicion={partida.indiceActual + 1}
            total={partida.orden.length}
            config={config}
            onTerminar={alTerminarAplauso}
          />
        );

      case "resultados":
        return (
          <Resultados
            // key: al cambiar de votación se vuelven a pedir los datos
            key={parametro || "ultima"}
            eleccionId={parametro || historial[historial.length - 1]?.eleccionId}
            candidatos={candidatos}
          />
        );

      case "historial":
        return <Historial historial={historial} totalCandidatos={candidatos.length} />;

      default:
        return <Inicio hayVotacion={Boolean(partida)} />;
    }
  }

  return (
    <>
      <Cabecera mostrarHistorial={pantalla === "resultados"} />
      {contenido()}
    </>
  );
}
