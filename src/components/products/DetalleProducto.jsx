import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { useCarrito } from "../../context/CarritoContext";
import { dinero, mensajeError } from "../../utils";

function Detalle() {
  const { id } = useParams();
  const { agregarACarrito } = useCarrito();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let activo = true;
    setCargando(true);
    setProducto(null);
    setError("");
    async function cargar() {
      try {
        if (!db) throw Error();
        const resultado = await getDoc(doc(db, "productos", id));
        if (activo)
          setProducto(
            resultado.exists()
              ? { id: resultado.id, ...resultado.data() }
              : null,
          );
      } catch (err) {
        if (activo) setError(mensajeError(err));
      } finally {
        if (activo) setCargando(false);
      }
    }
    cargar();
    return () => {
      activo = false;
    };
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
          <button className="boton" onClick={() => agregarACarrito({ producto, cantidad: 1 })}>
            Agregar al carrito +
          </button>
        </div>
      </div>
    </section>
  );
}
export default Detalle;
