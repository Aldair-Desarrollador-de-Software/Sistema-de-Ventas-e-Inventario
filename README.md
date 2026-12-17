# 🧾 Sistema de Ventas e Inventario

Aplicación fullstack para dar de alta productos, controlar el inventario y registrar ventas.

![Java](https://img.shields.io/badge/Java-17+-orange?logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.3-6DB33F?logo=springboot&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Ubuntu](https://img.shields.io/badge/Ubuntu-24.04-E95420?logo=ubuntu&logoColor=white)

**Stack:** Java 17 · Spring Boot 3 · Spring Data JPA · PostgreSQL 16 · Flyway · OpenAPI · JUnit 5 + Mockito · React 18 · Vite · Docker

## Características

- CRUD de productos con validaciones y SKU único.
- Registro de ventas **transaccional**: descuenta stock y calcula el total en una sola transacción.
- **Bloqueo pesimista** (`SELECT ... FOR UPDATE`) para evitar sobreventa concurrente.
- Migraciones versionadas con Flyway.
- Errores centralizados con `ProblemDetail` (RFC 7807): 400, 404 y 409.
- API documentada con Swagger UI.

## 📸 Capturas de pantalla

Capturas reales de la aplicación corriendo en **Kali Linux** (máquina virtual en VMware).

### Frontend en marcha (terminal)
Vite sirve la app en `http://localhost:5173`.

![Vite en la terminal de Kali Linux](docs/capturas/01-vite-terminal-kali.png)

### Productos
Listado del inventario cargado desde la API (los 3 productos de ejemplo de la migración) y formulario de alta.

![Pantalla de productos](docs/capturas/02-productos.png)

### Vender
Catálogo con stock disponible y carrito con el total a cobrar.

![Pantalla de venta](docs/capturas/03-vender.png)

### Historial
Historial de ventas (vacío porque aún no se había cobrado ninguna venta).

![Historial de ventas](docs/capturas/04-historial.png)

## Arquitectura

```
React (Vite)  ──►  REST API (Spring Boot)  ──►  PostgreSQL
                    controller → service → repository
```

## Instalación y ejecución

Requisitos: **Java 17+**, **Maven 3.8+**, **Node 20+**, **PostgreSQL 16** y **Git**. Elige tu sistema operativo.

> Atajo con Docker (cualquier sistema): instala Docker, y desde `sistema-ventas/` ejecuta `docker compose up --build`. Levanta la base de datos y la API. Luego sigue con el paso del frontend.

<details open>
<summary><b>🐧 Linux (Ubuntu / Debian / Kali)</b> — probado, ver capturas</summary>

```bash
sudo apt update
sudo apt install -y openjdk-17-jdk maven postgresql git
# Node 20+: si tu versión es antigua, usa https://nodejs.org o nvm
sudo apt install -y nodejs npm

git clone https://github.com/Aldair-Desarrollador-de-Software/Sistema-de-Ventas-e-Inventario.git
cd Sistema-de-Ventas-e-Inventario/sistema-ventas

# 1) Base de datos
sudo service postgresql start
sudo -u postgres psql -c "CREATE USER ventas PASSWORD 'ventas'" -c "CREATE DATABASE ventas OWNER ventas"

# 2) Backend (terminal 1)
cd backend
mvn test
mvn spring-boot:run

# 3) Frontend (terminal 2)
cd ../frontend
npm install
npm run dev
```

Otras distribuciones: Fedora `sudo dnf install java-17-openjdk-devel maven postgresql-server nodejs git` · Arch `sudo pacman -S jdk17-openjdk maven postgresql nodejs npm git`.
</details>

<details>
<summary><b>🪟 Windows 10/11</b> — pasos no probados por el autor del README</summary>

Abre **PowerShell** y ejecuta:

```powershell
winget install EclipseAdoptium.Temurin.17.JDK
winget install Apache.Maven
winget install OpenJS.NodeJS.LTS
winget install PostgreSQL.PostgreSQL.16
winget install Git.Git
```

Cierra y vuelve a abrir PowerShell, y después:

```powershell
git clone https://github.com/Aldair-Desarrollador-de-Software/Sistema-de-Ventas-e-Inventario.git
cd Sistema-de-Ventas-e-Inventario\sistema-ventas

# 1) Base de datos (te pedirá la contraseña del usuario postgres definida al instalar)
psql -U postgres -c "CREATE USER ventas PASSWORD 'ventas'" -c "CREATE DATABASE ventas OWNER ventas"

# 2) Backend (ventana 1)
cd backend
mvn test
mvn spring-boot:run

# 3) Frontend (ventana 2)
cd ..\frontend
npm install
npm run dev
```

Si `psql` no se reconoce, agrega `C:\Program Files\PostgreSQL\16\bin` al `PATH`.
</details>

<details>
<summary><b>🍎 macOS</b> — pasos no probados por el autor del README</summary>

Con [Homebrew](https://brew.sh):

```bash
brew install openjdk@17 maven node postgresql@16 git
brew services start postgresql@16
export JAVA_HOME="$(/usr/libexec/java_home -v 17 2>/dev/null || brew --prefix openjdk@17)"

git clone https://github.com/Aldair-Desarrollador-de-Software/Sistema-de-Ventas-e-Inventario.git
cd Sistema-de-Ventas-e-Inventario/sistema-ventas

# 1) Base de datos
psql postgres -c "CREATE USER ventas PASSWORD 'ventas'" -c "CREATE DATABASE ventas OWNER ventas"

# 2) Backend (terminal 1)
cd backend
mvn test
mvn spring-boot:run

# 3) Frontend (terminal 2)
cd ../frontend
npm install
npm run dev
```

Si `psql` no se encuentra: `echo 'export PATH="$(brew --prefix postgresql@16)/bin:$PATH"' >> ~/.zshrc`.
</details>

### Direcciones una vez en marcha

| Servicio | URL |
|---|---|
| App (frontend) | http://localhost:5173 |
| API | http://localhost:8080/api/productos |
| Swagger UI | http://localhost:8080/swagger-ui.html |

Flyway aplica las migraciones y crea 3 productos de ejemplo al arrancar el backend por primera vez.

### Problemas comunes

- **`Connection refused` en el puerto 5432:** PostgreSQL no está iniciado.
- **`password authentication failed for user "ventas"`:** repite el `CREATE USER` del paso 1.
- **`release version 17 not supported`:** Maven usa un Java anterior; revisa `java -version` y `JAVA_HOME`.
- **Puerto 8080 u 5173 ocupado:** cierra el proceso que lo usa o cambia el puerto.

## ✅ Verificado en Linux

Las capturas de la interfaz son de **Kali Linux** (arriba). Además, la compilación y la base de datos se probaron en **Ubuntu 24.04.5 LTS**, Node 22, npm 10, PostgreSQL 16.16 y Maven 3.8.7.
Las imágenes se generaron a partir de la salida real de cada comando, ejecutado en esa máquina.

| Componente | Resultado |
|---|---|
| Frontend (`npm install` + `npm run build`) | ✅ Compila: 32 módulos, JS de 146.92 kB (47.27 kB gzip) |
| Frontend servido (`vite preview`) | ✅ HTTP 200 en `localhost:4173` |
| Base de datos (`V1__init.sql` en PostgreSQL 16) | ✅ Crea 3 tablas y 3 productos de ejemplo |
| Aplicación completa (Kali Linux) | ✅ La interfaz carga los productos desde la API y la base de datos, ver capturas |
| Backend (`mvn test`) | ⚠️ Las pruebas unitarias no se ejecutaron en el entorno Ubuntu de prueba, que no tenía acceso a Maven Central |

### Frontend: compilación

![npm run build](docs/linux/01-frontend-build.png)

### Frontend servido

![vite preview](docs/linux/03-frontend-servido.png)

### Base de datos: migración aplicada

![PostgreSQL](docs/linux/02-postgres-migracion.png)

### Backend: nota sobre el entorno Ubuntu de prueba

Maven no pudo descargar el POM padre de Spring Boot porque el equipo de prueba no resolvía `repo.maven.apache.org`. Es un problema de red de ese entorno, no del proyecto: en Kali Linux, con internet, el backend sí arrancó (ver capturas de productos).

![mvn test](docs/linux/04-maven-sin-red.png)

En una máquina con internet, `mvn test` debería descargar las dependencias y correr `VentaServiceTest`.

## Endpoints

| Método | Ruta | Descripción |
|-------:|------|-------------|
| GET | `/api/productos` | Lista productos |
| POST | `/api/productos` | Alta de producto |
| PUT | `/api/productos/{id}` | Actualiza producto |
| DELETE | `/api/productos/{id}` | Elimina producto |
| GET | `/api/ventas` | Historial de ventas |
| POST | `/api/ventas` | Registra una venta |

```json
{ "items": [ { "productoId": 1, "cantidad": 2 }, { "productoId": 2, "cantidad": 1 } ] }
```

## Siguientes pasos

Autenticación con Spring Security + JWT, roles (admin/cajero), reportes por fecha, paginación y pruebas de integración con Testcontainers.
