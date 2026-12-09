import PasosVotacion from "../PasosVotacion/PasosVotacion";
import Propuesta from "../Propuesta/Propuesta";
import Aplausometro from "../Aplausometro/Aplausometro";
import Pie from "../Pie/Pie";
import "./Votacion.css";

const dosCifras = (n) => String(n).padStart(2, "0");

// Pantalla de votación: propuesta + cabina del aplausómetro
// Props: candidato, posicion, total, config, onTerminar(puntos)
export default function Votacion({ candidato, posicion, total, config, onTerminar }) {
  return (
    <>
      <main className="votacion">
        <nav className="votacion__navegacion">
          <a href="#preparacion">← Revisar preparación</a>
          <span>
            CANDIDATURA {dosCifras(posicion)} / {dosCifras(total)}
          </span>
        </nav>

        <PasosVotacion actual={2} />

        <div className="votacion__columnas">
          <Propuesta candidato={candidato} />

          {/* key: una cabina nueva y limpia para cada candidatura */}
          <Aplausometro
            key={candidato.id}
            duracion={config.duracion}
            ruidoBase={config.ruidoBase}
            margen={config.margen}
            esUltimo={posicion === total}
            onTerminar={onTerminar}
          />
        </div>
      </main>

      <Pie derecha={{ texto: "MISMO MICRÓFONO · MISMA DURACIÓN · MISMAS CONDICIONES" }} />
    </>
  );
}
