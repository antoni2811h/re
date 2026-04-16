import { useState } from "react";

/**
 * Login component
 * Props:
 * - onLogin: función que se ejecuta al hacer submit
 */
const Login = ({ onLogin = () => {} }) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError("Por favor completa todos los campos.");
      return;
    }
    onLogin(formData);
  };

  return (
    <div
      className="w3-container w3-content"
      style={{ maxWidth: "500px", marginTop: "100px", marginBottom: "40px" }}
    >
      <div className="w3-card-4 w3-round-xlarge w3-white">
        {/* Encabezado */}
        <div className="w3-container w3-theme-d2 w3-round-xlarge w3-padding-24 w3-center">
          <i className="fa fa-home w3-xxlarge"></i>
          <h2>Iniciar sesión</h2>
          <p className="w3-opacity">Bienvenido de vuelta a RedSocial</p>
        </div>

        {/* Formulario */}
        <div className="w3-container w3-padding-24">
          {error && (
            <div className="w3-panel w3-red w3-round">
              <p><i className="fa fa-exclamation-circle w3-margin-right"></i>{error}</p>
            </div>
          )}

          <div className="w3-section">
            <label>
              <i className="fa fa-envelope w3-margin-right"></i>Correo electrónico
            </label>
            <input
              className="w3-input w3-border w3-round w3-margin-top"
              type="email"
              name="email"
              placeholder="tu@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="w3-section">
            <label>
              <i className="fa fa-lock w3-margin-right"></i>Contraseña
            </label>
            <input
              className="w3-input w3-border w3-round w3-margin-top"
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="w3-section">
            <button
              className="w3-button w3-theme-d2 w3-round w3-block w3-padding-large"
              onClick={handleSubmit}
            >
              <i className="fa fa-sign-in w3-margin-right"></i>Acceder
            </button>
          </div>

          <p className="w3-center">
            <a href="#">¿Olvidaste tu contraseña?</a>
          </p>
          <hr />
          <p className="w3-center">
            ¿No tienes cuenta?{" "}
            <a href="/register">
              <strong>Regístrate aquí</strong>
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;