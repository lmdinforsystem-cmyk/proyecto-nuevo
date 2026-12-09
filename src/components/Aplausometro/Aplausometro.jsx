import { useState } from "react";
import { useAplausometro } from "../../hooks/useAplausometro";
import "./Aplausometro.css";

// Tramos de color del medidor (de menos a más)
const TRAMOS = [
  ["M40 160 A120 120 0 0 1 62.9 89.5", "#dc2626"],
  ["M62.9 89.5 A120 120 0 0 1 122.9 45.9", "#f97316"],
  ["M122.9 45.9 A120 120 0 0 1 197.1 45.9", "#facc15"],
  ["M197.1 45.9 A120 120 0 0 1 257.1 89.5", "#65a30d"],
  ["M257.1 89.5 A120 120 0 0 1 280 160", "#166534"],
];

// Cabina de votación: mide el aplauso de una candidatura
// Props: duracion, ruidoBase, margen, esUltimo, onTerminar(puntos)
export default function Aplausometro({ duracion, ruidoBase, margen, esUltimo, onTerminar }) {
  const { nivel, error, medir } = useAplausometro();

  // "preparado" → "midiendo" → "medido"
  const [fase, setFase] = useState("preparado");
  const [restante, setRestante] = useState(duracion);
  const [resultado, setResultado] = useState(null);

  async function votar() {
    setFase("midiendo");
    setRestante(duracion);

    const medida = await medir({
      segundos: duracion,
      ruidoBase,
      margen,
      alAvanzar: (tiempo) => setRestante(Math.max(0, Math.ceil(duracion - tiempo))),
    });

    if (!medida) {
      setFase("preparado");
      return;
    }
    setResultado(medida);
    setFase("medido");
  }

  function repetir(evento) {
    evento.preventDefault();
    setResultado(null);
    setFase("preparado");
  }

  return (
    <section className="cabina" aria-labelledby="titulo-cabina">
      <header className="cabina__cabecera">
        <p>ES EL MOMENTO DE DECIDIR</p>
        <h2 id="titulo-cabina">Que se escuche tu apoyo.</h2>
      </header>

      {/* Casilla oculta: el CSS cambia el estado visible cuando está marcada */}
      <input className="voto-simulado" type="checkbox" checked={fase !== "preparado"} readOnly tabIndex="-1" aria-hidden="true" />

      <div className="cabina__medicion">
        <div className="cabina__estado cabina__estado--preparado">
          <span></span>
          PREPARADO PARA MEDIR
        </div>

        <div className="cabina__estado cabina__estado--medicion">
          <span></span>
          {fase === "midiendo" ? "¡APLAUDID AHORA!" : "MEDICIÓN COMPLETADA"}
        </div>

        <svg className="cabina__medidor" viewBox="0 0 320 200" role="img" aria-label={`Nivel de aplauso: ${Math.round(nivel)} de 100`}>
          {TRAMOS.map(([d, color]) => (
            <path key={d} d={d} fill="none" stroke={color} strokeWidth="28" />
          ))}

          {/* La aguja gira de 0° (izquierda) a 180° (derecha) según el nivel */}
          <g className="cabina__aguja" style={{ animation: "none", transform: `rotate(${nivel * 1.8}deg)`, transition: "transform 0.12s linear" }}>
            <path d="M45 160 L160 154 L160 166 Z" fill="#121b48" />
          </g>

          <circle cx="160" cy="160" r="11" fill="#121b48" />
          <text x="24" y="195" fill="#5c647b" fontSize="12">
            Menor
          </text>
          <text x="296" y="195" textAnchor="end" fill="#5c647b" fontSize="12">
            Mayor
          </text>
        </svg>

        <div className="cabina__tiempo">
          <strong>
            {fase === "midiendo" ? restante : duracion}
            <span>s</span>
          </strong>
          <span>{fase === "midiendo" ? "quedan para aplaudir" : "duración por candidatura"}</span>
        </div>
      </div>

      {fase === "medido" ? (
        <button type="button" className="cabina__boton" onClick={() => onTerminar(resultado.puntos)}>
          {esUltimo ? "Ver resultados →" : "Siguiente candidatura →"}
        </button>
      ) : (
        <button type="button" className="cabina__boton" onClick={votar} disabled={fase === "midiendo"}>
          {fase === "midiendo" ? "Escuchando..." : "Votar candidatura →"}
        </button>
      )}

      <p className="cabina__indicacion">
        {fase === "preparado" && "Pulsa y aplaude cuando empiece la medición."}
        {fase === "midiendo" && "La aguja sigue el sonido de la sala."}
        {fase === "medido" && "Revisa el resultado antes de continuar."}
      </p>

      {fase === "medido" && (
        <>
          <div className="cabina__resultado">
            <span>RESULTADO DE LA CANDIDATURA</span>
            <strong>
              {resultado.puntos} <small>PUNTOS</small>
            </strong>
            <p>RMS medio: {resultado.rms.toLocaleString("es-ES", { maximumFractionDigits: 4 })}</p>
          </div>

          <a className="cabina__ver-resultados" href="#votacion" onClick={repetir}>
            Repetir la medición ↺
          </a>
        </>
      )}

      <p className={error ? "cabina__nota aviso-error" : "cabina__nota"}>
        {error || "Mismo micrófono, misma duración y mismas condiciones para todas las candidaturas."}
      </p>
    </section>
  );
}
