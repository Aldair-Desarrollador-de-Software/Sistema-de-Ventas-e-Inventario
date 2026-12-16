package com.ventas.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.List;

public record VentaRequest(@NotEmpty @Valid List<Item> items) {
    public record Item(@NotNull Long productoId, @Min(1) int cantidad) {}
}
