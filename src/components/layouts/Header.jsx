import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCarrito } from "../../context/CarritoContext";

function Cabecera() {
  const { itemsEnCarrito } = useCarrito();
  const { usuario, esAdmin, logout } = useAuth();
  return (
    <header>
      <div className="barra">
        <Link className="marca" to="/">
          ¡VIVA <span>ARGENTINA!</span>
          <i>●</i>
        </Link>
        <nav aria-label="Navegación principal">
          <NavLink to="/" end>
            Inicio
          </NavLink>
          <NavLink to="/productos">Productos</NavLink>
          {esAdmin && <NavLink to="/panel">Panel</NavLink>}
          <NavLink to="/carrito">
            Carrito <b>{itemsEnCarrito()}</b>
          </NavLink>
          {usuario ? (
            <button className="enlace" onClick={logout}>
              Salir
            </button>
          ) : (
            <NavLink to="/login">Ingresar</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
export default Cabecera;
