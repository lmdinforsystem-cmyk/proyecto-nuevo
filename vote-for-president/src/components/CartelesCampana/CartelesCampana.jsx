import "./CartelesCampana.css";

// Carrusel automático con los carteles de campaña
// Props: candidatos (los que tengan "cartel")
export default function CartelesCampana({ candidatos }) {
  const conCartel = candidatos.filter((c) => c.cartel);

  if (conCartel.length === 0) return null;

  return (
    <section className="carteles-campana" aria-labelledby="titulo-carteles-campana">
      <h2 id="titulo-carteles-campana">Carteles de campaña</h2>

      <ul className="carteles-campana__visor" tabIndex="0" aria-labelledby="titulo-carteles-campana">
        {conCartel.map((c, i) => (
          // --orden decide cuándo aparece cada cartel
          <li key={c.id} style={{ "--orden": i }}>
            <img src={c.cartel} alt={`Cartel de ${c.nombre}`} />
          </li>
        ))}
      </ul>
    </section>
  );
}
