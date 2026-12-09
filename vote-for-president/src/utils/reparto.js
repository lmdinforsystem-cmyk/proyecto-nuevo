// Reparte los escaños en proporción al aplauso (método de mayores restos)
// resultados: [{ candidatoId, puntos }] → [{ candidatoId, puntos, porcentaje, escanos }]
export function calcularReparto(resultados, totalEscanos = 100) {
  const totalPuntos = resultados.reduce((suma, r) => suma + r.puntos, 0);

  const filas = resultados.map((r) => {
    const cuota = totalPuntos > 0 ? (r.puntos / totalPuntos) * totalEscanos : 0;
    return {
      candidatoId: r.candidatoId,
      puntos: r.puntos,
      porcentaje: totalPuntos > 0 ? (r.puntos / totalPuntos) * 100 : 0,
      escanos: Math.floor(cuota),
      resto: cuota - Math.floor(cuota),
    };
  });

  // Los escaños que sobran van a los restos más grandes
  if (totalPuntos > 0) {
    const repartidos = filas.reduce((suma, f) => suma + f.escanos, 0);
    [...filas]
      .sort((a, b) => b.resto - a.resto)
      .slice(0, totalEscanos - repartidos)
      .forEach((f) => (f.escanos += 1));
  }

  return filas.sort((a, b) => b.escanos - a.escanos || b.puntos - a.puntos);
}

// Coloca los 100 escaños en un hemiciclo de 4 filas
// Devuelve [{ x, y }] ordenados de izquierda a derecha
export function posicionesHemiciclo() {
  const filas = [
    { radio: 95, asientos: 16 },
    { radio: 131, asientos: 22 },
    { radio: 167, asientos: 28 },
    { radio: 203, asientos: 34 },
  ];

  const asientos = filas.flatMap(({ radio, asientos: n }) =>
    Array.from({ length: n }, (_, i) => {
      const angulo = Math.PI - (i * Math.PI) / (n - 1);
      return {
        angulo,
        radio,
        x: +(250 + radio * Math.cos(angulo)).toFixed(1),
        y: +(240 - radio * Math.sin(angulo)).toFixed(1),
      };
    })
  );

  return asientos.sort((a, b) => b.angulo - a.angulo || a.radio - b.radio);
}

// 16.3456 → "16,35 %"
export function formatoPorcentaje(valor) {
  return `${valor.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %`;
}

// "Ada Leticia Medina" → "AL"
export function iniciales(texto) {
  return texto
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((palabra) => palabra[0])
    .join("")
    .toUpperCase();
}
