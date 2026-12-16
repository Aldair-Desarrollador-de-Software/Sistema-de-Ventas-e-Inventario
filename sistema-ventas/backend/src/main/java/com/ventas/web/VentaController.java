package com.ventas.web;

import com.ventas.dto.VentaRequest;
import com.ventas.dto.VentaResponse;
import com.ventas.service.VentaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ventas")
public class VentaController {
    private final VentaService service;

    public VentaController(VentaService service) { this.service = service; }

    @GetMapping public List<VentaResponse> listar() { return service.listar(); }

    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public VentaResponse registrar(@Valid @RequestBody VentaRequest r) { return service.registrar(r); }
}
