package com.ventas.dto;

import com.ventas.model.Producto;
import java.math.BigDecimal;

public record ProductoResponse(Long id, String sku, String nombre, BigDecimal precio, int stock) {
    public static ProductoResponse de(Producto p) {
        return new ProductoResponse(p.getId(), p.getSku(), p.getNombre(), p.getPrecio(), p.getStock());
    }
}
