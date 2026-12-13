import { useState } from "react";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase/config";
import useProductos from "../hooks/useProductos";
import { dinero, mensajeError } from "../utils";
import FormProductoContainer from "../components/products/FormProductoContainer";

function Panel() {
  const { productos, cargando, error, recargar } = useProductos();
  const [editando, setEditando] = useState(null);
  const [mensaje, setMensaje] = useState("");
  function editar(producto) {
    setEditando(producto);
    setMensaje("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function cancelar() {
    setEditando(null);
  }
  async function borrar(producto) {
    if (!window.confirm(`¿Eliminar ${producto.nombre}?`)) return;
    try {
      await deleteDoc(doc(db, "productos", producto.id));
      if (editando?.id === producto.id) cancelar();
      setMensaje("Producto eliminado.");
      recargar();
    } catch (err) {
      setMensaje(mensajeError(err));
    }
  }
  return (
    <section className="contenedor seccion">
      <p className="etiqueta">ADMINISTRACIÓN</p>
      <h1>
        Panel de productos<span>.</span>
      </h1>
      <p>Agregá y administrá los artículos de la tienda.</p>
      <div className="panelLayout">
        <FormProductoContainer
          key={editando?.id || "nuevo"}
          productoAEditar={editando}
          cancelar={cancelar}
          onProductoGuardado={() => { cancelar(); recargar(); }}
        />
        <div>
          <h2>Productos existentes</h2>
          {mensaje && <p role="status">{mensaje}</p>}
          {cargando ? (
            <p>Cargando productos...</p>
          ) : error ? (
            <div role="alert">
              <p>{error}</p>
              <button className="secundario" onClick={recargar}>
                Reintentar
              </button>
            </div>
          ) : !productos.length ? (
            <p>Todavía no hay productos.</p>
          ) : (
            productos.map((p) => (
              <div className="productoAdmin" key={p.id}>
                <div>
                  <strong>{p.nombre}</strong>
                  <p>{dinero(p.precio)}</p>
                  <p>{Number.isSafeInteger(p.stock) && p.stock >= 0 ? `Stock: ${p.stock}` : "Stock sin configurar"}</p>
                </div>
                <div className="acciones">
                  <button className="secundario" onClick={() => editar(p)}>
                    Editar
                  </button>
                  <button className="secundario" onClick={() => borrar(p)}>
                    Eliminar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
export default Panel;
