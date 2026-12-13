import { Link } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext";
import { dinero } from "../utils";
import { FiPlus, FiMinus, FiTrash2 } from "react-icons/fi";

function Carrito() {
  const { carrito, decrementarCantidad, incrementarCantidad, eliminarDelCarrito, vaciarCarrito, cobroTotal, aviso, setAviso } = useCarrito();
  return (
    <section className="contenedor seccion">
      <p className="etiqueta">TUS ELEGIDOS</p>
      <h1>
        Tu carrito<span>.</span>
      </h1>
      {aviso && <div role="alert"><p>{aviso}</p><button className="secundario" onClick={() => setAviso("")}>Cerrar aviso</button></div>}
      {!carrito.length ? (
        <div className="vacio">
          <p>Tu carrito todavía está vacío.</p>
          <Link className="boton" to="/productos">
            Explorar productos →
          </Link>
        </div>
      ) : (
        <div className="carritoLayout">
          <div>
            {carrito.map((item) => (
              <article className="lineaCarrito" key={item.id}>
                <div>
                  <Link className="nombreProducto" to={`/producto/${item.id}`}>
                    {item.nombre}
                  </Link>
                  <p>{dinero(item.precio)} c/u</p>
                  <p>Disponibles: {item.stock}</p>
                  <button
                    className="enlace subrayado"
                    onClick={() => eliminarDelCarrito(item.id)}
                  >
                    <FiTrash2 aria-hidden="true" /> Eliminar
                  </button>
                </div>
                <div className="controles">
                  <button
                    aria-label={`Quitar uno de ${item.nombre}`}
                    onClick={() => decrementarCantidad(item.id)}
                  >
                    <FiMinus aria-hidden="true" />
                  </button>
                  <span>{item.cantidad}</span>
                  <button
                    aria-label={`Agregar uno de ${item.nombre}`}
                    disabled={item.cantidad >= item.stock}
                    onClick={() => incrementarCantidad(item.id)}
                  >
                    <FiPlus aria-hidden="true" />
                  </button>
                </div>
                <strong>{dinero(item.precio * item.cantidad)}</strong>
              </article>
            ))}
            <button className="secundario" onClick={vaciarCarrito}>
              Vaciar carrito
            </button>
          </div>
          <aside className="resumen">
            <h2>Resumen</h2>
            <div>
              <span>Total</span>
              <strong>{dinero(cobroTotal())}</strong>
            </div>
            <p>Proyecto académico: no se realizan pagos reales.</p>
            <p>Las cantidades se ajustan si cambia el stock disponible. Agregar al carrito no reserva productos.</p>
            <Link className="textoEnlace" to="/productos">
              Seguir comprando →
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
export default Carrito;
