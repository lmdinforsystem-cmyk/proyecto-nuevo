import { useState } from "react";
import { iniciales } from "../../utils/reparto";
import "./Propuesta.css";

// Presenta a la candidatura que se está votando
// Props: candidato
export default function Propuesta({ candidato }) {
  const [sinFoto, setSinFoto] = useState(false);
  const [sinLogo, setSinLogo] = useState(false);

  return (
    <article className="propuesta-demo" style={{ "--partido": candidato.color }} aria-labelledby="nombre-partido">
      <header className="propuesta-demo__partido">
        <div className="propuesta-demo__logo" aria-hidden="true">
          {candidato.logo && !sinLogo ? (
            <img src={candidato.logo} alt="" onError={() => setSinLogo(true)} />
          ) : (
            iniciales(candidato.partido)
          )}
        </div>

        <div>
          <p>CANDIDATURA A LA PRESIDENCIA</p>
          <h1 id="nombre-partido">{candidato.partido}</h1>
        </div>
      </header>

      <div className="propuesta-demo__persona">
        <div className="propuesta-demo__foto">
          {candidato.foto && !sinFoto ? (
            <img src={candidato.foto} alt={candidato.nombre} onError={() => setSinFoto(true)} />
          ) : (
            <span aria-hidden="true">{iniciales(candidato.nombre)}</span>
          )}
        </div>

        <div className="propuesta-demo__nombre">
          <span>CANDIDATURA</span>
          <h2>{candidato.nombre}</h2>
          <blockquote>«{candidato.eslogan}»</blockquote>
        </div>
      </div>

      <section className="propuesta-demo__promesa">
        <h3>La propuesta</h3>
        <p>{candidato.propuesta}</p>
      </section>
    </article>
  );
}
