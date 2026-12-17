# Portafolio · Aldair Carrillo Acosta

Portafolio personal hecho con **React + Vite** y publicado automáticamente en **GitHub Pages** con **GitHub Actions**.

🔗 **Sitio en vivo:** https://aldair-desarrollador-de-software.github.io/Portafolio/

## Características

- Diseño minimalista y responsivo con React 19, Vite, CSS moderno (oklch, light-dark, View Transitions) y tipografía Geist autoalojada.
- Modo claro y oscuro que respeta el sistema, accesible por teclado y con movimiento reducido.
- Todo el contenido se edita en un solo archivo: [`src/data.js`](src/data.js).
- **Proyectos destacados automáticos:** el sitio lee tu GitHub y muestra solo los mejores repositorios (ver más abajo).
- Sección "Más código" con el resto de tus repositorios, también automática.
- Despliegue automático en cada `git push` a `main`.

## Cómo se eligen los proyectos destacados

No tienes que editar nada al subir un proyecto nuevo: el sitio consulta la API pública de GitHub al abrirse y
puntúa cada repositorio (lógica en [`src/destacados.js`](src/destacados.js)). Entran los que superan el puntaje mínimo.

**Se descartan siempre:** forks, repos archivados, repos de menos de 40 KB y repos **sin descripción**.

**Suman puntos** (para que un repo nuevo destaque, completa esto en GitHub):

| Señal | Dónde se pone en GitHub |
|-------|-------------------------|
| Descripción clara | Campo *About → Description* |
| Demo en vivo (+5) | *About → Website* |
| Topics (hasta 5) | *About → Topics* (`spring-boot`, `react`, …) |
| Licencia | Agregar un archivo `LICENSE` |
| Estrellas y forks | Los que reciba |
| Tamaño real del proyecto | Más código = más puntos |
| Actividad reciente | Commits en los últimos 6 / 12 meses |

Ajustes en [`src/data.js`](src/data.js), bloque `seleccion`: `fijados` (siempre visibles y primero),
`excluir`, `max` y `puntajeMinimo`. Con `curados` puedes escribir a mano la descripción y etiquetas de un repo concreto;
esos textos también son el respaldo si la API de GitHub no responde.

> Nota: GitHub limita las consultas sin token a 60 por hora por visitante; el sitio guarda el resultado 30 minutos
> en la sesión para no acercarse a ese límite.

## Cómo publicarlo y obtener la URL

1. En GitHub crea un repositorio **público** llamado exactamente:
   `Aldair-Desarrollador-de-Software.github.io`
2. Sube el proyecto:
   ```bash
   cd portafolio
   git init
   git add .
   git commit -m "feat: portafolio inicial"
   git branch -M main
   git remote add origin https://github.com/Aldair-Desarrollador-de-Software/Aldair-Desarrollador-de-Software.github.io.git
   git push -u origin main
   ```
3. En el repositorio ve a **Settings → Pages** y en **Source** elige **GitHub Actions**.
4. Abre la pestaña **Actions** y espera a que termine el workflow *Deploy portafolio a GitHub Pages* (1 a 2 minutos).
5. Tu URL será:
   **https://aldair-desarrollador-de-software.github.io/**
   (también aparece en Settings → Pages y dentro del job *deploy*).

> Si prefieres otro nombre de repositorio (por ejemplo `portafolio`), el sitio quedará en
> `https://aldair-desarrollador-de-software.github.io/portafolio/`. No hay que cambiar nada en el código.

## Desarrollo local

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera la carpeta dist/
npm run preview    # prueba el build
```

Requiere Node.js 18 o superior (Windows, macOS y Linux).

## Estructura

```text
portafolio/
├── .github/workflows/deploy.yml   # compila y publica en Pages
├── public/favicon.svg
├── src/
│   ├── data.js                    # ✏️ tu información
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```
