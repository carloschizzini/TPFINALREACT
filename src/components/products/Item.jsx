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

const Contenido = styled.div`
  padding: 20px;
`;

const Pie = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 18px;
`;

const BotonAgregar = styled.button`
  border: 0;
  background: #dceff6;
  color: #225a73;
  width: 38px;
  height: 38px;
  font-size: 1.4rem;
`;

function Tarjeta({ producto }) {
  const { agregarACarrito, carrito } = useCarrito();
  const stock =
    Number.isSafeInteger(producto.stock) && producto.stock > 0
      ? producto.stock
      : 0;
  const cantidad =
    carrito.find((item) => item.id === producto.id)?.cantidad || 0;
  return (
    <TarjetaProducto>
      <Link to={`/producto/${producto.id}`} className="imagenProducto">
        {producto.imagen ? (
          <img src={producto.imagen} alt={producto.nombre} />
        ) : (
          <span>✳</span>
        )}
      </Link>
      <Contenido>
        <p className="etiqueta">{producto.categoria || "SELECCIÓN"}</p>
        <Link className="nombreProducto" to={`/producto/${producto.id}`}>
          {producto.nombre}
        </Link>
        <p>{stock > 0 ? `Disponibles: ${stock}` : "Sin stock"}</p>
        {stock > 0 && cantidad >= stock && (
          <p>Máximo disponible en el carrito</p>
        )}
        <Pie>
          <strong>{dinero(producto.precio)}</strong>
          <BotonAgregar
            aria-label={`Agregar ${producto.nombre} al carrito`}
            disabled={cantidad >= stock}
            onClick={() => agregarACarrito({ producto, cantidad: 1 })}
          >
            <FiPlus aria-hidden="true" />
          </BotonAgregar>
        </Pie>
      </Contenido>
    </TarjetaProducto>
  );
}
export default Tarjeta;
