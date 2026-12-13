import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Protegida({ children }) {
  const { usuario, cargando, esAdmin } = useAuth();
  if (cargando)
    return <p className="contenedor seccion">Comprobando sesión...</p>;
  if (!usuario) return <Navigate to="/login" replace />;
  if (!esAdmin)
    return (
      <div className="contenedor seccion">
        <h1>Acceso restringido</h1>
        <p>Tu cuenta no tiene permisos de administrador.</p>
      </div>
    );
  return children;
}
export default Protegida;
