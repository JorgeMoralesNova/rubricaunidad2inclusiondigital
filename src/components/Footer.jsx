// src/components/Footer.jsx
// Pie de página de la aplicación con información de contacto,
// enlaces rápidos y créditos.
import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-content">
        {/* Sección: Sobre el proyecto */}
        <div className="footer-section">
          <h4>Inclusión Digital</h4>
          <p>
            Una iniciativa para visibilizar la brecha digital en Colombia y Latinoamérica,
            promoviendo el acceso equitativo a la tecnología y el conocimiento digital.
          </p>
        </div>

        {/* Sección: Navegación rápida */}
        <div className="footer-section">
          <h4>Navegación</h4>
          <Link to="/descripcion">Descripción</Link><br />
          <Link to="/causas">Causas</Link><br />
          <Link to="/consecuencias">Consecuencias</Link><br />
          <Link to="/propuestas">Propuestas</Link><br />
          <Link to="/recursos">Recursos</Link>
        </div>

        {/* Sección: Contacto */}
        <div className="footer-section">
          <h4>Desarrollado por</h4>
          <p>Jorge de Jesus Morales Nova</p>
          <p>Asignatura: Desarrollo Web</p>
          <p>Profesor: Ing. José Manuel Santos Sánchez</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Inclusión Digital - Proyecto Académico UCC</p>
      </div>
    </footer>
  );
}

export default Footer;
