<div align="center">

# 🧾 Sistema de Ventas e Inventario

**Aplicación fullstack para dar de alta productos, controlar el inventario y registrar ventas.**

![Java](https://img.shields.io/badge/Java-17+-orange?logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.3-6DB33F?logo=springboot&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)
![Platforms](https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-supported-lightgrey)

</div>

---

## 📑 Contenido

1. [Capturas de pantalla](#-capturas-de-pantalla)
2. [Características](#-características)
3. [Arquitectura y diagramas](#-arquitectura-y-diagramas)
4. [Estructura del proyecto](#-estructura-del-proyecto)
5. [Instalación](#-instalación)
   - [Windows](#-windows) · [macOS](#-macos) · [Kali Linux](#-kali-linux)
6. [Uso de la API](#-uso-de-la-api)
7. [Código destacado](#-código-destacado)
8. [Pruebas](#-pruebas)
9. [Solución de problemas](#-solución-de-problemas)
10. [Próximos pasos](#-próximos-pasos)

---

## 📸 Capturas de pantalla

### Gestión de productos
Alta de productos con validación y listado del inventario. El stock bajo (menos de 5 unidades) se resalta en rojo.

![Pantalla de productos](docs/img/productos.png)

### Punto de venta
Catálogo a la izquierda y carrito a la derecha. Al pulsar **Cobrar** se registra la venta y se descuenta el stock en una sola transacción.

![Pantalla de venta](docs/img/vender.png)

### Historial de ventas
Registro de todas las ventas con fecha, detalle y total.

![Pantalla de historial](docs/img/historial.png)

### Frontend en ejecución
Servidor de desarrollo Vite corriendo en Kali Linux.

![Vite en ejecución](docs/img/frontend-vite.png)

---

## ✨ Características

- **CRUD de productos** con validaciones (`jakarta.validation`) y SKU único.
- **Ventas transaccionales**: descuenta stock y calcula el total en una sola transacción.
- **Bloqueo pesimista** (`SELECT ... FOR UPDATE`) para evitar sobreventa con peticiones concurrentes.
- **Migraciones versionadas** de base de datos con Flyway.
- **Manejo centralizado de errores** con `ProblemDetail` (RFC 7807): respuestas 400, 404 y 409.
- **API documentada** con Swagger UI (OpenAPI 3).
- **Pruebas unitarias** de la lógica de negocio con JUnit 5 y Mockito.
- **CI** con GitHub Actions y despliegue reproducible con Docker Compose.
- **Interfaz minimalista** con modo claro y oscuro automático.

**Stack:** Java 17 · Spring Boot 3 · Spring Data JPA · PostgreSQL 16 · Flyway · Springdoc OpenAPI · JUnit 5 · Mockito · React 18 · Vite · Docker · GitHub Actions

---

## 🏗 Arquitectura y diagramas

### Arquitectura general

```mermaid
flowchart LR
    U(["👤 Usuario"]) --> F["React + Vite<br/>puerto 5173"]
    F -- "HTTP / JSON<br/>proxy /api" --> A["Spring Boot REST API<br/>puerto 8080"]
    A --> D[("PostgreSQL 16<br/>puerto 5432")]
    A -.-> S["Swagger UI<br/>/swagger-ui.html"]
    M["Flyway<br/>migraciones SQL"] --> D
    A --- M
```

### Capas del backend

```mermaid
flowchart TD
    C["Controller<br/>ProductoController · VentaController"] --> SV["Service<br/>ProductoService · VentaService"]
    SV --> R["Repository<br/>Spring Data JPA"]
    R --> DB[("PostgreSQL")]
    C -. "errores" .-> H["ApiExceptionHandler<br/>ProblemDetail 400 · 404 · 409"]
    SV -. "lanza" .-> X["RecursoNoEncontrado<br/>StockInsuficiente"]
```

### Diagrama de flujo: registrar una venta

```mermaid
flowchart TD
    A(["Cajero agrega productos al carrito"]) --> B["Clic en Cobrar"]
    B --> C["POST /api/ventas"]
    C --> D{"¿Datos válidos?"}
    D -- No --> E["400 Bad Request"]
    D -- Sí --> F["Inicia transacción"]
    F --> G["Por cada ítem:<br/>SELECT ... FOR UPDATE"]
    G --> H{"¿Producto existe?"}
    H -- No --> I["404 Not Found<br/>rollback"]
    H -- Sí --> J{"¿Stock suficiente?"}
    J -- No --> K["409 Conflict<br/>rollback"]
    J -- Sí --> L["Descuenta stock<br/>y agrega detalle"]
    L --> M{"¿Más ítems?"}
    M -- Sí --> G
    M -- No --> N["Guarda venta con total<br/>commit"]
    N --> O(["201 Created + comprobante"])
```

### Diagrama de secuencia

```mermaid
sequenceDiagram
    actor Cajero
    participant UI as React
    participant API as VentaController
    participant SRV as VentaService
    participant REPO as ProductoRepository
    participant DB as PostgreSQL

    Cajero->>UI: Pulsa "Cobrar"
    UI->>API: POST /api/ventas {items}
    API->>SRV: registrar(request)
    loop Por cada ítem
        SRV->>REPO: findByIdForUpdate(id)
        REPO->>DB: SELECT ... FOR UPDATE
        DB-->>REPO: fila bloqueada
        SRV->>SRV: valida stock y descuenta
    end
    SRV->>DB: INSERT venta + detalle_venta
    DB-->>SRV: COMMIT
    SRV-->>API: VentaResponse
    API-->>UI: 201 Created
    UI-->>Cajero: "Venta registrada"
```

### Modelo de base de datos

```mermaid
erDiagram
    PRODUCTO ||--o{ DETALLE_VENTA : "se vende en"
    VENTA ||--|{ DETALLE_VENTA : contiene

    PRODUCTO {
        bigint id PK
        varchar sku UK
        varchar nombre
        numeric precio
        int stock
    }
    VENTA {
        bigint id PK
        timestamp fecha
        numeric total
    }
    DETALLE_VENTA {
        bigint id PK
        bigint venta_id FK
        bigint producto_id FK
        int cantidad
        numeric precio_unitario
    }
```

---

## 📂 Estructura del proyecto

```text
sistema-ventas/
├── backend/
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/
│       ├── main/java/com/ventas/
│       │   ├── VentasApplication.java
│       │   ├── model/        Producto · Venta · DetalleVenta
│       │   ├── repo/         ProductoRepository · VentaRepository
│       │   ├── dto/          records de entrada y salida
│       │   ├── service/      ProductoService · VentaService · excepciones
│       │   └── web/          controladores y ApiExceptionHandler
│       ├── main/resources/
│       │   ├── application.yml
│       │   └── db/migration/V1__init.sql
│       └── test/java/com/ventas/service/VentaServiceTest.java
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   └── src/  App.jsx · api.js · main.jsx · styles.css
├── docs/img/                 capturas de pantalla
├── docker-compose.yml
└── .github/workflows/ci.yml
```

---

## 🚀 Instalación

Hay dos formas de correr el proyecto:

| Opción | Qué necesitas | Recomendada para |
|--------|---------------|------------------|
| **A. Docker** (base de datos + API en contenedores) | Docker + Node.js | La forma más rápida; casi idéntica en los tres sistemas |
| **B. Manual** (todo local) | JDK 17+, Maven, Node.js, Docker (solo para la BD) | Desarrollo y depuración del backend |

Puertos usados: **5173** (frontend), **8080** (API), **5432** (PostgreSQL).

Descarga primero el proyecto:

```bash
git clone https://github.com/TU-USUARIO/sistema-ventas.git
cd sistema-ventas
```

---

### 🪟 Windows

Abre **PowerShell** y ejecuta:

**1. Instalar herramientas**
```powershell
winget install -e --id Docker.DockerDesktop
winget install -e --id OpenJS.NodeJS.LTS
winget install -e --id EclipseAdoptium.Temurin.17.JDK
```
Reinicia el equipo, abre Docker Desktop y espera a que indique que está en ejecución.

**2. Opción A: base de datos y API con Docker**
```powershell
cd sistema-ventas
docker compose up --build
```

**3. Frontend** (en otra ventana de PowerShell)
```powershell
cd sistema-ventas\frontend
npm install
npm run dev
```

**4. Abrir:** http://localhost:5173

**Opción B (manual):** instala Maven con `choco install maven` (requiere [Chocolatey](https://chocolatey.org/install)), luego:
```powershell
docker compose up db -d
cd backend
mvn clean package -DskipTests
java -jar target\sistema-ventas-1.0.0.jar
```

---

### 🍎 macOS

Necesitas [Homebrew](https://brew.sh). Abre la **Terminal**:

**1. Instalar herramientas**
```bash
brew install --cask docker
brew install node openjdk@17 maven
sudo ln -sfn "$(brew --prefix openjdk@17)/libexec/openjdk.jdk" /Library/Java/JavaVirtualMachines/openjdk-17.jdk
```
Abre la app **Docker** una vez y espera a que inicie.

**2. Opción A: base de datos y API con Docker**
```bash
cd sistema-ventas
docker compose up --build
```

**3. Frontend** (en otra pestaña de la terminal)
```bash
cd sistema-ventas/frontend
npm install
npm run dev
```

**4. Abrir:** http://localhost:5173

**Opción B (manual):**
```bash
docker compose up db -d
cd backend
mvn clean package -DskipTests
java -jar target/sistema-ventas-1.0.0.jar
```

---

### 🐉 Kali Linux

Kali ya no incluye `openjdk-17-jdk`, así que se usa `default-jdk` (Java 17 o superior).

**1. Instalar herramientas**
```bash
sudo apt update
sudo apt install -y default-jdk maven nodejs npm docker.io docker-compose
java -version        # 17 o superior
```

**2. Activar Docker y liberar el puerto 5432** (Kali suele traer PostgreSQL para Metasploit)
```bash
sudo systemctl enable --now docker
sudo usermod -aG docker $USER && newgrp docker
sudo systemctl stop postgresql
```

**3. Base de datos**
```bash
cd sistema-ventas
docker compose up db -d || sudo docker-compose up db -d
```

**4. Backend** (terminal 1)
```bash
cd backend
mvn clean package -DskipTests
java -jar target/sistema-ventas-1.0.0.jar
```

**5. Frontend** (terminal 2)
```bash
cd frontend
npm install
npm run dev
```

**6. Abrir:** http://localhost:5173

---

### 🔗 URLs una vez en marcha

| Servicio | URL |
|----------|-----|
| Aplicación web | http://localhost:5173 |
| API REST | http://localhost:8080/api/productos |
| Swagger UI | http://localhost:8080/swagger-ui.html |

---

## 🔌 Uso de la API

| Método | Ruta | Descripción | Respuestas |
|-------:|------|-------------|------------|
| `GET` | `/api/productos` | Lista productos | 200 |
| `GET` | `/api/productos/{id}` | Detalle de un producto | 200 · 404 |
| `POST` | `/api/productos` | Alta de producto | 201 · 400 · 409 |
| `PUT` | `/api/productos/{id}` | Actualiza producto | 200 · 400 · 404 · 409 |
| `DELETE` | `/api/productos/{id}` | Elimina producto | 204 · 404 |
| `GET` | `/api/ventas` | Historial de ventas | 200 |
| `POST` | `/api/ventas` | Registra una venta | 201 · 400 · 404 · 409 |

**Crear un producto**
```bash
curl -X POST http://localhost:8080/api/productos \
  -H "Content-Type: application/json" \
  -d '{"sku":"AUD-010","nombre":"Audífonos","precio":599.90,"stock":15}'
```

**Registrar una venta**
```bash
curl -X POST http://localhost:8080/api/ventas \
  -H "Content-Type: application/json" \
  -d '{"items":[{"productoId":1,"cantidad":2},{"productoId":2,"cantidad":1}]}'
```

**Respuesta**
```json
{
  "id": 1,
  "fecha": "2026-12-15T19:41:07",
  "total": 2147.50,
  "lineas": [
    { "sku": "TEC-001", "nombre": "Teclado mecánico", "cantidad": 2, "precioUnitario": 899.00, "subtotal": 1798.00 },
    { "sku": "MOU-001", "nombre": "Mouse inalámbrico", "cantidad": 1, "precioUnitario": 349.50, "subtotal": 349.50 }
  ]
}
```

**Error por falta de stock (409)**
```json
{
  "type": "about:blank",
  "title": "Conflict",
  "status": 409,
  "detail": "Stock insuficiente para TEC-001: disponible 5, solicitado 9"
}
```

---

## 💻 Código destacado

### Registro de venta transaccional
`VentaService.java`: todo ocurre en una sola transacción. Si falla cualquier ítem, se revierte la venta completa.

```java
@Transactional
public VentaResponse registrar(VentaRequest request) {
    var venta = new Venta();
    for (var item : request.items()) {
        var producto = productos.findByIdForUpdate(item.productoId())
                .orElseThrow(() -> new RecursoNoEncontradoException(
                        "Producto " + item.productoId() + " no existe"));
        if (producto.getStock() < item.cantidad()) {
            throw new StockInsuficienteException(
                    producto.getSku(), producto.getStock(), item.cantidad());
        }
        producto.setStock(producto.getStock() - item.cantidad());
        venta.agregar(new DetalleVenta(producto, item.cantidad()));
    }
    return VentaResponse.de(ventas.save(venta));
}
```

### Bloqueo pesimista contra sobreventa
`ProductoRepository.java`: si dos cajeros venden el último producto al mismo tiempo, el segundo espera al primero y luego ve el stock actualizado.

```java
@Lock(LockModeType.PESSIMISTIC_WRITE)
@Query("select p from Producto p where p.id = :id")
Optional<Producto> findByIdForUpdate(@Param("id") Long id);
```

### Manejo global de errores
`ApiExceptionHandler.java`

```java
@RestControllerAdvice
public class ApiExceptionHandler {

    @ExceptionHandler(StockInsuficienteException.class)
    ProblemDetail stock(StockInsuficienteException e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, e.getMessage());
    }

    @ExceptionHandler(RecursoNoEncontradoException.class)
    ProblemDetail noEncontrado(RecursoNoEncontradoException e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
    }
}
```

### Validaciones con records
`ProductoRequest.java`

```java
public record ProductoRequest(
        @NotBlank @Size(max = 40) String sku,
        @NotBlank @Size(max = 120) String nombre,
        @NotNull @DecimalMin("0.01") BigDecimal precio,
        @Min(0) int stock) {}
```

### Migración de base de datos
`V1__init.sql`: las restricciones `CHECK` protegen la integridad aun si se accede sin pasar por la API.

```sql
CREATE TABLE producto (
  id     BIGSERIAL PRIMARY KEY,
  sku    VARCHAR(40)  NOT NULL UNIQUE,
  nombre VARCHAR(120) NOT NULL,
  precio NUMERIC(12,2) NOT NULL CHECK (precio > 0),
  stock  INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0)
);
```

### Cliente HTTP del frontend
`frontend/src/api.js`: muestra al usuario el mensaje de error que envía el backend.

```javascript
async function request(url, options) {
  const res = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
  if (!res.ok) {
    const problema = await res.json().catch(() => ({}));
    throw new Error(problema.detail || `Error ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}
```

---

## 🧪 Pruebas

```bash
cd backend
mvn clean verify
```

`VentaServiceTest` cubre tres casos con Mockito:

| Caso | Resultado esperado |
|------|--------------------|
| Venta con stock suficiente | Total correcto y stock descontado |
| Venta que excede el stock | `StockInsuficienteException`, el stock no cambia |
| Producto inexistente | `RecursoNoEncontradoException` |

El pipeline de **GitHub Actions** ejecuta las pruebas del backend y la compilación del frontend en cada `push` y `pull request`.

---

## 🛠 Solución de problemas

| Problema | Solución |
|----------|----------|
| `port 5432 is already allocated` | Hay otro PostgreSQL activo. Linux: `sudo systemctl stop postgresql`. Windows: detén el servicio desde `services.msc`. |
| `port 8080 already in use` | Linux/Mac: `sudo lsof -i :8080`. Windows: `netstat -ano \| findstr 8080`. En Kali, Burp Suite suele usar este puerto. |
| `docker compose` no se reconoce | Usa `docker-compose` (con guion) o instala `docker-compose-v2`. |
| `permission denied` con Docker (Linux) | `sudo usermod -aG docker $USER && newgrp docker`, o antepón `sudo`. |
| `Unable to locate package openjdk-17-jdk` (Kali) | Usa `sudo apt install default-jdk`. |
| Las pruebas fallan con Java muy reciente | Compila sin pruebas: `mvn clean package -DskipTests`. |
| La web carga pero no muestra datos | Verifica que la API responda en http://localhost:8080/api/productos y que PostgreSQL esté activo. |
| Reiniciar la base de datos desde cero | `docker compose down -v` |

---

## 🗺 Próximos pasos

- [ ] Autenticación con Spring Security y JWT
- [ ] Roles (administrador y cajero)
- [ ] Paginación y búsqueda de productos
- [ ] Reportes de ventas por fecha
- [ ] Edición de productos desde la interfaz
- [ ] Pruebas de integración con Testcontainers
- [ ] Despliegue en la nube

---

## 👤 Autor

**[Tu nombre]** · Desarrollador Fullstack Java
[LinkedIn](https://linkedin.com/in/tu-usuario) · [GitHub](https://github.com/tu-usuario) · tu@correo.com

## 📄 Licencia

Distribuido bajo la licencia MIT.
