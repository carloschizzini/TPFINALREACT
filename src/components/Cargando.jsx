import Spinner from "react-bootstrap/Spinner";

function Cargando({ texto = "Cargando..." }) {
  return <p role="status"><Spinner animation="border" size="sm" aria-hidden="true" /> {texto}</p>;
}
export default Cargando;
