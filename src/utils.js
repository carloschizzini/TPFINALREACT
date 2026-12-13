export const dinero = (valor) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(valor);
export const mensajeError = (error) =>
  error?.code === "permission-denied"
    ? "No tenés permiso para realizar esta acción."
    : "No se pudo completar la operación. Revisá la conexión y la configuración de Firebase.";
