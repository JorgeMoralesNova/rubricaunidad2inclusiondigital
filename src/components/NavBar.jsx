// src/components/NavBar.jsx
// Barra de navegación principal de la aplicación.
// Se adapta al estado de autenticación mostrando enlaces
// diferentes para usuarios logueados y no logueados.
// Incluye menú hamburguesa responsive para móviles.
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  // Manejador para cerrar sesión
  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  // Cerrar menú al hacer clic en un enlace (móvil)
  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar" role="navigation" aria-label="Navegación principal">
      {/* Marca / Logo */}
      <Link to="/" className="navbar-brand" onClick={handleLinkClick} aria-label="Inicio - Inclusión Digital">
        💻 Inclusión Digital
      </Link>

      {/* Botón hamburguesa para móviles */}
      <button
        className="navbar-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-expanded={menuOpen}
        aria-controls="navbar-menu"
        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Enlaces de navegación */}
      <ul className={`navbar-links ${menuOpen ? 'open' : ''}`} id="navbar-menu">
        <li><Link to="/" onClick={handleLinkClick}>Inicio</Link></li>
        <li><Link to="/descripcion" onClick={handleLinkClick}>Descripción</Link></li>
        <li><Link to="/causas" onClick={handleLinkClick}>Causas</Link></li>
        <li><Link to="/consecuencias" onClick={handleLinkClick}>Consecuencias</Link></li>
        <li><Link to="/poblacion" onClick={handleLinkClick}>Población</Link></li>
        <li><Link to="/recursos" onClick={handleLinkClick}>Recursos</Link></li>
        <li><Link to="/propuestas" onClick={handleLinkClick}>Propuestas</Link></li>
        <li><Link to="/faq" onClick={handleLinkClick}>FAQ</Link></li>
        <li><Link to="/contacto" onClick={handleLinkClick}>Contacto</Link></li>
      </ul>

      {/* Sección de usuario autenticado */}
      <div className="navbar-user">
        {user ? (
          <>
            <span>Hola, {user.name}</span>
            <Link to="/dashboard" onClick={handleLinkClick}>Dashboard</Link>
            <button className="btn btn-danger" onClick={handleLogout}>Salir</button>
          </>
        ) : (
          <Link to="/login" className="btn btn-primary" onClick={handleLinkClick}>Iniciar Sesión</Link>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
