import { useCallback, useEffect, useState } from "react";

const reducido = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Tema claro/oscuro: respeta el sistema y recuerda la elección. Usa View Transitions si existen. */
export function useTema() {
  const [oscuro, setOscuro] = useState(() => {
    const el = document.documentElement;
    return el.dataset.theme
      ? el.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const alternar = useCallback(() => {
    const siguiente = !oscuro;
    const aplicar = () => {
      document.documentElement.dataset.theme = siguiente ? "dark" : "light";
      setOscuro(siguiente);
    };
    try { localStorage.setItem("tema", siguiente ? "dark" : "light"); } catch { /* sin almacenamiento */ }
    if (document.startViewTransition && !reducido()) document.startViewTransition(aplicar);
    else aplicar();
  }, [oscuro]);

  return [oscuro, alternar];
}

/** Repositorios públicos del usuario desde la API de GitHub, con caché de 30 min en la sesión. */
const TTL = 30 * 60 * 1000;

export function useRepos(usuario) {
  const [estado, setEstado] = useState({ repos: [], total: 0, listo: false, error: false });

  useEffect(() => {
    const ctrl = new AbortController();
    const clave = `repos:${usuario}`;

    try {
      const c = JSON.parse(sessionStorage.getItem(clave));
      if (c && Date.now() - c.t < TTL) {
        setEstado({ repos: c.d, total: c.d.length, listo: true, error: false });
        return;
      }
    } catch { /* sin caché */ }

    fetch(`https://api.github.com/users/${usuario}/repos?per_page=100&sort=pushed`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("api"))))
      .then((d) => {
        const repos = d.map((r) => ({
          name: r.name,
          url: r.html_url,
          descripcion: r.description,
          homepage: r.homepage,
          lenguaje: r.language,
          temas: r.topics ?? [],
          estrellas: r.stargazers_count,
          forks: r.forks_count,
          tamano: r.size,
          actualizado: r.pushed_at,
          fork: r.fork,
          archivado: r.archived,
          deshabilitado: r.disabled,
          licencia: Boolean(r.license),
        }));
        try { sessionStorage.setItem(clave, JSON.stringify({ t: Date.now(), d: repos })); } catch { /* sin almacenamiento */ }
        setEstado({ repos, total: repos.length, listo: true, error: false });
      })
      .catch((e) => {
        if (e.name !== "AbortError") setEstado({ repos: [], total: 0, listo: true, error: true });
      });

    return () => ctrl.abort();
  }, [usuario]);

  return estado;
}

/** Id de la sección visible, para resaltar el enlace activo del menú. */
export function useSeccionActiva(ids) {
  const [activa, setActiva] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setActiva(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.map((id) => document.getElementById(id)).filter(Boolean).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return activa;
}
