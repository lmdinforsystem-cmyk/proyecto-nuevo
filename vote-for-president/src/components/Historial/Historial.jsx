import Pie from "../Pie/Pie";
import { formatoPorcentaje } from "../../utils/reparto";
import "./Historial.css";

const MESES = [
  "ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO",
  "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE",
];

const dosCifras = (n) => String(n).padStart(2, "0");

// Archivo de votaciones guardadas en este navegador
// Props: historial (de localStorage), totalCandidatos
export default function Historial({ historial, totalCandidatos }) {
  // De la más reciente a la más antigua
  const rondas = [...historial].reverse();

  return (
    <>
      <main className="historial">
        <a className="historial__volver" href="#inicio">
          ← Volver al inicio
        </a>

        <header className="historial__cabecera">
          <div>
            <p className="historial__etiqueta">EL ARCHIVO ELECTORAL</p>
            <h1>
              Cada aplauso
              <br />
              deja historia.
            </h1>
            <p className="historial__introduccion">
              Consulta las rondas anteriores y descubre cómo ha cambiado el apoyo de la clase.
            </p>
          </div>
          <a className="historial__nueva" href="#preparacion">
            Nueva votación →
          </a>
        </header>

        <div className="historial__resumen">
          <span>
            <strong>{historial.length}</strong> {historial.length === 1 ? "ronda guardada" : "rondas guardadas"}
          </span>
          <span>
            <strong>{totalCandidatos}</strong> candidaturas por ronda
          </span>
          <span>
            <strong>100</strong> escaños en cada reparto
          </span>
        </div>

        <section className="archivo-rondas" aria-labelledby="titulo-rondas">
          <div className="archivo-rondas__cabecera">
            <h2 id="titulo-rondas">Elecciones anteriores</h2>
            <span>DE MÁS RECIENTE A MÁS ANTIGUA</span>
          </div>

          {rondas.length === 0 && (
            <article className="ronda">
              <div className="ronda__contenido">
                <div className="ronda__titular">
                  <h3>Todavía no hay votaciones</h3>
                </div>
                <p className="ronda__ganador">Cuando terminéis la primera, aparecerá aquí.</p>
              </div>
            </article>
          )}

          {rondas.map((ronda, i) => {
            const fecha = new Date(ronda.fecha);
            const hora = `${dosCifras(fecha.getHours())}:${dosCifras(fecha.getMinutes())}`;

            return (
              <article key={ronda.eleccionId} className={i === 0 ? "ronda ronda--reciente" : "ronda"}>
                <div className="ronda__fecha">
                  <span>
                    {MESES[fecha.getMonth()]} {fecha.getFullYear()}
                  </span>
                  <strong>{dosCifras(fecha.getDate())}</strong>
                  <span>
                    {hora} · RONDA {ronda.numero}
                  </span>
                </div>

                <div className="ronda__contenido">
                  <div className="ronda__titular">
                    <h3>{i === 0 ? "La última palabra de la clase" : `Ronda ${ronda.numero}`}</h3>
                    {i === 0 && <span className="ronda__insignia">MÁS RECIENTE</span>}
                  </div>
                  <p className="ronda__ganador">
                    Partido más aplaudido: <strong>{ronda.partido}</strong>
                  </p>
                  <div className="ronda__datos">
                    <span>
                      <strong>{formatoPorcentaje(ronda.porcentaje)}</strong> del aplauso
                    </span>
                    <span>
                      <strong>{ronda.escanos}</strong> escaños
                    </span>
                    <span>
                      <strong>
                        {ronda.medidas} / {ronda.medidas}
                      </strong>{" "}
                      candidaturas medidas
                    </span>
                  </div>
                </div>

                <a className="ronda__enlace" href={`#resultados/${encodeURIComponent(ronda.eleccionId)}`}>
                  Ver resultados <span aria-hidden="true">↗</span>
                </a>
              </article>
            );
          })}
        </section>

        <aside className="historial__nota">
          <strong>Historial de este navegador.</strong> Las votaciones se guardan en localStorage y los
          resultados detallados en la API.
        </aside>
      </main>

      <Pie derecha={{ texto: "Conocer las candidaturas ↗", href: "#candidatos" }} />
    </>
  );
}
