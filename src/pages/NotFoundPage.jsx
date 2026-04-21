// src/pages/NotFoundPage.jsx
// Página 404 - Ruta no encontrada.
// Se muestra cuando el usuario intenta acceder a una URL que no existe.
import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Página No Encontrada</h2>
      <p>
        La ruta a la que intentas acceder no existe en nuestra aplicación.
        Puede que hayas escrito mal la dirección o que la página haya sido movida.
      </p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>
        Volver al Inicio
      </Link>
    </div>
  );
}

export default NotFoundPage;
