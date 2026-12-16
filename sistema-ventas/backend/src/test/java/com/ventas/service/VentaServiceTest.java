package com.ventas.service;

import com.ventas.dto.VentaRequest;
import com.ventas.model.Producto;
import com.ventas.model.Venta;
import com.ventas.repo.ProductoRepository;
import com.ventas.repo.VentaRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class VentaServiceTest {

    @Mock VentaRepository ventas;
    @Mock ProductoRepository productos;
    VentaService service;
    Producto teclado;

    @BeforeEach
    void init() {
        service = new VentaService(ventas, productos);
        teclado = new Producto();
        teclado.setSku("TEC-001");
        teclado.setNombre("Teclado");
        teclado.setPrecio(new BigDecimal("100.00"));
        teclado.setStock(5);
    }

    @Test
    void registraVentaYDescuentaStock() {
        when(productos.findByIdForUpdate(1L)).thenReturn(Optional.of(teclado));
        when(ventas.save(any(Venta.class))).thenAnswer(i -> i.getArgument(0));

        var resp = service.registrar(new VentaRequest(List.of(new VentaRequest.Item(1L, 3))));

        assertEquals(new BigDecimal("300.00"), resp.total());
        assertEquals(2, teclado.getStock());
    }

    @Test
    void rechazaVentaSinStockSuficiente() {
        when(productos.findByIdForUpdate(1L)).thenReturn(Optional.of(teclado));

        var req = new VentaRequest(List.of(new VentaRequest.Item(1L, 9)));

        assertThrows(StockInsuficienteException.class, () -> service.registrar(req));
        assertEquals(5, teclado.getStock());
    }

    @Test
    void rechazaProductoInexistente() {
        when(productos.findByIdForUpdate(99L)).thenReturn(Optional.empty());

        var req = new VentaRequest(List.of(new VentaRequest.Item(99L, 1)));

        assertThrows(RecursoNoEncontradoException.class, () -> service.registrar(req));
    }
}
