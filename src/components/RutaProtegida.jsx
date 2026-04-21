// src/components/RutaProtegida.jsx
// Componente guardia que protege rutas privadas.
// Si el usuario no está autenticado, redirige al login.
// Si está autenticado, renderiza la ruta hija mediante <Outlet />.
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function RutaProtegida() {
  const { user } = useAuth();

  // Si no hay usuario autenticado, redirigir al login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si está autenticado, renderizar el componente de la ruta hija
  return <Outlet />;
}

export default RutaProtegida;
