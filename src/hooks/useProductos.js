import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import { mensajeError } from "../utils";

function useProductos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let activo = true;
    async function cargar() {
      setCargando(true);
      setError("");
      if (!db) {
        setError("Falta configurar Firebase para cargar los productos.");
        setCargando(false);
        return;
      }
      try {
        const datos = await getDocs(collection(db, "productos"));
        if (activo)
          setProductos(
            datos.docs.map((item) => ({ id: item.id, ...item.data() })),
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
  }, [version]);
  return {
    productos,
    cargando,
    error,
    recargar: () => setVersion((n) => n + 1),
  };
}
export default useProductos;
