import { useState, useContext, useEffect, createContext } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';

export const CarritoContext = createContext();
export const useCarrito = () => useContext(CarritoContext);

export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);
  const [aviso, setAviso] = useState('');
  const idsCarrito = carrito.map((item) => item.id).sort().join(',');

  // Si cambia el stock en Firebase, ajustamos el carrito a lo disponible.
  useEffect(() => {
    if (!idsCarrito) return;
    const cancelar = idsCarrito.split(',').map((id) =>
      onSnapshot(doc(db, 'productos', id), (documento) => {
        const stock = documento.exists() && Number.isSafeInteger(documento.data().stock)
          ? Math.max(0, documento.data().stock) : 0;
        setCarrito((previo) => previo.map((item) => item.id === id
          ? { ...item, stock, cantidad: Math.min(item.cantidad, stock) } : item)
          .filter((item) => item.cantidad > 0));
      }, () => {
        // Sin poder verificar el stock, no se permite seguir agregando unidades.
        setAviso('No se pudo verificar el stock de un producto y se quitó del carrito. Revisá tu conexión e intentá agregarlo de nuevo.');
        setCarrito((previo) => previo.filter((item) => item.id !== id));
      })
    );
    return () => cancelar.forEach((cancelarSuscripcion) => cancelarSuscripcion());
  }, [idsCarrito]);

  const agregarACarrito = ({ producto, cantidad = 1 }) => {
    if (!Number.isSafeInteger(cantidad) || cantidad <= 0 || !Number.isSafeInteger(producto.stock) || producto.stock <= 0) return;
    setCarrito((previo) => {
      const existente = previo.find((item) => item.id === producto.id);
      if (existente) return previo.map((item) => item.id === producto.id
        ? { ...item, stock: Math.min(item.stock, producto.stock), cantidad: Math.min(item.cantidad + cantidad, item.stock, producto.stock) } : item);
      return [...previo, { ...producto, cantidad: Math.min(cantidad, producto.stock) }];
    });
  };
  const eliminarDelCarrito = (id) => setCarrito((previo) => previo.filter((item) => item.id !== id));
  const incrementarCantidad = (id) => setCarrito((previo) => previo.map((item) => item.id === id ? { ...item, cantidad: Math.min(item.cantidad + 1, item.stock) } : item));
  const decrementarCantidad = (id) => setCarrito((previo) => previo.map((item) => item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item).filter((item) => item.cantidad > 0));
  const vaciarCarrito = () => setCarrito([]);
  const itemsEnCarrito = () => carrito.reduce((total, item) => total + item.cantidad, 0);
  const cobroTotal = () => carrito.reduce((total, item) => total + item.precio * item.cantidad, 0);
  return <CarritoContext.Provider value={{ carrito, agregarACarrito, eliminarDelCarrito, incrementarCantidad, decrementarCantidad, vaciarCarrito, itemsEnCarrito, cobroTotal, aviso, setAviso }}>{children}</CarritoContext.Provider>;
};
