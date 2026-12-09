import "./Cabecera.css";

// Cabecera común a todas las pantallas
// Props: mostrarHistorial (opcional) → enlace a elecciones anteriores
export default function Cabecera({ mostrarHistorial = false }) {
  return (
    <header className="cabecera">
      <a className="marca" href="#inicio">
        <img
          className="logo__foto"
          src="/logos/logo.png"
          width="50"
          height="50"
        />
      </a>

      <p className="cabecera-edicion">
        BBK BOOTCAMP
        <span>ELECCIONES GENERALES DE CLASE</span>
      </p>

      {mostrarHistorial ? (
        <div className="cabecera__acciones">
          <a className="enlace-historial" href="#historial">
            Elecciones anteriores ↗
          </a>
          <span className="fecha">10 DICIEMBRE · 2026</span>
        </div>
      ) : (
        <span className="fecha">10 DICIEMBRE · 2026</span>
      )}
    </header>
  );
}
