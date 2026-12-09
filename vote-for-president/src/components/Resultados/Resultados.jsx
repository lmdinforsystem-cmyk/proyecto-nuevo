import { useState, useEffect } from "react";
import { obtenerRanking } from "../../api/candidatos";
import { calcularReparto, posicionesHemiciclo, formatoPorcentaje } from "../../utils/reparto";
import "./Resultados.css";

const ASIENTOS = posicionesHemiciclo();

// Resultados de una votación: candidaturas, barra, hemiciclo y tabla
// Props: eleccionId, candidatos
export default function Resultados({ eleccionId, candidatos }) {
  const [ranking, setRanking] = useState([]);
  const [cargando, setCargando] = useState(Boolean(eleccionId));
  const [error, setError] = useState(null);

  // Pide a la API los resultados de esa votación
  useEffect(() => {
    if (!eleccionId) return;
    let cancelado = false;

    obtenerRanking(eleccionId)
      .then((datos) => !cancelado && setRanking(datos))
      .catch(() => !cancelado && setError("No se pudieron cargar los resultados."))
      .finally(() => !cancelado && setCargando(false));

    return () => {
      cancelado = true;
    };
  }, [eleccionId]);

  // Une cada resultado con los datos de su candidato
  const filas = calcularReparto(ranking)
    .map((fila) => ({ ...fila, candidato: candidatos.find((c) => c.id === fila.candidatoId) }))
    .filter((fila) => fila.candidato);

  const ganadora = filas[0];

  // Asigna los escaños del hemiciclo a cada partido, de izquierda a derecha
  const hemiciclo = filas.map((fila, i) => {
    // Escaños ya ocupados por los partidos anteriores
    const desde = filas.slice(0, i).reduce((suma, f) => suma + f.escanos, 0);
    const asientos = ASIENTOS.slice(desde, desde + fila.escanos);
    return { fila, d: asientos.map((a) => `M${a.x} ${a.y}h.01`).join(" ") };
  });

  let contenido;
  if (cargando) {
    contenido = <p className="estado-app">Contando los aplausos...</p>;
  } else if (error) {
    contenido = <p className="estado-app">{error}</p>;
  } else if (!ganadora) {
    contenido = (
      <div className="estado-app">
        <p>Todavía no hay resultados.</p>
        <a href="#preparacion">Empezar una votación →</a>
      </div>
    );
  } else {
    contenido = (
      <>
        <section aria-labelledby="titulo-candidaturas">
          <div className="encabezado-seccion">
            <h2 id="titulo-candidaturas">Resultados por candidatura</h2>
            <span>{filas.length} candidaturas</span>
          </div>

          <div className="candidaturas">
            {filas.map(({ candidato, porcentaje, escanos }, i) => (
              <article
                key={candidato.id}
                className={i === 0 ? "candidato candidato--ganador" : "candidato"}
                style={{ "--partido": candidato.color }}
              >
                {i === 0 && <span className="puesto">1</span>}
                <div className="retrato">
                  <img src={candidato.foto} alt={candidato.nombre} />
                </div>
                <div className="candidato__contenido">
                  <h3>{candidato.partido}</h3>
                  <p>{candidato.nombre}</p>
                  <div className="candidato__datos">
                    <strong>{formatoPorcentaje(porcentaje)}</strong>
                    <span>
                      <b>{escanos}</b>
                      <small>escaños</small>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="reparto-lineal" aria-label="Reparto total de escaños">
          <h2>Total · 100 escaños</h2>
          <div className="barra-total" aria-hidden="true">
            {filas
              .filter((f) => f.escanos > 0)
              .map(({ candidato, escanos }) => (
                <span key={candidato.id} style={{ "--escanos": escanos, "--partido": candidato.color }}></span>
              ))}
          </div>
        </section>

        <div className="detalle">
          <div className="detalle__izquierda">
            <section className="panel hemiciclo">
              <h2>Reparto de escaños</h2>
              <svg viewBox="20 15 460 260" role="img" aria-label="Hemiciclo de 100 escaños. Reparto detallado en la tabla.">
                <g fill="none" strokeWidth="12" strokeLinecap="round" aria-hidden="true">
                  {hemiciclo.map(({ fila, d }) =>
                    d ? <path key={fila.candidatoId} d={d} style={{ "--partido": fila.candidato.color }} /> : null
                  )}
                </g>
                <text x="250" y="207" textAnchor="middle" className="hemiciclo__numero">
                  100
                </text>
                <text x="250" y="231" textAnchor="middle" className="hemiciclo__unidad">
                  ESCAÑOS
                </text>
              </svg>
            </section>

            <section className="ganador" aria-labelledby="titulo-ganador">
              <img src={ganadora.candidato.logo} alt="" />
              <div>
                <p id="titulo-ganador">PARTIDO GANADOR</p>
                <h2>{ganadora.candidato.partido}</h2>
                <strong>
                  {formatoPorcentaje(ganadora.porcentaje)} <span>/</span> {ganadora.escanos} escaños
                </strong>
              </div>
            </section>
          </div>

          <section className="panel tabla-panel">
            <h2>Resultados por partido</h2>
            <div className="tabla-contenedor">
              <table>
                <caption className="solo-lectores">Reparto completo de los 100 escaños</caption>
                <thead>
                  <tr>
                    <th scope="col">Partido</th>
                    <th scope="col" className="col-barra">
                      <span className="solo-lectores">Proporción del aplauso</span>
                    </th>
                    <th scope="col">% aplauso</th>
                    <th scope="col">Escaños</th>
                  </tr>
                </thead>
                <tbody>
                  {filas.map(({ candidato, porcentaje, escanos }, i) => (
                    <tr
                      key={candidato.id}
                      className={i === 0 ? "fila-ganadora" : undefined}
                      style={{ "--partido": candidato.color }}
                    >
                      <th scope="row">
                        <div className="partido">
                          <img src={candidato.logo} alt="" />
                          <span>{candidato.partido}</span>
                        </div>
                      </th>
                      <td className="col-barra">
                        <span className="mini-barra" style={{ "--porcentaje": `${porcentaje}%` }}></span>
                      </td>
                      <td>{formatoPorcentaje(porcentaje)}</td>
                      <td>{escanos}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="nota-tabla">
              Reparto proporcional por mayores restos. Los porcentajes se muestran redondeados.
            </p>
          </section>
        </div>
      </>
    );
  }

  return (
    <div className="vista-resultados">
      <main className="resultados">
        <nav className="resultados__navegacion" aria-label="Navegación">
          <a href="#inicio">← Volver al inicio</a>
          <a href="#candidatos">Ver candidaturas ↗</a>
        </nav>

        <header className="titulo">
          <div>
            <p className="titulo__etiqueta">10D · RESULTADOS ELECTORALES</p>
            <h1>La clase ha decidido.</h1>
            <p>El aplauso de la clase, convertido en 100 escaños.</p>
          </div>
          {ganadora && (
            <span className="titulo__estado">
              <span></span>
              RECUENTO COMPLETADO
            </span>
          )}
        </header>

        {contenido}

        <footer className="nota-final">
          Simulación basada en el sonido registrado, no en votos individuales.
        </footer>
      </main>
    </div>
  );
}
