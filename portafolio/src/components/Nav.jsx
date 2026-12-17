import { useSeccionActiva } from "../hooks.js";

const enlaces = [
  ["proyectos", "Proyectos"],
  ["stack", "Stack"],
  ["trayectoria", "Trayectoria"],
  ["contacto", "Contacto"],
];
const ids = enlaces.map(([id]) => id);

export default function Nav({ nombre, oscuro, alternarTema }) {
  const activa = useSeccionActiva(ids);
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a className="marca" href="#inicio" aria-label="Ir al inicio">{nombre}</a>
        <nav aria-label="Principal">
          {enlaces.map(([id, texto]) => (
            <a key={id} href={`#${id}`} aria-current={activa === id ? "true" : undefined}>{texto}</a>
          ))}
        </nav>
        <button className="tema" onClick={alternarTema} aria-pressed={oscuro} aria-label="Modo oscuro">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            {oscuro
              ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>
              : <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />}
          </svg>
        </button>
      </div>
    </header>
  );
}
