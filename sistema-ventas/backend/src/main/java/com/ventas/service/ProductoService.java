package com.ventas.service;

import com.ventas.dto.ProductoRequest;
import com.ventas.dto.ProductoResponse;
import com.ventas.model.Producto;
import com.ventas.repo.ProductoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class ProductoService {
    private final ProductoRepository repo;

    public ProductoService(ProductoRepository repo) { this.repo = repo; }

    @Transactional(readOnly = true)
    public List<ProductoResponse> listar() {
        return repo.findAll().stream().map(ProductoResponse::de).toList();
    }

    @Transactional(readOnly = true)
    public ProductoResponse obtener(Long id) { return ProductoResponse.de(buscar(id)); }

    public ProductoResponse crear(ProductoRequest r) {
        var p = new Producto();
        aplicar(p, r);
        return ProductoResponse.de(repo.saveAndFlush(p));
    }

    public ProductoResponse actualizar(Long id, ProductoRequest r) {
        var p = buscar(id);
        aplicar(p, r);
        return ProductoResponse.de(repo.saveAndFlush(p));
    }

    public void eliminar(Long id) { repo.delete(buscar(id)); }

    private Producto buscar(Long id) {
        return repo.findById(id).orElseThrow(() -> new RecursoNoEncontradoException("Producto " + id + " no existe"));
    }

    private void aplicar(Producto p, ProductoRequest r) {
        p.setSku(r.sku().trim().toUpperCase());
        p.setNombre(r.nombre().trim());
        p.setPrecio(r.precio());
        p.setStock(r.stock());
    }
}
