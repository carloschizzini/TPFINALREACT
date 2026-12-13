import { useState } from "react";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase/config";
import useProductos from "../hooks/useProductos";
import { dinero, mensajeError } from "../utils";
import FormProductoContainer from "../components/products/FormProductoContainer";
import Modal from "react-bootstrap/Modal";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import Cargando from "../components/Cargando";
import SEO from "../components/SEO";
import styled from "styled-components";

const ProductoAdmin = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  border-bottom: 1px solid #dce6e8;
  padding: 20px 0;

  p {
    color: #718791;
  }
`;

function Panel() {
  const { productos, cargando, error, recargar } = useProductos();
  const [editando, setEditando] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [productoABorrar, setProductoABorrar] = useState(null);
  const [borrando, setBorrando] = useState(false);
  function editar(producto) {
    setEditando(producto);
    setMensaje("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function cancelar() {
    setEditando(null);
  }
  async function borrar(producto) {
    setBorrando(true);
    try {
      await deleteDoc(doc(db, "productos", producto.id));
      if (editando?.id === producto.id) cancelar();
      setMensaje("Producto eliminado.");
      setProductoABorrar(null);
      recargar();
    } catch (err) {
      setMensaje(mensajeError(err));
      setProductoABorrar(null);
    } finally {
      setBorrando(false);
    }
  }
  return (
    <section className="contenedor seccion">
      <SEO
        titulo="Panel de productos"
        descripcion="Administración del catálogo de ¡Viva Argentina!."
      />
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
          onProductoGuardado={() => {
            cancelar();
            recargar();
          }}
        />
        <div>
          <h2>Productos existentes</h2>
          {mensaje && <p role="status">{mensaje}</p>}
          {cargando ? (
            <Cargando texto="Cargando productos..." />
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
              <ProductoAdmin key={p.id}>
                <div>
                  <strong>{p.nombre}</strong>
                  <p>{dinero(p.precio)}</p>
                  <p>
                    {Number.isSafeInteger(p.stock) && p.stock >= 0
                      ? `Stock: ${p.stock}`
                      : "Stock sin configurar"}
                  </p>
                </div>
                <div className="acciones">
                  <button className="secundario" onClick={() => editar(p)}>
                    <FiEdit2 aria-hidden="true" /> Editar
                  </button>
                  <button
                    className="secundario"
                    onClick={() => setProductoABorrar(p)}
                  >
                    <FiTrash2 aria-hidden="true" /> Eliminar
                  </button>
                </div>
              </ProductoAdmin>
            ))
          )}
        </div>
      </div>
      <Modal
        show={Boolean(productoABorrar)}
        onHide={() => !borrando && setProductoABorrar(null)}
        aria-labelledby="titulo-eliminar"
        centered
      >
        <Modal.Header closeButton={!borrando} closeLabel="Cerrar">
          <Modal.Title id="titulo-eliminar">Eliminar producto</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Querés eliminar {productoABorrar?.nombre}? Esta acción no se puede
          deshacer.
        </Modal.Body>
        <Modal.Footer>
          <button
            className="secundario"
            disabled={borrando}
            onClick={() => setProductoABorrar(null)}
          >
            Cancelar
          </button>
          <button
            className="boton"
            disabled={borrando}
            onClick={() => borrar(productoABorrar)}
          >
            {borrando ? "Eliminando..." : "Eliminar producto"}
          </button>
        </Modal.Footer>
      </Modal>
    </section>
  );
}
export default Panel;
