## 🔐 SISTEMA DE RUTAS RESTRINGIDAS - DOCUMENTACIÓN

### 📋 Resumen
Se ha implementado un sistema completo de autenticación con rutas protegidas usando **React Context API**. Ahora tu aplicación distingue entre rutas públicas y protegidas, y redirige automáticamente a usuarios no autenticados al login.

---

## 📂 Archivos Creados/Modificados

### ✅ NUEVOS ARCHIVOS

#### 1. **`src/context/AuthContext.jsx`**
- **Propósito:** Gestionar estado global de autenticación
- **Exports:**
  - `AuthContext` - Contexto de autenticación
  - `AuthProvider` - Proveedor del contexto
  
- **Funciones:**
  - `login(email, password)` - Inicia sesión
  - `logout()` - Cierra sesión  
  - `register(userData)` - Registra nuevo usuario
  
- **Estado:**
  - `isAuthenticated` - boolean
  - `user` - objeto con datos del usuario
  - `loading` - boolean para estado de carga

#### 2. **`src/components/ProtectedRoute.jsx`**
- **Propósito:** Componente que envuelve rutas protegidas
- **Comportamiento:**
  - Si usuario NO está autenticado → Redirige a `/login`
  - Si usuario SÍ está autenticado → Renderiza el componente
  - Mientras carga → Muestra spinner de carga

---

### 🔄 ARCHIVOS MODIFICADOS

#### 1. **`src/App.jsx`**
```javascript
// ANTES
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/login" element={<LoginPage />} />
</Routes>

// DESPUÉS  
<AuthProvider>
  <Routes>
    {/* Rutas públicas */}
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    
    {/* Rutas protegidas */}
    <Route path="/" element={<ProtectedRoute element={<HomePage />} />} />
    <Route path="/profile" element={<ProtectedRoute element={<ProfilePage />} />} />
    {/* ... más rutas protegidas */}
  </Routes>
</AuthProvider>
```

#### 2. **`src/pages/LoginPage.jsx`**
- Integración con AuthContext
- Uso de `login()` para autenticar
- Redirección automática si ya está autenticado
- Redirección a home después de login exitoso

#### 3. **`src/pages/RegisterPage.jsx`**
- Integración con AuthContext
- Uso de `register()` para crear cuenta
- Redirección automática si ya está autenticado
- Login automático después del registro

#### 4. **`src/components/Navbar.jsx`**
- Ahora usa AuthContext en lugar de prop
- Botón de logout funcional
- Dropdown con opción de logout
- Muestra nombre y avatar del usuario autenticado
- Menú adaptado para usuarios autenticados y sin autenticar

#### 5. **Todas las Pages (HomePage, ProfilePage, ChatPage, GroupsPage, SettingsPage)**
- Removido prop `isAuthenticated={true}` de Navbar
- Navbar ahora obtiene autenticación del contexto

---

## 🚀 FLUJO DE AUTENTICACIÓN

```
Inicio
  ↓
¿Usuario autenticado? 
  ├─ NO → Redirige a /login
  ├─ SÍ → Accede a ruta protegida
  └─ CARGANDO → Muestra spinner
  
Login
  ├─ Credenciales válidas → createUser + localStorage
  ├─ Redirige a /
  └─ Redirige a /login
  
Logout
  ├─ Limpia localStorage
  ├─ Redirige a /login
  └─ Limpia sesión
```

---

## 🔐 RUTAS PÚBLICAS vs PROTEGIDAS

### 🟢 RUTAS PÚBLICAS (Accesibles sin autenticación)
- `/login` - Iniciar sesión
- `/register` - Registrarse

### 🔴 RUTAS PROTEGIDAS (Solo usuarios autenticados)
- `/` - Home (Feed)
- `/profile` - Perfil personal
- `/messages` - Chat
- `/groups` - Grupos
- `/settings` - Configuración

### ⚫ RUTAS ESPECIALES
- `*` - 404 (Not Found) - Pública

---

## 💾 PERSISTENCIA DE SESIÓN

La sesión se guarda en **localStorage** con las siguientes claves:

```javascript
localStorage.getItem("isAuthenticated");  // "true" o "false"
localStorage.getItem("user");             // JSON del usuario
```

