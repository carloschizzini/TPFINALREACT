const FormProducto = ({
  formulario,
  cambiar,
  guardar,
  editando,
  cancelar,
  guardando,
  mensaje,
}) => {
  return (
    <form className="formulario" onSubmit={guardar}>
      <h2>{editando ? "Editar producto" : "Nuevo producto"}</h2>
      <label>
        Nombre
        <input
          name="nombre"
          value={formulario.nombre}
          onChange={cambiar}
          required
        />
      </label>
      <label>
        Precio
        <input
          name="precio"
          type="number"
          min="0.01"
          step="0.01"
          value={formulario.precio}
          onChange={cambiar}
          required
        />
      </label>
      <label>
        Categoría
        <input
          name="categoria"
          value={formulario.categoria}
          onChange={cambiar}
          placeholder="Ej. Mates"
        />
      </label>
      <label>
        URL de imagen
        <input
          name="imagen"
          type="text"
          value={formulario.imagen}
          onChange={cambiar}
          placeholder="https://..."
        />
      </label>
      <label>
        Descripción
        <textarea
          name="descripcion"
          rows="4"
          value={formulario.descripcion}
          onChange={cambiar}
        />
      </label>
      <div className="acciones">
        <button className="boton" disabled={guardando}>
          {guardando ? "Guardando..." : "Guardar producto"}
        </button>
        {editando && (
          <button type="button" className="secundario" onClick={cancelar}>
            Cancelar
          </button>
        )}
      </div>
      {mensaje && <p role="status">{mensaje}</p>}
    </form>
  );
};

export default FormProducto;
