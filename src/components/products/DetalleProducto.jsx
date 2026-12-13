import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase/config";
import { useCarrito } from "../../context/CarritoContext";
import { dinero, mensajeError } from "../../utils";

function Detalle() {
  const { id } = useParams();
  const { agregarACarrito, carrito } = useCarrito();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    setCargando(true);
    setProducto(null);
    setError("");
    return onSnapshot(doc(db, "productos", id), (resultado) => {
      setProducto(resultado.exists() ? { id: resultado.id, ...resultado.data() } : null);
      setCargando(false);
    }, (err) => { setError(mensajeError(err)); setCargando(false); });
  }, [id]);
  if (cargando)
    return <p className="contenedor seccion">Cargando producto...</p>;
  if (error || !producto)
    return (
      <div className="contenedor seccion">
        <p role="alert">{error || "No encontramos este producto."}</p>
        <Link to="/productos">Volver al catálogo</Link>
      </div>
    );
  const stock = Number.isSafeInteger(producto.stock) && producto.stock > 0 ? producto.stock : 0;
  const cantidad = carrito.find((item) => item.id === producto.id)?.cantidad || 0;
  return (
    <section className="contenedor seccion">
      <Link className="volver" to="/productos">
        ← Volver a productos
      </Link>
      <div className="detalle">
        <div className="imagenProducto grande">
          {producto.imagen ? (
            <img src={producto.imagen} alt={producto.nombre} />
          ) : (
            <span>✳</span>
          )}
        </div>
        <div>
          <p className="etiqueta">{producto.categoria || "SELECCIÓN"}</p>
          <h1>{producto.nombre}</h1>
          <p className="precio">{dinero(producto.precio)}</p>
          <p>{producto.descripcion || "Un producto elegido para vos."}</p>
          <p>{stock > 0 ? `Disponibles: ${stock}` : "Sin stock"}</p>
          <button className="boton" disabled={cantidad >= stock} onClick={() => agregarACarrito({ producto, cantidad: 1 })}>
            {stock === 0 ? "Sin stock" : cantidad >= stock ? "Máximo disponible en el carrito" : "Agregar al carrito +"}
          </button>
        </div>
      </div>
    </section>
  );
}
export default Detalle;
