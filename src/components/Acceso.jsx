import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { configurado } from "../firebase/config";
import { useAuth } from "../context/AuthContext";

function Acceso({ registro = false }) {
  const { login, signup } = useAuth();
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const navegar = useNavigate();
  async function enviar(e) {
    e.preventDefault();
    setError("");
    setEnviando(true);
    try {
      if (!configurado) throw Error();
      if (registro) await signup(email, clave);
      else await login(email, clave);
      navegar("/");
    } catch (err) {
      setError(
        err.code === "auth/email-already-in-use"
          ? "Ese correo ya está registrado."
          : err.code === "auth/weak-password"
            ? "La contraseña debe tener al menos 6 caracteres."
            : !configurado
              ? "Falta configurar Firebase."
              : "No pudimos ingresar. Revisá los datos e intentá nuevamente.",
      );
    } finally {
      setEnviando(false);
    }
  }
  return (
    <section className="contenedor seccion">
      <form className="formulario acceso" onSubmit={enviar}>
        <p className="etiqueta">MI CUENTA</p>
        <h1>
          {registro ? "Crear cuenta" : "Hola de nuevo"}
          <span>.</span>
        </h1>
        <p>
          {registro
            ? "Registrate para crear tu cuenta."
            : "Ingresá con tu correo y contraseña."}
        </p>
        {!registro && (
          <div className="alert alert-info">
            <strong>Acceso de administrador para evaluación</strong>
            <div>Usuario: admin@gmail.com</div>
            <div>Contraseña: admin123</div>
          </div>
        )}
        <label>
          Correo electrónico
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            minLength="6"
            required
            value={clave}
            onChange={(e) => setClave(e.target.value)}
          />
        </label>
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        <button className="boton" disabled={enviando}>
          {enviando ? "Un momento..." : registro ? "Crear cuenta" : "Ingresar"}
        </button>
        <p>
          {registro ? "¿Ya tenés cuenta? " : "¿No tenés cuenta? "}
          <Link to={registro ? "/login" : "/registro"}>
            {registro ? "Ingresá" : "Registrate"}
          </Link>
        </p>
      </form>
    </section>
  );
}
export default Acceso;
