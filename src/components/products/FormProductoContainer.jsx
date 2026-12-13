import { useEffect, useState } from "react";
import { addDoc, collection, doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import FormProducto from "./FormProducto";

const estadoInicial = { nombre: "", precio: "", stock: "", categoria: "", descripcion: "", imagen: "" };

const FormProductoContainer = ({ productoAEditar, onProductoGuardado, cancelar }) => {
  const [datosForm, setDatosForm] = useState(estadoInicial);
  const [imagen, setImagen] = useState(null);
  const [urlSubida, setUrlSubida] = useState("");
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    setDatosForm(productoAEditar ? { ...estadoInicial, ...productoAEditar } : estadoInicial);
    setImagen(null);
    setUrlSubida("");
    setMensaje("");
  }, [productoAEditar]);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatosForm((previo) => ({ ...previo, [name]: value }));
  };

  const manejarCambioImagen = (evento) => {
    setImagen(evento.target.files[0] || null);
    setUrlSubida("");
    setMensaje("");
  };

  const subirImagenImgbb = async (archivo) => {
    const apiKey = import.meta.env.VITE_IMGBB_API_KEY;
    if (!apiKey) throw new Error("Falta configurar la clave de ImgBB para subir imágenes.");
    const formData = new FormData();
    formData.append("image", archivo);
    const respuesta = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      body: formData,
    });
    const datos = await respuesta.json();
    if (!respuesta.ok || !datos.success || !datos.data?.url) throw new Error("No se pudo subir la imagen. Intentá nuevamente.");
    return datos.data.url;
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const precio = Number(datosForm.precio);
    const stock = Number(datosForm.stock);
    if (!datosForm.nombre.trim() || !Number.isFinite(precio) || precio <= 0) {
      setMensaje("Ingresá un nombre y un precio mayor que cero.");
      return;
    }
    if (datosForm.stock === "" || !Number.isSafeInteger(stock) || stock < 0) {
      setMensaje("Ingresá un stock entero, igual o mayor a cero.");
      return;
    }
    if (!productoAEditar && !imagen) {
      setMensaje("Seleccioná una imagen para el producto.");
      return;
    }
    if (imagen && (!imagen.type.startsWith("image/") || imagen.size > 32 * 1024 * 1024)) {
      setMensaje("Seleccioná una imagen válida de hasta 32 MB.");
      return;
    }

    setCargando(true);
    setMensaje("");
    try {
      const urlImagen = imagen ? (urlSubida || await subirImagenImgbb(imagen)) : datosForm.imagen;
      if (imagen && !urlSubida) setUrlSubida(urlImagen);
      const datos = { nombre: datosForm.nombre.trim(), precio, stock, categoria: datosForm.categoria.trim(), descripcion: datosForm.descripcion.trim(), imagen: urlImagen };
      if (productoAEditar) await updateDoc(doc(db, "productos", productoAEditar.id), datos);
      else await addDoc(collection(db, "productos"), datos);
      formulario.reset();
      setDatosForm(estadoInicial);
      setImagen(null);
      setUrlSubida("");
      setMensaje("Producto guardado correctamente.");
      onProductoGuardado();
    } catch (error) {
      setMensaje(error.code ? "No se pudo guardar el producto en Firebase. Intentá nuevamente." : (error.message || "No se pudo guardar el producto. Intentá nuevamente."));
    } finally {
      setCargando(false);
    }
  };

  return <FormProducto datosForm={datosForm} manejarCambio={manejarCambio} manejarCambioImagen={manejarCambioImagen} manejarEnvio={manejarEnvio} esEdicion={Boolean(productoAEditar)} cancelar={cancelar} cargando={cargando} mensaje={mensaje} />;
};

export default FormProductoContainer;
