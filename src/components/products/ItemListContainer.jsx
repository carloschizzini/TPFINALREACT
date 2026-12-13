import { useState } from "react";
import useProductos from "../../hooks/useProductos";
import ItemList from "./ItemList";
import Cargando from "../Cargando";
import SEO from "../SEO";
import { FiSearch } from "react-icons/fi";

function Catalogo() {
  const { productos, cargando, error, recargar } = useProductos();
  const [busqueda, setBusqueda] = useState("");
  const [pagina, setPagina] = useState(1);
  const filtrados = productos.filter((p) =>
    `${p.nombre} ${p.categoria || ""}`
      .toLowerCase()
      .includes(busqueda.toLowerCase()),
  );
  const paginas = Math.ceil(filtrados.length / 6);
  const visibles = filtrados.slice((pagina - 1) * 6, pagina * 6);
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
            onChange={(e) => {
              setBusqueda(e.target.value);
              setPagina(1);
            }}
          />
          <FiSearch aria-hidden="true" />
        </label>
      </div>
      {cargando ? (
        <Cargando texto="Cargando productos..." />
      ) : error ? (
        <div role="alert">
          <p>{error}</p>
          <button className="secundario" onClick={recargar}>
            Reintentar
          </button>
        </div>
      ) : filtrados.length === 0 ? (
        <p className="vacio">No encontramos productos para mostrar.</p>
      ) : (
        <>
          <p className="resultados">{filtrados.length} PRODUCTOS</p>
          <ItemList productos={visibles} />
          <div className="paginacion">
            {Array.from({ length: paginas }, (_, i) => (
              <button
                className={pagina === i + 1 ? "seleccionada" : ""}
                aria-label={`Página ${i + 1}`}
                aria-current={pagina === i + 1 ? "page" : undefined}
                key={i}
                onClick={() => setPagina(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
export default Catalogo;
