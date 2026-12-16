async function request(url, options) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const problema = await res.json().catch(() => ({}));
    throw new Error(problema.detail || `Error ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}

export const api = {
  productos: () => request("/api/productos"),
  crearProducto: (p) => request("/api/productos", { method: "POST", body: JSON.stringify(p) }),
  eliminarProducto: (id) => request(`/api/productos/${id}`, { method: "DELETE" }),
  ventas: () => request("/api/ventas"),
  registrarVenta: (items) => request("/api/ventas", { method: "POST", body: JSON.stringify({ items }) }),
};
