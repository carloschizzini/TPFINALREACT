import { useEffect, useState } from "react";
import { collection, documentId, limit, onSnapshot, orderBy, query, startAfter } from "firebase/firestore";
import { db } from "../../firebase/config";
import { mensajeError } from "../../utils";
import ItemList from "./ItemList";
import Cargando from "../Cargando";
import SEO from "../SEO";
import { FiSearch } from "react-icons/fi";

function Catalogo() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);
  const [busqueda, setBusqueda] = useState("");
  const [pagina, setPagina] = useState(0);
  const [cursores, setCursores] = useState([null]);
  const [ultimo, setUltimo] = useState(null);
  const [haySiguiente, setHaySiguiente] = useState(false);
  const buscando = busqueda.trim().length > 0;
  const cursor = cursores[pagina] || null;

  useEffect(() => {
    setCargando(true);
    setError("");
    const referencia = collection(db, "productos");
    // Al navegar, Firestore entrega solo seis productos y uno extra para saber si hay otra página.
    // La búsqueda por fragmentos necesita consultar el catálogo completo, porque Firestore no tiene búsqueda de texto libre.
    const consulta = buscando ? query(referencia, orderBy(documentId())) : cursor
      ? query(referencia, orderBy(documentId()), startAfter(cursor), limit(7))
      : query(referencia, orderBy(documentId()), limit(7));
    return onSnapshot(consulta, (datos) => {
      const documentos = buscando ? datos.docs : datos.docs.slice(0, 6);
      setProductos(documentos.map((item) => ({ ...item.data(), id: item.id })));
      setUltimo(documentos[documentos.length - 1] || null);
      setHaySiguiente(!buscando && datos.docs.length > 6);
      setCargando(false);
    }, (err) => {
      setError(mensajeError(err));
      setCargando(false);
    });
  }, [buscando, cursor, version]);

  const filtrados = productos.filter((p) =>
    `${p.nombre} ${p.categoria || ""}`
      .toLowerCase()
      .includes(busqueda.trim().toLowerCase()),
  );
  const visibles = buscando ? filtrados.slice(pagina * 6, (pagina + 1) * 6) : productos;
  const siguiente = buscando ? (pagina + 1) * 6 < filtrados.length : haySiguiente;

  function cambiarBusqueda(evento) {
    setBusqueda(evento.target.value);
    setPagina(0);
    setCursores([null]);
  }
  function paginaSiguiente() {
    if (!buscando) setCursores((previos) => [...previos.slice(0, pagina + 1), ultimo]);
    setPagina((actual) => actual + 1);
  }
  return (
    <section className="contenedor seccion">
      <SEO titulo="Productos" descripcion="Explorá productos argentinos: mates, ropa y accesorios celestes y blancos." />
      <p className="etiqueta">DESCUBRÍ LA COLECCIÓN</p>
      <div className="tituloFila">
        <div>
          <h1>
            Todos los productos<span>.</span>
          </h1>
          <p>Productos y precios de ejemplo para este trabajo práctico.</p>
        </div>
        <label className="busqueda">
          <span className="sr">Buscar productos</span>
          <input
            placeholder="Buscar productos..."
            value={busqueda}
            onChange={cambiarBusqueda}
          />
          <FiSearch aria-hidden="true" />
        </label>
      </div>
      {cargando ? (
        <Cargando texto="Cargando productos..." />
      ) : error ? (
        <div role="alert">
          <p>{error}</p>
          <button className="secundario" onClick={() => setVersion((actual) => actual + 1)}>
            Reintentar
          </button>
        </div>
      ) : (
        <>
          {buscando && <p className="resultados">{filtrados.length} PRODUCTOS</p>}
          {visibles.length ? <ItemList productos={visibles} /> : <p className="vacio">No encontramos productos para mostrar.</p>}
          <div className="paginacion" aria-label="Paginación de productos">
            <button disabled={pagina === 0} onClick={() => setPagina((actual) => actual - 1)}>Anterior</button>
            <span aria-current="page">Página {pagina + 1}</span>
            <button disabled={!siguiente} onClick={paginaSiguiente}>Siguiente</button>
          </div>
        </>
      )}
    </section>
  );
}
export default Catalogo;
