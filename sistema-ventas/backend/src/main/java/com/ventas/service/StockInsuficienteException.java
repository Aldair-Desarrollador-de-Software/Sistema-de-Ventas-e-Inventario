package com.ventas.service;

public class StockInsuficienteException extends RuntimeException {
    public StockInsuficienteException(String sku, int disponible, int solicitado) {
        super("Stock insuficiente para %s: disponible %d, solicitado %d".formatted(sku, disponible, solicitado));
    }
}
