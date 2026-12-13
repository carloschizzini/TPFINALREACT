import { useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase/config";
import useProductos from "../hooks/useProductos";
import { dinero, mensajeError } from "../utils";
import FormProducto from "../components/products/FormProducto";

const productoVacio = {
  nombre: "",
  precio: "",
  categoria: "",
  imagen: "",
  descripcion: "",
};
function Panel() {
  const { productos, cargando, error, recargar } = useProductos();
  const [formulario, setFormulario] = useState(productoVacio);
  const [editando, setEditando] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [guardando, setGuardando] = useState(false);
  function cambiar(e) {
    setFormulario((actual) => ({ ...actual, [e.target.name]: e.target.value }));
  }
  function editar(producto) {
    setEditando(producto.id);
    setFormulario({
      nombre: producto.nombre,
      precio: producto.precio,
      categoria: producto.categoria || "",
      imagen: producto.imagen || "",
      descripcion: producto.descripcion || "",
    });
    setMensaje("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function cancelar() {
    setEditando(null);
    setFormulario(productoVacio);
  }
  async function guardar(e) {
    e.preventDefault();
    setMensaje("");
    const precio = Number(formulario.precio);
    if (!formulario.nombre.trim() || !Number.isFinite(precio) || precio <= 0) {
      setMensaje("Ingresá un nombre y un precio mayor que cero.");
      return;
    }
    setGuardando(true);
    try {
      const datos = { ...formulario, nombre: formulario.nombre.trim(), precio };
      if (editando) await updateDoc(doc(db, "productos", editando), datos);
      else await addDoc(collection(db, "productos"), datos);
      cancelar();
      setMensaje("Producto guardado correctamente.");
      recargar();
    } catch (err) {
      setMensaje(mensajeError(err));
    } finally {
      setGuardando(false);
    }
  }
  async function borrar(producto) {
    if (!window.confirm(`¿Eliminar ${producto.nombre}?`)) return;
    try {
      await deleteDoc(doc(db, "productos", producto.id));
      if (editando === producto.id) cancelar();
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
        <FormProducto
          formulario={formulario}
          cambiar={cambiar}
          guardar={guardar}
          editando={editando}
          cancelar={cancelar}
          guardando={guardando}
          mensaje={mensaje}
        />
        <div>
          <h2>Productos existentes</h2>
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
