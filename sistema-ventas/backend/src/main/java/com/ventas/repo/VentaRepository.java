package com.ventas.repo;

import com.ventas.model.Venta;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface VentaRepository extends JpaRepository<Venta, Long> {
    @Override
    @EntityGraph(attributePaths = {"detalles", "detalles.producto"})
    List<Venta> findAll();
}
