import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/config";
import { mensajeError } from "../utils";

function useProductos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);
  useEffect(() => {
    setCargando(true);
    setError("");
    if (!db) {
      setError("Falta configurar Firebase para cargar los productos.");
      setCargando(false);
      return;
    }
    return onSnapshot(collection(db, "productos"), (datos) => {
      setProductos(datos.docs.map((item) => ({ ...item.data(), id: item.id })));
      setCargando(false);
    }, (err) => {
      setError(mensajeError(err));
      setCargando(false);
    });
  }, [version]);
  return {
    productos,
    cargando,
    error,
    recargar: () => setVersion((n) => n + 1),
  };
}
export default useProductos;
