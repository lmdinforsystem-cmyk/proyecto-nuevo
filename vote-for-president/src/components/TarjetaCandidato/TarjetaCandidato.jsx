import { useState } from "react";
import { iniciales } from "../../utils/reparto";
import "./TarjetaCandidato.css";

// Ficha de una candidatura: partido, persona, eslogan y propuesta
// Props: candidato
export default function TarjetaCandidato({ candidato }) {
  // Si la foto o el logo no cargan, mostramos iniciales
  const [sinFoto, setSinFoto] = useState(false);
  const [sinLogo, setSinLogo] = useState(false);

  return (
    <article className="candidatura" style={{ "--partido": candidato.color }}>
      <header className="candidatura__partido">
        <div className="candidatura__logo">
          {candidato.logo && !sinLogo ? (
            <img src={candidato.logo} alt="" onError={() => setSinLogo(true)} />
          ) : (
            <span>{iniciales(candidato.partido)}</span>
          )}
        </div>
        <h2>{candidato.partido}</h2>
      </header>

      <div className="candidatura__identidad">
        <div className="candidatura__retrato">
          {candidato.foto && !sinFoto ? (
            <img src={candidato.foto} alt={candidato.nombre} onError={() => setSinFoto(true)} />
          ) : (
            <span aria-hidden="true">{iniciales(candidato.nombre)}</span>
          )}
        </div>

        <div>
          <p className="candidatura__cargo">CANDIDATURA A LA PRESIDENCIA</p>
          <h3>{candidato.nombre}</h3>
        </div>
      </div>

      <blockquote>«{candidato.eslogan}»</blockquote>

      <div className="candidatura__propuesta">
        <span>SU PROPUESTA</span>
        <p>{candidato.propuesta}</p>
      </div>

      <footer className="candidatura__pie">
        <span>ELECCIONES DE CLASE</span>
        <strong>10D</strong>
      </footer>
    </article>
  );
}
