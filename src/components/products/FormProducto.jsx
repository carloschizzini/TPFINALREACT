const FormProducto = ({ datosForm, manejarCambio, manejarCambioImagen, manejarEnvio, esEdicion, cancelar, cargando, mensaje }) => {
  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <h2>{esEdicion ? "Editar producto" : "Nuevo producto"}</h2>
      <label>Nombre
        <input name="nombre" value={datosForm.nombre} onChange={manejarCambio} required />
      </label>
      <label>Precio
        <input name="precio" type="number" min="0.01" step="0.01" value={datosForm.precio} onChange={manejarCambio} required />
      </label>
      <label>Stock disponible
        <input name="stock" type="number" min="0" step="1" value={datosForm.stock} onChange={manejarCambio} required />
      </label>
      <label>Categoría
        <input name="categoria" value={datosForm.categoria} onChange={manejarCambio} placeholder="Ej. Mates" />
      </label>
      <label>Descripción
        <textarea name="descripcion" rows="4" value={datosForm.descripcion} onChange={manejarCambio} />
      </label>
      <label>{esEdicion ? "Cambiar imagen (opcional)" : "Imagen del producto"}
        <input name="imagen" type="file" accept="image/*" onChange={manejarCambioImagen} required={!esEdicion} />
      </label>
      {esEdicion && datosForm.imagen && (
        <div className="imagenActual">
          <span>Imagen actual:</span>
          <img src={datosForm.imagen} alt={`Imagen actual de ${datosForm.nombre}`} />
        </div>
      )}
      <div className="acciones">
        <button className="boton" type="submit" disabled={cargando}>
          {cargando ? "Guardando..." : "Guardar producto"}
        </button>
        {esEdicion && <button type="button" className="secundario" onClick={cancelar} disabled={cargando}>Cancelar</button>}
      </div>
      {mensaje && <p role="status">{mensaje}</p>}
    </form>
  );
};

export default FormProducto;
