import { Link } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext";
import { dinero } from "../utils";

function Carrito() {
  const { carrito, decrementarCantidad, incrementarCantidad, eliminarDelCarrito, vaciarCarrito, cobroTotal } = useCarrito();
  return (
    <section className="contenedor seccion">
      <p className="etiqueta">TUS ELEGIDOS</p>
      <h1>
        Tu carrito<span>.</span>
      </h1>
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
                    Eliminar
                  </button>
                </div>
                <div className="controles">
                  <button
                    aria-label={`Quitar uno de ${item.nombre}`}
                    onClick={() => decrementarCantidad(item.id)}
                  >
                    −
                  </button>
                  <span>{item.cantidad}</span>
                  <button
                    aria-label={`Agregar uno de ${item.nombre}`}
                    disabled={item.cantidad >= item.stock}
                    onClick={() => incrementarCantidad(item.id)}
                  >
                    +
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
