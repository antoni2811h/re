import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Login from "../components/Login";
import { AuthContext } from "../context/AuthContext";

const LoginPage = () => {
  const { login, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  // Si ya está autenticado, redirigir al home
  if (isAuthenticated) {
    navigate("/", { replace: true });
    return null;
  }

  const handleLogin = (formData) => {
    // Intentar iniciar sesión
    const success = login(formData.email, formData.password);
    
    if (success) {
      // Redirigir al home si el login fue exitoso
      navigate("/", { replace: true });
    } else {
      // Mostrar error (esto se maneja en el componente Login)
      alert("Error al iniciar sesión. Verifica tus credenciales.");
    }
  };

  return (
    <div className="w3-theme-l5" style={{ minHeight: "100vh" }}>
      <Navbar isAuthenticated={false} />
      <Login onLogin={handleLogin} />
    </div>
  );
};

export default LoginPage;