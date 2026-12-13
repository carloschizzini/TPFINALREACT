import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import SEO from "../SEO";

const Layout = () => {
  const { pathname } = useLocation();
  const paginas = {
    "/": ["Inicio", "Artículos inspirados en los colores de Argentina."],
    "/carrito": ["Carrito", "Revisá los productos de tu carrito."],
    "/login": ["Ingresar", "Ingresá a tu cuenta de ¡Viva Argentina!."],
    "/registro": ["Registro", "Creá tu cuenta de ¡Viva Argentina!."],
  };
  const pagina = paginas[pathname];
  return (
  <>
    {pagina && <SEO titulo={pagina[0]} descripcion={pagina[1]} />}
    <Header />
    <main>
      <Outlet />
    </main>
    <footer>
      <div className="contenedor pie">
        <strong>
          ¡VIVA ARGENTINA!<span>●</span>
        </strong>
        <p>Un pedacito de Argentina para acompañarte todos los días.</p>
        <small>Trabajo final · React JS</small>
      </div>
    </footer>
  </>
  );
};
export default Layout;
