// ✏️ Edita SOLO este archivo para actualizar todo el portafolio.

export const perfil = {
  usuario: "Aldair-Desarrollador-de-Software",
  nombre: "Aldair Carrillo Acosta",
  rol: "Desarrollador Fullstack",
  titulo: "Ingeniero en Software y Sistemas Computacionales · UNID",
  resumen:
    "Desarrollo sistemas y aplicaciones web de gestión, facturación y votación con APIs REST, bases de datos y buenas prácticas de seguridad. Busco mi oportunidad como desarrollador fullstack para crecer en un equipo de producto.",
  github: "https://github.com/Aldair-Desarrollador-de-Software",
  youtube: "https://www.youtube.com/@IngenieroDesoftware-m9e3e",
  canal: "@IngenieroDesoftware-m9e3e",
};

export const stack = {
  "Backend": ["Java 17", "Spring Boot", "REST APIs", "Python", "PHP", "C#", "C++"],
  "Frontend": ["React", "JavaScript", "HTML", "CSS", "Bootstrap"],
  "Datos": ["PostgreSQL", "MySQL", "MariaDB", "SQL"],
  "Herramientas": ["Git", "GitHub Actions", "Docker", "Linux", "Odoo", "XAMPP"],
  "Redes y seguridad": ["Wireshark", "Nmap", "Kali Linux", "Pentesting básico"],
  "Móvil": ["Kotlin", "Swift"],
};

/**
 * PROYECTOS DESTACADOS: se eligen solos desde tu GitHub (ver src/destacados.js).
 * Cada vez que subas un repositorio bueno, aparece aquí sin tocar el código.
 */
export const seleccion = {
  // Siempre aparecen y van primero (el primero es el "Proyecto principal").
  fijados: ["Sistema-de-ventas-java"],
  // Repositorios que nunca se muestran como proyecto.
  excluir: ["Portafolio", "Aldair-Desarrollador-de-Software.github.io"],
  // Máximo de proyectos en la sección.
  max: 6,
  // Puntaje mínimo para entrar solo. Súbelo para ser más exigente, bájalo para ser más flexible.
  puntajeMinimo: 16,
};

/**
 * Textos a mano (opcionales) para repos concretos: si el repo sale elegido, usa esta
 * descripción y estas etiquetas en vez de las de GitHub. También son el respaldo
 * si la API de GitHub no responde.
 */
export const curados = {
  "Sistema-de-ventas-java": {
    nombre: "Sistema de ventas e inventario",
    desc: "Aplicación fullstack para dar de alta productos, controlar inventario y registrar ventas. Descuenta stock en una transacción y usa bloqueo pesimista para evitar sobreventa.",
    tags: ["Java 17", "Spring Boot", "PostgreSQL", "React", "Docker", "GitHub Actions"],
  },
  "Pokemon-react": {
    nombre: "Pokémon React",
    desc: "Aplicación web en React que consume una API pública de Pokémon.",
    tags: ["React", "JavaScript", "API REST"],
  },
  "Extraccion-de-bases-de-datos-SQL": {
    nombre: "Extracción de bases de datos SQL",
    desc: "Scripts en Python para extraer y trabajar con datos de bases de datos SQL.",
    tags: ["Python", "SQL", "Automatización"],
  },
  "Block-Notas": {
    nombre: "Bloc de notas",
    desc: "Aplicación de notas hecha con JavaScript.",
    tags: ["JavaScript", "DOM"],
  },
};

export const formacion = [
  { t: "Ingeniería en Software y Sistemas Computacionales", d: "Universidad Interamericana para el Desarrollo (UNID)" },
  { t: "Técnico en Programación", d: "Cetis 111 · Titulado" },
  { t: "Certificaciones", d: "Programación, redes, ciberseguridad, electrónica y Office 365" },
  { t: "Idiomas", d: "Inglés nivel intermedio" },
];

export const experiencia = [
  { t: "Trainee de subgerente · Tiendas Tres B", f: "May 2026 – Dic 2026", d: "Programa de formación para subgerente de tienda." },
  { t: "Vendedor · Elektra", f: "Jul 2025 – Ago 2025", d: "Ventas y atención al cliente." },
  { t: "Repartidor · Coca-Cola FEMSA", f: "May 2024 – Mar 2025", d: "Reparto por ruta y atención a clientes." },
  { t: "Cajero · Soriana", f: "Dic 2021 – Ago 2022", d: "Manejo de efectivo y cobro en punto de venta." },
];
