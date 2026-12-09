import Pie from "../Pie/Pie";
import "./Inicio.css";

const TITULARES = [
  { categoria: "ESPECIAL ELECCIONES", texto: "La jornada electoral", destacado: "empieza aquí" },
  { categoria: "PARTIDOS Y CANDIDATOS", texto: "17 candidaturas.", destacado: "17 propuestas." },
  { categoria: "10 DE DICIEMBRE", texto: "Hoy es el día", destacado: "de votar" },
  { categoria: "VOTE FOR PRESIDENT", texto: "Tu aplauso", destacado: "cuenta" },
];

// Portada: titulares tipo televisión y los dos accesos
// Props: hayVotacion → si hay una votación a medias, el acceso la continúa
export default function Inicio({ hayVotacion = false }) {
  return (
    <>
      <main className="inicio">
        <section className="portada" aria-label="Elecciones del 10 de diciembre">
          <div className="portada-texto">
            <h1 className="fecha-grande">
              10<span>D</span>
            </h1>

            <div className="titulares-tv">
              <div className="titulares-tv__diapositivas">
                {TITULARES.map((t) => (
                  <div key={t.categoria} className="titulares-tv__diapositiva">
                    <span className="titulares-tv__categoria">{t.categoria}</span>
                    <h2>
                      {t.texto} <em>{t.destacado}</em>
                    </h2>
                  </div>
                ))}
              </div>

              <div className="titulares-tv__indicadores" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>

          <div className="portada-imagen jornada-electoral">
            <img
              className="jornada-electoral__foto"
              src="/jornada-electoral.jpg"
              alt="Markel, Danel, Jesús, Boris y Giovanni en el plató electoral"
              width="1536"
              height="1024"
            />
          </div>
        </section>

        <nav className="accesos" aria-label="Accesos de la jornada electoral">
          <a className="acceso acceso-candidatos" href="#candidatos">
            <h2>Candidatos</h2>
            <span className="flecha" aria-hidden="true">
              →
            </span>
          </a>

          <a className="acceso acceso-votar" href={hayVotacion ? "#votacion" : "#preparacion"}>
            <h2>{hayVotacion ? "Continuar votación" : "Iniciar votación"}</h2>

            <span className="urna-voto" aria-hidden="true">
              <svg viewBox="0 0 82 90" fill="none">
                <g className="urna-voto__papeleta">
                  <rect x="29" y="3" width="24" height="31" rx="2" fill="white" />
                  <path d="m35 17 4 4 8-8" stroke="#c90e37" strokeWidth="3" />
                </g>
                <rect x="10" y="47" width="62" height="37" rx="4" fill="#a41432" stroke="white" strokeWidth="3" />
                <path d="M10 47 21 36h40l11 11H10Z" fill="#c90e37" stroke="white" strokeWidth="3" />
                <path d="M29 42h24" stroke="white" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </a>
        </nav>
      </main>

      <Pie derecha={{ texto: "Elecciones anteriores →", href: "#historial" }} />
    </>
  );
}
