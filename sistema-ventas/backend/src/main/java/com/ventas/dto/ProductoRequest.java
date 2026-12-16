package com.ventas.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public record ProductoRequest(
        @NotBlank @Size(max = 40) String sku,
        @NotBlank @Size(max = 120) String nombre,
        @NotNull @DecimalMin("0.01") BigDecimal precio,
        @Min(0) int stock) {}
