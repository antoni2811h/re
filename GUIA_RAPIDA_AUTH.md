## 🚀 GUÍA RÁPIDA - SISTEMA DE AUTENTICACIÓN

### ✅ ¿QUÉ SE IMPLEMENTÓ?

Tu aplicación ahora tiene:

1. **Sistema de autenticación global** con Context API
2. **Rutas protegidas** que solo usuarios autenticados pueden acceder
3. **Persistencia de sesión** en localStorage
4. **Logout funcional** con limpieza de datos
5. **Pantalla de login/registro** integradas al sistema

---

## 🧪 CÓMO PROBAR

### 1️⃣ Intenta acceder a una ruta protegida sin estar logueado:
```
URL: http://localhost:5173/
Resultado: Redirect a http://localhost:5173/login
```

### 2️⃣ Registrarse:
```
1. Ve a /register
2. Completa: nombre, email, contraseña
3. Click "Registrarse"
4. ✅ Inicia sesión automáticamente
5. ✅ Va a home (/), ve feed
```

### 3️⃣ Logout:
```
1. Abre menú de usuario (esquina superior derecha)
2. Click "Cerrar sesión"
3. ✅ Te redirige a /login
4. ✅ localStorage se limpia
```

### 4️⃣ Refrescar página:
```
1. Inicia sesión
2. Ve al home
3. Presiona F5 (refresh)
4. ✅ Sesión se mantiene (localStorage)
5. ✅ No necesitas login de nuevo
```

---

## 📂 ESTRUCTURA DE ARCHIVOS

```
src/
├── context/
│   └── AuthContext.jsx          ← Estado global de autenticación
├── components/
│   ├── ProtectedRoute.jsx       ← Protege rutas
│   ├── Navbar.jsx              ← Logout + user info
│   └── ... otros components
├── pages/
│   ├── LoginPage.jsx            ← Usa AuthContext
│   ├── RegisterPage.jsx         ← Usa AuthContext
│   ├── HomePage.jsx             ← Ruta protegida
│   └── ... otras pages
└── App.jsx                      ← AuthProvider wrapper + rutas
```

---

## 🔑 VARIABLES CLAVE EN AuthContext

```javascript
// En cualquier componente, usa:
const { isAuthenticated, user, login, logout, register } = useContext(AuthContext);

// isAuthenticated: true/false
// user: { id, email, name, avatar, bio, followers, following }
// login(email, password): function
// logout(): function
// register({ name, email, password }): function
```

---

## 📋 RUTAS ACTUALES

| Ruta | Tipo | Acceso |
|------|------|--------|
| `/login` | Pública | Todos |
| `/register` | Pública | Todos |
| `/` | Protegida | Autenticados |
| `/profile` | Protegida | Autenticados |
| `/messages` | Protegida | Autenticados |
| `/groups` | Protegida | Autenticados |
| `/settings` | Protegida | Autenticados |

---

## 🎯 ¿CÓMO USAR AUTHCONTEXT EN UN COMPONENTE?

### Ejemplo 1: Verificar si está autenticado
```javascript
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const MiComponente = () => {
  const { isAuthenticated } = useContext(AuthContext);
  
  return isAuthenticated ? <p>Hola usuario</p> : <p>No logueado</p>;
};
```

### Ejemplo 2: Obtener datos del usuario
```javascript
const { user } = useContext(AuthContext);

return <h1>Hola, {user.name}</h1>;
```

### Ejemplo 3: Hacer logout
```javascript
const { logout } = useContext(AuthContext);
const navigate = useNavigate();

const handleLogout = () => {
  logout();
  navigate("/login");
};
```

---

## ⚙️ CÓMO MODIFICAR LA AUTENTICACIÓN

### Para usar una API real:

**Archivo: `src/context/AuthContext.jsx`**

Busca la función `login` y reemplaza con:

```javascript
const login = async (email, password) => {
  try {
    const response = await fetch("https://tu-api.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    
    if (data.success) {
      setUser(data.user);
      setIsAuthenticated(true);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("authToken", data.token); // Opcional
      return true;
    }
    return false;
  } catch (error) {
    console.error("Login error:", error);
    return false;
  }
};
```

Lo mismo para `register` y también integrar el token en cada request.

---

## 🛡️ SEGURIDAD - NOTAS IMPORTANTES

⚠️ **ACTUAL (Desarrollo):**
- Sin validación de contraseña real
- Datos mockeados en localStorage
- Sin encriptación

✅ **PARA PRODUCCIÓN:**
- [ ] Integrar API REST con HTTPS
- [ ] Usar JWT o sesiones servidor
- [ ] Validar contraseñas fuertes
- [ ] Implementar refresh tokens
- [ ] Hash de contraseñas en backend
- [ ] Rate limiting en login
- [ ] 2FA si es necesario

---

## 📊 DIAGRAMA: CÓMO FUNCIONA

```
Usuario
  ↓
¿Va a /profile (protegida)?
  ├─ NO autenticado → ProtectedRoute detecta
  │                   ↓
  │                   Loading?
  │                   ├─ SI → Muestra spinner
  │                   └─ NO → Redirige a /login
  │
  └─ SÍ autenticado → ProtectedRoute valida
                      ↓
                      Renderiza ProfilePage
```

---

## 🐛 DEBUGGING

### Ver si localStorage tiene datos:
```javascript
// En consola del navegador
localStorage.getItem("isAuthenticated")  // "true" o "false"
localStorage.getItem("user")             // JSON del usuario
```

### Ver contexto en component:
```javascript
const { isAuthenticated, user, loading } = useContext(AuthContext);
console.log({ isAuthenticated, user, loading });
```

### Ver rutas que se ejecutan:
```javascript
// En App.jsx antes de return
console.log("App rendered");
// En ProtectedRoute
console.log("ProtectedRoute - isAuthenticated:", isAuthenticated);
```

---

## ❓ PREGUNTAS FRECUENTES

**P: ¿Cómo agrego más campos al usuario?**
A: En AuthContext.jsx, línea donde creas `newUser`, agrega campos.

**P: ¿Cómo creo una ruta solo para admins?**
A: Modifica ProtectedRoute para verificar `user.role === "admin"`

**P: ¿Cómo integro con una base de datos?**
A: Reemplaza login/register en AuthContext con llamadas a tu API

**P: ¿La sesión es segura?**
A: Para desarrollo SÍ, pero para producción necesitas backend + JWT

---

**¡Tu sistema de autenticación está listo para usar! 🎉**
