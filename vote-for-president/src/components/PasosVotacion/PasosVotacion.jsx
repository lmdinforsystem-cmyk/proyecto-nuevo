import "./PasosVotacion.css";

const PASOS = ["Preparación", "Votación", "Resultados"];

// Indicador "01 Preparación · 02 Votación · 03 Resultados"
// Props: actual → número del paso en el que estamos (1, 2 o 3)
export default function PasosVotacion({ actual }) {
  return (
    <ol className="pasos-votacion" aria-label="Pasos de la votación">
      {PASOS.map((paso, i) => (
        <li key={paso} className={i + 1 === actual ? "pasos-votacion__actual" : undefined}>
          <span>{String(i + 1).padStart(2, "0")}</span> {paso}
        </li>
      ))}
    </ol>
  );
}
