import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
    setMenuOpen(false);
  };

  return (
    <>
      <div className="w3-top">
        <div className="w3-bar w3-theme-d2 w3-left-align w3-large">
          {/* Botón hamburguesa en móvil */}
          <button
            className="w3-bar-item w3-button w3-hide-medium w3-hide-large w3-right w3-padding-large w3-hover-white w3-large w3-theme-d2"
            onClick={toggleMenu}
          >
            <i className="fa fa-bars"></i>
          </button>

          {/* Logo / Inicio */}
          <a
            href="/"
            className="w3-bar-item w3-button w3-padding-large w3-theme-d4"
          >
            <i className="fa fa-home w3-margin-right"></i>RedSocial
          </a>

          {isAuthenticated ? (
            <>
              {/* Links autenticado - desktop */}
              <a
                href="/profile"
                className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white"
                title="Perfil"
              >
                <i className="fa fa-user"></i>
              </a>
              <a
                href="/messages"
                className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white"
                title="Mensajes"
              >
                <i className="fa fa-envelope"></i>
              </a>
              <a
                href="/groups"
                className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white"
                title="Grupos"
              >
                <i className="fa fa-users"></i>
              </a>

              {/* Notificaciones dropdown */}
              <div className="w3-dropdown-hover w3-hide-small">
                <button className="w3-button w3-padding-large" title="Notificaciones">
                  <i className="fa fa-bell"></i>
                  <span className="w3-badge w3-right w3-small w3-green">3</span>
                </button>
                <div
                  className="w3-dropdown-content w3-card-4 w3-bar-block"
                  style={{ width: "300px" }}
                >
                  <a href="#" className="w3-bar-item w3-button">
                    <i className="fa fa-user-plus w3-margin-right w3-text-green"></i>
                    Nueva solicitud de amistad
                  </a>
                  <a href="#" className="w3-bar-item w3-button">
                    <i className="fa fa-pencil w3-margin-right w3-text-blue"></i>
                    John Doe publicó en tu muro
                  </a>
                  <a href="#" className="w3-bar-item w3-button">
                    <i className="fa fa-heart w3-margin-right w3-text-red"></i>
                    Jane le gusta tu publicación
                  </a>
                </div>
              </div>

              {/* Configuración y avatar - derecha */}
              <a
                href="/settings"
                className="w3-bar-item w3-button w3-hide-small w3-right w3-padding-large w3-hover-white"
                title="Configuración"
              >
                <i className="fa fa-cog"></i>
              </a>

              {/* Dropdown de usuario y logout */}
              <div className="w3-dropdown-hover w3-hide-small w3-right">
                <button className="w3-button w3-padding-large w3-hover-white" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <img
                    src={user?.avatar || "https://www.w3schools.com/w3images/avatar2.png"}
                    className="w3-circle"
                    style={{ height: "23px", width: "23px" }}
                    alt="Avatar"
                  />
                  <span className="w3-hide-medium" style={{ fontSize: "14px" }}>{user?.name}</span>
                </button>
                <div className="w3-dropdown-content w3-card-4 w3-bar-block" style={{ width: "200px" }}>
                  <a href="/profile" className="w3-bar-item w3-button">
                    <i className="fa fa-user w3-margin-right"></i>Mi perfil
                  </a>
                  <a href="/settings" className="w3-bar-item w3-button">
                    <i className="fa fa-cog w3-margin-right"></i>Configuración
                  </a>
                  <hr style={{ margin: "0" }} />
                  <button
                    onClick={handleLogout}
                    className="w3-bar-item w3-button w3-left-align"
                    style={{ width: "100%", textAlign: "left", border: "none", background: "none", cursor: "pointer" }}
                  >
                    <i className="fa fa-sign-out w3-margin-right w3-text-red"></i>
                    <span className="w3-text-red">Cerrar sesión</span>
                  </button>
                </div>
              </div>
              <a
                href="/profile"
                className="w3-bar-item w3-button w3-hide-small w3-hide-medium w3-right w3-padding-large w3-hover-white"
                title="Mi cuenta"
              >
                <img
                  src={user?.avatar || "https://www.w3schools.com/w3images/avatar2.png"}
                  className="w3-circle"
                  style={{ height: "23px", width: "23px" }}
                  alt="Avatar"
                />
              </a>
            </>
          ) : (
            <>
              {/* Links no autenticado */}
              <a
                href="/login"
                className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white"
              >
                <i className="fa fa-sign-in w3-margin-right"></i>Iniciar sesión
              </a>
              <a
                href="/register"
                className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white"
              >
                <i className="fa fa-user-plus w3-margin-right"></i>Registrarse
              </a>
            </>
          )}
        </div>
      </div>

      {/* Menú móvil */}
      <div
        className={`w3-bar-block w3-theme-d2 w3-large ${menuOpen ? "w3-show" : "w3-hide"} w3-hide-large w3-hide-medium`}
        style={{ marginTop: "46px" }}
      >
        <a href="/" className="w3-bar-item w3-button w3-padding-large" onClick={() => setMenuOpen(false)}>
          <i className="fa fa-home w3-margin-right"></i>Inicio
        </a>
        {isAuthenticated ? (
          <>
            <a href="/profile" className="w3-bar-item w3-button w3-padding-large" onClick={() => setMenuOpen(false)}>
              <i className="fa fa-user w3-margin-right"></i>Perfil
            </a>
            <a href="/messages" className="w3-bar-item w3-button w3-padding-large" onClick={() => setMenuOpen(false)}>
              <i className="fa fa-envelope w3-margin-right"></i>Mensajes
            </a>
            <a href="/groups" className="w3-bar-item w3-button w3-padding-large" onClick={() => setMenuOpen(false)}>
              <i className="fa fa-users w3-margin-right"></i>Grupos
            </a>
            <a href="/settings" className="w3-bar-item w3-button w3-padding-large" onClick={() => setMenuOpen(false)}>
              <i className="fa fa-cog w3-margin-right"></i>Configuración
            </a>
            <button
              onClick={handleLogout}
              className="w3-bar-item w3-button w3-padding-large"
              style={{ width: "100%", textAlign: "left", border: "none", background: "none", cursor: "pointer" }}
            >
              <i className="fa fa-sign-out w3-margin-right w3-text-red"></i>
              <span className="w3-text-red">Cerrar sesión</span>
            </button>
          </>
        ) : (
          <>
            <a href="/login" className="w3-bar-item w3-button w3-padding-large" onClick={() => setMenuOpen(false)}>
              <i className="fa fa-sign-in w3-margin-right"></i>Iniciar sesión
            </a>
            <a href="/register" className="w3-bar-item w3-button w3-padding-large" onClick={() => setMenuOpen(false)}>
              <i className="fa fa-user-plus w3-margin-right"></i>Registrarse
            </a>
          </>
        )}
      </div>
    </>
  );
};

export default Navbar;