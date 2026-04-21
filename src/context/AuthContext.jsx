// src/context/AuthContext.jsx
// Contexto de autenticación para manejar el estado global del usuario.
// Permite que cualquier componente acceda al estado de autenticación
// usando el hook personalizado useAuth.
import React, { useState, useContext, createContext } from 'react';

// Crear el Contexto con valor inicial null
const AuthContext = createContext(null);

// Componente Proveedor (AuthProvider)
// Envuelve la aplicación y proporciona el estado de autenticación
// a todos los componentes descendientes.
export function AuthProvider({ children }) {
  // Estado del usuario: null = no autenticado
  const [user, setUser] = useState(null);

  // Función para iniciar sesión
  const login = (userData) => {
    setUser(userData);
  };

  // Función para cerrar sesión
  const logout = () => {
    setUser(null);
  };

  // Objeto de valor que se comparte con los componentes consumidores
  const value = {
    user,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook personalizado para acceder al contexto de autenticación
// Simplifica el acceso evitando importar useContext y AuthContext en cada componente
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
}
