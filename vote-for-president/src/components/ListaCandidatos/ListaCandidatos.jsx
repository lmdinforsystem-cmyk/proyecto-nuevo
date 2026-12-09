import TarjetaCandidato from "../TarjetaCandidato/TarjetaCandidato";
import CartelesCampana from "../CartelesCampana/CartelesCampana";
import Pie from "../Pie/Pie";
import "./ListaCandidatos.css";

// Catálogo de candidaturas
// Props: candidatos
export default function ListaCandidatos({ candidatos }) {
  return (
    <>
      <main className="catalogo">
        <div className="catalogo__navegacion">
          <a href="#inicio">← Volver al inicio</a>
        </div>

        <header className="catalogo__cabecera">
          <div>
            <p className="catalogo__etiqueta">10D · LAS CANDIDATURAS</p>
            <h1>
              Conoce a quienes
              <br />
              quieren representarte.
            </h1>
          </div>

          <p>
            Cada partido tiene una propuesta.
            <br />
            Tú decides cuánto merece sonar.
          </p>
        </header>

        <div className="catalogo__cierre">
          <p>¿Ya tienes una candidatura favorita?</p>
          <a href="#preparacion">Que se escuche tu voto →</a>
        </div>

        <CartelesCampana candidatos={candidatos} />

        <section className="candidaturas" aria-label="Partidos y candidatos">
          {candidatos.map((candidato) => (
            <TarjetaCandidato key={candidato.id} candidato={candidato} />
          ))}
        </section>
      </main>

      <Pie derecha={{ texto: "Elecciones anteriores ↗", href: "#historial" }} />
    </>
  );
}
