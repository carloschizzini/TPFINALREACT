import Item from "./Item";

const ItemList = ({ productos }) => (
  <div className="grilla">
    {productos.map((producto) => (
      <Item key={producto.id} producto={producto} />
    ))}
  </div>
);
export default ItemList;