**Estructura del usuario almacenado:**
```javascript
{
  id: 1234567890,
  email: "usuario@email.com",
  name: "Juan Pérez",
  avatar: "https://...",
  bio: "Mi bio",
  followers: 0,
  following: 0
}
```

**Ventajas:**
✅ Sesión persiste al refrescar la página
✅ Sesión se recupera al reabrir la app
✅ Logout limpia correctamente los datos

---

## 📊 COMPONENTES Y SUS RELACIONES

```
App.jsx (AuthProvider wrapper)
  ├── LoginPage
  │   ├── Navbar (sin autenticación)
  │   └── Login component
  │
  ├── RegisterPage
  │   ├── Navbar (sin autenticación)
  │   └── Register form
  │
  └── ProtectedRoute
      ├── HomePage
      │   ├── Navbar (con autenticación)
      │   └── Feed
      |
      ├── ProfilePage
      │   ├── Navbar (con autenticación)
      │   └── Perfil
      │
      ├── ChatPage
      │   ├── Navbar (con autenticación)
      │   └── Mensajes
      │
      ├── GroupsPage
      │   ├── Navbar (con autenticación)
      │   └── Grupos
      │
      └── SettingsPage
          ├── Navbar (con autenticación)
          └── Configuración
```

---

## 🧪 CASOS DE USO

### 1️⃣ Usuario intenta acceder a `/profile` sin estar autenticado
```
1. User va a /profile
2. ProtectedRoute verifica isAuthenticated
3. Es FALSE → Redirige a /login
4. User ve formulario de login
```

### 2️⃣ Usuario se registra
```
1. User va a /register
2. Completa formulario
3. click "Registrarse"
4. register() crea usuario + localStorage
5. Redirige a /
6. ProtectedRoute valida → Acceso concedido
7. Ve HomePage
```

### 3️⃣ Usuario hace logout
```
1. Abre dropdown de usuario en Navbar
2. Click "Cerrar sesión"
3. logout() limpia localStorage
4. navigate("/login")
5. Ve formulario de login
```

### 4️⃣ Usuario recarga la página
```
1. useEffect en AuthProvider
2. Lee localStorage
3. Si isAuthenticated = true → Restaura sesión
4. loading = false
5. ProtectedRoute valida → Acceso concedido
```

---

## ⚙️ CONFIGURACIÓN Y PRÓXIMAS MEJORAS

### 🔄 Próximas mejoras recomendadas:

1. **Integración Backend**
   ```javascript
   // Reemplazar login() con llamada API
   const login = async (email, password) => {
     const response = await fetch("/api/auth/login", {
       method: "POST",
       body: JSON.stringify({ email, password })
     });
     const data = await response.json();
     // Guardar JWT token
     localStorage.setItem("token", data.token);
   }
   ```

2. **JWT o Token Bearer**
   ```javascript
   // En AuthContext
   localStorage.setItem("authToken", jwtToken);
   // En cada request de API
   headers: { Authorization: `Bearer ${token}` }
   ```

3. **Refresh Token**
   - Implementar refresh automático
   - Re-authenticate si token expiró

4. **Role-based Access Control**
   ```javascript
   // Diferentes permisos por rol
   <ProtectedRoute role="admin" element={<AdminPanel />} />
   ```

---

## 🐛 TROUBLESHOOTING

### ❌ Problema: Loop infinito de redirección
**Solución:** Verifica que LoginPage tenga `if (isAuthenticated) navigate("/")` al inicio

### ❌ Problema: Sesión se pierde al refrescar
**Solución:** Comprueba que localStorage está habilitado (sin modo incógnito)

### ❌ Problema: Navbar no actualiza avatar
**Solución:** Verifica que user.avatar se actualiza en el contexto

---

## 📝 NOTAS IMPORTANTES

- ⚠️ Actualmente usa datos mockeados (sin backend real)
- ⚠️ Las contraseñas NO se validan realmente
- ⚠️ Para producción, implementar HTTPS + JWT
- ✅ La estructura está lista para integrar API REST

---

**Estado:** ✅ Implementado y funcionando
**Stack:** React 19 + Context API + React Router 7
**Próximo paso:** Integración con backend
