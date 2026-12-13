import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import SEO from "./SEO";

function Protegida({ children }) {
  const { usuario, cargando, esAdmin } = useAuth();
  if (cargando)
    return (
      <div className="contenedor seccion">
        <SEO
          titulo="Comprobando sesión"
          descripcion="Comprobando el acceso al panel de administración."
        />
        <p>Comprobando sesión...</p>
      </div>
    );
  if (!usuario) return <Navigate to="/login" replace />;
  if (!esAdmin)
    return (
      <div className="contenedor seccion">
        <SEO
          titulo="Acceso restringido"
          descripcion="El panel de productos requiere permisos de administrador."
        />
        <h1>Acceso restringido</h1>
        <p>Tu cuenta no tiene permisos de administrador.</p>
      </div>
    );
  return children;
}
export default Protegida;
