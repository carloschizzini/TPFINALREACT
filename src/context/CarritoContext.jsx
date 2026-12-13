import { useState, useContext, createContext } from 'react';

export const CarritoContext = createContext();
export const useCarrito = () => useContext(CarritoContext);

export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);
  const agregarACarrito = ({ producto, cantidad = 1 }) => {
    setCarrito((previo) => {
      const existente = previo.find((item) => item.id === producto.id);
      if (existente) return previo.map((item) => item.id === producto.id ? { ...item, cantidad: item.cantidad + cantidad } : item);
      return [...previo, { ...producto, cantidad }];
    });
  };
  const eliminarDelCarrito = (id) => setCarrito((previo) => previo.filter((item) => item.id !== id));
  const incrementarCantidad = (id) => setCarrito((previo) => previo.map((item) => item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item));
  const decrementarCantidad = (id) => setCarrito((previo) => previo.map((item) => item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item).filter((item) => item.cantidad > 0));
  const vaciarCarrito = () => setCarrito([]);
  const itemsEnCarrito = () => carrito.reduce((total, item) => total + item.cantidad, 0);
  const cobroTotal = () => carrito.reduce((total, item) => total + item.precio * item.cantidad, 0);
  return <CarritoContext.Provider value={{ carrito, agregarACarrito, eliminarDelCarrito, incrementarCantidad, decrementarCantidad, vaciarCarrito, itemsEnCarrito, cobroTotal }}>{children}</CarritoContext.Provider>;
};
