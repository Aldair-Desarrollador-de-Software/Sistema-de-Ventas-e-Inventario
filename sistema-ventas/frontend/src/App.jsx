import { useEffect, useState } from "react";
import { api } from "./api.js";

const dinero = (n) => Number(n).toLocaleString("es-MX", { style: "currency", currency: "MXN" });
const vacio = { sku: "", nombre: "", precio: "", stock: "" };

export default function App() {
  const [tab, setTab] = useState("productos");
  const [productos, setProductos] = useState([]);
  const [ventas, setVentas] = useState([]);
  const [form, setForm] = useState(vacio);
  const [carrito, setCarrito] = useState([]);
  const [msg, setMsg] = useState(null);

  const cargar = async () => {
    try {
      setProductos(await api.productos());
      setVentas(await api.ventas());
    } catch (e) { aviso(e.message, true); }
  };
  useEffect(() => { cargar(); }, []);

  const aviso = (texto, error = false) => {
    setMsg({ texto, error });
    setTimeout(() => setMsg(null), 3500);
  };

  const guardar = async (e) => {
    e.preventDefault();
    try {
      await api.crearProducto({ ...form, precio: Number(form.precio), stock: Number(form.stock) });
      setForm(vacio);
      aviso("Producto guardado");
      cargar();
    } catch (err) { aviso(err.message, true); }
  };

  const borrar = async (id) => {
    try { await api.eliminarProducto(id); cargar(); }
    catch (err) { aviso("No se puede eliminar un producto con ventas", true); }
  };

  const agregar = (p) =>
    setCarrito((c) => {
      const ya = c.find((i) => i.id === p.id);
      return ya ? c.map((i) => (i.id === p.id ? { ...i, cantidad: i.cantidad + 1 } : i)) : [...c, { ...p, cantidad: 1 }];
    });

  const total = carrito.reduce((s, i) => s + i.precio * i.cantidad, 0);

  const cobrar = async () => {
    try {
      await api.registrarVenta(carrito.map((i) => ({ productoId: i.id, cantidad: i.cantidad })));
      setCarrito([]);
      aviso("Venta registrada");
      cargar();
    } catch (err) { aviso(err.message, true); }
  };

  return (
    <div className="app">
      <header>
        <h1>Sistema de Ventas</h1>
        <nav>
          {["productos", "vender", "historial"].map((t) => (
            <button key={t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t}</button>
          ))}
        </nav>
      </header>

      {msg && <div className={"toast" + (msg.error ? " err" : "")}>{msg.texto}</div>}

      {tab === "productos" && (
        <section>
          <form className="row" onSubmit={guardar}>
            <input placeholder="SKU" required value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
            <input placeholder="Nombre" required value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
            <input placeholder="Precio" type="number" step="0.01" min="0.01" required value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} />
            <input placeholder="Stock" type="number" min="0" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            <button className="primary">Dar de alta</button>
          </form>
          <table>
            <thead><tr><th>SKU</th><th>Producto</th><th>Precio</th><th>Stock</th><th /></tr></thead>
            <tbody>
              {productos.map((p) => (
                <tr key={p.id}>
                  <td>{p.sku}</td><td>{p.nombre}</td><td>{dinero(p.precio)}</td>
                  <td className={p.stock < 5 ? "bajo" : ""}>{p.stock}</td>
                  <td><button className="link" onClick={() => borrar(p.id)}>Eliminar</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {tab === "vender" && (
        <section className="split">
          <div>
            <h2>Catálogo</h2>
            {productos.map((p) => (
              <button key={p.id} className="item" disabled={p.stock === 0} onClick={() => agregar(p)}>
                <span>{p.nombre}<small>{p.sku} · {p.stock} en stock</small></span>
                <b>{dinero(p.precio)}</b>
              </button>
            ))}
          </div>
          <div>
            <h2>Carrito</h2>
            {carrito.length === 0 && <p className="mut">Agrega productos del catálogo.</p>}
            {carrito.map((i) => (
              <div key={i.id} className="line">
                <span>{i.cantidad} × {i.nombre}</span><b>{dinero(i.precio * i.cantidad)}</b>
              </div>
            ))}
            <div className="total"><span>Total</span><b>{dinero(total)}</b></div>
            <button className="primary wide" disabled={!carrito.length} onClick={cobrar}>Cobrar</button>
          </div>
        </section>
      )}

      {tab === "historial" && (
        <section>
          <table>
            <thead><tr><th>#</th><th>Fecha</th><th>Detalle</th><th>Total</th></tr></thead>
            <tbody>
              {[...ventas].reverse().map((v) => (
                <tr key={v.id}>
                  <td>{v.id}</td>
                  <td>{new Date(v.fecha).toLocaleString("es-MX")}</td>
                  <td>{v.lineas.map((l) => `${l.cantidad}× ${l.nombre}`).join(", ")}</td>
                  <td>{dinero(v.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
