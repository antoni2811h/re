import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { AuthContext } from "../context/AuthContext";

const RegisterPage = () => {
  const { register, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", birthdate: "", gender: "" });
  const [error, setError] = useState("");

  // Si ya está autenticado, redirigir al home
  if (isAuthenticated) {
    navigate("/", { replace: true });
    return null;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      setError("Por favor completa los campos obligatorios.");
      return;
    }

    // Intentar registrarse
    const success = register(form);
    
    if (success) {
      // Redirigir al home si el registro fue exitoso
      navigate("/", { replace: true });
    } else {
      setError("Error al registrarse. Intenta de nuevo.");
    }
  };

  return (
    <div className="w3-theme-l5" style={{ minHeight: "100vh" }}>
      <Navbar isAuthenticated={false} />

      <div className="w3-container w3-content" style={{ maxWidth: "600px", marginTop: "100px", marginBottom: "40px" }}>
        <div className="w3-card-4 w3-round-xlarge w3-white">
          <div className="w3-container w3-theme-d2 w3-round-xlarge w3-padding-24 w3-center">
            <i className="fa fa-user-plus w3-xxlarge"></i>
            <h2>Crear cuenta</h2>
            <p className="w3-opacity">Únete a RedSocial hoy</p>
          </div>

          <div className="w3-container w3-padding-24">
            {error && (
              <div className="w3-panel w3-red w3-round">
                <p><i className="fa fa-exclamation-circle w3-margin-right"></i>{error}</p>
              </div>
            )}

            <div className="w3-section">
              <label><i className="fa fa-user w3-margin-right"></i>Nombre completo *</label>
              <input className="w3-input w3-border w3-round w3-margin-top" type="text" name="name" placeholder="Juan Pérez" value={form.name} onChange={handleChange} required />
            </div>
            <div className="w3-section">
              <label><i className="fa fa-envelope w3-margin-right"></i>Correo electrónico *</label>
              <input className="w3-input w3-border w3-round w3-margin-top" type="email" name="email" placeholder="tu@email.com" value={form.email} onChange={handleChange} required />
            </div>
            <div className="w3-section">
              <label><i className="fa fa-lock w3-margin-right"></i>Contraseña *</label>
              <input className="w3-input w3-border w3-round w3-margin-top" type="password" name="password" placeholder="••••••••" value={form.password} onChange={handleChange} required />
            </div>
            <div className="w3-section">
              <label><i className="fa fa-calendar w3-margin-right"></i>Fecha de nacimiento</label>
              <input className="w3-input w3-border w3-round w3-margin-top" type="date" name="birthdate" value={form.birthdate} onChange={handleChange} />
            </div>
            <div className="w3-section">
              <label><i className="fa fa-venus-mars w3-margin-right"></i>Género</label>
              <select className="w3-select w3-border w3-round w3-margin-top" name="gender" value={form.gender} onChange={handleChange}>
                <option value="" disabled>Selecciona</option>
                <option>Hombre</option>
                <option>Mujer</option>
                <option>Otro</option>
              </select>
            </div>

            <div className="w3-section">
              <button className="w3-button w3-theme-d2 w3-round w3-block w3-padding-large" onClick={handleSubmit}>
                <i className="fa fa-user-plus w3-margin-right"></i>Registrarse
              </button>
            </div>
            <hr />
            <p className="w3-center">
              ¿Ya tienes cuenta?{" "}
              <a href="/login"><strong>Inicia sesión</strong></a>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default RegisterPage;