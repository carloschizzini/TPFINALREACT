import { Link } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext";
import { dinero } from "../../utils";
import styled from "styled-components";
import { FiPlus } from "react-icons/fi";

const TarjetaProducto = styled.article`
  background: white;
  border: 1px solid #e5eded;
  height: 100%;
`;

function Tarjeta({ producto }) {
  const { agregarACarrito, carrito } = useCarrito();
  const stock = Number.isSafeInteger(producto.stock) && producto.stock > 0 ? producto.stock : 0;
  const cantidad = carrito.find((item) => item.id === producto.id)?.cantidad || 0;
  return (
    <TarjetaProducto>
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
        <p>{stock > 0 ? `Disponibles: ${stock}` : "Sin stock"}</p>
        {stock > 0 && cantidad >= stock && <p>Máximo disponible en el carrito</p>}
        <div className="tarjetaPie">
          <strong>{dinero(producto.precio)}</strong>
          <button
            className="sumar"
            aria-label={`Agregar ${producto.nombre} al carrito`}
            disabled={cantidad >= stock}
            onClick={() => agregarACarrito({ producto, cantidad: 1 })}
          >
            <FiPlus aria-hidden="true" />
          </button>
        </div>
      </div>
    </TarjetaProducto>
  );
}
export default Tarjeta;
