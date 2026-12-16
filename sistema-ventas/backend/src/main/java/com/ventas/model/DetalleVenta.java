package com.ventas.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "detalle_venta")
public class DetalleVenta {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "venta_id")
    private Venta venta;
    @ManyToOne(fetch = FetchType.EAGER, optional = false) @JoinColumn(name = "producto_id")
    private Producto producto;
    @Column(nullable = false) private int cantidad;
    @Column(name = "precio_unitario", nullable = false) private BigDecimal precioUnitario;

    protected DetalleVenta() {}
    public DetalleVenta(Producto producto, int cantidad) {
        this.producto = producto;
        this.cantidad = cantidad;
        this.precioUnitario = producto.getPrecio();
    }

    public BigDecimal subtotal() { return precioUnitario.multiply(BigDecimal.valueOf(cantidad)); }
    void setVenta(Venta venta) { this.venta = venta; }
    public Producto getProducto() { return producto; }
    public int getCantidad() { return cantidad; }
    public BigDecimal getPrecioUnitario() { return precioUnitario; }
}
