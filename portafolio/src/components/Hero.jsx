/** El "ticket" imprime el stack como si fuera una venta: guiño al mostrador donde empecé. */
export default function Hero({ perfil, stack }) {
  const lineas = Object.entries(stack).slice(0, 5);
  return (
    <section className="hero wrap" id="inicio">
      <div className="hero-txt">
        <p className="estado"><span className="punto" aria-hidden="true" /> Disponible para trabajar</p>
        <h1>{perfil.nombre}</h1>
        <p className="rol">{perfil.rol}</p>
        <p className="lead">{perfil.resumen}</p>
        <div className="acciones">
          <a className="btn btn-p" href="#proyectos">Ver proyectos</a>
          <a className="btn" href={perfil.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="btn" href={perfil.youtube} target="_blank" rel="noreferrer">YouTube</a>
        </div>
      </div>

      <aside className="ticket" aria-label="Resumen del stack">
        <p className="ticket-cab">Aldair Carrillo<br />Stack de la semana</p>
        <dl>
          {lineas.map(([grupo, techs], i) => (
            <div className="linea" style={{ "--i": i }} key={grupo}>
              <dt>{grupo}</dt>
              <dd>{techs.slice(0, 3).join(", ")}</dd>
            </div>
          ))}
        </dl>
        <p className="total" style={{ "--i": lineas.length }}><span>Total</span><b>Fullstack</b></p>
      </aside>
    </section>
  );
}
