CREATE TABLE producto (
  id          BIGSERIAL PRIMARY KEY,
  sku         VARCHAR(40)  NOT NULL UNIQUE,
  nombre      VARCHAR(120) NOT NULL,
  precio      NUMERIC(12,2) NOT NULL CHECK (precio > 0),
  stock       INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0)
);

CREATE TABLE venta (
  id     BIGSERIAL PRIMARY KEY,
  fecha  TIMESTAMP NOT NULL DEFAULT now(),
  total  NUMERIC(14,2) NOT NULL
);

CREATE TABLE detalle_venta (
  id              BIGSERIAL PRIMARY KEY,
  venta_id        BIGINT NOT NULL REFERENCES venta(id) ON DELETE CASCADE,
  producto_id     BIGINT NOT NULL REFERENCES producto(id),
  cantidad        INTEGER NOT NULL CHECK (cantidad > 0),
  precio_unitario NUMERIC(12,2) NOT NULL
);

INSERT INTO producto (sku, nombre, precio, stock) VALUES
 ('TEC-001', 'Teclado mecánico', 899.00, 25),
 ('MOU-001', 'Mouse inalámbrico', 349.50, 40),
 ('MON-024', 'Monitor 24 pulgadas', 3499.00, 10);
