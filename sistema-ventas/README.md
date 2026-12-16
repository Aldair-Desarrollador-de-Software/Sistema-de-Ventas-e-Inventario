# Sistema de Ventas e Inventario

Aplicación fullstack para dar de alta productos, controlar inventario y registrar ventas.

**Stack:** Java 17 · Spring Boot 3 · Spring Data JPA · PostgreSQL 16 · Flyway · OpenAPI · JUnit 5 + Mockito · React 18 · Vite · Docker · GitHub Actions

## Características

- CRUD de productos con validaciones (`jakarta.validation`) y SKU único.
- Registro de ventas **transaccional**: descuenta stock y calcula el total en una sola transacción.
- **Bloqueo pesimista** (`SELECT ... FOR UPDATE`) para evitar sobreventa con peticiones concurrentes.
- Migraciones de base de datos versionadas con Flyway.
- Manejo centralizado de errores con `ProblemDetail` (RFC 7807): 400, 404 y 409.
- API documentada con Swagger UI.
- Pruebas unitarias de la lógica de negocio.
- Integración continua con GitHub Actions.

## Arquitectura

```
React (Vite)  ──►  REST API (Spring Boot)  ──►  PostgreSQL
                    controller → service → repository
```

## Cómo ejecutarlo

Requisitos: Docker, Java 17+ y Node 20+.

```bash
# 1) Base de datos y API
docker compose up --build

# 2) Frontend (en otra terminal)
cd frontend
npm install
npm run dev
```

- App: http://localhost:5173
- API: http://localhost:8080/api/productos
- Swagger UI: http://localhost:8080/swagger-ui.html

Para desarrollar el backend sin Docker: `docker compose up db` y luego `cd backend && mvn spring-boot:run`.

Pruebas: `cd backend && mvn test`

## Endpoints

| Método | Ruta | Descripción |
|-------:|------|-------------|
| GET | `/api/productos` | Lista productos |
| POST | `/api/productos` | Alta de producto |
| PUT | `/api/productos/{id}` | Actualiza producto |
| DELETE | `/api/productos/{id}` | Elimina producto |
| GET | `/api/ventas` | Historial de ventas |
| POST | `/api/ventas` | Registra una venta |

Ejemplo de venta:

```json
{ "items": [ { "productoId": 1, "cantidad": 2 }, { "productoId": 2, "cantidad": 1 } ] }
```

## Siguientes pasos

Autenticación con Spring Security + JWT, roles (admin/cajero), reportes por fecha, paginación y pruebas de integración con Testcontainers.

## Autor

[Tu nombre] · [LinkedIn] · [correo]
