import { Link } from "react-router-dom";

function Inicio() {
  return (
    <>
      <section className="hero">
        <div className="contenedor heroInterior">
          <div>
            <p className="etiqueta">CELESTE, BLANCO Y BIEN NUESTRO</p>
            <h1>
              Llevá Argentina <em>con vos.</em>
            </h1>
            <p>
              Mates, remeras y mucho más para compartir nuestra pasión todos los
              días.
            </p>
            <Link className="boton" to="/productos">
              Explorar productos <span>↗</span>
            </Link>
          </div>
          <div className="heroArte" aria-hidden="true">
            <div className="circulo">☀</div>
            <p>
              LO QUE NOS
              <br />
              UNE, NOS
              <br />
              <em>acompaña.</em>
            </p>
            <small>HECHO PARA LLEVAR NUESTROS COLORES</small>
          </div>
        </div>
      </section>
      <section className="contenedor intro">
        <p className="etiqueta">NUESTROS COLORES, TODOS LOS DÍAS</p>
        <h2>Un pedacito de Argentina en cada plan.</h2>
        <p>
          Para el mate, la playa o la próxima juntada: encontrá tus favoritos.
        </p>
        <Link className="textoEnlace" to="/productos">
          Ver todos los productos →
        </Link>
      </section>
    </>
  );
}
export default Inicio;
