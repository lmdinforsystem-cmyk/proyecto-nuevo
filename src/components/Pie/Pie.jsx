import "./Pie.css";

// Pie de página
// Props: derecha → { texto, href } para un enlace, o un texto suelto
export default function Pie({ derecha }) {
  return (
    <footer className="pie">
      <span>SIMULACIÓN ELECTORAL · BBK BOOTCAMP</span>

      {derecha?.href ? (
        <a href={derecha.href}>{derecha.texto}</a>
      ) : (
        <span>{derecha?.texto}</span>
      )}
    </footer>
  );
}
