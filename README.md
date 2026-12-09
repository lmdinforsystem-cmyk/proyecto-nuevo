<p align="center">
  <img src="public/favicon.svg" alt="Logo del Aplausómetro" width="80" />
</p>
<h1>Elecciones Generales</h1>

## Documentación

- [Memoria técnica (PDF)](docs/memoria-tecnica.pdf)

Aplicación web en React para elegir, en tono de humor, al presidente de la clase.

Cada compañero se presenta como candidato con su partido, su eslogan y su propuesta. Durante la votación, la app muestra cada candidatura y **escucha por el micrófono los aplausos del público**. Al final, el aplauso se convierte en un parlamento de **100 escaños**.

## Cómo funciona

1. **Candidatos**: carteles de campaña y ficha de cada candidatura.
2. **Preparación**: se elige la duración del aplauso y se calibra el ruido de la sala.
3. **Votación**: cada candidatura se presenta y el público aplaude mientras la aguja sigue el sonido. Cada puntuación se guarda en la API.
4. **Resultados**: reparto de los 100 escaños por mayores restos, hemiciclo y tabla por partido.
5. **Historial**: archivo de las votaciones anteriores guardadas en el navegador.

## Tecnologías

- **React + Vite**
- **json-server**: API REST propia con los datos de los candidatos y los resultados (`db.json`)
- **Web Audio API**: para escuchar y medir los aplausos con el micrófono
- **localStorage**: guarda la configuración, la votación en curso y el historial de rondas

## Requisitos del proyecto

| Requisito | Dónde está |
|---|---|
| API | `db.json` + `src/api/candidatos.js` (GET de candidatos, POST y GET de resultados) |
| Hooks | `useState`, `useEffect`, `useRef` y los hooks propios `useCandidatos`, `useAplausometro`, `useLocalStorage` y `useRuta` |
| localStorage | Claves `config`, `partida` e `historial` |
| Componentes | 13 componentes en `src/components`, cada uno con su CSS |

## Instalación

Necesitas **Node.js 20 o superior** y un **micrófono**.

```bash
git clone https://github.com/lmdinforsystem-cmyk/EleccionesGenerales.git
cd EleccionesGenerales
npm install
```

## Ejecución

Hacen falta dos terminales:

```bash
npm run api   # API en http://localhost:3001
npm run dev   # App en http://localhost:5173
```

El navegador pedirá permiso para usar el micrófono.

## Equipo

- **Leticia Medina**: API, datos y candidaturas
- **Cecilia Ramos**: [su parte]
- **Jon Mikel Arias**: [su parte]

---

Proyecto grupal del bootcamp, diciembre de 2026.