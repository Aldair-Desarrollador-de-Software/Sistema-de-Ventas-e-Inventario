export function Seccion({ id, titulo, children }) {
  return (
    <section className="seccion wrap" id={id} aria-labelledby={`${id}-t`}>
      <h2 id={`${id}-t`}>{titulo}</h2>
      {children}
    </section>
  );
}

const fecha = new Intl.DateTimeFormat("es-MX", { month: "short", year: "numeric" });

export function Proyectos({ proyectos, automatico }) {
  return (
    <Seccion id="proyectos" titulo="Proyectos destacados">
      <ul className="proyectos">
        {proyectos.map((p) => (
          <li key={p.id} className={p.destacado ? "proyecto dest" : "proyecto"}>
            {p.destacado && <span className="insignia">Proyecto principal</span>}
            <h3><a href={p.repo} target="_blank" rel="noreferrer">{p.nombre}</a></h3>
            <p>{p.desc}</p>
            <ul className="chips" aria-label="Tecnologías">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="pie-p">
              <span className="ver">Ver código en GitHub</span>
              {p.demo && <a className="demo" href={p.demo} target="_blank" rel="noreferrer">Ver demo</a>}
              {(p.estrellas > 0 || p.actualizado) && (
                <span className="meta">
                  {p.estrellas > 0 && <>★ {p.estrellas}{p.actualizado ? " · " : ""}</>}
                  {p.actualizado && <>Actualizado {fecha.format(new Date(p.actualizado))}</>}
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
      {automatico && <p className="nota">Esta selección se actualiza sola con mis mejores repositorios de GitHub.</p>}
    </Seccion>
  );
}

export function Stack({ stack }) {
  return (
    <Seccion id="stack" titulo="Stack tecnológico">
      <dl className="stack">
        {Object.entries(stack).map(([grupo, techs]) => (
          <div key={grupo}>
            <dt>{grupo}</dt>
            <dd><ul className="chips">{techs.map((t) => <li key={t}>{t}</li>)}</ul></dd>
          </div>
        ))}
      </dl>
    </Seccion>
  );
}

export function Trayectoria({ formacion, experiencia }) {
  return (
    <Seccion id="trayectoria" titulo="Trayectoria">
      <div className="dos">
        <div>
          <h3>Formación</h3>
          <ol className="linea-t">
            {formacion.map((f) => <li key={f.t}><b>{f.t}</b><span>{f.d}</span></li>)}
          </ol>
        </div>
        <div>
          <h3>Experiencia laboral</h3>
          <ol className="linea-t">
            {experiencia.map((e) => <li key={e.t}><b>{e.t}</b><span>{e.f}. {e.d}</span></li>)}
          </ol>
          <p className="nota">Venir del mostrador me da una visión real del negocio que hoy automatizo con software.</p>
        </div>
      </div>
    </Seccion>
  );
}

export function Repos({ repos, total, perfil }) {
  if (!repos.length) return null;
  return (
    <Seccion id="repos" titulo={total ? `Más código (${total} repositorios)` : "Más código"}>
      <ul className="repos">
        {repos.map((r) => (
          <li key={r.id}>
            <a href={r.html_url} target="_blank" rel="noreferrer"><b>{r.name}</b><span>{r.language || "Sin lenguaje"}</span></a>
          </li>
        ))}
      </ul>
      <a className="ver-todo" href={`${perfil.github}?tab=repositories`} target="_blank" rel="noreferrer">Ver todos en GitHub</a>
    </Seccion>
  );
}

export function Contacto({ perfil }) {
  return (
    <Seccion id="contacto" titulo="Contacto">
      <p className="contacto-t">¿Tienes una vacante fullstack? Mira cómo trabajo.</p>
      <a className="canal" href={perfil.youtube} target="_blank" rel="noreferrer">YouTube {perfil.canal}</a>
      <p className="contacto-s">
        Ahí comparto lo que construyo y aprendo. Mi código está en{" "}
        <a href={perfil.github} target="_blank" rel="noreferrer">GitHub</a>, y puedo mostrar pruebas técnicas cuando las necesites.
      </p>
    </Seccion>
  );
}
