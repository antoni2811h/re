import { createContext, useState, useEffect } from "react";

/**
 * AuthContext
 * Proporciona el estado de autenticación global de la aplicación
 * 
 * Estados:
 * - isAuthenticated: boolean
 * - user: objeto con datos del usuario
 * - login(email, password): inicia sesión
 * - logout(): cierra sesión
 * - register(userData): registra un nuevo usuario
 */
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Verificar si hay sesión guardada en localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedAuth = localStorage.getItem("isAuthenticated");
    
    if (savedAuth === "true" && savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  /**
   * Función para iniciar sesión
   * @param {string} email - Email del usuario
   * @param {string} password - Contraseña del usuario
   * @returns {boolean} - true si es exitoso, false si falla
   */
  const login = (email, password) => {
    // TODO: Reemplazar con llamada a API real
    // Aquí es una validación simple de ejemplo
    if (!email || !password) {
      return false;
    }

    const newUser = {
      id: Date.now(),
      email,
      name: email.split("@")[0],
      avatar: `https://www.w3schools.com/w3images/avatar${Math.floor(Math.random() * 6) + 2}.png`,
      bio: "Mi perfil de Red Social",
      followers: 0,
      following: 0,
    };

    setUser(newUser);
    setIsAuthenticated(true);

    // Guardar en localStorage
    localStorage.setItem("user", JSON.stringify(newUser));
    localStorage.setItem("isAuthenticated", "true");

    return true;
  };

  /**
   * Función para registrarse
   * @param {object} userData - Datos del registro { name, email, password }
   * @returns {boolean} - true si es exitoso, false si falla
   */
  const register = (userData) => {
    // TODO: Reemplazar con llamada a API real
    if (!userData.email || !userData.password || !userData.name) {
      return false;
    }

    const newUser = {
      id: Date.now(),
      email: userData.email,
      name: userData.name,
      avatar: `https://www.w3schools.com/w3images/avatar${Math.floor(Math.random() * 6) + 2}.png`,
      bio: "Mi perfil de Red Social",
      birthdate: userData.birthdate || null,
      gender: userData.gender || null,
      followers: 0,
      following: 0,
    };

    setUser(newUser);
    setIsAuthenticated(true);

    // Guardar en localStorage
    localStorage.setItem("user", JSON.stringify(newUser));
    localStorage.setItem("isAuthenticated", "true");

    return true;
  };

  /**
   * Función para cerrar sesión
   */
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);

    // Limpiar localStorage
    localStorage.removeItem("user");
    localStorage.removeItem("isAuthenticated");
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        loading,
        login,
        logout,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
