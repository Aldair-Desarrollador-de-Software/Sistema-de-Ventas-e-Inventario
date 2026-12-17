import { useMemo } from "react";
import { perfil, stack, seleccion, curados, formacion, experiencia } from "./data.js";
import { useRepos, useTema } from "./hooks.js";
import { construirProyectos, masCodigo } from "./destacados.js";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import { Proyectos, Stack, Trayectoria, Repos, Contacto } from "./components/Sections.jsx";

export default function App() {
  const [oscuro, alternarTema] = useTema();
  const { repos, total, listo, error } = useRepos(perfil.usuario);

  const { proyectos, otros } = useMemo(() => {
    const { proyectos, mostrados } = construirProyectos({ repos, listo, error, perfil, seleccion, curados });
    return { proyectos, otros: masCodigo(repos, { perfil, seleccion, mostrados }) };
  }, [repos, listo, error]);

  return (
    <>
      <a className="saltar" href="#proyectos">Saltar al contenido</a>
      <Nav nombre={perfil.nombre.split(" ")[0]} oscuro={oscuro} alternarTema={alternarTema} />
      <main>
        <Hero perfil={perfil} stack={stack} />
        <Proyectos proyectos={proyectos} automatico={listo && !error} />
        <Stack stack={stack} />
        <Trayectoria formacion={formacion} experiencia={experiencia} />
        <Repos repos={otros} total={total} perfil={perfil} />
        <Contacto perfil={perfil} />
      </main>
      <footer className="pie wrap">
        <span>© {new Date().getFullYear()} {perfil.nombre}</span>
        <span>React 19 y Vite, publicado en GitHub Pages</span>
      </footer>
    </>
  );
}
