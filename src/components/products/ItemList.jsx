import Item from "./Item";
import { Row, Col } from "react-bootstrap";

const ItemList = ({ productos }) => (
  <Row className="g-4">
    {productos.map((producto) => (
      <Col key={producto.id} xs={12} sm={6} lg={4}><Item producto={producto} /></Col>
    ))}
  </Row>
);
export default ItemList;
