import { useState } from "react";
import { useAplausometro } from "../../hooks/useAplausometro";
import PasosVotacion from "../PasosVotacion/PasosVotacion";
import Pie from "../Pie/Pie";
import "./Calibracion.css";

const SEGUNDOS_CALIBRACION = 3;

// Pantalla de preparación: ajustes y calibración del micrófono
// Props: config, onCambiarConfig(nuevaConfig), onEmpezar()
export default function Calibracion({ config, onCambiarConfig, onEmpezar }) {
  const { calibrar, error } = useAplausometro();
  const [calibrando, setCalibrando] = useState(false);

  const calibrado = config.ruidoBase !== null;

  function cambiar(campo, valor) {
    const numero = Number(valor);
    if (numero > 0) onCambiarConfig({ ...config, [campo]: numero });
  }

  async function alPulsarCalibrar() {
    // Si ya estaba calibrado, se restablece
    if (calibrado) {
      onCambiarConfig({ ...config, ruidoBase: null });
      return;
    }

    setCalibrando(true);
    const ruidoBase = await calibrar(SEGUNDOS_CALIBRACION);
    setCalibrando(false);
    if (ruidoBase !== null) onCambiarConfig({ ...config, ruidoBase });
  }

  return (
    <>
      <main className="preparacion">
        <a className="preparacion__volver" href="#inicio">
          ← Volver al inicio
        </a>

        <header className="preparacion__cabecera">
          <p className="preparacion__etiqueta">ANTES DE EMPEZAR</p>
          <h1>Prepara el aplauso.</h1>
          <p>Un momento para ajustar el micrófono. Después, la clase decide.</p>
        </header>

        <PasosVotacion actual={1} />

        <div className="preparacion__columnas">
          <section className="preparacion__instrucciones">
            <h2>Así funciona</h2>

            <ol className="instrucciones-voto">
              <li>
                <span className="instrucciones-voto__numero">1</span>
                <div>
                  <h3>Escucha la propuesta</h3>
                  <p>Cada candidatura tendrá su momento: partido, candidato y promesa electoral.</p>
                </div>
              </li>
              <li>
                <span className="instrucciones-voto__numero">2</span>
                <div>
                  <h3>Aplaude para votar</h3>
                  <p>Cuando empiece la medición, muestra tu apoyo. La aguja seguirá el sonido.</p>
                </div>
              </li>
              <li>
                <span className="instrucciones-voto__numero">3</span>
                <div>
                  <h3>Descubre el reparto</h3>
                  <p>
                    Al terminar todas las candidaturas, el aplauso se convierte en un parlamento de 100
                    escaños.
                  </p>
                </div>
              </li>
            </ol>

            <div className="preparacion__consejo">
              <strong>Mismas condiciones para todos.</strong>
              <p>
                Mantén el micrófono en el mismo sitio y utiliza la misma duración y calibración durante la
                ronda. Las voces y la música también cuentan como sonido.
              </p>
            </div>
          </section>

          <section className="preparacion__ajustes">
            <h2>Ponlo a punto</h2>
            <p className="preparacion__descripcion">Elige los ajustes antes de calibrar.</p>

            <div className="preparacion__campos">
              <div>
                <label htmlFor="duracion">Duración del aplauso</label>
                <div className="campo-unidad">
                  <input
                    id="duracion"
                    type="number"
                    min="1"
                    step="1"
                    value={config.duracion}
                    onChange={(e) => cambiar("duracion", e.target.value)}
                    aria-describedby="ayuda-duracion"
                  />
                  <span>segundos</span>
                </div>
                <p id="ayuda-duracion">El mismo tiempo para cada candidatura.</p>
              </div>

              <div>
                <label htmlFor="margen">Margen de ruido</label>
                <input
                  id="margen"
                  type="number"
                  min="1"
                  step="0.25"
                  value={config.margen}
                  onChange={(e) => cambiar("margen", e.target.value)}
                  aria-describedby="ayuda-margen"
                />
                <p id="ayuda-margen">1,5 fija el umbral un 50 % por encima del ruido medio del ambiente.</p>
              </div>
            </div>

            {/* Casilla oculta: el CSS cambia el aspecto cuando está marcada */}
            <input className="calibracion-simulada" type="checkbox" checked={calibrado} readOnly tabIndex="-1" aria-hidden="true" />

            <div className="preparacion__calibracion">
              <div className="estado-calibracion estado-calibracion--pendiente">
                <span className="estado-calibracion__punto"></span>
                {calibrando ? "ESCUCHANDO EL AMBIENTE..." : "SIN CALIBRAR"}
              </div>

              <div className="estado-calibracion estado-calibracion--listo">
                <span className="estado-calibracion__punto"></span>
                CALIBRADO · TODO PREPARADO
              </div>

              <h3>Primero, escucha el ambiente.</h3>
              <p>
                La calibración mide el ruido de fondo durante <strong>{SEGUNDOS_CALIBRACION} segundos</strong>.
                Evita aplausos durante ese tiempo.
              </p>

              <button type="button" className="boton-calibracion" onClick={alPulsarCalibrar} disabled={calibrando}>
                {calibrado ? "Restablecer calibración" : calibrando ? "Calibrando..." : "Calibrar micrófono"}
              </button>

              {error && <p className="aviso-error">{error}</p>}
            </div>

            <div className="preparacion__continuar">
              <span className="preparacion__bloqueado">Calibra para empezar la votación →</span>
              <a className="preparacion__empezar" href="#votacion" onClick={onEmpezar}>
                Empezar votaciones →
              </a>
            </div>

            <p className="preparacion__prototipo">Los ajustes y la calibración se guardan en este navegador.</p>
          </section>
        </div>
      </main>

      <Pie derecha={{ texto: "17 CANDIDATURAS · 100 ESCAÑOS" }} />
    </>
  );
}
