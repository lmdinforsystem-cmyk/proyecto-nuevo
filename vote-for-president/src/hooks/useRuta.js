import { useState, useEffect } from "react";

// Lee la pantalla de la dirección: "#resultados/abc" → { pantalla: "resultados", parametro: "abc" }
function leerRuta() {
  const [pantalla, ...resto] = window.location.hash.slice(1).split("/");
  return {
    pantalla: pantalla || "inicio",
    parametro: resto.length > 0 ? decodeURIComponent(resto.join("/")) : null,
  };
}

// Hook: devuelve la pantalla actual y se actualiza al pulsar un enlace "#..."
// o los botones atrás/adelante del navegador
export function useRuta() {
  const [ruta, setRuta] = useState(leerRuta);

  useEffect(() => {
    function alCambiar() {
      setRuta(leerRuta());
      window.scrollTo(0, 0);
    }

    window.addEventListener("hashchange", alCambiar);
    return () => window.removeEventListener("hashchange", alCambiar);
  }, []);

  return ruta;
}

// Navegar desde el código: irA("resultados", eleccionId)
export function irA(pantalla, parametro) {
  window.location.hash = parametro ? `${pantalla}/${encodeURIComponent(parametro)}` : pantalla;
}
