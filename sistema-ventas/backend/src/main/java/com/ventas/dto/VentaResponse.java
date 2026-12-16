package com.ventas.dto;

import com.ventas.model.Venta;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record VentaResponse(Long id, LocalDateTime fecha, BigDecimal total, List<Linea> lineas) {
    public record Linea(String sku, String nombre, int cantidad, BigDecimal precioUnitario, BigDecimal subtotal) {}

    public static VentaResponse de(Venta v) {
        var lineas = v.getDetalles().stream()
                .map(d -> new Linea(d.getProducto().getSku(), d.getProducto().getNombre(),
                        d.getCantidad(), d.getPrecioUnitario(), d.subtotal()))
                .toList();
        return new VentaResponse(v.getId(), v.getFecha(), v.getTotal(), lineas);
    }
}
