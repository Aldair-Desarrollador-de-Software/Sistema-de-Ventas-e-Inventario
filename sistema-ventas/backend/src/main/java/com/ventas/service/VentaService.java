package com.ventas.service;

import com.ventas.dto.VentaRequest;
import com.ventas.dto.VentaResponse;
import com.ventas.model.DetalleVenta;
import com.ventas.model.Venta;
import com.ventas.repo.ProductoRepository;
import com.ventas.repo.VentaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class VentaService {
    private final VentaRepository ventas;
    private final ProductoRepository productos;

    public VentaService(VentaRepository ventas, ProductoRepository productos) {
        this.ventas = ventas;
        this.productos = productos;
    }

    @Transactional
    public VentaResponse registrar(VentaRequest request) {
        var venta = new Venta();
        for (var item : request.items()) {
            var producto = productos.findByIdForUpdate(item.productoId())
                    .orElseThrow(() -> new RecursoNoEncontradoException("Producto " + item.productoId() + " no existe"));
            if (producto.getStock() < item.cantidad()) {
                throw new StockInsuficienteException(producto.getSku(), producto.getStock(), item.cantidad());
            }
            producto.setStock(producto.getStock() - item.cantidad());
            venta.agregar(new DetalleVenta(producto, item.cantidad()));
        }
        return VentaResponse.de(ventas.save(venta));
    }

    @Transactional(readOnly = true)
    public List<VentaResponse> listar() {
        return ventas.findAll().stream().map(VentaResponse::de).toList();
    }
}
