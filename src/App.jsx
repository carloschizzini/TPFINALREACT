import { Routes, Route, Link } from "react-router-dom";
import Layout from "./components/layouts/Layout";
import Productos from "./components/products/Productos";
import ItemListContainer from "./components/products/ItemListContainer";
import DetalleProducto from "./components/products/DetalleProducto";
import Carrito from "./pages/Carrito";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import RutaProtegida from "./components/RutaProtegida";
import Panel from "./pages/Panel";
import SEO from "./components/SEO";

const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route path="/" element={<Productos />} />
      <Route path="/productos" element={<ItemListContainer />} />
      <Route path="/producto/:id" element={<DetalleProducto />} />
      <Route path="/carrito" element={<Carrito />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />
      <Route
        path="/panel"
        element={
          <RutaProtegida>
            <Panel />
          </RutaProtegida>
        }
      />
      <Route
        path="*"
        element={
          <div className="contenedor seccion">
            <SEO titulo="Página no encontrada" descripcion="La página solicitada no existe." />
            <h1>Página no encontrada</h1>
            <Link to="/">Volver al inicio</Link>
          </div>
        }
      />
    </Route>
  </Routes>
);
export default App;
