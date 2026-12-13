import { Outlet } from "react-router-dom";
import Header from "./Header";

const Layout = () => (
  <>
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
export default Layout;
