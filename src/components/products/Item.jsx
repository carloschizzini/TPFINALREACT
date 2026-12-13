import { Link } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext";
import { dinero } from "../../utils";

function Tarjeta({ producto }) {
  const { agregarACarrito } = useCarrito();
  return (
    <article className="tarjeta">
      <Link to={`/producto/${producto.id}`} className="imagenProducto">
        {producto.imagen ? (
          <img src={producto.imagen} alt={producto.nombre} />
        ) : (
          <span>✳</span>
        )}
      </Link>
      <div className="tarjetaContenido">
        <p className="etiqueta">{producto.categoria || "SELECCIÓN"}</p>
        <Link className="nombreProducto" to={`/producto/${producto.id}`}>
          {producto.nombre}
        </Link>
        <div className="tarjetaPie">
          <strong>{dinero(producto.precio)}</strong>
          <button
            className="sumar"
            aria-label={`Agregar ${producto.nombre} al carrito`}
            onClick={() => agregarACarrito({ producto, cantidad: 1 })}
          >
            +
          </button>
        </div>
      </div>
    </article>
  );
}
export default Tarjeta;
