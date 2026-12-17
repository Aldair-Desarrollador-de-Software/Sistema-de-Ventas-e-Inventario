// Elige automáticamente los mejores repositorios de GitHub para la sección de proyectos.
// Solo entra lo que tiene sustancia real: descripción, tamaño, etiquetas, demo, licencia,
// estrellas y actividad reciente. Los repos de práctica (muy pequeños o sin describir) quedan fuera.

const DIA = 86_400_000;

/** ¿Este repositorio puede competir por un lugar? (filtros duros) */
function esElegible(r, { usuario, excluir }) {
  const nombre = r.name.toLowerCase();
  return (
    !r.fork &&
    !r.archivado &&
    !r.deshabilitado &&
    !excluir.some((x) => x.toLowerCase() === nombre) &&
    nombre !== usuario.toLowerCase() &&      // el repo del perfil (README de portada)
    !nombre.endsWith(".github.io") &&        // el sitio mismo
    r.tamano >= 40 &&                        // KB: descarta repos casi vacíos
    Boolean(r.descripcion?.trim())           // un proyecto bueno se explica en una línea
  );
}

/** Puntaje de calidad. Cada señal es algo que se puede mejorar en GitHub. */
export function puntuar(r, ahora = Date.now()) {
  const dias = (ahora - new Date(r.actualizado).getTime()) / DIA;
  const recencia = dias <= 180 ? 3 : dias <= 365 ? 1.5 : 0;
  const tamano = Math.min(Math.max(Math.log2(r.tamano / 20), 0), 5) * 1.5; // 20 KB = 0, 640 KB = 7.5

  return (
    Math.min(r.estrellas, 20) * 3 +
    Math.min(r.forks, 10) * 2 +
    3 +                                         // tiene descripción (ya exigida arriba)
    (r.homepage ? 5 : 0) +                      // demo en vivo
    Math.min(r.temas.length, 5) * 1.5 +         // topics bien puestos
    (r.licencia ? 1.5 : 0) +
    (r.lenguaje ? 1 : 0) +
    tamano +
    recencia
  );
}

const humanizar = (nombre) => nombre.replace(/[-_]+/g, " ");

function aTarjeta(repo, curado, nombre, github) {
  return {
    id: nombre,
    nombre: curado?.nombre ?? humanizar(nombre),
    desc: curado?.desc ?? repo?.descripcion ?? "",
    tags: curado?.tags ?? [repo?.lenguaje, ...(repo?.temas ?? [])].filter(Boolean).slice(0, 6),
    repo: repo?.url ?? `${github}/${nombre}`,
    demo: repo?.homepage || null,
    estrellas: repo?.estrellas ?? 0,
    actualizado: repo?.actualizado ?? null,
  };
}

/**
 * Devuelve { proyectos, mostrados }.
 * - Mientras carga: solo los fijados (así no hay saltos visuales).
 * - Si GitHub no responde: el respaldo escrito a mano en `curados`.
 * - Si responde: fijados + los mejores por puntaje.
 */
export function construirProyectos({ repos, listo, error, perfil, seleccion, curados, ahora = Date.now() }) {
  const buscar = (n) => repos.find((r) => r.name.toLowerCase() === n.toLowerCase());
  const delCurado = (n) => aTarjeta(buscar(n), curados[n], n, perfil.github);

  const fijados = seleccion.fijados.filter((n) => buscar(n) || curados[n]);
  let lista;

  if (!listo) lista = fijados.map(delCurado);
  else if (error || !repos.length) lista = Object.keys(curados).map(delCurado);
  else {
    const ya = new Set(fijados.map((n) => n.toLowerCase()));
    const ganadores = repos
      .filter((r) => !ya.has(r.name.toLowerCase()) && esElegible(r, { usuario: perfil.usuario, excluir: seleccion.excluir }))
      .map((r) => ({ r, puntaje: puntuar(r, ahora) }))
      .filter((x) => x.puntaje >= seleccion.puntajeMinimo)
      .sort((a, b) => b.puntaje - a.puntaje)
      .map((x) => aTarjeta(x.r, curados[x.r.name], x.r.name, perfil.github));
    lista = [...fijados.map(delCurado), ...ganadores].slice(0, seleccion.max);
  }

  const proyectos = lista.map((p, i) => ({ ...p, destacado: i === 0 }));
  return { proyectos, mostrados: new Set(proyectos.map((p) => p.id.toLowerCase())) };
}

/** Repos para la sección "Más código": todo lo propio que no salió arriba. */
export function masCodigo(repos, { perfil, seleccion, mostrados, limite = 8 }) {
  return repos
    .filter(
      (r) =>
        !r.fork &&
        !mostrados.has(r.name.toLowerCase()) &&
        !seleccion.excluir.some((x) => x.toLowerCase() === r.name.toLowerCase()) &&
        r.name.toLowerCase() !== perfil.usuario.toLowerCase(),
    )
    .slice(0, limite);
}
