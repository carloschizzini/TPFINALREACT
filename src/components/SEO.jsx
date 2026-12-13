import { Helmet } from "react-helmet-async";

function SEO({ titulo, descripcion }) {
  return <Helmet><title>{titulo} | ¡Viva Argentina!</title><meta name="description" content={descripcion} /></Helmet>;
}
export default SEO;
